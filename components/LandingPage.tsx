import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  TrendingUp,
  Shield,
  Zap,
  Play,
  Briefcase,
  Laptop,
  Navigation,
  Building,
  Heart,
  Globe,
  Award,
  Clock,
  DollarSign,
  Search,
  MessageSquare,
  Phone,
  Mail,
  Twitter,
  Linkedin,
  Github,
  BookOpen,
  Sparkles,
  Quote,
  Hammer,
  Activity,
  Brain,
  MapPin,
  Smartphone,
  Lightbulb,
  GraduationCap,
  Code,
  ShieldCheck,
  Crown,
  BarChart3,
  Target,
  Gauge,
  CheckCircle2,
  ChevronDown,
  Bot,
  ExternalLink,
} from "lucide-react";
import { ScrollAnimatedSection, StaggeredList } from "./ScrollAnimatedSection";
import {
  HERO_STATS,
  FEATURES,
  TESTIMONIALS,
  FOOTER_LINKS,
  COMPANIES,
  DEMO_CARD,
  AI_FEATURES,
  FAQS,
} from "./landing/constants";
import { UniversalNavBar } from "./shared/UniversalNavBar";

interface LandingPageProps {
  onNavigate: (page: string) => void;
  onGetStarted: () => void;
  onSignIn: () => void;
}

const iconMap = {
  Briefcase,
  Laptop,
  Navigation,
  Building,
  Hammer,
  BookOpen,
  Globe,
  MapPin,
  Brain,
  Code,
  GraduationCap,
  Lightbulb,
  Clock,
  Zap,
  Users,
  TrendingUp,
  Smartphone,
  BarChart3,
  Target,
  Gauge,
  MessageSquare,
  Shield,
};

