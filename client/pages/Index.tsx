import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect, lazy, Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import FeatureCard from "@/components/FeatureCard";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import OptimizedImage from "@/components/OptimizedImage";
import LazyWrapper from "@/components/LazyWrapper";
import SkipLink from "@/components/SkipLink";

// Lazy load heavy components
const AnimatedNetworkCanvas = lazy(() => import("@/components/AnimatedNetworkCanvas"));
const CubeAnimation = lazy(() => import("@/components/CubeAnimation"));
const MediaUpload = lazy(() => import("@/components/MediaUpload"));
const GlobalPresenceMap = lazy(() => import("@/components/GlobalPresenceMap"));
import {
  Bot,
  Shield,
  Zap,
  Globe,
  BarChart3,
  Lock,
  Cloud,
  Smartphone,
  Database,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  BookOpen,
  TrendingUp,
  Briefcase,
  Users2,
  Heart,
  DollarSign,
  Target,
  Award
} from "lucide-react";

export default function Index() {
  const [hasMedia, setHasMedia] = useState(false);
  const [currentSection, setCurrentSection] = useState('home');
  const mediaUploadRef = useRef<any>(null);
  const [heroRef, heroVisible] = useScrollAnimation({ threshold: 0.2 });
  const [featuresRef, featuresVisible] = useScrollAnimation({ threshold: 0.1 });
  const [techRef, techVisible] = useScrollAnimation({ threshold: 0.1 });
  const [securityRef, securityVisible] = useScrollAnimation({ threshold: 0.1 });
  const [cubeRef, cubeVisible] = useScrollAnimation({ threshold: 0.2 });
  const [mapRef, mapVisible] = useScrollAnimation({ threshold: 0.1 });
  const [aboutRef, aboutVisible] = useScrollAnimation({ threshold: 0.1 });
  const [contactRef, contactVisible] = useScrollAnimation({ threshold: 0.2 });
  const [partnersRef, partnersVisible] = useScrollAnimation({ threshold: 0.1 });
  const [blogRef, blogVisible] = useScrollAnimation({ threshold: 0.1 });
  const [careerRef, careerVisible] = useScrollAnimation({ threshold: 0.1 });
  const [milestonesRef, milestonesVisible] = useScrollAnimation({ threshold: 0.1 });

  // Handle URL hash changes for navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash === 'blog') {
        setCurrentSection('blog');
      } else if (hash === 'career') {
        setCurrentSection('career');
      } else {
        setCurrentSection('home');
      }
    };

    // Set initial section based on current hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Force blog visibility when blog section is active
  const isBlogVisible = currentSection === 'blog' ? true : blogVisible;

  // Force career visibility when career section is active
  const isCareerVisible = currentSection === 'career' ? true : careerVisible;

  const coreFeatures = [
    {
      icon: Clock,
      title: "Real-Time Tracking & Inventory",
      description: "Continuously syncs cargo/tally updates using Firebase Firestore. Offline persistence ensures port operators can log data even offline, with auto-sync when connectivity returns."
    },
    {
      icon: Shield,
      title: "Secure Authentication & Roles",
      description: "Enterprise-grade login with OAuth/SSO or email/password. Fine-grained security rules ensure each user only sees permitted data with end-to-end encryption."
    },
    {
      icon: Cloud,
      title: "Scalable, Serverless Backend",
      description: "Core business logic runs as Google Cloud Functions, auto-scaling microservices with zero server management for REST APIs and event-driven tasks."
    },
    {
      icon: Zap,
      title: "Instant Notifications",
      description: "Leverages Firebase Cloud Messaging (FCM) to push real-time alerts for shipment arrivals, deadline reminders, and critical updates."
    },
    {
      icon: BarChart3,
      title: "Modular ERP Components",
      description: "Plug-and-play architecture: tallying, invoicing, container tracking modules can be enabled or customized per client with external system integration."
    },
    {
      icon: Database,
      title: "AI-Augmented Development",
      description: "UI and content built with Builder.io's visual builder and AI code generation, enabling non-technical staff to update content without deployments."
    }
  ];

  const techStack = [
    {
      icon: Database,
      title: "Firebase Firestore",
      description: "NoSQL database storing all transactions, tallies, sensor inputs and logs with automatic offline caching."
    },
    {
      icon: Cloud,
      title: "Google Cloud Functions",
      description: "Serverless backend handling business logic, auto-scaling microservices for REST APIs and event-driven tasks."
    },
    {
      icon: Smartphone,
      title: "Cross-Platform PWA",
      description: "Responsive web app with React components, hosted on Firebase with instant global deployment capabilities."
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "Revolutionizing Port Operations with AI-Powered Automation",
      excerpt: "Discover how artificial intelligence is transforming maritime logistics and port management systems worldwide.",
      author: "Dr. Sarah Chen",
      date: "December 15, 2024",
      category: "Technology",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 2,
      title: "The Future of Maritime Supply Chain Management",
      excerpt: "Exploring next-generation technologies that are reshaping global shipping and logistics networks.",
      author: "Captain Mark Rodriguez",
      date: "December 12, 2024",
      category: "Industry Insights",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 3,
      title: "Digital Transformation in Port Logistics",
      excerpt: "How smart ports are leveraging IoT, blockchain, and cloud computing to optimize operations.",
      author: "Tech Team",
      date: "December 10, 2024",
      category: "Digital Innovation",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 4,
      title: "Sustainability in Modern Port Operations",
      excerpt: "Environmental initiatives and green technologies driving sustainable maritime practices.",
      author: "Emma Green",
      date: "December 8, 2024",
      category: "Sustainability",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 5,
      title: "Real-Time Cargo Tracking: A Game Changer",
      excerpt: "How real-time visibility transforms supply chain efficiency and customer satisfaction.",
      author: "David Kim",
      date: "December 5, 2024",
      category: "Logistics",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 6,
      title: "Security Challenges in Maritime Technology",
      excerpt: "Addressing cybersecurity threats and ensuring data protection in connected port systems.",
      author: "Security Team",
      date: "December 3, 2024",
      category: "Security",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    }
  ];

  const jobOpenings = [
    {
      id: 1,
      title: "Senior Software Engineer - Maritime Tech",
      department: "Engineering",
      location: "Mumbai, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Join our engineering team to build next-generation maritime logistics solutions using React, Node.js, and Firebase.",
      requirements: [
        "3+ years experience with React and TypeScript",
        "Experience with cloud platforms (Firebase/GCP preferred)",
        "Strong understanding of REST APIs and microservices",
        "Knowledge of maritime/logistics domain is a plus"
      ],
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "Product Manager - Port Operations",
      department: "Product",
      location: "Chennai, India",
      type: "Full-time",
      experience: "4-6 years",
      description: "Lead product strategy for our port management platform, working closely with maritime industry stakeholders.",
      requirements: [
        "4+ years in product management, preferably in B2B SaaS",
        "Experience with maritime, logistics, or supply chain domain",
        "Strong analytical and communication skills",
        "Experience with agile development methodologies"
      ],
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "DevOps Engineer - Cloud Infrastructure",
      department: "Engineering",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "2-4 years",
      description: "Build and maintain scalable cloud infrastructure for our maritime logistics platform on Google Cloud.",
      requirements: [
        "2+ years experience with GCP, AWS, or Azure",
        "Proficiency in Docker, Kubernetes, and CI/CD pipelines",
        "Experience with Infrastructure as Code (Terraform/Ansible)",
        "Knowledge of monitoring and logging tools"
      ],
      posted: "3 days ago"
    },
    {
      id: 4,
      title: "UI/UX Designer - Maritime Applications",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      experience: "2-4 years",
      description: "Design intuitive interfaces for complex maritime operations, focusing on user experience and accessibility.",
      requirements: [
        "2+ years in UI/UX design for complex B2B applications",
        "Proficiency in Figma, Adobe Creative Suite",
        "Experience with design systems and component libraries",
        "Understanding of responsive and mobile-first design"
      ],
      posted: "5 days ago"
    },
    {
      id: 5,
      title: "Data Scientist - Maritime Analytics",
      department: "Data Science",
      location: "Pune, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Apply machine learning and data analytics to optimize port operations and predict maritime logistics trends.",
      requirements: [
        "3+ years in data science with Python/R",
        "Experience with ML frameworks (TensorFlow, scikit-learn)",
        "Strong SQL and data visualization skills",
        "Experience with time series analysis and forecasting"
      ],
      posted: "1 week ago"
    },
    {
      id: 6,
      title: "Sales Manager - Enterprise Solutions",
      department: "Sales",
      location: "Delhi, India",
      type: "Full-time",
      experience: "5-7 years",
      description: "Drive enterprise sales for our maritime logistics platform, targeting major ports and shipping companies.",
      requirements: [
        "5+ years in B2B enterprise sales",
        "Experience in maritime, logistics, or supply chain industry",
        "Strong relationship building and negotiation skills",
        "Track record of meeting/exceeding sales targets"
      ],
      posted: "4 days ago"
    }
  ];

  const milestones = [
    {
      date: "January 2025",
      title: "Series A Funding Closed",
      description: "Successfully raised $5M Series A, achieving $25M valuation.",
      icon: TrendingUp,
      status: "completed"
    },
    {
      date: "December 2024",
      title: "ISO 27001 Certification Achieved",
      description: "Obtained international security certification for enterprise operations.",
      icon: Award,
      status: "completed"
    },
    {
      date: "November 2024",
      title: "50+ Successful Deployments",
      description: "Deployed platform across major Indian ports with 99.9% uptime.",
      icon: Target,
      status: "completed"
    },
    {
      date: "October 2024",
      title: "MEITY & Startup India Approval",
      description: "Approved under MEITY standards and recognized by Startup India program.",
      icon: CheckCircle,
      status: "completed"
    },
    {
      date: "Q2 2025",
      title: "Regional Expansion",
      description: "Expand operations to 25 additional ports across India.",
      icon: TrendingUp,
      status: "upcoming"
    },
    {
      date: "Q3 2025",
      title: "International Launch",
      description: "Launch pilot programs in Southeast Asian ports.",
      icon: Users,
      status: "upcoming"
    },
    {
      date: "Q4 2025",
      title: "Series B Funding Target",
      description: "Close Series B funding round for global expansion.",
      icon: DollarSign,
      status: "upcoming"
    },
    {
      date: "2026",
      title: "Global Market Leader",
      description: "Establish operations across 200+ ports globally.",
      icon: Award,
      status: "upcoming"
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case "completed": return "bg-green-100 text-green-800";
      case "upcoming": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const companyBenefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs"
    },
    {
      icon: DollarSign,
      title: "Competitive Compensation",
      description: "Market-leading salaries, performance bonuses, and equity participation"
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      description: "Flexible working hours, remote work options, and generous PTO policy"
    },
    {
      icon: BookOpen,
      title: "Learning & Development",
      description: "Professional development budget, conference attendance, and skill enhancement programs"
    },
    {
      icon: Users2,
      title: "Collaborative Culture",
      description: "Open communication, cross-functional teams, and inclusive work environment"
    },
    {
      icon: Target,
      title: "Innovation Focus",
      description: "Cutting-edge technology, innovation time, and opportunity to shape the future of maritime tech"
    }
  ];

  // Career Section Component
  const CareerSection = () => (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Career Hero Section */}
      <section ref={careerRef} className="relative pt-24 pb-16 bg-gradient-to-br from-brand-400 via-brand-500 to-cyber-500 overflow-hidden">
        <AnimatedNetworkCanvas density="low" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-electric-500/10 animate-neural-network pointer-events-none z-20"></div>
        <div className="absolute inset-0 bg-circuit-pattern opacity-5 pointer-events-none z-10"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 z-30">
          <div className={`text-center transition-all duration-1000 ${
            isCareerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="inline-flex items-center bg-gradient-to-r from-brand-500/40 to-tech-500/40 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-brand-400/30 backdrop-blur-md shadow-lg shadow-brand-500/20">
              <Briefcase className="w-4 h-4 mr-2 animate-pulse" />
              Join Our Maritime Innovation Team
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Build the <span className="text-cyan-300 font-extrabold">Future</span> of Maritime Tech
            </h1>
            <p className="text-xl text-gray-100 mb-8 leading-relaxed drop-shadow-md font-medium max-w-3xl mx-auto">
              Join our team of innovators and help revolutionize maritime logistics with cutting-edge technology and AI-powered solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-brand-700 to-tech-700 hover:from-brand-800 hover:to-tech-800 text-white font-bold px-8 py-3 text-lg group drop-shadow-lg"
              >
                View Open Positions
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button
                onClick={() => { window.location.hash = ''; setCurrentSection('home'); }}
                size="lg"
                variant="outline"
                className="border-2 border-white text-white font-bold hover:bg-white/20 px-8 py-3 text-lg backdrop-blur-sm drop-shadow-lg"
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Culture Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isCareerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="inline-flex items-center bg-brand-100 text-brand-700 text-sm font-medium px-4 py-2 rounded-full mb-6 hover:scale-105 transition-transform duration-300">
              <Users2 className="w-4 h-4 mr-2 animate-pulse" />
              Our Culture & Values
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-enterprise-900 mb-6">
              Why Work at PortLinks India?
            </h2>
            <p className="text-xl text-enterprise-600 max-w-3xl mx-auto">
              We're building the future of maritime technology with a team of passionate innovators who thrive in a collaborative,
              growth-oriented environment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {companyBenefits.map((benefit, index) => (
              <div
                key={index}
                className={`flex items-start space-x-4 p-4 rounded-lg bg-white/50 border border-gray-100 hover:bg-white/80 hover:border-brand-200 transition-all duration-300 group ${
                  isCareerVisible ? `opacity-100 animate-fade-in-up animate-delay-${(index + 1) * 100}` : 'opacity-0'
                }`}
              >
                <div className="w-8 h-8 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-brand-200">
                  <benefit.icon className="h-4 w-4 text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-enterprise-800 mb-1 group-hover:text-brand-700 transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-enterprise-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="py-20 bg-gradient-to-br from-brand-50 to-cyber-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isCareerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="inline-flex items-center bg-white text-brand-700 text-sm font-medium px-4 py-2 rounded-full mb-6 shadow-sm hover:scale-105 hover:shadow-md transition-all duration-300">
              <Target className="w-4 h-4 mr-2 animate-spin-slow" />
              Current Openings
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-enterprise-900 mb-6">
              Open Positions
            </h2>
            <p className="text-xl text-enterprise-600 max-w-3xl mx-auto">
              Explore exciting opportunities to shape the future of maritime technology and make a meaningful impact.
            </p>
          </div>

          <div className="grid gap-6">
            {jobOpenings.map((job, index) => (
              <Card
                key={job.id}
                className={`bg-white border-gray-200 hover-lift group cursor-pointer transition-all duration-500 ${
                  isCareerVisible ? `opacity-100 animate-fade-in-up animate-delay-${(index + 1) * 100}` : 'opacity-0'
                }`}
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl font-semibold text-enterprise-800 transition-colors duration-300 group-hover:text-brand-700 mb-2">
                        {job.title}
                      </CardTitle>
                      <div className="flex flex-wrap gap-4 text-sm text-enterprise-600">
                        <span className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-1" />
                          {job.department}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {job.location}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {job.type}
                        </span>
                        <span className="flex items-center">
                          <Award className="w-4 h-4 mr-1" />
                          {job.experience}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Button className="bg-brand-500 hover:bg-brand-600 text-white hover-glow transition-all duration-300 hover:scale-105">
                        Apply Now
                      </Button>
                      <p className="text-xs text-gray-500 mt-2">Posted {job.posted}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-enterprise-600 mb-4">
                    {job.description}
                  </p>
                  <div>
                    <h4 className="font-semibold text-enterprise-800 mb-2">Requirements:</h4>
                    <ul className="space-y-1">
                      {job.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-start text-sm text-enterprise-600">
                          <CheckCircle className="w-4 h-4 text-brand-500 mr-2 mt-0.5 flex-shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isCareerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl lg:text-4xl font-bold text-enterprise-900 mb-6">
              Our Hiring Process
            </h2>
            <p className="text-xl text-enterprise-600 max-w-3xl mx-auto">
              We believe in a transparent and efficient hiring process that respects your time while ensuring the right fit.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Application", desc: "Submit your resume and cover letter through our portal" },
              { step: "02", title: "Screen", desc: "Initial phone/video screening with our recruitment team" },
              { step: "03", title: "Interview", desc: "Technical and cultural fit interviews with team members" },
              { step: "04", title: "Offer", desc: "Final decision and offer with comprehensive package details" }
            ].map((process, index) => (
              <div
                key={index}
                className={`text-center group transition-all duration-500 ${
                  isCareerVisible ? `opacity-100 animate-fade-in-up animate-delay-${(index + 4) * 100}` : 'opacity-0'
                }`}
              >
                <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-200">
                  <span className="text-2xl font-bold text-brand-600">{process.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-enterprise-800 mb-2 transition-colors duration-300 group-hover:text-brand-700">
                  {process.title}
                </h3>
                <p className="text-sm text-enterprise-600 transition-colors duration-300 group-hover:text-enterprise-700">
                  {process.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-enterprise-800 text-white py-12">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-brand-500 to-tech-500 rounded-lg animate-circuit-pulse">
                  <Bot className="h-6 w-6 text-white animate-mechanical-rotate" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">PORTLINKS INDIA</h3>
                  <p className="text-sm text-gray-300">AI Maritime Solutions</p>
                </div>
              </div>
              <p className="text-gray-300">
                Revolutionizing maritime supply chains with smart automation, real-time tracking and enterprise-grade logistics solutions.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Technology</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#career" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Port Links India. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );

  // Blog Section Component
  const BlogSection = () => (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Blog Hero Section */}
      <section ref={blogRef} className="relative pt-24 pb-16 bg-gradient-to-br from-brand-400 via-brand-500 to-cyber-500 overflow-hidden">
        <AnimatedNetworkCanvas density="low" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-electric-500/10 animate-neural-network pointer-events-none z-20"></div>
        <div className="absolute inset-0 bg-circuit-pattern opacity-5 pointer-events-none z-10"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 z-30">
          <div className={`text-center transition-all duration-1000 ${
            isBlogVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="inline-flex items-center bg-gradient-to-r from-brand-500/40 to-tech-500/40 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-brand-400/30 backdrop-blur-md shadow-lg shadow-brand-500/20">
              <BookOpen className="w-4 h-4 mr-2 animate-pulse" />
              Industry Insights & Updates
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Maritime <span className="text-cyan-300 font-extrabold">Innovation</span> Blog
            </h1>
            <p className="text-xl text-gray-100 mb-8 leading-relaxed drop-shadow-md font-medium max-w-3xl mx-auto">
              Stay updated with the latest trends, technologies, and insights in maritime logistics and port operations.
            </p>
            <Button
              onClick={() => { window.location.hash = ''; setCurrentSection('home'); }}
              size="lg"
              variant="outline"
              className="border-2 border-white text-white font-bold hover:bg-white/20 px-8 py-3 text-lg backdrop-blur-sm drop-shadow-lg"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card
                key={post.id}
                className={`bg-white border-gray-200 h-full hover-lift group cursor-pointer transition-all duration-500 ${
                  isBlogVisible ? `opacity-100 animate-fade-in-up animate-delay-${(index + 1) * 100}` : 'opacity-0'
                }`}
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <OptimizedImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 transition-transform duration-300 group-hover:scale-105"
                    width={800}
                    height={400}
                    placeholder={`https://via.placeholder.com/800x400/415AA9/ffffff?text=${encodeURIComponent(post.category)}`}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <CardHeader className="pb-4">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <User className="w-4 h-4 mr-1" />
                    {post.author}
                    <span className="mx-2">•</span>
                    <Calendar className="w-4 h-4 mr-1" />
                    {post.date}
                  </div>
                  <CardTitle className="text-lg font-semibold text-enterprise-800 transition-colors duration-300 group-hover:text-brand-700 line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-enterprise-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-brand-600 hover:text-brand-700 hover:bg-brand-50 group/btn"
                    >
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-br from-brand-50 to-cyber-50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 text-center">
          <div className={`transition-all duration-1000 ${
            isBlogVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <TrendingUp className="w-12 h-12 text-brand-500 mx-auto mb-6 animate-float" />
            <h2 className="text-3xl lg:text-4xl font-bold text-enterprise-900 mb-6">
              Stay Ahead of Maritime Innovation
            </h2>
            <p className="text-xl text-enterprise-600 mb-8">
              Subscribe to our newsletter for the latest insights, industry trends, and technology updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
              />
              <Button className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 hover-glow mt-1">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-enterprise-800 text-white py-12">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-brand-500 to-tech-500 rounded-lg animate-circuit-pulse">
                  <Bot className="h-6 w-6 text-white animate-mechanical-rotate" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">PORTLINKS INDIA</h3>
                  <p className="text-sm text-gray-300">AI Maritime Solutions</p>
                </div>
              </div>
              <p className="text-gray-300">
                Revolutionizing maritime supply chains with smart automation, real-time tracking and enterprise-grade logistics solutions.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Technology</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Port Links India. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );

  if (currentSection === 'blog') {
    return <BlogSection />;
  }

  if (currentSection === 'career') {
    return <CareerSection />;
  }

  return (
    <div className="min-h-screen bg-white">
      <SkipLink />
      <Header />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-20 sm:pt-24 pb-12 sm:pb-16 bg-gradient-to-br from-brand-400 via-brand-500 to-cyber-500 overflow-hidden">
        <Suspense fallback={<div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>}>
          <AnimatedNetworkCanvas />
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-electric-500/10 animate-neural-network pointer-events-none z-20"></div>
        <div className="absolute inset-0 bg-circuit-pattern opacity-5 pointer-events-none z-20"></div>
        <div className="relative max-w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 z-30 -mt-3 pb-[9px]">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start -mt-[14px] pb-[9px]">
            <div className={`col-span-1 lg:col-span-2 text-center lg:text-left transition-all duration-1000 pb-[9px] ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <div className="inline-flex items-center bg-gradient-to-r from-brand-500/40 to-tech-500/40 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6 border border-brand-400/30 backdrop-blur-md shadow-lg shadow-brand-500/20">
                <Bot className="w-3 h-3 sm:w-4 sm:h-4 mr-2 animate-mechanical-rotate" />
                Smart ERP & Logistics Tracking Platform
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight animate-quantum-flicker drop-shadow-lg">
                The Future Of <span className="text-cyan-300 font-extrabold drop-shadow-lg">Maritime</span> & Supply Chain With <span className="text-teal-300 font-extrabold drop-shadow-lg">Automation</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-100 mb-6 sm:mb-8 leading-relaxed drop-shadow-md font-medium px-2 sm:px-0">
                Portlinks India revolutionizes port operations with real-time tracking, AI-powered insights, and seamless automation.
                Built on Google's Firebase, our enterprise-grade solution delivers unified cargo, inventory and workflow management.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 sm:px-0">
                <Button
                  size="lg"
                  onClick={() => {
                    // Trigger the floating inquiry modal
                    if ((window as any).triggerInquiryModal) {
                      (window as any).triggerInquiryModal();
                    }
                  }}
                  className="bg-gradient-to-r from-brand-700 to-tech-700 hover:from-brand-800 hover:to-tech-800 text-white font-bold px-6 sm:px-8 py-3 text-base sm:text-lg w-full sm:w-auto"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    // Scroll to features section
                    const featuresSection = document.getElementById('features');
                    if (featuresSection) {
                      featuresSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="border-2 border-white text-white font-bold bg-white/30 hover:bg-white/40 px-6 sm:px-8 py-3 text-base sm:text-lg backdrop-blur-sm drop-shadow-lg w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className={`col-span-1 lg:col-span-3 relative transition-all duration-1000 mt-8 lg:mt-0 ${
              heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              {/* Main Container with Enhanced Design */}
              <div className="relative rounded-2xl lg:rounded-[2rem] overflow-hidden shadow-2xl backdrop-blur-lg border border-brand-400/20 min-h-[400px] sm:min-h-[500px] lg:min-h-[720px] h-full w-full -mt-1 pb-[50px]">
                {/* Background Image - Full Coverage */}
                <div className="absolute inset-0 -left-2">
                  {/* Dark Overlay for Better Text Readability */}
                  <div className="absolute inset-0 left-2 -top-px bg-gradient-to-br from-slate-900/80 via-brand-900/70 to-cyber-900/80"></div>
                </div>

                {/* Circuit Pattern Overlay */}
                <div className="absolute inset-0 bg-circuit-pattern opacity-15 z-10"></div>

                {/* Upload Options */}
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-50 flex gap-2">
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 z-30 h-[718px]">
                  <Suspense fallback={
                    <div className="h-full flex items-center justify-center text-white">
                      <div className="text-center">
                        <div className="w-12 h-12 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                        <p>Loading media uploader...</p>
                      </div>
                    </div>
                  }>
                    <MediaUpload
                      title="Showcase Your Maritime Operations"
                      description="Upload videos, photos, or GIFs to highlight your platform capabilities and port operations"
                      borderColor="white"
                      buttonColor="brand"
                      accentColor="electric"
                      onClear={() => setHasMedia(false)}
                      onMediaChange={setHasMedia}
                    />
                  </Suspense>
                </div>



                {/* Static Data Stream Lines */}
                <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-400/40 to-transparent z-35"></div>
                <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-electric-400/40 to-transparent z-35"></div>
              </div>

              {/* Static Orbs Around Container */}
              <div className="absolute -top-6 -left-6 w-8 h-8 bg-gradient-to-br from-brand-400 to-electric-400 rounded-full opacity-60 blur-sm"></div>
              <div className="absolute -bottom-6 -right-6 w-6 h-6 bg-gradient-to-br from-cyber-400 to-neon-400 rounded-full opacity-50 blur-sm"></div>
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-gradient-to-br from-electric-400 to-brand-400 rounded-full opacity-70 blur-sm"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" ref={featuresRef} className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="inline-flex items-center bg-tech-100 text-tech-700 text-sm font-medium px-4 py-2 rounded-full mb-6 hover:scale-105 transition-transform duration-300">
              <Zap className="w-4 h-4 mr-2 animate-pulse" />
              Core Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-enterprise-900 mb-4 sm:mb-6">
              Powerful Features for Modern Port Operations
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-enterprise-600 max-w-3xl mx-auto px-4 sm:px-0">
              PORTLINKS INDIA delivers comprehensive solutions for maritime supply chains with cutting-edge technology and enterprise-grade reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {coreFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                gradient={index % 3 === 0}
                delay={featuresVisible ? (index + 1) * 100 : 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance Section */}
      <section id="security" ref={securityRef} className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className={`transition-all duration-1000 ${
              securityVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="inline-flex items-center bg-brand-100 text-brand-700 text-sm font-medium px-4 py-2 rounded-full mb-6 hover:scale-105 transition-transform duration-300">
                <Lock className="w-4 h-4 mr-2 animate-pulse" />
                Data Security & Privacy
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-enterprise-900 mb-4 sm:mb-6">
                Enterprise-Grade Security & Offline Support
              </h2>
              <p className="text-base sm:text-lg text-enterprise-600 mb-6 sm:mb-8">
                PORTLINKS INDIA inherits Firebase's robust security model, providing Google-grade data protection and privacy by design.
                Built for enterprise compliance and high reliability.
              </p>
              
              <div className="space-y-4">
                {[
                  { title: "End-to-End Encryption", desc: "All network traffic encrypted with HTTPS/TLS, data encrypted at rest by default" },
                  { title: "Offline Persistence", desc: "Applications remain usable with intermittent connectivity, auto-sync when reconnected" },
                  { title: "Role-Based Access", desc: "Fine-grained permissions with customer-managed encryption keys for strict requirements" }
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 transition-all duration-700 ${
                      securityVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                    }`}
                    style={{ animationDelay: `${(index + 1) * 200}ms` }}
                  >
                    <CheckCircle className="w-6 h-6 text-tech-500 mt-0.5 flex-shrink-0 animate-pulse" />
                    <div>
                      <h4 className="font-semibold text-enterprise-800 hover:text-brand-700 transition-colors duration-300">{item.title}</h4>
                      <p className="text-enterprise-600 hover:text-enterprise-700 transition-colors duration-300">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className={`relative transition-all duration-1000 ${
              securityVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="bg-gradient-to-br from-brand-50 to-tech-50 rounded-2xl p-8 border border-gray-200 hover-lift">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {[
                    { icon: Shield, title: "99.9% Uptime", desc: "Google Cloud reliability", color: "brand" },
                    { icon: Globe, title: "Global CDN", desc: "Instant deployment", color: "tech" },
                    { icon: Lock, title: "SOC 2 Compliant", desc: "Enterprise security", color: "brand" },
                    { icon: Database, title: "Auto Backup", desc: "Never lose data", color: "tech" }
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`text-center group transition-all duration-500 opacity-0 animate-fade-in-up ${
                        securityVisible ? `animate-delay-${(index + 3) * 150}` : ''
                      }`}
                    >
                      <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                        <item.icon className={`h-8 w-8 text-${item.color}-600 transition-transform duration-300 group-hover:scale-110`} />
                      </div>
                      <h4 className="font-semibold text-enterprise-800 transition-colors duration-300 group-hover:text-brand-700">{item.title}</h4>
                      <p className="text-sm text-enterprise-600 transition-colors duration-300 group-hover:text-enterprise-700">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Map Section */}
      <section ref={mapRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>
        <div className="relative max-w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className={`transition-all duration-1000 ${
            mapVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <LazyWrapper className="min-h-[400px]">
              <GlobalPresenceMap />
            </LazyWrapper>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-10 left-10 w-2 h-2 bg-brand-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-10 right-20 w-3 h-3 bg-cyber-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-brand-500 rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-cyber-500 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Mirrored Cube Animation Section */}
      <section ref={cubeRef} className="py-20 pb-20 bg-gradient-to-br from-brand-50 to-cyber-50 relative overflow-hidden">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center justify-center min-h-[800px]">

            {/* Left Side - Vertical Stack of Cube Animations (Mirrored) */}
            <div className={`hidden lg:flex relative flex-col items-center justify-center min-h-[600px] space-y-16 w-full mx-auto transition-all duration-1000 ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`} style={{ transform: 'translateY(-20px)' }}>

              {/* Top Cube - Medium Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2.5]" style={{ animationDelay: '0s', animationDuration: '5s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-400/20 to-cyber-400/20 rounded-full animate-pulse blur-2xl scale-[2.5]"></div>
              </div>

              {/* Center Cube - Large Main Cube */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[4.5]" />

                {/* Enhanced Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-400/30 to-cyber-400/30 rounded-full animate-pulse blur-3xl scale-[4.5]"></div>

                {/* Rotating Tech Rings */}
                <div className="absolute scale-[5] translate-y-12" style={{ left: '664px', top: '2069px', right: '0px', bottom: '0px' }}>
                  <div className="absolute rounded-full border border-brand-400/30 animate-spin-slow" style={{ animationDuration: '12s', left: '1713px', top: '-431px', right: '48px', bottom: '48px' }}></div>
                </div>

                {/* Floating Bubbles */}
                <div className="absolute -top-16 -left-12 w-3 h-3 bg-brand-400/60 rounded-full animate-float opacity-70" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
                <div className="absolute -top-8 right-16 w-2 h-2 bg-cyber-400/60 rounded-full animate-float opacity-60" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
                <div className="absolute top-12 -right-20 w-4 h-4 bg-brand-500/50 rounded-full animate-float opacity-50" style={{ animationDelay: '2s', animationDuration: '6s' }}></div>
                <div className="absolute -bottom-12 -left-16 w-2.5 h-2.5 bg-cyber-500/60 rounded-full animate-float opacity-65" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}></div>
                <div className="absolute bottom-8 right-12 w-3.5 h-3.5 bg-brand-300/70 rounded-full animate-float opacity-55" style={{ animationDelay: '1.5s', animationDuration: '5.5s' }}></div>

                {/* Additional Smaller Bubbles */}
                <div className="absolute top-6 -left-8 w-1.5 h-1.5 bg-electric-400/80 rounded-full animate-ping opacity-40" style={{ animationDelay: '3s' }}></div>
                <div className="absolute -bottom-6 right-8 w-1 h-1 bg-neon-400/80 rounded-full animate-ping opacity-50" style={{ animationDelay: '4s' }}></div>
                <div className="absolute top-20 right-4 w-2 h-2 bg-tech-400/70 rounded-full animate-ping opacity-45" style={{ animationDelay: '2.5s' }}></div>
              </div>

              {/* Bottom Cube - Small Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2]" style={{ animationDelay: '2s', animationDuration: '6s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-cyber-400/20 to-brand-400/20 rounded-full animate-pulse blur-xl scale-[2]"></div>
              </div>

              {/* Connecting Lines Between Cubes */}
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-brand-300/30 to-transparent transform -translate-x-1/2"></div>
              <div className="absolute top-1/4 bottom-3/4 left-1/2 w-px bg-gradient-to-b from-brand-400/50 to-transparent transform -translate-x-1/2 animate-pulse"></div>
              <div className="absolute top-3/4 bottom-1/4 left-1/2 w-px bg-gradient-to-t from-cyber-400/50 to-transparent transform -translate-x-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Right Side - Media Upload Section (Mirrored) */}
            <div className={`transition-all duration-1000 ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`} style={{ marginTop: "98px" }}>
              <MediaUpload
                title="Additional Media Content"
                description="Upload more video or image content to enhance your platform showcase"
                borderColor="cyber"
                buttonColor="cyber"
                accentColor="cyber"
              />
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-10 right-10 w-2 h-2 bg-cyber-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-10 left-20 w-3 h-3 bg-brand-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-cyber-500 rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-brand-500 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Third Cube Animation Section - Unmirrored */}
      <section ref={cubeRef} className="py-20 pb-20 bg-gradient-to-br from-brand-50 to-cyber-50 relative overflow-hidden">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center justify-center min-h-[800px]">

            {/* Left Side - Media Upload Section */}
            <div className={`transition-all duration-1000 ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`} style={{ marginTop: "98px" }}>
              <MediaUpload
                title="Enhanced Media Gallery"
                description="Create a comprehensive media gallery to demonstrate your platform's full capabilities"
                borderColor="electric"
                buttonColor="cyber"
                accentColor="electric"
              />
            </div>

            {/* Right Side - Vertical Stack of Cube Animations */}
            <div className={`hidden lg:flex relative flex-col items-center justify-center min-h-[600px] space-y-16 w-full mx-auto transition-all duration-1000 ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`} style={{ transform: 'translateY(-20px)' }}>

              {/* Top Cube - Medium Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2.5]" style={{ animationDelay: '0s', animationDuration: '5s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-electric-400/20 to-neon-400/20 rounded-full animate-pulse blur-2xl scale-[2.5]"></div>
              </div>

              {/* Center Cube - Large Main Cube */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[4.5]" />

                {/* Enhanced Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-electric-400/30 to-neon-400/30 rounded-full animate-pulse blur-3xl scale-[4.5]"></div>

                {/* Rotating Tech Rings */}
                <div className="absolute scale-[5] translate-y-12" style={{ left: '664px', top: '2069px', right: '0px', bottom: '0px' }}>
                  <div className="absolute rounded-full border border-electric-400/30 animate-spin-slow" style={{ animationDuration: '12s', left: '1713px', top: '-431px', right: '48px', bottom: '48px' }}></div>
                </div>

                {/* Floating Bubbles */}
                <div className="absolute -top-16 -left-12 w-3 h-3 bg-electric-400/60 rounded-full animate-float opacity-70" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
                <div className="absolute -top-8 right-16 w-2 h-2 bg-neon-400/60 rounded-full animate-float opacity-60" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
                <div className="absolute top-12 -right-20 w-4 h-4 bg-electric-500/50 rounded-full animate-float opacity-50" style={{ animationDelay: '2s', animationDuration: '6s' }}></div>
                <div className="absolute -bottom-12 -left-16 w-2.5 h-2.5 bg-neon-500/60 rounded-full animate-float opacity-65" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}></div>
                <div className="absolute bottom-8 right-12 w-3.5 h-3.5 bg-electric-300/70 rounded-full animate-float opacity-55" style={{ animationDelay: '1.5s', animationDuration: '5.5s' }}></div>

                {/* Additional Smaller Bubbles */}
                <div className="absolute top-6 -left-8 w-1.5 h-1.5 bg-neon-400/80 rounded-full animate-ping opacity-40" style={{ animationDelay: '3s' }}></div>
                <div className="absolute -bottom-6 right-8 w-1 h-1 bg-electric-400/80 rounded-full animate-ping opacity-50" style={{ animationDelay: '4s' }}></div>
                <div className="absolute top-20 right-4 w-2 h-2 bg-neon-400/70 rounded-full animate-ping opacity-45" style={{ animationDelay: '2.5s' }}></div>
              </div>

              {/* Bottom Cube - Small Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2]" style={{ animationDelay: '2s', animationDuration: '6s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-neon-400/20 to-electric-400/20 rounded-full animate-pulse blur-xl scale-[2]"></div>
              </div>

              {/* Connecting Lines Between Cubes */}
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-electric-300/30 to-transparent transform -translate-x-1/2"></div>
              <div className="absolute top-1/4 bottom-3/4 left-1/2 w-px bg-gradient-to-b from-electric-400/50 to-transparent transform -translate-x-1/2 animate-pulse"></div>
              <div className="absolute top-3/4 bottom-1/4 left-1/2 w-px bg-gradient-to-t from-neon-400/50 to-transparent transform -translate-x-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-10 left-10 w-2 h-2 bg-electric-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-10 right-20 w-3 h-3 bg-neon-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-electric-500 rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-neon-500 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Fourth Cube Animation Section - Mirrored Duplicate */}
      <section ref={cubeRef} className="py-20 pb-20 bg-gradient-to-br from-cyber-50 to-brand-50 relative overflow-hidden">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center justify-center min-h-[800px]">

            {/* Right Side - Vertical Stack of Cube Animations (Mirrored) */}
            <div className={`hidden lg:flex relative flex-col items-center justify-center min-h-[600px] space-y-16 w-full mx-auto transition-all duration-1000 scale-x-[-1] ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`} style={{ transform: 'translateY(-20px) scaleX(-1)' }}>

              {/* Top Cube - Medium Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2.5]" style={{ animationDelay: '0s', animationDuration: '5s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-electric-400/20 to-neon-400/20 rounded-full animate-pulse blur-2xl scale-[2.5]"></div>
              </div>

              {/* Center Cube - Large Main Cube */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[4.5]" />

                {/* Enhanced Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-electric-400/30 to-neon-400/30 rounded-full animate-pulse blur-3xl scale-[4.5]"></div>

                {/* Rotating Tech Rings */}
                <div className="absolute scale-[5] translate-y-12" style={{ left: '664px', top: '2069px', right: '0px', bottom: '0px' }}>
                  <div className="absolute rounded-full border border-electric-400/30 animate-spin-slow" style={{ animationDuration: '12s', left: '1713px', top: '-431px', right: '48px', bottom: '48px' }}></div>
                </div>

                {/* Floating Bubbles */}
                <div className="absolute -top-16 -left-12 w-3 h-3 bg-electric-400/60 rounded-full animate-float opacity-70" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
                <div className="absolute -top-8 right-16 w-2 h-2 bg-neon-400/60 rounded-full animate-float opacity-60" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
                <div className="absolute top-12 -right-20 w-4 h-4 bg-electric-500/50 rounded-full animate-float opacity-50" style={{ animationDelay: '2s', animationDuration: '6s' }}></div>
                <div className="absolute -bottom-12 -left-16 w-2.5 h-2.5 bg-neon-500/60 rounded-full animate-float opacity-65" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}></div>
                <div className="absolute bottom-8 right-12 w-3.5 h-3.5 bg-electric-300/70 rounded-full animate-float opacity-55" style={{ animationDelay: '1.5s', animationDuration: '5.5s' }}></div>

                {/* Additional Smaller Bubbles */}
                <div className="absolute top-6 -left-8 w-1.5 h-1.5 bg-neon-400/80 rounded-full animate-ping opacity-40" style={{ animationDelay: '3s' }}></div>
                <div className="absolute -bottom-6 right-8 w-1 h-1 bg-electric-400/80 rounded-full animate-ping opacity-50" style={{ animationDelay: '4s' }}></div>
                <div className="absolute top-20 right-4 w-2 h-2 bg-neon-400/70 rounded-full animate-ping opacity-45" style={{ animationDelay: '2.5s' }}></div>
              </div>

              {/* Bottom Cube - Small Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2]" style={{ animationDelay: '2s', animationDuration: '6s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-neon-400/20 to-electric-400/20 rounded-full animate-pulse blur-xl scale-[2]"></div>
              </div>

              {/* Connecting Lines Between Cubes */}
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-electric-300/30 to-transparent transform -translate-x-1/2"></div>
              <div className="absolute top-1/4 bottom-3/4 left-1/2 w-px bg-gradient-to-b from-electric-400/50 to-transparent transform -translate-x-1/2 animate-pulse"></div>
              <div className="absolute top-3/4 bottom-1/4 left-1/2 w-px bg-gradient-to-t from-neon-400/50 to-transparent transform -translate-x-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Left Side - Media Upload Section (Mirrored) */}
            <div className={`transition-all duration-1000 ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`} style={{ marginTop: "98px" }}>
              <MediaUpload
                title="Advanced Content Manager"
                description="Experience next-generation content management with enhanced multimedia capabilities"
                borderColor="neon"
                buttonColor="electric"
                accentColor="neon"
              />
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-10 right-10 w-2 h-2 bg-electric-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-10 left-20 w-3 h-3 bg-neon-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-electric-500 rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-neon-500 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Fifth Cube Animation Section - Unmirrored Duplicate */}
      <section ref={cubeRef} className="py-20 pb-20 bg-gradient-to-br from-brand-50 to-cyber-50 relative overflow-hidden">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center justify-center min-h-[800px]">

            {/* Left Side - Media Upload Section */}
            <div className={`transition-all duration-1000 ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`} style={{ marginTop: "98px" }}>
              <MediaUpload
                title="Ultimate Media Platform"
                description="Showcase the pinnacle of digital content management and multimedia processing"
                borderColor="tech"
                buttonColor="brand"
                accentColor="tech"
              />
            </div>

            {/* Right Side - Vertical Stack of Cube Animations */}
            <div className={`hidden lg:flex relative flex-col items-center justify-center min-h-[600px] space-y-16 w-full mx-auto transition-all duration-1000 ${
              cubeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`} style={{ transform: 'translateY(-20px)' }}>

              {/* Top Cube - Medium Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2.5]" style={{ animationDelay: '0s', animationDuration: '5s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-400/20 to-tech-400/20 rounded-full animate-pulse blur-2xl scale-[2.5]"></div>
              </div>

              {/* Center Cube - Large Main Cube */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[4.5]" />

                {/* Enhanced Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-400/30 to-tech-400/30 rounded-full animate-pulse blur-3xl scale-[4.5]"></div>

                {/* Rotating Tech Rings */}
                <div className="absolute scale-[5] translate-y-12" style={{ left: '664px', top: '2069px', right: '0px', bottom: '0px' }}>
                  <div className="absolute rounded-full border border-brand-400/30 animate-spin-slow" style={{ animationDuration: '12s', left: '1713px', top: '-431px', right: '48px', bottom: '48px' }}></div>
                </div>

                {/* Floating Bubbles */}
                <div className="absolute -top-16 -left-12 w-3 h-3 bg-brand-400/60 rounded-full animate-float opacity-70" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
                <div className="absolute -top-8 right-16 w-2 h-2 bg-tech-400/60 rounded-full animate-float opacity-60" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
                <div className="absolute top-12 -right-20 w-4 h-4 bg-brand-500/50 rounded-full animate-float opacity-50" style={{ animationDelay: '2s', animationDuration: '6s' }}></div>
                <div className="absolute -bottom-12 -left-16 w-2.5 h-2.5 bg-tech-500/60 rounded-full animate-float opacity-65" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}></div>
                <div className="absolute bottom-8 right-12 w-3.5 h-3.5 bg-brand-300/70 rounded-full animate-float opacity-55" style={{ animationDelay: '1.5s', animationDuration: '5.5s' }}></div>

                {/* Additional Smaller Bubbles */}
                <div className="absolute top-6 -left-8 w-1.5 h-1.5 bg-tech-400/80 rounded-full animate-ping opacity-40" style={{ animationDelay: '3s' }}></div>
                <div className="absolute -bottom-6 right-8 w-1 h-1 bg-brand-400/80 rounded-full animate-ping opacity-50" style={{ animationDelay: '4s' }}></div>
                <div className="absolute top-20 right-4 w-2 h-2 bg-tech-400/70 rounded-full animate-ping opacity-45" style={{ animationDelay: '2.5s' }}></div>
              </div>

              {/* Bottom Cube - Small Size */}
              <div className="relative flex items-center justify-center">
                <CubeAnimation size="lg" className="animate-float scale-[2]" style={{ animationDelay: '2s', animationDuration: '6s' }} />
                <div className="absolute inset-0 bg-gradient-to-r from-tech-400/20 to-brand-400/20 rounded-full animate-pulse blur-xl scale-[2]"></div>
              </div>

              {/* Connecting Lines Between Cubes */}
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-brand-300/30 to-transparent transform -translate-x-1/2"></div>
              <div className="absolute top-1/4 bottom-3/4 left-1/2 w-px bg-gradient-to-b from-brand-400/50 to-transparent transform -translate-x-1/2 animate-pulse"></div>
              <div className="absolute top-3/4 bottom-1/4 left-1/2 w-px bg-gradient-to-t from-tech-400/50 to-transparent transform -translate-x-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-10 left-10 w-2 h-2 bg-brand-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-10 right-20 w-3 h-3 bg-tech-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-brand-500 rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-tech-500 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* About Us Section */}
      <section id="about" ref={aboutRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-enterprise-50 via-white to-brand-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className={`text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-enterprise-800 mb-4 sm:mb-6 transition-all duration-1000 ${
              aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              About <span className="text-brand-500">PORTLINKS INDIA</span>
            </h2>
            <div className={`w-24 h-1 bg-gradient-to-r from-brand-500 to-cyber-600 mx-auto rounded-full mb-8 transition-all duration-1000 ${
              aboutVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`} style={{ animationDelay: '0.2s' }}></div>
            <p className={`text-base sm:text-lg lg:text-xl text-enterprise-600 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 px-4 sm:px-0 ${
              aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ animationDelay: '0.3s' }}>
              Revolutionizing maritime operations through cutting-edge AI technology and comprehensive digital solutions
            </p>
          </div>

          {/* Story & Mission Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 mb-12 sm:mb-16 lg:mb-20">
            {/* Our Story */}
            <div className={`transition-all duration-1000 ${
              aboutVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`} style={{ animationDelay: '0.4s' }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover-lift">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-brand-500 to-cyber-600 rounded-xl flex items-center justify-center mr-4">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-enterprise-800">Our Story</h3>
                </div>
                <p className="text-enterprise-600 leading-relaxed mb-4">
                  Founded with a vision to transform India's maritime infrastructure, PORTLINKS INDIA emerged from the need to modernize port operations through intelligent automation and data-driven insights.
                </p>
                <p className="text-enterprise-600 leading-relaxed mb-4">
                  We recognized that traditional port management systems were struggling to keep pace with the demands of modern global trade, leading to inefficiencies and missed opportunities.
                </p>
                <p className="text-enterprise-600 leading-relaxed">
                  Our team of maritime experts, software engineers, and AI specialists came together to create a comprehensive solution that bridges the gap between traditional operations and future possibilities.
                </p>
              </div>
            </div>

            {/* Our Mission */}
            <div className={`transition-all duration-1000 ${
              aboutVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`} style={{ animationDelay: '0.6s' }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover-lift">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-electric-500 to-neon-600 rounded-xl flex items-center justify-center mr-4">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-enterprise-800">Our Mission</h3>
                </div>
                <p className="text-enterprise-600 leading-relaxed mb-4">
                  To empower India's maritime industry with intelligent, scalable, and user-friendly digital solutions that enhance operational efficiency while reducing environmental impact.
                </p>
                <p className="text-enterprise-600 leading-relaxed mb-4">
                  We strive to make advanced technology accessible to ports of all sizes, from major commercial harbors to specialized terminals, ensuring that digital transformation benefits the entire maritime ecosystem.
                </p>
                <p className="text-enterprise-600 leading-relaxed">
                  Our commitment extends beyond technology �� we're building partnerships that drive sustainable growth in India's maritime sector.
                </p>
              </div>
            </div>
          </div>

          {/* Values & Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {/* Values */}
            <div className={`col-span-1 md:col-span-2 transition-all duration-1000 ${
              aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ animationDelay: '0.8s' }}>
              <div className="bg-gradient-to-br from-brand-500 via-brand-600 to-cyber-600 rounded-2xl p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-circuit-pattern opacity-10"></div>
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <Heart className="w-8 h-8 mr-3" />
                    <h3 className="text-2xl font-bold">Our Core Values</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Shield className="w-4 h-4 mr-2" />
                        Innovation Excellence
                      </h4>
                      <p className="text-sm opacity-90">Continuously pushing boundaries with cutting-edge AI and automation technologies.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        Client Partnership
                      </h4>
                      <p className="text-sm opacity-90">Building long-term relationships through transparent communication and reliable support.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Globe className="w-4 h-4 mr-2" />
                        Sustainable Growth
                      </h4>
                      <p className="text-sm opacity-90">Developing solutions that promote environmental responsibility and economic efficiency.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Zap className="w-4 h-4 mr-2" />
                        Operational Excellence
                      </h4>
                      <p className="text-sm opacity-90">Delivering reliable, scalable, and user-friendly solutions that exceed expectations.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Achievements */}
            <div className={`transition-all duration-1000 ${
              aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ animationDelay: '1s' }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover-lift">
                <div className="flex items-center mb-6">
                  <Award className="w-8 h-8 text-brand-500 mr-3" />
                  <h3 className="text-xl font-bold text-enterprise-800">Key Achievements</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-brand-500 rounded-full mr-3 animate-pulse"></div>
                    <span className="text-sm text-enterprise-600">50+ Successful Deployments</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-cyber-500 rounded-full mr-3 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <span className="text-sm text-enterprise-600">99.9% System Uptime</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-electric-500 rounded-full mr-3 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    <span className="text-sm text-enterprise-600">40% Efficiency Improvement</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-neon-500 rounded-full mr-3 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                    <span className="text-sm text-enterprise-600">24/7 Expert Support</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-tech-500 rounded-full mr-3 animate-pulse" style={{ animationDelay: '0.8s' }}></div>
                    <span className="text-sm text-enterprise-600">ISO 27001 Certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Team & Leadership */}
          <div className={`text-center transition-all duration-1000 ${
            aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`} style={{ animationDelay: '1.2s' }}>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center justify-center mb-6">
                <Users2 className="w-8 h-8 text-brand-500 mr-3" />
                <h3 className="text-2xl font-bold text-enterprise-800">Expert Leadership Team</h3>
              </div>
              <p className="text-enterprise-600 leading-relaxed max-w-4xl mx-auto mb-8">
                Our diverse team combines decades of maritime industry experience with cutting-edge technology expertise.
                Led by industry veterans and innovation pioneers, we bring together the perfect blend of domain knowledge and technical excellence.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="p-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-brand-500 to-cyber-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-enterprise-800">25+ Years</h4>
                  <p className="text-sm text-enterprise-600">Maritime Industry Experience</p>
                </div>
                <div className="p-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-electric-500 to-neon-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-enterprise-800">AI Specialists</h4>
                  <p className="text-sm text-enterprise-600">Machine Learning & Automation</p>
                </div>
                <div className="p-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-tech-500 to-enterprise-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-enterprise-800">Growth Focus</h4>
                  <p className="text-sm text-enterprise-600">Scalable Solution Architecture</p>
                </div>
              </div>
            </div>
          </div>

          {/* Future Vision */}
          <div className={`text-center mt-16 transition-all duration-1000 ${
            aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`} style={{ animationDelay: '1.4s' }}>
            <div className="bg-gradient-to-r from-brand-500/10 via-cyber-500/10 to-electric-500/10 rounded-2xl p-8 border border-brand-200">
              <h3 className="text-2xl font-bold text-enterprise-800 mb-4">Vision for Tomorrow</h3>
              <p className="text-lg text-enterprise-600 max-w-3xl mx-auto leading-relaxed">
                We envision a future where every port in India operates with the efficiency and intelligence of tomorrow's technology,
                contributing to a stronger, more connected global supply chain while maintaining environmental stewardship.
              </p>
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-brand-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-20 right-20 w-2 h-2 bg-cyber-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-electric-500 rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-tech-500 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Growth Milestones Timeline Section */}
      <section ref={milestonesRef} className="py-20 bg-white" id="milestones">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            milestonesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="inline-flex items-center bg-brand-100 text-brand-700 text-sm font-medium px-4 py-2 rounded-full mb-6 hover:scale-105 transition-transform duration-300">
              <Calendar className="w-4 h-4 mr-2 animate-pulse" />
              Our Journey
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-enterprise-900 mb-6">
              Growth Milestones
            </h2>
            <p className="text-lg sm:text-xl text-enterprise-600 max-w-3xl mx-auto">
              Track our journey of innovation, expansion, and industry leadership
            </p>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <div
                  key={index}
                  className={`flex gap-6 transition-all duration-500 ${
                    milestonesVisible ? `opacity-100 animate-fade-in-up animate-delay-${(index + 1) * 100}` : 'opacity-0'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      milestone.status === 'completed'
                        ? 'bg-green-100'
                        : 'bg-blue-100'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        milestone.status === 'completed'
                          ? 'text-green-600'
                          : 'text-blue-600'
                      }`} />
                    </div>
                    {index < milestones.length - 1 && (
                      <div className={`w-1 h-16 ${
                        milestone.status === 'completed'
                          ? 'bg-green-200'
                          : 'bg-blue-200'
                      }`}></div>
                    )}
                  </div>

                  <div className="pb-8">
                    <div className="flex items-center gap-4 mb-2">
                      <span className={`text-sm font-bold px-3 py-1 rounded-full ${getStatusColor(milestone.status)}`}>
                        {milestone.status === 'completed' ? 'Completed' : 'Upcoming'}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {milestone.date}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-enterprise-800 mb-2">{milestone.title}</h3>
                    <p className="text-enterprise-600">{milestone.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners & Certifications Section */}
      <section id="partners" ref={partnersRef} className="py-16 sm:py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className={`inline-flex items-center bg-brand-100 text-brand-700 text-sm font-medium px-4 py-2 rounded-full mb-6 hover:scale-105 transition-transform duration-300 transition-all ${
              partnersVisible ? 'opacity-100' : 'opacity-0'
            }`}>
              <Award className="w-4 h-4 mr-2 animate-pulse" />
              Partners & Certifications
            </div>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-enterprise-900 mb-4 sm:mb-6 transition-all duration-1000 ${
              partnersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              Trusted By Industry Leaders
            </h2>
            <p className={`text-base sm:text-lg lg:text-xl text-enterprise-600 max-w-3xl mx-auto transition-all duration-1000 px-4 sm:px-0 ${
              partnersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ animationDelay: '0.2s' }}>
              PORTLINKS INDIA is recognized and certified by leading government bodies and industry partners, ensuring compliance, credibility, and innovation.
            </p>
          </div>

          {/* Partners & Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Startup India */}
            <div className={`transition-all duration-1000 ${
              partnersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ animationDelay: '0.3s' }}>
              <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 hover:border-brand-300 transition-all duration-300 hover-lift group h-full flex flex-col items-center text-center shadow-sm hover:shadow-lg">
                <div className="w-56 h-56 mb-6 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                  <OptimizedImage
                    src="https://cdn.builder.io/api/v1/image/assets%2F0e241f8c5a2b4663bd6cee47a600e50e%2F7bcf4d8971b94a3691274c7853497f81?format=webp&width=800"
                    alt="Startup India Logo"
                    width={224}
                    height={224}
                    className="max-w-full max-h-full"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-enterprise-800 mb-2">Startup India</h3>
                <p className="text-sm text-brand-600 font-semibold mb-4">Certification</p>
                <p className="text-enterprise-600 text-sm leading-relaxed flex-1">
                  Recognized as an approved startup by the Government of India's Startup India program, demonstrating innovation and growth potential in maritime technology.
                </p>
                <div className="mt-6 w-full pt-4 border-t border-gray-200">
                  <span className="inline-block bg-brand-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Official Certification</span>
                </div>
              </div>
            </div>

            {/* MEITY */}
            <div className={`transition-all duration-1000 ${
              partnersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ animationDelay: '0.4s' }}>
              <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 hover:border-cyber-300 transition-all duration-300 hover-lift group h-full flex flex-col items-center text-center shadow-sm hover:shadow-lg">
                <div className="w-56 h-56 mb-6 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                  <OptimizedImage
                    src="https://cdn.builder.io/api/v1/image/assets%2F0e241f8c5a2b4663bd6cee47a600e50e%2Fc37c890711614660b6dfe5640268d44d?format=webp&width=800"
                    alt="MEITY Logo"
                    width={224}
                    height={224}
                    className="max-w-full max-h-full"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-enterprise-800 mb-2">MEITY</h3>
                <p className="text-sm text-cyber-600 font-semibold mb-4">Certification</p>
                <p className="text-enterprise-600 text-sm leading-relaxed flex-1">
                  Approved under Ministry of Electronics and Information Technology (MEITY) standards, ensuring compliance with national IT and digital governance frameworks for critical infrastructure.
                </p>
                <div className="mt-6 w-full pt-4 border-t border-gray-200">
                  <span className="inline-block bg-cyber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Government Approved</span>
                </div>
              </div>
            </div>

            {/* Knox */}
            <div className={`transition-all duration-1000 ${
              partnersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ animationDelay: '0.5s' }}>
              <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 hover:border-electric-300 transition-all duration-300 hover-lift group h-full flex flex-col items-center text-center shadow-sm hover:shadow-lg">
                <div className="w-28 h-28 mb-6 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                  <OptimizedImage
                    src="https://cdn.builder.io/api/v1/image/assets%2F0e241f8c5a2b4663bd6cee47a600e50e%2F78516e66c7d5444e8580965adc405120?format=webp&width=800"
                    alt="Knox Logo"
                    width={112}
                    height={112}
                    className="max-w-full max-h-full"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-enterprise-800 mb-2">Knox</h3>
                <p className="text-sm text-electric-600 font-semibold mb-4">Partner</p>
                <p className="text-enterprise-600 text-sm leading-relaxed flex-1">
                  Strategic partnership with Knox for enterprise-grade security solutions, providing advanced cybersecurity measures and data protection protocols for maritime operations.
                </p>
                <div className="mt-6 w-full pt-4 border-t border-gray-200">
                  <span className="inline-block bg-electric-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Strategic Partner</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className={`mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 transition-all duration-1000 ${
            partnersVisible ? 'opacity-100' : 'opacity-0'
          }`} style={{ animationDelay: '0.6s' }}>
            {[
              { label: "Government Approvals", value: "2+" },
              { label: "Strategic Partners", value: "5+" },
              { label: "Compliance Standards", value: "10+" },
              { label: "Industry Awards", value: "6+" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 sm:p-6 bg-gradient-to-br from-brand-50 to-cyber-50 rounded-xl hover:shadow-lg transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-bold text-brand-600 mb-2">{stat.value}</div>
                <p className="text-xs sm:text-sm text-enterprise-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-10 right-10 w-2 h-2 bg-brand-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-10 left-20 w-3 h-3 bg-cyber-400 rounded-full animate-pulse opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-electric-500 rounded-full animate-ping opacity-50"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-neon-500 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="py-20 hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 animate-gradient"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-3xl lg:text-4xl font-bold mb-6 transition-all duration-1000 ${
            contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Ready to Transform Your Port Operations?
          </h2>
          <p className={`text-xl mb-12 opacity-90 max-w-3xl mx-auto transition-all duration-1000 ${
            contactVisible ? 'opacity-90 translate-y-0' : 'opacity-0 translate-y-10'
          }`} style={{ animationDelay: '0.2s' }}>
            PORTLINKS INDIA represents Port Links India's vision for a smarter, connected logistics ecosystem.
            Let's discuss how we can streamline your operations or customize PORTLINKS INDIA for your needs.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Mail, title: "Email Us", info: "info@portlinksindia.com" },
              { icon: Phone, title: "Call Us", info: "+91 (0) 123 456 7890" },
              { icon: MapPin, title: "Visit Us", info: "Port Links India HQ" }
            ].map((contact, index) => (
              <div
                key={index}
                className={`text-center group transition-all duration-700 ${
                  contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${(index + 2) * 200}ms` }}
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30 animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
                  <contact.icon className="h-8 w-8 text-white transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h4 className="font-semibold mb-2 transition-colors duration-300 group-hover:text-gray-100">{contact.title}</h4>
                <p className="opacity-90 transition-opacity duration-300 group-hover:opacity-100">{contact.info}</p>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-100 translate-y-0">
            <Button size="lg" className="bg-white text-brand-600 hover:bg-gray-100 px-8 py-3 text-lg">
              Schedule Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" className="bg-white/40 border border-white text-white hover:bg-white/50 px-8 py-3 text-lg font-semibold">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-enterprise-800 text-white py-12">
        <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-brand-500 to-tech-500 rounded-lg animate-circuit-pulse">
                  <Bot className="h-6 w-6 text-white animate-mechanical-rotate" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">PORTLINKS INDIA</h3>
                  <p className="text-sm text-gray-300">AI Maritime Solutions</p>
                </div>
              </div>
              <p className="text-gray-300">
                Revolutionizing maritime supply chains with smart automation, real-time tracking and enterprise-grade logistics solutions.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Technology</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Port Links India. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
