import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import CubeAnimation from "@/components/CubeAnimation";
import { Home, Mail, Phone } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-enterprise-50 via-white to-brand-50 flex items-center justify-center relative overflow-hidden">
      {/* Background Tech Elements */}
      <div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>
      <div className="absolute top-20 left-20 animate-float opacity-20" style={{ animationDuration: '8s' }}>
        <CubeAnimation size="md" />
      </div>
      <div className="absolute bottom-20 right-20 animate-float opacity-15" style={{ animationDuration: '6s', animationDelay: '2s' }}>
        <CubeAnimation size="sm" />
      </div>

      <div className="text-center z-10 max-w-md px-6">
        <div className="mb-8">
          <div className="text-8xl font-bold text-brand-500 mb-4 animate-fade-in-up">404</div>
          <CubeAnimation size="lg" className="mx-auto animate-float" />
        </div>

        <h1 className="text-3xl font-bold text-enterprise-800 mb-4 animate-fade-in-up animate-delay-100">
          Page Not Found
        </h1>

        <p className="text-lg text-enterprise-600 mb-8 animate-fade-in-up animate-delay-200">
          The page you're looking for doesn't exist. Let's get you back on track.
        </p>

        <div className="space-y-4 animate-fade-in-up animate-delay-300">
          <Button
            onClick={() => window.location.href = '/'}
            className="w-full bg-gradient-to-r from-brand-500 to-cyber-600 hover:from-brand-600 hover:to-cyber-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <Home className="w-5 h-5 mr-2" />
            Return to Home
          </Button>

          <div id="contact" className="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200" data-contact>
            <h3 className="text-lg font-semibold text-enterprise-800 mb-4">Need Help?</h3>
            <div className="space-y-2 text-sm text-enterprise-600">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-brand-500" />
                <span>contact@portlinks.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-brand-500" />
                <span>+91-XXXX-XXXXXX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
