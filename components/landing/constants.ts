import { Target, Briefcase, Users, Zap } from "lucide-react";

export const NAVIGATION_ITEMS = [
  { label: 'How It Works', href: 'how-it-works' },
  { label: 'Pricing', href: 'pricing' },
  { label: 'Blog', href: 'blog' },
  { label: 'About', href: 'about' },
  { label: 'Contact', href: 'contact' }
];

export const HERO_STATS = [
  {
    icon: Target,
    value: "99.8%",
    label: "AI Success Rate",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Briefcase,
    value: "4",
    label: "Career Pathways",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    value: "2.4M+",
    label: "Active Users",
    color: "from-purple-500 to-violet-500",
  },
  {
    icon: Zap,
    value: "0.8s",
    label: "AI Response",
    color: "from-orange-500 to-red-500",
  },
];

export const FEATURES = [
  {
    icon: 'Briefcase',
    title: 'Full-Time Employment',
    description: 'AI-powered precision matching for permanent positions with comprehensive benefits, career advancement, and long-term growth opportunities.',
    color: 'text-blue-600',
    bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
    logobgColor: 'bg-gradient-to-br from-blue-500 to-blue-600',
    matches: '4.7M+ Matches',
    successRate: '97.8%',
    growth: '+347%',
    bgIcons: ['Building', 'Users', 'TrendingUp']
  },
  {
    icon: 'Laptop',
    title: 'Freelance Projects',
    description: 'Smart project matching for independent professionals seeking flexible, high-value engagements with global clients.',
    color: 'text-purple-600',
    bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
    logobgColor: 'bg-gradient-to-br from-purple-500 to-purple-600',
    matches: '1.8M+ Matches',
    successRate: '94.2%',
    growth: '+285%',
    bgIcons: ['Globe', 'Zap', 'Code']
  },
  {
    icon: 'Hammer',
    title: 'Local Opportunities',
    description: 'On-demand opportunity engine for immediate income with location-based intelligent matching and instant notifications.',
    color: 'text-green-600',
    bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
    logobgColor: 'bg-gradient-to-br from-green-500 to-green-600',
    matches: '890K+ Matches',
    successRate: '99.1%',
    growth: '+412%',
    bgIcons: ['MapPin', 'Clock', 'Smartphone']
  },
  {
    icon: 'BookOpen',
    title: 'Adaptive Learning',
    description: 'Personalized skill development with AI-generated learning paths tailored to market demands and personal career goals.',
    color: 'text-orange-600',
    bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
    logobgColor: 'bg-gradient-to-br from-orange-500 to-orange-600',
    matches: '6.3M+ Learners',
    successRate: '96.5%',
    growth: '+523%',
    bgIcons: ['Brain', 'Lightbulb','GraduationCap']
  }
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    role: 'Software Engineer',
    company: 'TechCorp',
    content: 'Found my dream job in just 2 weeks. The AI matching is incredible!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b898?w=150&h=150&fit=crop&crop=face',
    intials: 'SJ',
    gradient: 'bg-gradient-to-br from-blue-500 to-cyan-500'
  },
  {
    name: 'Mike Chen',
    role: 'Freelance Designer',
    company: 'Independent',
    content: 'Strot has tripled my freelance income. The platform just works.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    intials: 'MC',
    gradient: 'bg-gradient-to-br from-purple-500 to-pink-500'
  },
  {
    name: 'Emily Rodriguez',
    role: 'HR Director',
    company: 'StartupXYZ',
    content: 'Best hiring platform we\'ve used. Quality candidates, fast results.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    intials: 'ER',
    gradient: 'bg-gradient-to-br from-green-500 to-teal-500'
  }
];

export const COMPANIES = [
  "Microsoft",
  "Google",
  "Meta",
  "Apple",
  "Amazon",
  "Netflix",
  "Tesla",
  "Uber",
]

// export const FOOTER_LINKS = {
//   platform: [
//     { label: 'How It Works', href: 'how-it-works' },
//     { label: 'Pricing', href: 'pricing' },
//     { label: 'Success Stories', href: 'blog' },
//     { label: 'Help Center', href: 'help' }
//   ],
//   jobTypes: [
//     { label: 'Full-Time Jobs', href: 'full-time-jobs' },
//     { label: 'Freelance Work', href: 'freelance' },
//     { label: 'Local Gigs', href: 'tasks' },
//     { label: 'For Employers', href: 'employer' }
//   ],
//   company: [
//     { label: 'About Us', href: 'about' },
//     { label: 'Blog', href: 'blog' },
//     { label: 'Careers', href: 'careers' },
//     { label: 'Contact', href: 'contact' }
//   ],
//   legal: [
//     { label: 'Privacy Policy', href: 'privacy' },
//     { label: 'Terms of Service', href: 'terms' },
//     { label: 'Cookie Policy', href: 'cookies' },
//     { label: 'GDPR', href: 'gdpr' }
//   ]
// };

