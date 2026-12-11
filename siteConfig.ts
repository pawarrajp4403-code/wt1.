export const siteConfig = {
  name: 'Web Tech Solutions',
  tagline: 'We Build Your Digital Future.',
  description: 'Building modern websites and creative digital experiences for businesses, brands and individuals.',
  location: {
    city: 'Kagal',
    district: 'Kolhapur',
    state: 'Maharashtra',
    country: 'India',
    full: 'Kagal, Kolhapur, Maharashtra, India',
  },
  contact: {
    email: 'info@webtechsolutions.in',
    phone: '+91-9270024547',
    whatsapp: 'https://wa.me/919270024547',
  },
  seo: {
    title: 'Web Tech Solutions | Website Development & Digital Invitations in Kolhapur',
    description: 'Web Tech Solutions provides modern website development, premium digital wedding invitations and creative digital solutions in Kagal, Kolhapur, Maharashtra.',
    ogImage: '/og-image.jpg',
  },
  social: {
    instagram: 'https://instagram.com/webtechsolutions',
    whatsapp: 'https://wa.me/919270024547',
    email: 'mailto:info@webtechsolutions.in',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Team', href: '#team' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],
}

export const founders = [
  {
    id: 'suprit',
    name: 'Suprit Jirage',
    position: 'Founder | Web Designer & Developer',
    phone: '9270024547',
    whatsapp: 'https://wa.me/919270024547',
    image: '/images/founders/suprit.svg',
    initials: 'SJ',
    social: {
      linkedin: '#',
      github: '#',
      twitter: '#',
    },
  },
  {
    id: 'raj',
    name: 'Raj Pawar',
    position: 'Co-Founder | Creative Web Designer',
    phone: '8329804403',
    whatsapp: 'https://wa.me/918329804403',
    image: '/images/founders/raj.svg',
    initials: 'RP',
    social: {
      linkedin: '#',
      behance: '#',
      dribbble: '#',
    },
  },
  {
    id: 'gurudas',
    name: 'Gurudas Lohar',
    position: 'Co-Founder | Digital Solutions & Design',
    phone: '8600256378',
    whatsapp: 'https://wa.me/918600256378',
    image: '/images/founders/gurudas.svg',
    initials: 'GL',
    social: {
      linkedin: '#',
      github: '#',
      instagram: '#',
    },
  },
]

export const services = [
  {
    id: 'web-development',
    number: '01',
    title: 'Website Design & Development',
    description: 'Beautiful, responsive and high-performance websites designed to grow your business.',
    icon: 'Code',
    features: [
      'Business Websites',
      'Hotel & Restaurant Websites',
      'Portfolio Websites',
      'E-commerce Websites',
      'Landing Pages',
      'Custom Website Development',
    ],
    gradient: 'from-accent-blue to-accent-violet',
    hoverGradient: 'from-accent-neon to-accent-blue',
  },
  {
    id: 'wedding-invitations',
    number: '02',
    title: 'Digital Wedding Invitations',
    description: 'Turn your special moments into unforgettable digital experiences.',
    icon: 'Heart',
    features: [
      'Animated Wedding Invitations',
      'Premium Digital Wedding Cards',
      'Personalized Invitation Designs',
      'WhatsApp Shareable Invitations',
      'Save The Date Websites',
      'Interactive Wedding Invitations',
    ],
    gradient: 'from-accent-violet to-accent-neon',
    hoverGradient: 'from-accent-blue to-accent-violet',
  },
  {
    id: 'creative-solutions',
    number: '03',
    title: 'Creative Digital Solutions',
    description: 'Creative designs and customized digital experiences for modern brands.',
    icon: 'Sparkles',
    features: [
      'Digital Invitation Cards',
      'Event Invitation Designs',
      'Custom Digital Experiences',
      'Business Branding Designs',
      'Creative Promotional Designs',
    ],
    gradient: 'from-accent-neon to-accent-blue',
    hoverGradient: 'from-accent-violet to-accent-neon',
  },
]

export const portfolioCategories = [
  'All',
  'Business Websites',
  'Hotel Websites',
  'Wedding Invitations',
  'Creative Digital Projects',
]

export const portfolioProjects = [
  {
    id: 1,
    category: 'Business Websites',
    title: 'Corporate Business Website',
    description: 'Modern responsive website for a corporate client with CMS integration.',
    image: '/images/portfolio/project-1.svg',
    isDemo: true,
    link: '#',
  },
  {
    id: 2,
    category: 'Hotel Websites',
    title: 'Luxury Hotel Website',
    description: 'Elegant hotel website with booking system and virtual tour.',
    image: '/images/portfolio/project-2.svg',
    isDemo: true,
    link: '#',
  },
  {
    id: 3,
    category: 'Wedding Invitations',
    title: 'Premium Digital Wedding Invitation',
    description: 'Animated interactive wedding invitation with RSVP functionality.',
    image: '/images/portfolio/project-3.svg',
    isDemo: true,
    link: '#',
  },
  {
    id: 4,
    category: 'Creative Digital Projects',
    title: 'Brand Identity Design',
    description: 'Complete brand identity package including logo, guidelines, and collateral.',
    image: '/images/portfolio/project-4.svg',
    isDemo: true,
    link: '#',
  },
  {
    id: 5,
    category: 'Business Websites',
    title: 'E-commerce Platform',
    description: 'Full-featured e-commerce website with payment gateway integration.',
    image: '/images/portfolio/project-5.svg',
    isDemo: true,
    link: '#',
  },
  {
    id: 6,
    category: 'Wedding Invitations',
    title: 'Save The Date Website',
    description: 'Interactive save-the-date website with countdown and gallery.',
    image: '/images/portfolio/project-6.svg',
    isDemo: true,
    link: '#',
  },
]

export const features = [
  {
    id: 1,
    icon: 'Palette',
    title: 'Modern & Creative Designs',
    description: 'Contemporary designs that capture attention and communicate your brand story effectively.',
  },
  {
    id: 2,
    icon: 'Smartphone',
    title: 'Mobile-Friendly Websites',
    description: 'Fully responsive websites that provide seamless experience across all devices and screen sizes.',
  },
  {
    id: 3,
    icon: 'Tag',
    title: 'Affordable Solutions',
    description: 'Premium quality digital solutions at competitive prices tailored for businesses of all sizes.',
  },
  {
    id: 4,
    icon: 'Users',
    title: 'Personalized Client Support',
    description: 'Dedicated support throughout your project journey and beyond with direct communication channels.',
  },
  {
    id: 5,
    icon: 'GraduationCap',
    title: 'Passionate Young Engineering Team',
    description: 'Fresh perspectives and modern technical expertise from passionate engineering graduates.',
  },
  {
    id: 6,
    icon: 'Sparkles',
    title: 'Creative Digital Experiences',
    description: 'Beyond websites - we craft immersive digital experiences that engage and inspire audiences.',
  },
]

export const processSteps = [
  {
    id: 1,
    number: '01',
    title: 'Understand Your Requirements',
    description: 'We listen deeply to understand your vision, goals, and specific needs for the project.',
  },
  {
    id: 2,
    number: '02',
    title: 'Plan & Design',
    description: 'Strategic planning and creative design concepts tailored to your brand and objectives.',
  },
  {
    id: 3,
    number: '03',
    title: 'Development',
    description: 'Clean, efficient code using modern technologies to bring designs to life with performance.',
  },
  {
    id: 4,
    number: '04',
    title: 'Review & Revisions',
    description: 'Collaborative review process with unlimited revisions until you are completely satisfied.',
  },
  {
    id: 5,
    number: '05',
    title: 'Final Delivery',
    description: 'Seamless launch with training, documentation, and ongoing support for your digital success.',
  },
]

export const highlights = [
  {
    id: 1,
    number: '01',
    title: 'Creativity',
    description: 'Innovative design thinking that transforms ordinary ideas into extraordinary digital experiences.',
  },
  {
    id: 2,
    number: '02',
    title: 'Innovation',
    description: 'Cutting-edge technologies and modern approaches to solve complex digital challenges.',
  },
  {
    id: 3,
    number: '03',
    title: 'Technology',
    description: 'Robust technical foundation using latest frameworks and best practices for scalable solutions.',
  },
]