export function LandingPage({
  onNavigate,
  onGetStarted,
  onSignIn,
}: LandingPageProps) {
  const handleGetStarted = () => {
    onGetStarted();
  };

  const [email, setEmail] = useState("");

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <UniversalNavBar
        currentPage="landing"
        onNavigate={onNavigate}
        onGetStarted={onGetStarted}
        onSignIn={onSignIn}
      />

      {/* Hero Section - Fixed responsive text and container */}
      <ScrollAnimatedSection animation="fadeUp">
        <div className="bg-purple-100">
          <section className="h-screen relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50/50 via-background to-purple-50/30 flex items-center">
            <div className="max-w-7xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-6 sm:mb-8"
              >
                {/* New Animated thingy*/}
                <div className="mb-8 relative w-full">
                  {/* Row 1: Centered button */}
                  <div className="flex justify-center mb-2">
                    <div className="text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-primary hover:bg-primary/80 inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200/60 rounded-full shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110 cursor-pointer group relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 "></div>

                      <div className="relative flex items-center gap-3">
                        {/* Bot Icon */}
                        <div className="relative">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-bot w-5 h-5 text-blue-600 group-hover:animate-bounce"
                          >
                            <path d="M12 8V4H8"></path>
                            <rect
                              width="16"
                              height="12"
                              x="4"
                              y="8"
                              rx="2"
                            ></rect>
                            <path d="M2 14h2"></path>
                            <path d="M20 14h2"></path>
                            <path d="M15 13v2"></path>
                            <path d="M9 13v2"></path>
                          </svg>
                          <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        </div>

                        {/* Button text with underline */}
                        <span className="font-medium relative">
                          Revolutionary AI Career Platform
                          <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-500"></div>
                        </span>

                        {/* Sparkles Icon */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-sparkles w-4 h-4 text-purple-600 group-hover:rotate-180 transition-transform duration-700"
                        >
                          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
                          <path d="M5 3v4"></path>
                          <path d="M19 17v4"></path>
                          <path d="M3 5h4"></path>
                          <path d="M17 19h4"></path>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Bottom-right "AI Processing..." text */}
                  <div className="flex justify-end">
                    <div className="flex items-center space-x-1 opacity-30">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <div
                        className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                      <span className="text-lg text-muted-foreground ml-2 px-5">
                        AI Processing...
                      </span>
                    </div>
                  </div>
                </div>

                {/* End */}

                {/* Fixed responsive heading with proper text sizing and container constraints */}
                <div className="mb-10 relative">
                  {/* Hero Heading */}
                  <h1 className="text-7xl sm:text-6xl lg:text-7xl xl:text-5xl leading-[0.95] mb-9 relative space-y-6">
                    {/* First line */}
                    <span className="block mb-2 text-foreground relative group">
                      <span className="relative z-10">Strot —</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                    </span>

                    {/* Second line */}
                    <span className="block mb-2 text-foreground relative group">
                      <span className="relative z-10">Evolving Talent</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                    </span>

                    {/* Third line */}
                    <span className="block text-blue-600 relative group">
                      <span className="relative z-10">and Work Through AI</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                    </span>
                  </h1>

                  {/* Subheading / description */}
                  <div className="mx-auto">
                    <p className="text-xl sm:text-2xl lg:text-1xl text-muted-foreground leading-relaxed mb-8 relative">
                      The world's most{" "}
                      <span className="text-blue-600 font-medium relative group">
                        <span className="relative z-10">
                          intelligent platform
                        </span>
                        <svg
                          className="absolute -bottom-1 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          viewBox="0 0 200 4"
                          fill="none"
                        >
                          <path
                            d="M0 2C50 0, 150 4, 200 2"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-blue-400"
                          >
                            <animate
                              attributeName="stroke-dasharray"
                              values="0,200;100,100;200,0"
                              dur="2s"
                              repeatCount="indefinite"
                            />
                          </path>
                        </svg>
                      </span>{" "}
                      combining AI-powered career matching, adaptive
                      microlearning, and infinite opportunities across
                      full-time, freelance, and local work.
                    </p>

                    {/* Feature / stats grid */}
                    <div className="max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                      {/* Feature 1 */}
                      <div className="flex items-center gap-2 text-lg font-medium text-foreground group">
                        <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-target w-6 h-6 text-green-600"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <circle cx="12" cy="12" r="6"></circle>
                            <circle cx="12" cy="12" r="2"></circle>
                          </svg>
                        </div>
                        <span className="hidden sm:inline relative">
                          99.8% Match Accuracy
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded"></div>
                        </span>
                        <span className="sm:hidden">99.8%</span>
                      </div>

                      {/* Feature 2 */}
                      <div className="flex items-center gap-2 text-lg font-semibold text-foreground group">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-timer w-6 h-6 text-blue-600"
                          >
                            <line x1="10" x2="14" y1="2" y2="2"></line>
                            <line x1="12" x2="15" y1="14" y2="11"></line>
                            <circle cx="12" cy="14" r="8"></circle>
                          </svg>
                        </div>
                        <span className="hidden sm:inline relative">
                          0.8s AI Response
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded"></div>
                        </span>
                        <span className="sm:hidden">0.8s</span>
                      </div>

                      {/* Feature 3 */}
                      <div className="flex items-center gap-2 text-lg font-semibold text-foreground group">
                        <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-users w-6 h-6 text-purple-600"
                          >
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                          </svg>
                        </div>
                        <span className="hidden sm:inline relative">
                          2.4M+ Active Users
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded"></div>
                        </span>
                        <span className="sm:hidden">2.4M+</span>
                      </div>

                      {/* Feature 4 */}
                      <div className="flex items-center gap-2 text-lg font-semibold text-foreground group">
                        <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-shield-check w-6 h-6 text-orange-600"
                          >
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                            <path d="m9 12 2 2 4-4"></path>
                          </svg>
                        </div>
                        <span className="hidden sm:inline relative">
                          Enterprise Security
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded"></div>
                        </span>
                        <span className="sm:hidden">Enterprise</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-8 sm:mb-12"
              >
                {/* Start Your AI Journey Button */}
                <button
                  onClick={handleGetStarted}
                  className="inline-flex items-center justify-center whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 h-11 group relative px-8 py-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-2xl transition-all duration-500 rounded-xl overflow-hidden transform hover:scale-105 text-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-rocket w-5 h-5 mr-2 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-500"
                    >
                      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                    </svg>
                    Start Your AI Journey
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-right w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-500"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 to-transparent animate-pulse"></div>
                    <div
                      className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 to-transparent animate-pulse"
                      style={{ animationDelay: "0.5s" }}
                    ></div>
                  </div>
                </button>

                {/* Watch Demo Button */}
                <button
                  onClick={() => onNavigate("how-it-works")}
                  className="inline-flex items-center justify-center whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-input bg-background hover:text-accent-foreground h-11 group relative px-8 py-6 border-2 hover:bg-muted/50 transition-all duration-500 rounded-xl overflow-hidden transform hover:scale-105 text-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-play-circle w-5 h-5 mr-2 group-hover:scale-125 transition-transform duration-500"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="10 8 16 12 10 16 10 8" />
                    </svg>
                    Watch Demo
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-chevron-right w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-500"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </div>
                </button>
              </motion.div>

              {/* Hero Stats - Responsive grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
              >
                {HERO_STATS.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={index}
                      className="text-center group cursor-pointer"
                    >
                      <div
                        className={`relative w-20 h-20 mx-auto mb-3 rounded-2xl p-0.5 shadow-lg bg-gradient-to-br ${stat.color} group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}
                      >
                        <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center relative overflow-hidden">
                          <Icon className="w-8 h-8 text-foreground relative z-10 group-hover:scale-110 transition-transform duration-500" />
                        </div>
                      </div>

                      <div className="text-2xl md:text-3xl mb-1 text-foreground group-hover:text-blue-600 transition-colors duration-500">
                        {stat.value}
                      </div>
                      <div className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                  <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-blue-600 rounded-full mt-2 animate-pulse"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </ScrollAnimatedSection>

      {/* Testimonials */}
      <ScrollAnimatedSection animation="fadeUp">
        <section className="py-12 sm:py-16 lg:py-10 px-4 sm:px-6 lg:px-8 bg-muted bg-opacity-95">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-background rounded-full shadow-sm border mb-6 group hover:shadow-lg transition-all duration-300">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xl font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                Trusted by professionals worldwide
              </span>
              <div className="w-8 h-px bg-gradient-to-r from-green-500 to-transparent animate-pulse" />
            </div>
          </div>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-4">
                Join thousands transforming their careers
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">
                Real professionals, real results, powered by Strot's AI
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-xl items-stretch">
              {TESTIMONIALS.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex"
                >
                  <Card className="flex-1 flex flex-col justify-between rounded-lg text-card-foreground p-8 bg-background hover:shadow-2xl transition-all duration-500 hover:scale-105 group relative overflow-hidden border-0 shadow-lg">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    <div className="absolute inset-0.5 bg-background rounded-lg"></div>

                    {/* Card content */}
                    <div className="relative z-10 flex-1 flex flex-col justify-between">
                      {/* Stars */}
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400 group-hover:scale-110 transition-transform duration-300"
                            style={{ transitionDelay: `${i * 100}ms` }}
                          />
                        ))}
                      </div>

                      {/* Quote icon */}
                      <div className="relative mb-3">
                        <Quote className="w-8 h-8 text-muted-foreground opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-xl"></div>
                      </div>

                      {/* Testimonial text */}
                      <p className="text-xl mb-6 leading-relaxed group-hover:text-blue-900 transition-colors duration-300 flex-1">
                        “{testimonial.content}”
                      </p>

                      {/* Avatar + Info */}
                      <div className="flex items-center gap-3 mt-auto">
                        <div
                          className={`w-12 h-12 rounded-full ${testimonial.gradient} flex items-center justify-center text-white font-medium shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}
                        >
                          {testimonial.intials}
                        </div>
                        <div>
                          <div className="font-medium text-foreground group-hover:text-blue-600 transition-colors duration-300">
                            {testimonial.name}
                          </div>
                          <div className="text-lg text-muted-foreground">
                            {testimonial.role} at {testimonial.company}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Companies */}
            <div className="text-center py-20">
              <p className="text-xl font-medium text-muted-foreground mb-8">
                Professionals from leading companies use Strot
              </p>
              <div className="flex flex-wrap text-xl items-center justify-center gap-12 py-5">
                {COMPANIES.map((company, index) => (
                  <div
                    key={company}
                    className="font-medium text-muted-foreground hover:text-foreground transition-all duration-500 hover:scale-110 cursor-pointer relative group"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {company}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded blur-sm"></div>
                  </div>
                ))}
              </div>
            </div>
            {/* Companies */}
          </div>
        </section>
      </ScrollAnimatedSection>

      {/* Features Section */}
      <ScrollAnimatedSection animation="fadeUp">
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="text-md font-semibold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/80 inline-flex items-center gap-2 px-4 py-2 mb-8 bg-blue-50 text-blue-700 border border-blue-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-infinity w-4 h-4 group-hover:rotate-180 transition-transform duration-700"
              >
                <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"></path>
              </svg>
              Four Intelligent Pathways
              <div className="ml-2 flex space-x-1">
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-pulse"></div>
                <div
                  className="w-1 h-1 bg-purple-600 rounded-full animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-1 h-1 bg-cyan-600 rounded-full animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-4xl lg:text-5xl mb-6 text-foreground relative group">
                <span className="relative z-10">Explore Work & Learning</span>
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-xl"></div>
              </h2>
              <h3 className="text-2xl lg:text-3xl mb-8 relative group">
                <span className="relative z-10">Opportunities</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
              </h3>

              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-6xl mx-auto">
                Four revolutionary pathways powered by advanced AI algorithms to
                unlock your perfect career trajectory and accelerate exponential
                growth.
              </p>
            </div>

            <StaggeredList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
              {FEATURES.map((feature, index) => {
                const IconComponent =
                  iconMap[feature.icon as keyof typeof iconMap];
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="group h-full flex "
                  >
                    <Card
                      className={`flex-1 flex flex-col p-6 sm:p-8 text-center hover:shadow-xl transition-all duration-700 border-2 hover:border-primary/20 relative overflow-hidden border-black ${feature.bgColor} hover:border-blue-200`}
                    >
                      {/* Animated background icons */}
                      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-700">
                        {feature.bgIcons?.map((iconName, i) => {
                          const BgIcon =
                            iconMap[iconName as keyof typeof iconMap];
                          return (
                            <div
                              key={i}
                              style={{
                                top: `${20 + i * 30}%`,
                                right: `${10 + i * 15}%`,
                                animationDelay: `${i * 0.5}s`,
                              }}
                              className="absolute"
                            >
                              <BgIcon className="w-4 h-4 text-blue-600 animate-float" />
                            </div>
                          );
                        })}
                      </div>

                      {/* Icon at top */}
                      <div
                        className={`w-20 h-20 mx-auto mb-6 rounded-3xl ${feature.logobgColor} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-700 transform group-hover:scale-110 group-hover:rotate-6 relative overflow-hidden`}
                      >
                        <IconComponent className="w-10 h-10 text-white relative z-10 group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl mb-4 text-foreground group-hover:text-blue-600 transition-colors duration-500 relative">
                        <span className="relative z-10">{feature.title}</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                      </h3>

                      {/* Description */}
                      <p className="text-muted-foreground text-md leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-300">
                        {feature.description}
                      </p>

                      {/* Stats / Matches */}
                      <div className="mt-auto space-y-4">
                        <div
                          className={`inline-flex items-center rounded-full border text-xs font-semibold border-transparent bg-primary hover:bg-primary/80  text-white px-4 py-1 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300 ${feature.logobgColor} `}
                        >
                          <Activity className="w-3 h-3 mr-1 animate-pulse" />
                          {feature.matches}
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center justify-center gap-1 bg-green-100 px-2 py-1 rounded group-hover:bg-green-200 transition-colors duration-300">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="font-medium text-green-700">
                              {feature.successRate}
                            </span>
                          </div>
                          <div className="flex items-center justify-center gap-1 bg-blue-100 px-2 py-1 rounded group-hover:bg-blue-200 transition-colors duration-300">
                            <TrendingUp className="w-3 h-3 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                            <span className="font-medium text-blue-700">
                              {feature.growth}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 "></div>
                    </Card>
                  </motion.div>
                );
              })}
            </StaggeredList>
          </div>
        </section>
      </ScrollAnimatedSection>

      {/* CTA Section */}
      <ScrollAnimatedSection animation="fadeUp">
        <section className=" py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="flex justify-center">
            <div className="text-md font-semibold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/80 inline-flex items-center gap-2 px-4 py-2 mb-8 bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700 border border-blue-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-crown w-4 h-4 text-yellow-500 group-hover:rotate-12 transition-transform duration-300"
              >
                <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"></path>
              </svg>
              Exclusive Early Access Program
            </div>
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
              Be the first to experience
            </h2>
            <h3 className="text-2xl lg:text-3xl mb-8">the future of work</h3>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb- sm:mb-8">
              Join the exclusive AI Revolution Waitlist and be among the first
              10,000 elite users to experience superhuman career intelligence.
            </p>
            <div className="border text-card-foreground max-w-3xl mx-auto p-10 bg-background shadow-2xl rounded-3xl">
              <form>
                <div className="flex flex-col lg:flex-row gap-4 mb-8">
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      id="waitlist-email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex w-full border-input bg-background py-2 text-lg ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-16 px-6 border-2 focus:border-blue-500 rounded-2xl shadow-sm transition-all duration-300"
                    />
                    <Mail className="absolute right-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-muted-foreground" />
                  </div>

                  <button
                    type="submit"
                    disabled={!email.trim()}
                    className="inline-flex items-center justify-center whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none bg-primary hover:bg-primary/90 py-2 h-16 px-10 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white disabled:opacity-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 min-w-[200px]"
                  >
                    <div className="flex items-center gap-2 text-lg">
                      Join Revolution
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  </button>
                </div>

                <div className="flex flex-wrap justify-center gap-8 text-md font-medium text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span>Enterprise security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>Priority access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-yellow-600" />
                    <span>VIP benefits</span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>

      {/* Video section */}

      <ScrollAnimatedSection animation="fadeUp">
        <section className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="text-md font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-gray-700 inline-flex items-center gap-2 px-4 py-2 mb-8 bg-cyan-50 text-cyan-700 border border-cyan-200 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-eye w-4 h-4"
              >
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
              </svg>
              Platform Preview
            </div>
          </div>
          <h2 className="text-4xl lg:text-4xl mb-6 text-foreground text-center">
            See Strot's AI in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8 text-center">
            Experience how revolutionary AI transforms career discovery,
            matching, and growth in real-time
          </p>
          <div className="border text-card-foreground relative overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
            <div className="aspect-video flex items-center justify-center relative">
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-600/20"></div>

              {/* Content */}
              <div className="relative z-10 text-center text-white p-12">
                {/* Play button */}
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/20 backdrop-blur-md mb-8 border border-white/30 hover:bg-white/30 transition-all duration-300 cursor-pointer group">
                  <Play className="w-12 h-12" />
                </div>

                {/* Title */}
                <h3 className="text-3xl md:text-4xl lg:text-5xl mb-6">
                  AI Career Intelligence Demo
                </h3>

                {/* Description */}
                <p className="text-lg md:text-lg text-white/80 max-w-3xl mx-auto leading-relaxed mb-10">
                  Watch how our AI analyzes profiles, matches opportunities, and
                  accelerates career growth
                </p>

                {/* Note */}
                <div className="text-md text-white/70 mb-8">
                  Illustration coming soon as we move closer to MV
                </div>

                {/* Mini cards */}
                <div className="flex flex-wrap gap-6 justify-center">
                  {DEMO_CARD.miniCards.map((card, idx) => {
                    const IconComponent =
                      iconMap[card.icon as keyof typeof iconMap];
                    return (
                      <div
                        key={idx}
                        className="flex flex-col items-center gap-2 px-4 py-3 bg-white/10 rounded-xl text-white/90 text-md font-medium backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer group min-w-[140px]"
                      >
                        <IconComponent className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                        <span>{card.title}</span>
                        <span className="text-xs text-white/70">
                          {card.subtitle}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Coming Soon Badge */}
              <div className="inline-flex items-center font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 absolute top-6 right-6 text-white px-4 py-2 text-md shadow-xl border border-white/20 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 bg-primary hover:bg-primary/80">
                <Sparkles className="w-4 h-4 mr-2" />
                Coming Soon
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>

      {/* Video section end */}

      {/* Revolutionary AI Features */}

      <ScrollAnimatedSection animation="fadeUp">
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-center">
              <div className="text-md font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-gray-700 inline-flex items-center gap-2 px-4 py-2 mb-8 bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-star w-4 h-4"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                What Makes Strot Different
              </div>
            </div>
            <h2 className="text-4xl lg:text-4xl mb-6 text-foreground text-center">
              Revolutionary AI Features
            </h2>
            <p className="text-xl text-muted-foreground mx-auto mb-8 text-center">
              Experience revolutionary AI-powered features that transform career
              development and opportunity discovery.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {AI_FEATURES.map((card) => {
                const Icons = iconMap[card.icon as keyof typeof iconMap];
                return (
                  <Card className="group text-center w-auto hover:shadow-xl transition-all duration-500 hover:scale-105 flex flex-col justify-between border-black">
                    <CardHeader>
                      <div
                        className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${card.bgGradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110`}
                      >
                        <Icons className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl mb-4 font-semibold group-hover:text-blue-600 transition-colors">
                        {card.title}
                      </h3>
                    </CardHeader>

                    <CardContent className="flex flex-col flex-grow justify-between">
                      <p className="text-lg text-muted-foreground leading-relaxed mb-6 flex-1">
                        {card.description}
                      </p>

                      <div className="flex flex-col items-center gap-2 mb-6 flex-none">
                        {card.metrics.map((metric, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-center gap-2 text-md"
                          >
                            <CheckCircle2 className="w-3 h-3 text-green-600" />
                            <span className="font-medium text-muted-foreground">
                              {metric}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div
                        className={`inline-flex items-center rounded-full border border-transparent ${card.bgGradient} text-white text-md font-semibold px-3 py-1 transition-colors hover:bg-primary/80 self-center`}
                      >
                        <Activity className="w-3 h-3 mr-1" />
                        {card.badgeLabel}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>

      {/* Revolutionary AI Features End */}

      {/* FAQ */}
      <ScrollAnimatedSection animation="fadeUp">
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl lg:text-4xl mb-6 text-foreground text-center">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground text-center">
              Everything you need to know about Strot's AI career platform
            </p>

            <div className="py-10 space-y-4">
              <div className="grid gap-4">
                {FAQS.map((faq, index) => (
                  <div
                    key={index}
                    className="rounded-lg border text-card-foreground shadow-sm overflow-hidden bg-background "
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors duration-200 border-t "
                    >
                      <h3 className="font-medium pr-4 text-foreground text-2xl">
                        {faq.question}
                      </h3>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground transition-transform duration-200  ${
                          openIndex === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openIndex === index && (
                      <div className="p-6 pt-0 text-xl border-t flex items-center h-32">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>
      {/* FAQ END */}

      {/* Footer */}
      <footer className="bg-foreground text-background py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto ">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 ">
            {/* Logo / Info */}
            <div className="sm:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                  <Bot className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-2xl text-background">Strot</span>
                  <div className="text-sm text-blue-300 font-medium">
                    AI-Powered Career Evolution
                  </div>
                </div>
              </div>
              <p className="text-white mb-8 max-w-md leading-relaxed">
                Revolutionizing careers through advanced AI and machine
                learning. The world's most intelligent platform for talent
                evolution and opportunity discovery.
              </p>
              <div className="text-sm text-background/50 mt-4">
                © 2024 Strot. All rights reserved.{" "}
                <span className="text-blue-300 font-medium">
                  Powered by Revolutionary AI Intelligence
                </span>
              </div>
            </div>

            {/* Footer Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => onNavigate(link.href)}
                  className="flex items-center gap-2 text-md sm:text-base text-gray-300 hover:text-gray-50 transition-colors text-left group"
                >
                  {link.label}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-50" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