export const FOOTER_LINKS = [
    {
      label: 'How It Works', href: 'how-it-works'
    },
    {
      label: 'AI Features', href: ''
    },
    {
      label: 'Career Paths', href: ''
    },
    {
      label: 'Success Stories', href: 'blog'
    },
    {
      label: 'Pricing', href: 'pricing'
    },
    {
      label: 'About Us', href: 'about'
    },
    {
      label: 'Blog', href: 'blog'
    },
    {
      label: 'Careers', href: 'careers'
    },
    { 
      label: 'Contact', href: 'contact' 
    },
    { 
      label: 'Privacy Policy', href: 'privacy' 
    },
  ];

export const DEMO_CARD = {
  miniCards: [
    {
      icon: 'Brain',
      title: "Smart AI Matching",
      subtitle: "97.8% accuracy",
    },
    {
      icon: 'Lightbulb',
      title: "Adaptive Learning",
      subtitle: "Personalized paths",
    },
    { 
      icon: 'Target',
      title: "Career Optimization",
      subtitle: "Goal-driven results",
    },
    {
      icon: 'BarChart3',
      title: "Real-time Analytics",
      subtitle: "Performance insights",
    }
  ]
};

export const AI_FEATURES = [
  {
    icon: 'BarChart3',
    title: 'AI Scoring System',
    description: 'Advanced neural networks evaluate opportunities with 99.7% accuracy, analyzing 247+ data points to predict perfect career matches.',
    metrics: ["99.7% accuracy", "247+ data points", "0.8s analysis"],
    badgeIcon: 'Activity',
    badgeLabel: "AI-Powered",
    bgGradient: "bg-gradient-to-br from-blue-500 to-blue-600",
},
{
    icon: 'Shield',
    title: 'Talent & Company Vetting',
    description: 'Comprehensive verification ensures authentic profiles and legitimate opportunities through advanced verification protocols.',
    metrics: ["100% accuracy", "Background checks", "Real companies"],
    badgeIcon: 'Activity',
    badgeLabel: "AI-Powered",
    bgGradient: "bg-gradient-to-br from-green-500 to-green-600",
},
{
    icon: 'Users',
    title: 'Detailed Profiling',
    description: 'Deep professional DNA analysis creates comprehensive 360° profiles using machine learning for optimal matching precision.',
    metrics: ["360° analysis", "ML profiling", "Career DNA"],
    badgeIcon: 'Activity',
    badgeLabel: "AI-Powered",
    bgGradient: "bg-gradient-to-br from-purple-500 to-purple-600",
},
{
    icon: 'MessageSquare',
    title: 'Appliaction Feedback',
    description: 'AI-generated insights and personalized improvement strategies for every application to accelerate your success rate by 340%.',
    metrics: ["+340% success", "Instant feedback", "Action plans"],
    badgeIcon: 'Activity',
    badgeLabel: "AI-Powered",
    bgGradient: "bg-gradient-to-br from-orange-500 to-orange-600",
},
{
    icon: 'Brain',
    title: 'Generative Learning',
    description: 'AI creates personalized learning content that adapts to market trends and your career path with real-time skill gap analysis.',
    metrics: ["Real-time adapt", "Market adapt", "Skill gap"],
    badgeIcon: 'Activity',
    badgeLabel: "AI-Powered",
    bgGradient: "bg-gradient-to-br from-cyan-500 to-cyan-600",
},
{
    icon: 'Gauge',
    title: 'Performance Analytics',
    description: 'Comprehensive performance tracking with predictive analytics, career trajectory modeling, and personalized optimization recommendations.',
    metrics: ["Predictive AI", "Career modelling", "Optimization"],
    badgeIcon: 'Activity',
    badgeLabel: "AI-Powered",
    bgGradient: "bg-gradient-to-br from-indigo-500 to-indigo-600",
}
];

export const FAQS =[
  {
    question: "How does Strot's AI matching work?",
    answer: "Our AI analyzes over 247 data points including your skills, experience, career goals, and preferences. It then matches you with opportunities that have a 97.8% compatibility score, ensuring you find roles that truly fit your profile."
  },
  {
    question: "Is Strot free to use?",
    answer: "Strot offers both free and premium tiers. The free tier includes basic job matching and applications. Premium users get advanced AI insights, priority matching, and exclusive opportunities."
  },
  {
    question: "What types of work opportunities are available?",
    answer: "Strot covers all work types: full-time employment, freelance projects, local gig work, and continuous learning opportunities. Our AI helps you navigate between different work styles as your career evolves."
  },
  {
    question: "How quickly can I expect to find opportunities",
    answer: "Most users receive their first AI-matched opportunities within 24 hours. Our average time to first interview is 3.2 days, and 78% of users find suitable opportunities within their first week."
  },
  {
    question: "Is my data secure with Strot?",
    answer: "Absolutely. We use enterprise-grade encryption and security measures. Your data is never sold to third parties, and you maintain full control over your privacy settings and profile visibility."
  }
];