import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import OptimizedImage from "@/components/OptimizedImage";
import { ArrowRight, Search, Calendar, User, Play, FileText } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function News() {
  const [newsRef, newsVisible] = useScrollAnimation({ threshold: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState("all");

  const newsArticles = [
    {
      id: 1,
      title: "PORTLINKS INDIA Secures $5M Series A Funding for Maritime Tech Expansion",
      excerpt: "Leading maritime logistics platform closes Series A round to accelerate product development and market expansion across Indian ports.",
      category: "funding",
      date: "January 15, 2025",
      author: "Sarah Chen",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      readTime: "5 min",
      type: "article"
    },
    {
      id: 2,
      title: "AI-Powered Port Operations: PORTLINKS INDIA Partners with Indian Shipping Authority",
      excerpt: "New strategic partnership aims to modernize port management systems across major Indian harbors using advanced AI and IoT technologies.",
      category: "partnership",
      date: "January 10, 2025",
      author: "Mark Rodriguez",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      readTime: "6 min",
      type: "article"
    },
    {
      id: 3,
      title: "Real-Time Cargo Tracking: The Future of Maritime Logistics",
      excerpt: "Explore how PORTLINKS INDIA's real-time tracking system is revolutionizing supply chain visibility in maritime operations.",
      category: "technology",
      date: "January 5, 2025",
      author: "Tech Team",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      readTime: "7 min",
      type: "article"
    },
    {
      id: 4,
      title: "PORTLINKS INDIA Achieves ISO 27001 Certification",
      excerpt: "Industry-leading security and data protection certification reinforces our commitment to enterprise-grade security standards.",
      category: "achievement",
      date: "December 28, 2024",
      author: "Security Team",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      readTime: "4 min",
      type: "article"
    },
    {
      id: 5,
      title: "Digital Transformation in Port Operations",
      excerpt: "Case study on how Indian ports are leveraging cloud technology and AI to optimize operations and reduce costs.",
      category: "technology",
      date: "December 20, 2024",
      author: "Industry Analyst",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      readTime: "8 min",
      type: "article"
    },
    {
      id: 6,
      title: "Press Release: PORTLINKS INDIA Launches Enterprise Dashboard",
      excerpt: "New comprehensive dashboard provides real-time insights into port operations with advanced analytics and reporting capabilities.",
      category: "press-release",
      date: "December 15, 2024",
      author: "Communications Team",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      readTime: "3 min",
      type: "article"
    }
  ];

  const newsVideos = [
    {
      id: 1,
      title: "How PORTLINKS INDIA Transforms Port Operations",
      description: "See how our platform revolutionizes maritime logistics with real-time tracking and AI-powered insights.",
      thumbnail: "https://images.unsplash.com/photo-1478720568477-152d9e3287d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
      duration: "4:32",
      date: "January 12, 2025",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 2,
      title: "Interview with PORTLINKS INDIA CEO: The Future of Maritime Tech",
      description: "Our CEO discusses the vision for transforming India's maritime industry through technology innovation.",
      thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
      duration: "12:45",
      date: "January 8, 2025",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 3,
      title: "Product Demo: Enterprise Dashboard Features",
      description: "Comprehensive walkthrough of PORTLINKS INDIA's new enterprise dashboard and analytics capabilities.",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
      duration: "8:15",
      date: "December 30, 2024",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 4,
      title: "Customer Success Story: Port Authority Case Study",
      description: "Learn how a major Indian port authority improved efficiency by 40% using PORTLINKS INDIA.",
      thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
      duration: "6:20",
      date: "December 22, 2024",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  const categories = [
    { id: "all", name: "All News", count: newsArticles.length },
    { id: "funding", name: "Funding", count: newsArticles.filter(a => a.category === "funding").length },
    { id: "partnership", name: "Partnerships", count: newsArticles.filter(a => a.category === "partnership").length },
    { id: "technology", name: "Technology", count: newsArticles.filter(a => a.category === "technology").length },
    { id: "achievement", name: "Achievements", count: newsArticles.filter(a => a.category === "achievement").length }
  ];

  const filteredArticles = selectedCategory === "all" 
    ? newsArticles 
    : newsArticles.filter(a => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 sm:pt-24 pb-12 sm:pb-16 bg-gradient-to-br from-brand-400 via-brand-500 to-cyber-500 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-electric-500/10 animate-neural-network pointer-events-none z-20"></div>
        <div className="absolute inset-0 bg-circuit-pattern opacity-5 pointer-events-none z-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-30">
          <div className={`text-center transition-all duration-1000 ${
            newsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="inline-flex items-center bg-gradient-to-r from-brand-500/40 to-tech-500/40 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6 border border-brand-400/30 backdrop-blur-md shadow-lg shadow-brand-500/20">
              <FileText className="w-4 h-4 mr-2 animate-pulse" />
              Latest News & Updates
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-lg">
              News & <span className="text-cyan-300 font-extrabold">Insights</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-100 mb-6 sm:mb-8 leading-relaxed drop-shadow-md font-medium max-w-3xl mx-auto px-2 sm:px-0">
              Stay updated with the latest news, partnerships, technological advances, and company milestones from PORTLINKS INDIA.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center px-4 sm:px-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                  selectedCategory === cat.id
                    ? 'bg-brand-500 text-white shadow-lg hover-glow'
                    : 'bg-gray-100 text-enterprise-700 hover:bg-gray-200'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* News Articles Grid */}
      <section ref={newsRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-enterprise-900 mb-12">Featured Articles</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredArticles.map((article, index) => (
              <div
                key={article.id}
                className={`bg-white border border-gray-200 rounded-xl overflow-hidden hover-lift transition-all duration-500 group ${
                  newsVisible ? `opacity-100 animate-fade-in-up animate-delay-${(index + 1) * 100}` : 'opacity-0'
                }`}
              >
                <div className="relative overflow-hidden h-40 sm:h-48">
                  <OptimizedImage
                    src={article.image}
                    alt={article.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-brand-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {categories.find(c => c.id === article.category)?.name}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {article.date}
                    <span className="mx-2">•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-enterprise-800 mb-3 line-clamp-2 group-hover:text-brand-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-enterprise-600 text-sm mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {article.author}
                    </span>
                    <Button variant="ghost" size="sm" className="text-brand-600 hover:bg-brand-50">
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-20 bg-gradient-to-br from-brand-50 to-cyber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-enterprise-900 mb-12">Latest Videos</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {newsVideos.map((video, index) => (
              <div
                key={video.id}
                className={`group cursor-pointer transition-all duration-500 ${
                  newsVisible ? `opacity-100 animate-fade-in-up animate-delay-${(index + 1) * 150}` : 'opacity-0'
                }`}
              >
                <div className="relative overflow-hidden rounded-lg h-48 sm:h-64 bg-black">
                  <OptimizedImage
                    src={video.thumbnail}
                    alt={video.title}
                    width={800}
                    height={450}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-600 transition-all duration-300 shadow-lg">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-semibold px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-enterprise-800 mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-sm text-enterprise-600 mb-3 line-clamp-2">
                    {video.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      {video.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-r from-brand-500 to-cyber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">
            Subscribe to our newsletter for the latest news, insights, and updates from PORTLINKS INDIA.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto px-4 sm:px-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 text-sm sm:text-base rounded-lg text-enterprise-900 focus:ring-2 focus:ring-brand-400 focus:border-transparent outline-none"
            />
            <Button className="bg-white text-brand-600 hover:bg-gray-100 px-6 sm:px-8 py-3 font-semibold text-sm sm:text-base whitespace-nowrap">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-enterprise-800 text-white py-12">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">PORTLINKS INDIA</h3>
              <p className="text-gray-300">
                Revolutionary maritime logistics platform powered by AI and enterprise-grade technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Career</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300 text-sm">
            <p>&copy; 2025 Port Links India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
