'use client';

import { Menu, X, Search, ChevronUp, Play, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const defaultContent = {
  whatsapp: "082111005978",
  topBanner: {
    phone: "(+800) 1234 5678 90",
    email: "Info@Example.Com"
  },
  hero: {
    tagline: "INNOVATION AT WORK",
    title: "Achieving Excellence Via Innovation",
    description: "I have been a loyal customer of this auto parts company for years and I cannot recommend them enough. Their extensive selection of high-quality parts and accessories.",
    buttonText: "Read More",
    youtubeUrl: "https://www.youtube.com/watch?v=9vjMJYGIhxI",
    imageUrl: "/hero-worker.png"
  },
  about: {
    tagline: "ABOUT US",
    title: "Excellence In Every Profession, Success In Every Pursuit.",
    description: "Proin efficitur, mauris vel condimentum pulvinar, velit orci consectetur ligula, eget egestas magna mi ut arcu. Phasellus nec odio orci. Nunc id massa ante. Suspendisse sit amet neque euismod, convallis quam eget, dignissim massa.",
    buttonText: "Discover More",
    features: [
      "Innovative Solutions for Superior Quality",
      "Excellence Driven by Innovation",
      "Innovative Approaches to Superior Craftsmanship"
    ],
    image1: "/about-worker-1.png",
    image2: "/about-worker-2.png",
    image3: "/hero-worker.png"
  },
  services: {
    title: "Services",
    list: [
      {
        icon: "⚙️",
        title: "Roof Repair",
        description: "Ensure your website has a clean, modern design that reflects your brand."
      },
      {
        icon: "💧",
        title: "Green Flashing Repair",
        description: "Ensure your website has a clean, modern design that reflects your brand."
      },
      {
        icon: "🏠",
        title: "Roof Inspection",
        description: "Ensure your website has a clean, modern design that reflects your brand."
      },
      {
        icon: "🔧",
        title: "Roofing Services",
        description: "Ensure your website has a clean, modern design that reflects your brand."
      }
    ]
  },
  cta: {
    tagline: "GET FREE CONSULTANCY",
    title: "Get Free Or Call Us For A Professional Consultation",
    buttonText: "Get Free Consultancy"
  },
  blog: {
    tagline: "LATEST POSTS",
    title: "Articles & Blog News",
    list: [
      {
        date: "Jun 30, 2024",
        title: "Correct Execution Ensures Victory.",
        author: "admin",
        commentsCount: "0 comments",
        imageUrl: "/assets/img/news/01.jpg",
        link: "#blog"
      },
      {
        date: "Jun 30, 2024",
        title: "Correct Execution Ensures Victory.",
        author: "admin",
        commentsCount: "0 comments",
        imageUrl: "/assets/img/news/02.jpg",
        link: "#blog"
      },
      {
        date: "Jun 30, 2024",
        title: "Correct Execution Ensures Victory.",
        author: "admin",
        commentsCount: "0 comments",
        imageUrl: "/assets/img/news/03.jpg",
        link: "#blog"
      }
    ]
  },
  footer: {
    description: "Nullam dignissim, ante scelerisque the is euismod fermentum odio sem semper the is erat, a feugiat leo urna eget eros. Duis Aenean a imperdiet risus.",
    address: "Main Street, Melbourne, Australia",
    email: "info@example.com",
    phone: "+11002345909",
    workingHours: "Mod-friday, 09am -05pm"
  }
};

function getEmbedUrl(url: string) {
  let videoId = '9vjMJYGIhxI';
  try {
    if (url.includes('youtube.com/watch')) {
      const urlParams = new URLSearchParams(new URL(url).search);
      videoId = urlParams.get('v') || videoId;
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1]?.split('?')[0] || videoId;
    } else if (url.includes('youtube.com/embed/')) {
      videoId = url.split('youtube.com/embed/')[1]?.split('?')[0] || videoId;
    }
  } catch (e) {
    console.error('Error parsing youtube url', e);
  }
  return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [content, setContent] = useState(defaultContent);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setContent(data);
        }
      })
      .catch((err) => console.error('Error loading content:', err));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-slate-800 text-white py-3 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            <span>Need Help? Call Us: </span>
            <a href={`tel:${content.topBanner.phone}`} className="hover:text-primary">
              {content.topBanner.phone}
            </a>
            <span>Or</span>
            <a href={`mailto:${content.topBanner.email}`} className="hover:text-primary">
              {content.topBanner.email}
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span>Follow Us:</span>
            <div className="flex gap-3">
              <a href="#" className="hover:text-primary">f</a>
              <a href="#" className="hover:text-primary">𝕏</a>
              <a href="#" className="hover:text-primary">in</a>
              <a href="#" className="hover:text-primary">▶</a>
            </div>
          </div>
        </div>
      </div>

      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <Image
              src={content.site?.logo || "/bss-logo.png"}
              alt="BSS Logo"
              width={40}
              height={25}
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition">
              Home
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition">
              About Us
            </a>
            <a href="#company-profile" className="text-foreground hover:text-primary transition">
              Company Profile
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition">
              Services
            </a>
            <a href="#blog" className="text-foreground hover:text-primary transition">
              Blog
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition">
              Contact Us
            </a>
            <a href="/login" className="text-foreground hover:text-primary transition">
              Login
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-foreground hover:text-primary">
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-foreground"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border">
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
              <a href="#home" className="text-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                Home
              </a>
              <a href="#about" className="text-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                About Us
              </a>
              <a href="#company-profile" className="text-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                Company Profile
              </a>
              <a href="#services" className="text-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                Services
              </a>
              <a href="#blog" className="text-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                Blog
              </a>
              <a href="#contact" className="text-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </a>
              <a href="/login" className="text-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                Login
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={content.hero.imageUrl}
            alt="Professional worker"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-2xl">
            <p className="text-primary text-lg font-medium mb-4 tracking-wider">
              {content.hero.tagline}
            </p>
            <h1 
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight rich-text-title"
              dangerouslySetInnerHTML={{ __html: content.hero.title }}
            />
            <p 
              className="text-white/90 text-lg mb-8 max-w-xl rich-text-content"
              dangerouslySetInnerHTML={{ __html: content.hero.description }}
            />
            <a href="#contact" className="inline-block bg-primary hover:bg-primary/90 text-white px-8 py-3 font-medium transition decoration-transparent rounded">
              {content.hero.buttonText}
            </a>
          </div>
        </div>

        {/* Play Button - Centered */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20">
          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="w-20 h-20 bg-primary/80 hover:bg-primary rounded-full flex items-center justify-center text-white transition transform hover:scale-110"
          >
            <Play className="w-8 h-8 fill-white" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <Image
                  src={content.about.image1}
                  alt="Operations"
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <Image
                  src={content.about.image2}
                  alt="Training"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="flex flex-col justify-center">
                <Image
                  src={content.about.image3}
                  alt="Security"
                  width={300}
                  height={400}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-primary text-sm font-medium tracking-wider block mb-2">
                  {content.about.tagline}
                </span>
                <h2 
                  className="text-4xl font-bold text-foreground mb-4 rich-text-title"
                  dangerouslySetInnerHTML={{ __html: content.about.title }}
                />
                <div 
                  className="text-muted-foreground leading-relaxed rich-text-content space-y-4"
                  dangerouslySetInnerHTML={{ __html: content.about.description }}
                />
              </div>

              <div className="space-y-4">
                {content.about.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-foreground font-medium">{feature}</p>
                  </div>
                ))}
              </div>

              <a href="#company-profile" className="inline-flex bg-slate-600 hover:bg-slate-700 text-white px-8 py-3 font-medium transition items-center gap-2 decoration-transparent rounded">
                {content.about.buttonText}
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="bg-[#060e1e] py-10 overflow-hidden relative border-t border-b border-white/5 select-none">
        {/* Subtle fade out overlays at sides */}
        <div className="absolute top-0 left-0 w-36 h-full bg-gradient-to-r from-[#060e1e] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-36 h-full bg-gradient-to-l from-[#060e1e] to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden w-full relative">
          <div className="flex items-center gap-20 whitespace-nowrap animate-scroll pr-20 min-w-full shrink-0">
            {/* POSCO */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 100 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <text x="50" y="24" fontFamily="'Outfit', 'Inter', sans-serif" fontSize="22" fontWeight="700" fill="#ffffff" textAnchor="middle" letterSpacing="1.5">posco</text>
                <text x="50" y="36" fontFamily="'Outfit', 'Inter', sans-serif" fontSize="9" fontWeight="600" fill="#94a3b8" textAnchor="middle" letterSpacing="3.5">IJPC</text>
              </svg>
            </div>
            {/* NPPI */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 180 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="16" stroke="#ffffff" strokeWidth="2.5" />
                <path d="M13 27 L13 13 C13 13, 20 27, 20 27 L27 13 L27 27" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <text x="46" y="25" fontFamily="'Outfit', sans-serif" fontSize="22" fontWeight="800" fill="#ffffff">NPPi</text>
                <text x="46" y="34" fontFamily="'Inter', sans-serif" fontSize="6.5" fontWeight="700" fill="#94a3b8" letterSpacing="0.2">PT. NHK PRECISION PATRIA INDONESIA</text>
              </svg>
            </div>
            {/* HITACHI */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 240 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 32 L15 8 L24 8 L15 32 Z" fill="#f39200" />
                <path d="M18 32 L27 8 L36 8 L27 32 Z" fill="#005fa9" />
                <path d="M30 32 L39 8 L48 8 L39 32 Z" fill="#005fa9" />
                <text x="58" y="20" fontFamily="'Outfit', sans-serif" fontSize="10.5" fontWeight="700" fill="#ffffff" letterSpacing="0.5">PT. HITACHI TRANSPORT</text>
                <text x="58" y="31" fontFamily="'Outfit', sans-serif" fontSize="8.5" fontWeight="600" fill="#94a3b8" letterSpacing="0.5">SYSTEM INDONESIA</text>
              </svg>
            </div>
            {/* SehatQ */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 130 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="5" width="30" height="30" rx="15" fill="#0ea5e9" />
                <path d="M17 12 V28 M9 20 H25" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="21" cy="21" r="3.5" fill="#f39200" />
                <text x="40" y="27" fontFamily="'Outfit', sans-serif" fontSize="20" fontWeight="700" fill="#0ea5e9">Sehat<tspan fill="#f39200">Q</tspan></text>
              </svg>
            </div>
            {/* ILC LOGISTICS */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 190 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="20" r="15" fill="#0284c7" />
                <path d="M8 20 C18 10, 18 30, 28 20" stroke="#ffffff" strokeWidth="2" fill="none" />
                <text x="18" y="24" fontFamily="'Outfit', sans-serif" fontSize="11" fontWeight="800" fill="#ffffff" textAnchor="middle">ILC</text>
                <text x="40" y="25" fontFamily="'Outfit', sans-serif" fontSize="14.5" fontWeight="800" fill="#0284c7" letterSpacing="0.5">PT. ILC LOGISTICS</text>
              </svg>
            </div>
            {/* TOPPAN */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 110 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="8" width="85" height="24" rx="3" fill="#005fa9" />
                <path d="M90 20 L94 24 L94 16 Z" fill="#005fa9" />
                <text x="47.5" y="24" fontFamily="'Outfit', sans-serif" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="middle" letterSpacing="1">TOPPAN</text>
              </svg>
            </div>
            {/* IKEDA */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 170 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 4 L46 20 L25 36 L4 20 Z" fill="none" stroke="#dc2626" strokeWidth="2" />
                <text x="25" y="24" fontFamily="'Outfit', sans-serif" fontSize="11" fontWeight="700" fill="#38bdf8" textAnchor="middle" letterSpacing="1.5">I K I</text>
                <text x="56" y="23" fontFamily="'Outfit', sans-serif" fontSize="15" fontWeight="700" fill="#ffffff">IKI</text>
                <text x="56" y="32" fontFamily="'Inter', sans-serif" fontSize="6.5" fontWeight="600" fill="#94a3b8" letterSpacing="0.2">PT. IKEDA INDONESIA</text>
              </svg>
            </div>
            {/* Indofood */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 160 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <text x="10" y="25" fontFamily="'Outfit', sans-serif" fontSize="24" fontWeight="800" fontStyle="italic" fill="#005fa9">Indofood</text>
                <text x="110" y="25" fontFamily="'Outfit', sans-serif" fontSize="14" fontWeight="700" fill="#dc2626">CBP</text>
              </svg>
            </div>
            {/* SAMPOERNA */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 200 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="8" width="24" height="24" rx="12" fill="#dc2626" />
                <path d="M11 20 H23 M17 14 V26" stroke="#ffffff" strokeWidth="2" />
                <text x="36" y="20" fontFamily="'Outfit', sans-serif" fontSize="14" fontWeight="800" fill="#ffffff" letterSpacing="0.5">PT. HM</text>
                <text x="36" y="31" fontFamily="'Outfit', sans-serif" fontSize="10" fontWeight="700" fill="#94a3b8" letterSpacing="1.5">SAMPOERNA Tbk.</text>
              </svg>
            </div>
            {/* unicharm */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 140 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="12" fill="url(#unicharm-grad-marquee2)" />
                <text x="40" y="26" fontFamily="'Outfit', sans-serif" fontSize="20" fontWeight="800" fill="#ffffff" letterSpacing="-0.5">unicharm</text>
                <defs>
                  <linearGradient id="unicharm-grad-marquee2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            {/* HAMATETSU */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 200 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 8 H16 V32 H8 Z M24 8 H32 V32 H24 Z M16 20 H24" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                <text x="42" y="20" fontFamily="'Outfit', sans-serif" fontSize="11" fontWeight="800" fill="#ffffff" letterSpacing="0.5">PT. HAMATETSU</text>
                <text x="42" y="31" fontFamily="'Outfit', sans-serif" fontSize="9" fontWeight="700" fill="#94a3b8" letterSpacing="0.5">INDONESIA</text>
              </svg>
            </div>
            {/* THAI SUMMIT */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 160 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="8" width="24" height="24" fill="#22c55e" />
                <rect x="12" y="15" width="24" height="24" fill="#f97316" opacity="0.8" />
                <text x="44" y="20" fontFamily="'Outfit', sans-serif" fontSize="12" fontWeight="800" fill="#ffffff" letterSpacing="0.5">THAI SUMMIT</text>
                <text x="44" y="31" fontFamily="'Outfit', sans-serif" fontSize="10" fontWeight="700" fill="#94a3b8" letterSpacing="1">GROUP</text>
              </svg>
            </div>
            {/* OCHIAI */}
            <div className="flex items-center justify-center h-14">
              <svg viewBox="0 0 120 40" fill="none" className="h-10 w-auto opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-105" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="8" width="100" height="24" rx="2" fill="#005fa9" />
                <text x="55" y="25" fontFamily="'Outfit', sans-serif" fontSize="15" fontWeight="900" fill="#ffffff" text-anchor="middle" letterSpacing="1">OCHIAI</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Flipbook Section */}
      <section id="company-profile" className="py-20 bg-[#0f1c2e] border-b border-white/5 flex flex-col items-center justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 w-full text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
            Company Profile PT. BSS
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Gunakan tombol navigasi di bawah atau seret sudut halaman untuk membalik halaman secara interaktif.
          </p>
        </div>
        <div className="w-full max-w-[1200px] h-[80vh] min-h-[500px] max-h-[850px] px-4 flex items-center justify-center">
          <iframe
            src="/company-profile.html?embed=true"
            className="w-full h-full border-none rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-slate-950/40"
            title="PT. Buana Sejahtera Sentosa - Company Profile Flipbook"
            allowFullScreen
          />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{content.services.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.services.list.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-slate-100/80 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between h-[280px]"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <a
                    href="#contact"
                    className="text-slate-500 hover:text-primary transition-colors font-semibold text-sm flex items-center gap-1.5"
                  >
                    Hubungi Kami <span className="text-xs">»</span>
                  </a>
                  <div className="w-12 h-12 flex items-center justify-center">
                    <img
                      src={`/assets/img/icon/0${(index % 8) + 1}.svg`}
                      alt="icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-white text-sm font-medium tracking-wider mb-4">{content.cta.tagline}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            {content.cta.title}
          </h2>
          <a href="#contact" className="inline-block bg-white text-primary hover:bg-white/90 px-8 py-4 font-bold transition rounded decoration-transparent">
            {content.cta.buttonText}
          </a>
        </div>
      </section>

      {/* News Section */}
      <section id="blog" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="text-[#5bb543] text-xs font-bold tracking-widest uppercase mb-2 flex items-center gap-1.5 justify-center">
              <span className="w-2 h-2 bg-[#5bb543] inline-block" /> {content.blog?.tagline || 'LATEST POSTS'}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0c1626]">
              {content.blog?.title || 'Articles & Blog News'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(content.blog?.list || []).map((post, index) => (
              <div key={index} className="relative rounded-2xl overflow-hidden shadow-lg h-[400px] group bg-slate-800">
                <img
                  src={post.imageUrl}
                  alt="news-img"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-500 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent z-10" />
                
                {/* Date Badge */}
                <div className="absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-4 py-1.5 rounded shadow-md flex items-center gap-2 text-xs font-bold text-[#0c1626] z-20 whitespace-nowrap">
                  <i className="fa-solid fa-calendar-days text-[#5bb543]" /> {post.date}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-center flex flex-col items-center">
                  <h3 className="text-lg font-bold text-white mb-4 leading-snug group-hover:text-[#5bb543] transition-colors">
                    <a href={post.link || "#blog"}>{post.title}</a>
                  </h3>
                  <div className="flex items-center gap-6 text-xs text-slate-300 border-t border-white/10 pt-3 w-full justify-center">
                    <a href={post.link || "#blog"} className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <i className="fa-regular fa-user" /> {post.author}
                    </a>
                    <a href={post.link || "#blog"} className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <i className="fa-regular fa-comment" /> {post.commentsCount}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0c1626] text-white pt-16 pb-8 relative overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <img src="/assets/img/footer/shape-1.png" className="absolute top-0 left-0" alt="" />
          <img src="/assets/img/footer/shape-2.png" className="absolute bottom-0 right-0" alt="" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Column 1 */}
            <div className="space-y-6">
              <img src={content.site?.logo || "/bss-logo.png"} className="h-10 w-auto object-contain" alt="BSS Logo" />
              <p className="text-slate-400 text-sm leading-relaxed">
                {content.footer.description}
              </p>
              <div className="flex items-center gap-4 text-slate-400">
                <a href="#" className="hover:text-[#5bb543] transition-colors"><i className="fa-brands fa-facebook-f text-lg" /></a>
                <a href="#" className="hover:text-[#5bb543] transition-colors"><i className="fa-brands fa-twitter text-lg" /></a>
                <a href="#" className="hover:text-[#5bb543] transition-colors"><i className="fa-brands fa-linkedin-in text-lg" /></a>
                <a href="#" className="hover:text-[#5bb543] transition-colors"><i className="fa-brands fa-youtube text-lg" /></a>
              </div>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-10 after:h-[2px] after:bg-[#5bb543]">
                Quick Links
              </h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>
                  <a href="#home" className="hover:text-[#5bb543] transition-colors flex items-center gap-2">
                    <span className="text-[#5bb543] font-bold">→</span> Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#5bb543] transition-colors flex items-center gap-2">
                    <span className="text-[#5bb543] font-bold">→</span> About Us
                  </a>
                </li>
                <li>
                  <a href="#company-profile" className="hover:text-[#5bb543] transition-colors flex items-center gap-2">
                    <span className="text-[#5bb543] font-bold">→</span> Company Profile
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#5bb543] transition-colors flex items-center gap-2">
                    <span className="text-[#5bb543] font-bold">→</span> Our Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#5bb543] transition-colors flex items-center gap-2">
                    <span className="text-[#5bb543] font-bold">→</span> Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-10 after:h-[2px] after:bg-[#5bb543]">
                Contact Info
              </h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li className="flex items-start gap-3">
                  <i className="fa-solid fa-location-dot text-[#5bb543] text-lg mt-0.5" />
                  <span>{content.footer.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fa-solid fa-envelope text-[#5bb543]" />
                  <a href={`mailto:${content.footer.email}`} className="hover:text-[#5bb543] transition-colors">
                    {content.footer.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fa-solid fa-phone text-[#5bb543]" />
                  <a href={`tel:${content.footer.phone}`} className="hover:text-[#5bb543] transition-colors">
                    {content.footer.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fa-solid fa-clock text-[#5bb543]" />
                  <span>{content.footer.workingHours}</span>
                </li>
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-10 after:h-[2px] after:bg-[#5bb543]">
                Newsletter
              </h4>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                Berlangganan newsletter kami untuk info terbaru mengenai regulasi alih daya dan ketenagakerjaan.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Terima kasih telah berlangganan!'); }} className="space-y-3">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="w-full bg-white text-slate-900 px-4 py-3 rounded-lg text-sm outline-none border border-transparent focus:border-[#5bb543] transition-all"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-[#5bb543] hover:bg-[#4ea236] text-white py-3 rounded-lg font-bold text-sm transition-colors duration-300"
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-slate-800/80 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between">
            <p className="text-slate-500 text-sm text-center md:text-left w-full">
              © Copyright 2026 By <span className="text-[#5bb543] font-semibold">PT.BSS Indonesia</span>. All Rights Reserved
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${content.whatsapp ? content.whatsapp.replace(/\D/g, '').replace(/^0/, '62') : '6282111005978'}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 transition-all duration-300 hover:scale-110 active:scale-95 hover:brightness-105"
        title="Hubungi Kami via WhatsApp"
      >
        <div className="relative w-16 h-16 md:w-20 md:h-20 drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)]">
          <Image
            src="/assets/image/wa-float.png"
            alt="WhatsApp Chat"
            fill
            className="object-contain"
            priority
          />
        </div>
      </a>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-28 right-8 bg-[#5bb543] hover:bg-[#4ea236] text-white p-3 rounded-full shadow-lg z-40 transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}

      {/* Video Modal Popup */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/75 text-white rounded-full p-2 transition z-10"
            >
              <X className="w-6 h-6" />
            </button>
            {/* YouTube Video Iframe */}
            <iframe
              src={getEmbedUrl(content.hero.youtubeUrl)}
              title="YouTube video player"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
