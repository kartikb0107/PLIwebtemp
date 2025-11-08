import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Upload, 
  Image as ImageIcon, 
  Video, 
  FileText, 
  X, 
  Edit3, 
  Save,
  RefreshCw,
  Monitor
} from 'lucide-react';

interface DynamicContentUploadProps {
  title?: string;
  description?: string;
  defaultContent?: React.ReactNode;
  onContentChange?: (content: any) => void;
  className?: string;
}

export default function DynamicContentUpload({
  title = "Dynamic Content Area",
  description = "Upload images, videos, or create custom content that you can change anytime",
  defaultContent,
  onContentChange,
  className = ""
}: DynamicContentUploadProps) {
  const [uploadedContent, setUploadedContent] = useState<any>(null);
  const [contentType, setContentType] = useState<'image' | 'video' | 'text' | 'custom' | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [customText, setCustomText] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    reader.onload = (e) => {
      const result = e.target?.result;
      if (isImage) {
        setContentType('image');
        setUploadedContent(result);
      } else if (isVideo) {
        setContentType('video');
        setUploadedContent(result);
      }
      onContentChange?.(result);
    };

    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const clearContent = () => {
    setUploadedContent(null);
    setContentType(null);
    setCustomText('');
    setIsEditing(false);
    onContentChange?.(null);
  };

  const handleCustomTextSave = () => {
    setContentType('text');
    setUploadedContent(customText);
    setIsEditing(false);
    onContentChange?.(customText);
  };

  const renderContent = () => {
    if (!uploadedContent && !defaultContent) {
      return (
        <div 
          className={`relative w-full h-full flex flex-col items-center justify-center border-2 border-dashed transition-all duration-300 ${
            isDragOver 
              ? 'border-brand-400 bg-brand-50/50' 
              : 'border-gray-300 hover:border-brand-300 hover:bg-gray-50/50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="text-center p-8 space-y-4">
            <div className="flex justify-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center">
                <Upload className="h-6 w-6 text-brand-600" />
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="text-gray-600 max-w-sm">{description}</p>
            
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button 
                onClick={() => fileInputRef.current?.click()}
                className="bg-brand-600 hover:bg-brand-700"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Upload Media
              </Button>
              <Button 
                variant="outline"
                onClick={() => setIsEditing(true)}
                className="border-brand-300 text-brand-600 hover:bg-brand-50"
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Add Text
              </Button>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </div>
      );
    }

    if (isEditing) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8">
          <div className="w-full max-w-md space-y-4">
            <h3 className="text-lg font-semibold text-white text-center">Add Custom Text</h3>
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Enter your custom content..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <div className="flex gap-2">
              <Button 
                onClick={handleCustomTextSave}
                className="flex-1 bg-brand-600 hover:bg-brand-700"
              >
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button 
                variant="outline"
                onClick={() => setIsEditing(false)}
                className="border-gray-300"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      );
    }

    // Display uploaded content
    return (
      <div className="relative w-full h-full">
        {/* Content Controls */}
        <div className="absolute top-4 right-4 z-50 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsEditing(true)}
            className="bg-white/90 hover:bg-white border-gray-300"
          >
            <Edit3 className="w-3 h-3" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={clearContent}
            className="bg-white/90 hover:bg-white border-gray-300"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>

        {/* Content Display */}
        {contentType === 'image' && (
          <img 
            src={uploadedContent} 
            alt="Uploaded content"
            className="w-full h-full object-cover"
          />
        )}
        
        {contentType === 'video' && (
          <video 
            src={uploadedContent}
            controls
            className="w-full h-full object-cover"
          />
        )}
        
        {contentType === 'text' && (
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="text-center text-white">
              <h2 className="text-2xl lg:text-4xl font-bold mb-4 leading-tight">
                {uploadedContent}
              </h2>
            </div>
          </div>
        )}

        {defaultContent && !uploadedContent && (
          <div className="w-full h-full">
            {defaultContent}
          </div>
        )}
        
        {/* Overlay for better text readability */}
        {contentType === 'image' || contentType === 'video' ? (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-brand-900/50 to-cyber-900/60"></div>
        ) : null}
      </div>
    );
  };

  return (
    <div className={`w-full h-full ${className}`}>
      {renderContent()}
    </div>
  );
}
