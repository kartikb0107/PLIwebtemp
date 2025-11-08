import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { X, Upload, Youtube, Image as ImageIcon, Video } from "lucide-react";

interface MediaUploadProps {
  title?: string;
  description?: string;
  borderColor?: string;
  buttonColor?: string;
  accentColor?: string;
  textColor?: string;
  onClear?: () => void;
  onMediaChange?: (hasMedia: boolean) => void;
}

interface UploadedMedia {
  id: string;
  type: 'image' | 'video' | 'youtube';
  url: string;
  name?: string;
}

export default function MediaUpload({
  title = "Insert Media Content",
  description = "Upload your video or image content to showcase your platform capabilities",
  borderColor = "brand",
  buttonColor = "brand",
  accentColor = "brand",
  textColor = "text-gray-400",
  onClear,
  onMediaChange
}: MediaUploadProps) {
  const [currentMedia, setCurrentMedia] = useState<UploadedMedia | null>(null);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [showYoutubeInput, setShowYoutubeInput] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const extractYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleFileUpload = (files: FileList | null, type: 'image' | 'video') => {
    if (!files || files.length === 0) return;

    const file = files[0]; // Take only the first file
    const reader = new FileReader();
    reader.onload = (e) => {
      const newMedia: UploadedMedia = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        type,
        url: e.target?.result as string,
        name: file.name
      };
      setCurrentMedia(newMedia);
      onMediaChange?.(true);
    };
    reader.readAsDataURL(file);
  };

  const handleYouTubeSubmit = () => {
    const videoId = extractYouTubeVideoId(youtubeUrl);
    if (videoId) {
      const newMedia: UploadedMedia = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        type: 'youtube',
        url: videoId
      };
      setCurrentMedia(newMedia);
      onMediaChange?.(true);
      setYoutubeUrl("");
      setShowYoutubeInput(false);
    }
  };

  const removeMedia = () => {
    setCurrentMedia(null);
    setShowYoutubeInput(false);
    onMediaChange?.(false);
    onClear?.();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;

    if (files.length > 0) {
      const file = files[0]; // Take only the first file
      if (file.type.startsWith('image/')) {
        handleFileUpload(files, 'image');
      } else if (file.type.startsWith('video/')) {
        handleFileUpload(files, 'video');
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  return (
    <div className="w-full h-full">
      {currentMedia ? (
        /* Media Card Display */
        <div className="relative overflow-hidden group min-h-[600px] h-full">
          {/* Replace Icon */}
          <Button
            onClick={removeMedia}
            variant="ghost"
            size="sm"
            className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 w-10 h-10 opacity-50 hover:opacity-100 transition-all duration-300"
            title="Replace Media"
          >
            <X className="h-5 w-5" />
          </Button>

          {/* Media Content */}
          {currentMedia.type === 'image' && (
            <img
              src={currentMedia.url}
              alt={currentMedia.name || 'Uploaded image'}
              className="w-full h-full object-cover absolute inset-0"
            />
          )}

          {currentMedia.type === 'video' && (
            <video
              src={currentMedia.url}
              controls
              className="w-full h-full object-cover absolute inset-0"
            />
          )}

          {currentMedia.type === 'youtube' && (
            <iframe
              src={`https://www.youtube.com/embed/${currentMedia.url}`}
              title="YouTube video"
              className="w-full h-full absolute inset-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      ) : (
        /* Upload Interface */
        <div
          className={`min-h-[600px] h-full transition-all duration-300 ${
            dragOver ? `border-2 border-dashed border-${accentColor}-500 bg-${accentColor}-50/20` : ''
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="text-center space-y-6">
            <div className="flex flex-col items-center justify-center py-12 px-6 mt-[97px]">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6 animate-pulse-glow" style={{ backgroundColor: '#38518E' }}>
                <Upload className="w-10 h-10 text-white" />
              </div>

              <h3 className={`text-2xl font-bold ${textColor} mb-3`}>
                {title}
              </h3>

              <p className={`text-lg ${textColor} mb-8 max-w-md`}>
                {description}
              </p>

              {/* Upload Options */}
              <div className="flex gap-4 justify-center mb-6">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e.target.files, 'image')}
                />
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e.target.files, 'video')}
                />

                <Button
                  onClick={() => videoInputRef.current?.click()}
                  size="lg"
                  className="bg-cyber-400 hover:bg-cyber-500 text-white w-14 h-14 rounded-full p-0 transition-all duration-300 hover:scale-110 hover:shadow-lg group"
                  title="Upload Video"
                >
                  <Video className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </Button>

                <Button
                  onClick={() => fileInputRef.current?.click()}
                  size="lg"
                  variant="outline"
                  className={`border-2 border-${buttonColor}-500 text-${buttonColor}-600 hover:bg-${buttonColor}-50 w-14 h-14 rounded-full p-0 transition-all duration-300 hover:scale-110 hover:shadow-md group`}
                  title="Upload Image"
                >
                  <ImageIcon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </Button>

                <Button
                  onClick={() => setShowYoutubeInput(!showYoutubeInput)}
                  size="lg"
                  variant="outline"
                  className="border-2 border-red-500 text-red-600 hover:bg-red-50 w-14 h-14 rounded-full p-0 transition-all duration-300 hover:scale-110 hover:shadow-md group"
                  title="Add YouTube Video"
                >
                  <Youtube className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </Button>
              </div>

              {/* YouTube URL Input */}
              {showYoutubeInput && (
                <div className="w-full max-w-md mx-auto space-y-4">
                  <Input
                    placeholder="Paste YouTube URL here..."
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    className="text-center"
                  />
                  <div className="flex gap-2 justify-center">
                    <Button
                      onClick={handleYouTubeSubmit}
                      disabled={!youtubeUrl}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      Add YouTube Video
                    </Button>
                    <Button
                      onClick={() => setShowYoutubeInput(false)}
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {/* Format Support */}
              <div className="mt-8 text-sm text-enterprise-500">
                <p className="mb-2">Supported formats:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className={`px-3 py-1 bg-${accentColor}-100 text-${accentColor}-700 rounded-full`}>MP4</span>
                  <span className={`px-3 py-1 bg-${accentColor}-100 text-${accentColor}-700 rounded-full`}>WebM</span>
                  <span className={`px-3 py-1 bg-${accentColor}-100 text-${accentColor}-700 rounded-full`}>JPG</span>
                  <span className={`px-3 py-1 bg-${accentColor}-100 text-${accentColor}-700 rounded-full`}>PNG</span>
                  <span className={`px-3 py-1 bg-${accentColor}-100 text-${accentColor}-700 rounded-full`}>WebP</span>
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full">YouTube</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
