import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Bot, Cpu, ChevronDown } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    {
      name: "Product",
      href: "#product",
      hasDropdown: true,
      subItems: [
        { name: "Port Operating System", href: "#port-operating-system" },
        { name: "Enquire", href: "#enquire" },
        { name: "Signup", href: "#signup" }
      ]
    },
    { name: "Services", href: "/services" },
    { name: "News", href: "/news" },
    { name: "Investor", href: "/investor" },
    { name: "Blog", href: "#blog" },
    { name: "Career", href: "#career" },
    { name: "About Us", href: "#about" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 animate-slide-in-top relative ${
      isScrolled
        ? 'bg-white/98 backdrop-blur-md shadow-lg border-b border-gray-200'
        : 'bg-white/95 backdrop-blur-sm border-b border-gray-200'
    }`}>
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 group flex-shrink-0">
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-xl transition-all duration-300 group-hover:scale-110 hover-robotic overflow-hidden shadow-md">
              {/* Circuit pattern background */}
              <div className="absolute inset-0 bg-circuit-pattern opacity-20"></div>

              {/* Main logo image */}
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F48469a42ec7946aeb59ff97652b70dcb%2Ff1156c72f7cc425381406c9b2705bb2c?format=webp&width=800"
                alt="Logo"
                className="h-6 w-7 sm:h-8 sm:w-[38px] relative z-10 transition-all duration-500 ease-out group-hover:scale-110 group-hover:brightness-110 group-hover:drop-shadow-lg"
              />

              {/* Scanning line effect with blue gradient - only on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-500/15 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-robotic-scan"></div>

              {/* Floating and blasting bubbles - only on hover */}
              <div className="absolute top-1 right-1 w-0 h-0 bg-electric-400 rounded-full opacity-0 group-hover:w-2 group-hover:h-2 group-hover:opacity-60 group-hover:animate-float transition-all duration-300 group-hover:animate-pulse"></div>
              <div className="absolute top-2 right-3 w-0 h-0 bg-neon-400 rounded-full opacity-0 group-hover:w-1.5 group-hover:h-1.5 group-hover:opacity-40 transition-all duration-500 delay-100 group-hover:animate-float" style={{ animationDelay: '0.2s' }}></div>
              <div className="absolute bottom-1 left-1 w-0 h-0 bg-cyber-500 rounded-full opacity-0 group-hover:w-2.5 group-hover:h-2.5 group-hover:opacity-50 transition-all duration-700 delay-200 group-hover:animate-float group-hover:animate-bounce"></div>
              <div className="absolute bottom-3 left-2.5 w-0 h-0 bg-electric-300 rounded-full opacity-0 group-hover:w-1 group-hover:h-1 group-hover:opacity-30 transition-all duration-400 delay-300 group-hover:animate-float group-hover:animate-pulse"></div>

              {/* Blasting effect - radiating bubbles on hover */}
              <div className="absolute top-0 right-0 w-0 h-0 bg-electric-400/20 rounded-full opacity-0 group-hover:w-8 group-hover:h-8 group-hover:opacity-20 transition-all duration-1000 delay-500 group-hover:animate-ping"></div>
              <div className="absolute bottom-0 left-0 w-0 h-0 bg-neon-400/20 rounded-full opacity-0 group-hover:w-6 group-hover:h-6 group-hover:opacity-30 transition-all duration-800 delay-700 group-hover:animate-ping"></div>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center space-x-1">
                <h1 className="text-xs md:text-sm lg:text-xl font-bold text-brand-500 group-hover:text-brand-600 transition-colors duration-300 whitespace-nowrap">PORTLINKS</h1>
                <Cpu className="w-2.5 h-2.5 md:w-3 md:h-3 lg:w-4 lg:h-4 text-brand-500 animate-circuit-pulse flex-shrink-0" style={{ margin: "-1px 0 0 4px" }} />
              </div>
              <div className="hidden md:flex items-center space-x-1">
                <p className="text-xs text-enterprise-500">AI Maritime Solutions</p>
                <div className="w-1 h-1 bg-electric-500 rounded-full animate-ping"></div>
              </div>
            </div>
            {/* Mobile Logo Text */}
            <div className="block sm:hidden">
              <h1 className="text-base font-bold text-brand-500 group-hover:text-brand-600 transition-colors duration-300">PL</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item, index) => (
              <div key={item.name} className="relative group">
                {item.hasDropdown ? (
                  <div
                    className="flex items-center text-enterprise-600 hover:text-brand-600 hover:bg-white transition-all duration-300 font-medium relative group cursor-pointer px-2 py-2 rounded-lg hover:shadow-sm text-sm"
                    onMouseEnter={() => setIsProductDropdownOpen(true)}
                    onMouseLeave={() => setIsProductDropdownOpen(false)}
                  >
                    <span className={`animate-fade-in-up animate-delay-${(index + 1) * 100}`}>
                      {item.name}
                    </span>
                    <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200" />
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover:w-full"></span>

                    {/* Dropdown Menu */}
                    {isProductDropdownOpen && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50 animate-fade-in-up">
                        <div className="py-2">
                          {item.subItems?.map((subItem, subIndex) => (
                            <a
                              key={subItem.name}
                              href={subItem.href}
                              onClick={(e) => {
                                if (subItem.name === 'Enquire') {
                                  e.preventDefault();
                                  // Trigger the floating inquiry modal
                                  if ((window as any).triggerInquiryModal) {
                                    (window as any).triggerInquiryModal();
                                  }
                                }
                              }}
                              className="block px-4 py-2 text-sm text-enterprise-600 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200"
                            >
                              {subItem.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className={`text-enterprise-600 hover:text-brand-600 hover:bg-white transition-all duration-300 font-medium relative group px-2 py-2 rounded-lg hover:shadow-sm text-sm animate-fade-in-up animate-delay-${(index + 1) * 100}`}
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="border-brand-200 text-brand-600 hover:bg-brand-50 transition-all duration-300 hover:shadow-md animate-fade-in-up animate-delay-500 text-xs sm:text-sm"
            >
              Sign In
            </Button>
            <Button
              onClick={() => {
                // Trigger the floating inquiry modal
                if ((window as any).triggerInquiryModal) {
                  (window as any).triggerInquiryModal();
                }
              }}
              size="sm"
              className="bg-brand-500 hover:bg-brand-600 text-white transition-all duration-300 hover:shadow-lg animate-fade-in-up animate-delay-600 text-xs sm:text-sm"
            >
              Get Demo
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-enterprise-600 p-1"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 bg-white animate-fade-in-up">
            <div className="flex flex-col space-y-2">
              {navigation.map((item, index) => (
                <div key={item.name}>
                  {item.hasDropdown ? (
                    <div>
                      <div
                        className={`flex items-center justify-between text-enterprise-600 hover:text-brand-600 transition-all duration-300 font-medium px-3 py-2 hover:bg-brand-50 rounded-md cursor-pointer text-sm animate-fade-in-left animate-delay-${(index + 1) * 100}`}
                        onClick={() => setIsProductDropdownOpen(!isProductDropdownOpen)}
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isProductDropdownOpen ? 'rotate-180' : ''}`} />
                      </div>
                      {isProductDropdownOpen && (
                        <div className="ml-4 mt-2 space-y-1">
                          {item.subItems?.map((subItem) => (
                            <a
                              key={subItem.name}
                              href={subItem.href}
                              className="block text-xs sm:text-sm text-enterprise-500 hover:text-brand-600 transition-all duration-300 px-3 py-2 hover:bg-brand-50 rounded-md"
                              onClick={(e) => {
                                if (subItem.name === 'Enquire') {
                                  e.preventDefault();
                                  // Trigger the floating inquiry modal
                                  if ((window as any).triggerInquiryModal) {
                                    (window as any).triggerInquiryModal();
                                  }
                                }
                                setIsMenuOpen(false);
                              }}
                            >
                              {subItem.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className={`text-enterprise-600 hover:text-brand-600 transition-all duration-300 font-medium px-3 py-2 hover:bg-brand-50 rounded-md text-sm animate-fade-in-left animate-delay-${(index + 1) * 100}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              ))}
              <div className="flex flex-col space-y-2 pt-3 border-t border-gray-200 animate-fade-in-up animate-delay-400">
                <Button variant="outline" size="sm" className="border-brand-200 text-brand-600 hover:bg-brand-50 w-full transition-all duration-300 text-xs sm:text-sm py-2">
                  Sign In
                </Button>
                <Button
                  onClick={() => {
                    // Trigger the floating inquiry modal
                    if ((window as any).triggerInquiryModal) {
                      (window as any).triggerInquiryModal();
                    }
                    setIsMenuOpen(false);
                  }}
                  size="sm"
                  className="bg-brand-500 hover:bg-brand-600 text-white w-full transition-all duration-300 hover-glow text-xs sm:text-sm py-2"
                >
                  Get Demo
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
