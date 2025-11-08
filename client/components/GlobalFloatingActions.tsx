import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import AnimatedRobot from "@/components/AnimatedRobot";
import {
  MessageSquare,
  MessageCircle,
  Bot,
  Mail,
  Phone,
  HelpCircle,
  Sparkles,
  Zap
} from "lucide-react";

export default function GlobalFloatingActions() {
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  // Function to trigger chatbot
  const triggerChatbot = () => {
    // Find and click the actual chatbot button
    const chatbotButton = Array.from(document.querySelectorAll('button')).find(button => {
      const style = button.getAttribute('style');
      return style && style.includes('415AA9') && style.includes('324976');
    }) as HTMLButtonElement;

    if (chatbotButton) {
      chatbotButton.click();
    }
  };

  // Function to trigger inquiry
  const triggerInquiry = () => {
    // Find and click the actual inquiry button
    const inquiryButton = Array.from(document.querySelectorAll('button')).find(button => {
      const parentDiv = button.closest('div[style*="right:"][style*="bottom:"]');
      return parentDiv !== null;
    }) as HTMLButtonElement;

    if (inquiryButton) {
      inquiryButton.click();
    }
  };

  return (
    <>
      {/* Floating Action Button Group */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start space-y-4">

        {/* Chatbot Button */}
        <div className="relative group">
          <Button
            onClick={triggerChatbot}
            className="w-16 h-16 rounded-full bg-gradient-to-r from-brand-500 via-brand-600 to-cyber-600 text-white shadow-xl hover:shadow-brand-500/30 transition-all duration-300 group overflow-hidden border-2 border-white/20 hover:scale-110 relative"
            style={{
              background: 'linear-gradient(135deg, #415AA9 0%, #324976 50%, #38518E 100%)',
              boxShadow: '0 4px 20px rgba(65, 90, 169, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)'
            }}
          >
            {/* Animated background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-400/20 via-electric-400/20 to-brand-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
            
            <div className="relative z-10 flex items-center justify-center h-full">
              <AnimatedRobot />
            </div>

            {/* Floating particles */}
            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-electric-300 rounded-full animate-ping opacity-70"></div>
            <div className="absolute bottom-3 left-3 w-1 h-1 bg-neon-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </Button>

          {/* Tooltip */}
          <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-black/80 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            AI Chatbot
            <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-black/80"></div>
          </div>
        </div>

        {/* Inquiry Button */}
        <div className="relative group">
          <Button
            onClick={triggerInquiry}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-electric-500 via-neon-500 to-electric-600 text-white shadow-lg hover:shadow-electric-500/30 transition-all duration-300 group overflow-hidden border-2 border-white/20 hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 50%, #0891b2 100%)',
              boxShadow: '0 4px 16px rgba(14, 165, 233, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)'
            }}
          >
            {/* Animated background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-electric-400/20 via-neon-400/20 to-electric-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
            
            <div className="relative z-10 flex items-center justify-center h-full">
              <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>

            {/* Notification dot */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border-2 border-white"></div>
          </Button>

          {/* Tooltip */}
          <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-black/80 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Send Inquiry
            <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-black/80"></div>
          </div>
        </div>

        {/* Help Button */}
        <div className="relative group">
          <Button
            onClick={() => {
              // Scroll to contact section or open help
              const contactSection = document.getElementById('contact') || document.querySelector('[data-contact]');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="w-12 h-12 rounded-full bg-gradient-to-r from-enterprise-500 via-enterprise-600 to-enterprise-700 text-white shadow-md hover:shadow-enterprise-500/30 transition-all duration-300 group overflow-hidden border-2 border-white/20 hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, #64748b 0%, #475569 50%, #334155 100%)',
              boxShadow: '0 4px 12px rgba(100, 116, 139, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)'
            }}
          >
            <div className="relative z-10 flex items-center justify-center h-full">
              <HelpCircle className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </Button>

          {/* Tooltip */}
          <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-black/80 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Help & Support
            <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-black/80"></div>
          </div>
        </div>
      </div>
    </>
  );
}
