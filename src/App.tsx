import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useSpring, 
  useMotionValue, 
  useMotionTemplate 
} from 'framer-motion';
import { 
  Car, MapPin, Calendar, Clock, Star, Phone, Check, ShieldCheck, 
  Plane, Users, Briefcase, Navigation, HelpCircle, Award, Sparkles, 
  ChevronRight, MessageSquare, CheckCircle, X, Percent, Zap, 
  Wind, Gauge, ArrowRight, Menu
} from 'lucide-react';

// ============================================
// DATA
// ============================================

const FLEET = [
  {
    id: 'sedan-tesla',
    name: 'Tesla Model S / Premium Electric',
    type: 'sedan',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80',
    pricePerDay: 129,
    seats: 5,
    luggage: 3,
    gearbox: 'Automatic',
    fuel: 'Electric',
    features: ['Autopilot capability', 'Panoramic glass roof', 'Heated seats', 'Zero emissions'],
    recommendedFor: 'Business travelers & luxury couples',
    acceleration: '3.2s',
    range: '652km'
  },
  {
    id: 'van-merc',
    name: 'Mercedes-Benz V-Class / Luxury Mover',
    type: 'van',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80',
    pricePerDay: 169,
    seats: 8,
    luggage: 5,
    gearbox: 'Automatic',
    fuel: 'Diesel',
    features: ['Leather captain chairs', 'Dual slide doors', 'Ambient cabin lighting', 'Spacious cargo'],
    recommendedFor: 'Families & corporate shuttle groups',
    acceleration: '7.8s',
    range: '850km'
  },
  {
    id: 'suv-audi',
    name: 'Audi Q7 Premium Quattro',
    type: 'suv',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    pricePerDay: 149,
    seats: 7,
    luggage: 4,
    gearbox: 'Automatic',
    fuel: 'Hybrid',
    features: ['All-Wheel Drive', 'Panoramic roof', 'Bang & Olufsen sound', 'Matrix LED headlights'],
    recommendedFor: 'Sydney coastal touring & road trips',
    acceleration: '5.7s',
    range: '780km'
  },
  {
    id: 'compact-tesla',
    name: 'Tesla Model 3 / Premium Compact',
    type: 'compact',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
    pricePerDay: 89,
    seats: 5,
    luggage: 2,
    gearbox: 'Automatic',
    fuel: 'Electric',
    features: ['Minimalist interior', 'Fast-charging enabled', 'Premium audio system', 'Superb handling'],
    recommendedFor: 'Daily city commuting & airport transfers',
    acceleration: '4.4s',
    range: '580km'
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Josh',
    rating: 5,
    tag: 'Local Guide',
    date: '2 months ago',
    comment: 'These guys really sorted me out when I was in a pinch after a last minute cancellation by Europcar the day I was moving out of my apartment. Great service and communication!',
    avatar: 'J'
  },
  {
    id: 'rev-2',
    name: 'Alex Lartchenkov',
    rating: 5,
    tag: 'Verified Client',
    date: '1 month ago',
    comment: 'Very good service, no complaints whatsoever. The pickup is close to the airport and checkout took less than 5 minutes.',
    avatar: 'A'
  },
  {
    id: 'rev-3',
    name: 'AM',
    rating: 5,
    tag: 'Local Guide',
    date: '2 months ago',
    comment: 'Great service, highly recommended. The car was spotless, communication was prompt, and the transaction was completely hassle-free.',
    avatar: 'A'
  }
];

// ============================================
// CUSTOM HOOKS
// ============================================

const useScrollAnimation = (threshold = 0.2) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
};

// ============================================
// ANIMATED COMPONENTS
// ============================================

const AnimatedCounter = ({ value, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useScrollAnimation(0.5);

  useEffect(() => {
    if (!isVisible) return;
    const numValue = parseFloat(value);
    const isFloat = value.includes('.');
    const startTime = Date.now();
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numValue * eased;
      setCount(isFloat ? current.toFixed(1) : Math.floor(current));
      if (progress < 1) requestAnimationFrame(animate);
    };
    animate();
  }, [isVisible, value, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 197, 253, ${p.opacity})`;
        ctx.fill();

        particles.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(147, 197, 253, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-40" />;
};

const MagneticButton = ({ children, className = '', onClick }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={className}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

const TiltCard = ({ children, className = '' }) => {
  const ref = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    rotateY.set(((e.clientX - centerX) / rect.width) * 15);
    rotateX.set(-((e.clientY - centerY) / rect.height) * 15);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const FadeInSection = ({ children, delay = 0, className = '' }) => {
  const [ref, isVisible] = useScrollAnimation(0.1);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};


// ============================================
// MAIN APP COMPONENT
// ============================================

export default function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [pickupLocation, setPickupLocation] = useState("Mascot Head Office (182-196 O'Riordan St)");
  const [pickupDate, setPickupDate] = useState('2026-07-12');
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnDate, setReturnDate] = useState('2026-07-15');
  const [returnTime, setReturnTime] = useState('10:00');
  const [selectedVehicleId, setSelectedVehicleId] = useState('sedan-tesla');
  const [extraInsurance, setExtraInsurance] = useState(true);
  const [extraGps, setExtraGps] = useState(false);
  const [extraChildSeat, setExtraChildSeat] = useState(false);
  const [extraAirportDelivery, setExtraAirportDelivery] = useState(false);
  const [isBookingSubmitted, setIsBookingSubmitted] = useState(false);
  const [bookingRefNumber, setBookingRefNumber] = useState('');
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSuccessMessage, setReviewSuccessMessage] = useState(false);
  const [quickviewVehicle, setQuickviewVehicle] = useState(null);
  const [selectedTerminal, setSelectedTerminal] = useState('HQ');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [hoveredVehicle, setHoveredVehicle] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['fleet', 'why-choose-us', 'reviews', 'location', 'contact'];
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top < 200) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rentalDays = useMemo(() => {
    const start = new Date(`${pickupDate}T${pickupTime}`);
    const end = new Date(`${returnDate}T${returnTime}`);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [pickupDate, pickupTime, returnDate, returnTime]);

  const selectedVehicle = useMemo(() => {
    return FLEET.find(v => v.id === selectedVehicleId) || FLEET[0];
  }, [selectedVehicleId]);

  const pricingBreakdown = useMemo(() => {
    const baseTotal = selectedVehicle.pricePerDay * rentalDays;
    const insuranceCost = extraInsurance ? 25 * rentalDays : 0;
    const gpsCost = extraGps ? 10 * rentalDays : 0;
    const childSeatCost = extraChildSeat ? 15 * rentalDays : 0;
    const deliveryCost = extraAirportDelivery ? 30 : 0;
    const subtotal = baseTotal + insuranceCost + gpsCost + childSeatCost + deliveryCost;
    const discount = rentalDays >= 5 ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal - discount;
    return { baseTotal, insuranceCost, gpsCost, childSeatCost, deliveryCost, subtotal, discount, total };
  }, [selectedVehicle, rentalDays, extraInsurance, extraGps, extraChildSeat, extraAirportDelivery]);

  const handleBookNow = (e) => {
    e.preventDefault();
    const mockRef = `SR-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRefNumber(mockRef);
    setIsBookingSubmitted(true);
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;
    const newRev = {
      id: `rev-custom-${Date.now()}`,
      name: newReviewName,
      rating: newReviewRating,
      tag: 'Verified Customer',
      date: 'Just now',
      comment: newReviewComment,
      avatar: newReviewName.charAt(0).toUpperCase()
    };
    setReviews([newRev, ...reviews]);
    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setReviewSuccessMessage(true);
    setTimeout(() => setReviewSuccessMessage(false), 4000);
  };

  const handleSelectVehicle = (vehicleId) => {
    setSelectedVehicleId(vehicleId);
    document.getElementById('booking-engine')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const filteredFleet = activeTab === 'all' ? FLEET : FLEET.filter(v => v.type === activeTab);

  const stats = [
    { value: '5.0', label: 'Google Rating', suffix: ' ★', icon: Star },
    { value: '24', label: 'Hour Availability', suffix: '/7', icon: Clock },
    { value: '5', label: 'Minute Express', suffix: 'm', icon: Zap },
    { value: '100', label: 'Hassle-Free', suffix: '%', icon: ShieldCheck }
  ];

  const navLinks = [
    { id: 'fleet', label: 'Our Fleet' },
    { id: 'why-choose-us', label: 'Why Us' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'location', label: 'Directions' },
    { id: 'contact', label: 'Contact' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-x-hidden font-sans">
      <ParticleBackground />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-amber-500 z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Promotion Banner */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-2.5 px-4 text-xs font-semibold text-center tracking-wide flex items-center justify-center gap-2 relative overflow-hidden z-50"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent bg-[length:200%_100%] animate-[shimmer_3s_infinite]" />
        <span className="bg-amber-400 text-slate-900 px-2.5 py-1 rounded-lg text-[10px] uppercase font-black shadow-lg relative z-10">Offer</span>
        <span className="relative z-10">Planning a longer trip? Save 10% automatically on all rentals of 5 days or more!</span>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setPickupDate('2026-07-12');
            setReturnDate('2026-07-18');
            document.getElementById('booking-engine')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="underline hover:text-amber-300 ml-1 cursor-pointer transition-colors relative z-10 font-bold"
        >
          Activate now
        </motion.button>
      </motion.div>

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}
      >
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500 ${scrolled ? 'bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10' : ''}`}>
          <div className="h-16 flex items-center justify-between">
            <motion.a
              href="#"
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20"
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Car className="w-5 h-5" />
              </motion.div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-black text-white tracking-tight">SPEED</span>
                  <span className="text-lg font-light text-slate-400 tracking-tight">RENTALS</span>
                </div>
                <span className="text-[9px] font-bold text-blue-400 tracking-widest block -mt-0.5 uppercase">Mascot &bull; Sydney Airport</span>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative px-4 py-2 text-sm font-semibold transition-colors rounded-xl ${activeSection === link.id ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-white/10 rounded-xl"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <motion.a
                href="tel:+61404154545"
                className="hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-sm font-semibold transition-all border border-white/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+61 404 154 545</span>
              </motion.a>
              <MagneticButton
                onClick={() => document.getElementById('booking-engine')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all"
              >
                Book Now
              </MagneticButton>
              <motion.button
                className="md:hidden p-2 text-slate-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                whileTap={{ scale: 0.9 }}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-28 z-40 bg-slate-900/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10 md:hidden"
          >
            <div className="space-y-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 font-semibold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(59,130,246,0.15)_0%,rgba(139,92,246,0.1)_25%,rgba(245,158,11,0.08)_50%,rgba(59,130,246,0.12)_75%,rgba(139,92,246,0.08)_100%)] bg-[length:400%_400%] animate-[aurora_15s_ease_infinite] opacity-50" />
          <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

              {/* Left Column */}
              <div className="lg:col-span-7 space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-amber-400 px-4 py-2 rounded-full text-xs font-bold shadow-lg"
                >
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>5.0 Star Rated Customer Experience &bull; Mascot NSW</span>
                </motion.div>

                <div className="space-y-6">
                  <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1]"
                  >
                    Premium Car & Van Hire Near{' '}
                    <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-amber-400 bg-clip-text text-transparent">Sydney Airport</span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-lg text-slate-400 max-w-xl font-medium leading-relaxed"
                  >
                    Fast, reliable, and hassle-free rentals available 24/7. Located on O'Riordan St, Mascot—only minutes from the terminals with seamless airport shuttle pickups.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
                >
                  <MagneticButton
                    onClick={() => document.getElementById('booking-engine')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 rounded-2xl font-bold shadow-2xl transition-all text-center flex items-center gap-2"
                  >
                    <span>Calculate Quick Quote</span>
                    <ArrowRight className="w-5 h-5" />
                  </MagneticButton>
                  <motion.a
                    href="tel:+61404154545"
                    className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="w-5 h-5 text-blue-400" />
                    <span>Call +61 404 154 545</span>
                  </motion.a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="pt-4 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400 font-semibold"
                >
                  {[
                    { icon: Plane, text: 'T1 International Terminal Pickup' },
                    { icon: Plane, text: 'T2 & T3 Domestic Terminal Pickup' },
                    { icon: Clock, text: 'Open 24 Hours • Fully Flexible' }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.15 }}
                      className="flex items-center gap-2"
                    >
                      <item.icon className="w-4 h-4 text-blue-400" />
                      <span>{item.text}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Hero Image Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group max-w-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
                  <img
                    src="https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&q=80"
                    alt="Premium Rental Car"
                    className="w-full h-80 object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <div className="flex justify-between items-end">
                      <div>
                        <motion.span
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1 }}
                          className="bg-amber-400 text-slate-900 text-[10px] uppercase font-black px-3 py-1 rounded-lg tracking-wider mb-2 inline-block"
                        >
                          Featured Luxury
                        </motion.span>
                        <h4 className="text-2xl font-bold text-white">Tesla Model S Long Range</h4>
                        <p className="text-sm text-slate-300 mt-1">Instant premium electric booking available near Mascot station</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-slate-300 block">From</span>
                        <span className="text-3xl font-black text-amber-400">$129<span className="text-sm text-white">/day</span></span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Booking Engine */}
              <div className="lg:col-span-5" id="booking-engine">
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 relative shadow-2xl border border-white/10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6, type: 'spring' }}
                    className="absolute -top-4 right-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg"
                  >
                    Live Booking System
                  </motion.div>

                  <h3 className="text-2xl font-bold text-white tracking-tight mb-1">Configure Your Rental</h3>
                  <p className="text-xs text-slate-400 mb-6">Instantly customize options and preview final cost breakdown.</p>

                  <form onSubmit={handleBookNow} className="space-y-5">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-400" />
                        Pickup & Return Location
                      </label>
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:bg-white/10 rounded-xl py-3 px-4 text-sm font-semibold text-white transition-all outline-none appearance-none cursor-pointer"
                      >
                        <option value="Mascot Head Office (182-196 O'Riordan St)">Mascot HQ (182-196 O'Riordan St) - Open 24/7</option>
                        <option value="Sydney Airport - T1 International Terminal">Sydney Airport - T1 International Terminal</option>
                        <option value="Sydney Airport - T2/T3 Domestic Terminals">Sydney Airport - T2/T3 Domestic Terminals</option>
                      </select>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'Pickup Date', value: pickupDate, setter: setPickupDate, icon: Calendar },
                        { label: 'Pickup Time', value: pickupTime, setter: setPickupTime, icon: Clock },
                        { label: 'Return Date', value: returnDate, setter: setReturnDate, icon: Calendar },
                        { label: 'Return Time', value: returnTime, setter: setReturnTime, icon: Clock }
                      ].map((field, i) => (
                        <motion.div
                          key={field.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                        >
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                            <field.icon className="w-3.5 h-3.5 text-blue-400" />
                            {field.label}
                          </label>
                          <input
                            type={field.label.includes('Date') ? 'date' : 'time'}
                            value={field.value}
                            onChange={(e) => field.setter(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:bg-white/10 rounded-xl py-3 px-3 text-xs font-semibold text-white transition-all outline-none"
                          />
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 }}
                    >
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-blue-400" />
                        Select Car or Van Category
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {FLEET.map((car) => (
                          <motion.button
                            type="button"
                            key={car.id}
                            onClick={() => setSelectedVehicleId(car.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                              selectedVehicleId === car.id 
                                ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/20' 
                                : 'border-white/10 hover:border-white/20 bg-white/5'
                            }`}
                          >
                            <span className="text-xs font-bold block text-white leading-tight">{car.name.split('/')[0]}</span>
                            <span className="text-xs font-extrabold text-blue-400 mt-2 block">${car.pricePerDay}/day</span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.0 }}
                    >
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Premium Australian Airport Services & Insurance
                      </label>
                      <div className="space-y-2.5">
                        <label className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors text-xs select-none border border-white/5">
                          <input 
                            type="checkbox" 
                            checked={extraInsurance} 
                            onChange={(e) => setExtraInsurance(e.target.checked)}
                            className="w-5 h-5 rounded border-slate-600 text-blue-500 focus:ring-blue-500 cursor-pointer bg-white/10"
                          />
                          <div className="flex-grow">
                            <span className="font-bold text-white block">No-Deductible Full Coverage</span>
                            <span className="text-slate-400 font-medium">Hassle-free, $0 excess protection — $25/day</span>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors text-xs select-none border border-white/5">
                          <input 
                            type="checkbox" 
                            checked={extraAirportDelivery} 
                            onChange={(e) => setExtraAirportDelivery(e.target.checked)}
                            className="w-5 h-5 rounded border-slate-600 text-blue-500 focus:ring-blue-500 cursor-pointer bg-white/10"
                          />
                          <div className="flex-grow">
                            <span className="font-bold text-white block">Direct Terminal VIP Valet Pick-Up</span>
                            <span className="text-slate-400 font-medium">No office transfer; valet delivers right at airport curb — $30</span>
                          </div>
                        </label>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <label className="flex items-center gap-2 p-2 rounded-lg border border-white/5 hover:bg-white/5 cursor-pointer text-xs select-none">
                            <input 
                              type="checkbox" 
                              checked={extraGps} 
                              onChange={(e) => setExtraGps(e.target.checked)}
                              className="rounded text-blue-500 cursor-pointer bg-white/10"
                            />
                            <div>
                              <span className="font-bold block text-slate-200">GPS Sat-Nav</span>
                              <span className="text-slate-500 text-[10px] font-semibold">$10/day</span>
                            </div>
                          </label>

                          <label className="flex items-center gap-2 p-2 rounded-lg border border-white/5 hover:bg-white/5 cursor-pointer text-xs select-none">
                            <input 
                              type="checkbox" 
                              checked={extraChildSeat} 
                              onChange={(e) => setExtraChildSeat(e.target.checked)}
                              className="rounded text-blue-500 cursor-pointer bg-white/10"
                            />
                            <div>
                              <span className="font-bold block text-slate-200">Child Booster</span>
                              <span className="text-slate-500 text-[10px] font-semibold">$15/day</span>
                            </div>
                          </label>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1 }}
                      className="bg-white/5 rounded-2xl p-4 border border-white/10 text-xs space-y-2"
                    >
                      <div className="flex justify-between font-bold text-slate-300">
                        <span>Duration:</span>
                        <span className="text-white bg-white/10 px-2 py-0.5 rounded text-[11px] font-extrabold">{rentalDays} {rentalDays === 1 ? 'Day' : 'Days'}</span>
                      </div>

                      <div className="flex justify-between text-slate-400">
                        <span>Vehicle Hire Base Rate:</span>
                        <span>${selectedVehicle.pricePerDay} x {rentalDays} = ${pricingBreakdown.baseTotal}</span>
                      </div>

                      {pricingBreakdown.insuranceCost > 0 && (
                        <div className="flex justify-between text-slate-400">
                          <span>Excess Coverage:</span>
                          <span>${pricingBreakdown.insuranceCost}</span>
                        </div>
                      )}

                      {pricingBreakdown.deliveryCost > 0 && (
                        <div className="flex justify-between text-slate-400">
                          <span>VIP Valet Service:</span>
                          <span>+${pricingBreakdown.deliveryCost}</span>
                        </div>
                      )}

                      {(pricingBreakdown.gpsCost > 0 || pricingBreakdown.childSeatCost > 0) && (
                        <div className="flex justify-between text-slate-400">
                          <span>Additional Add-ons:</span>
                          <span>+${pricingBreakdown.gpsCost + pricingBreakdown.childSeatCost}</span>
                        </div>
                      )}

                      {pricingBreakdown.discount > 0 ? (
                        <div className="flex justify-between text-emerald-400 font-bold bg-emerald-500/10 p-1.5 rounded">
                          <span className="flex items-center gap-1">
                            <Percent className="w-3 h-3" />
                            Multi-Day Discount (10%):
                          </span>
                          <span>-${pricingBreakdown.discount}</span>
                        </div>
                      ) : (
                        <div className="text-[10px] text-slate-500 font-medium text-right italic">
                          💡 Add {5 - rentalDays > 0 ? `${5 - rentalDays} more days` : '0 days'} to unlock 10% multi-day discount!
                        </div>
                      )}

                      <div className="pt-2 border-t border-white/10 flex justify-between items-end">
                        <div>
                          <span className="text-xs font-bold text-white block">Total Rental Estimate</span>
                          <span className="text-[10px] text-slate-500 font-medium">Includes Australian GST</span>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-black text-blue-400 tracking-tight">${pricingBreakdown.total}</span>
                          <span className="text-[10px] font-bold text-slate-500 block">AUD</span>
                        </div>
                      </div>
                    </motion.div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold py-4 px-6 rounded-2xl shadow-xl shadow-blue-500/10 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Secure Airport Booking</span>
                      <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                    </motion.button>

                    <div className="text-center">
                      <span className="text-[10px] text-slate-500 font-semibold flex items-center justify-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        No cancellation fees &bull; Pay at counter or online
                      </span>
                    </div>
                  </form>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUSTED HIGHLIGHT METRICS */}
        <section className="bg-slate-900/50 border-y border-white/5 py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
            >
              {stats.map((stat, i) => (
                <motion.div 
                  key={i} 
                  variants={itemVariants}
                  className="space-y-3 p-6 rounded-2xl hover:bg-white/5 transition-colors group"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-400"
                  >
                    <stat.icon className="w-6 h-6" />
                  </motion.div>
                  <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* WHY CHOOSE SPEED RENTALS SECTION */}
        <section id="why-choose-us" className="py-24 bg-slate-950 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeInSection className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-blue-500/20">
                Uncompromising Quality
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Why Mascot Airport Chooses Speed Rentals
              </h2>
              <p className="text-slate-400 font-medium">
                We design our service around zero friction. No long queues, no hidden fees, and absolute transparency.
              </p>
            </FadeInSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Clock, title: '24/7 Availability', desc: 'Late flight arrival or extremely early departure? Our key collection and return process is open 24 hours daily.', color: 'indigo' },
                { icon: Plane, title: 'Airport Terminal VIP Shuttle', desc: 'We organize seamless complimentary terminal pickups to transfer you to our Mascot bay in under 5 minutes.', color: 'blue' },
                { icon: ShieldCheck, title: 'Spotless Fleet Guarantee', desc: 'Every car and passenger van is thoroughly sanitized, deep cleaned, and strictly inspected before your keys are handed over.', color: 'amber' },
                { icon: Award, title: 'Hassle-Free Transactions', desc: 'No aggressive upsells. No dynamic insurance traps. Just clear rates and immediate support via phone or WhatsApp.', color: 'emerald' }
              ].map((feature, i) => (
                <FadeInSection key={i} delay={i * 0.1}>
                  <TiltCard className="h-full">
                    <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all space-y-6 group h-full">
                      <motion.div 
                        className={`w-14 h-14 rounded-2xl bg-${feature.color}-500/10 text-${feature.color}-400 flex items-center justify-center group-hover:scale-110 transition-transform`}
                        whileHover={{ rotate: 5 }}
                      >
                        <feature.icon className="w-7 h-7 stroke-[2]" />
                      </motion.div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                        <p className="text-sm text-slate-400 leading-relaxed font-medium">{feature.desc}</p>
                      </div>
                    </div>
                  </TiltCard>
                </FadeInSection>
              ))}
            </div>

            <FadeInSection delay={0.4}>
              <div className="mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                    <Navigation className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Ideally Situated in Mascot (182-196 O'Riordan St)</h4>
                    <p className="text-xs text-slate-400 font-medium">Located just 1.8km from the Domestic terminal and 2.5km from the International terminal. Easy road access to M1.</p>
                  </div>
                </div>
                <motion.a 
                  href="#location"
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors whitespace-nowrap border border-white/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Live Interactive Map
                </motion.a>
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* FLEET SHOWCASE SECTION */}
        <section id="fleet" className="py-24 bg-slate-900/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="space-y-3 text-left">
                <span className="bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-indigo-500/20 inline-block">
                  Pristine Vehicles
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                  Explore Our Versatile Fleet
                </h2>
                <p className="text-slate-400 text-sm font-medium max-w-xl">
                  Select from fuel-efficient compacts, spacious passenger movers for family trips, or high-performance zero-emission electric vehicles.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl self-start md:self-end border border-white/10">
                {[
                  { id: 'all', label: 'All Vehicles' },
                  { id: 'sedan', label: 'Sedans' },
                  { id: 'suv', label: 'SUVs' },
                  { id: 'van', label: 'Vans & Movers' },
                  { id: 'compact', label: 'Compacts' }
                ].map((tab) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === tab.id 
                        ? 'bg-white text-slate-900 shadow-lg' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>
            </FadeInSection>

            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredFleet.map((vehicle, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    key={vehicle.id}
                    onMouseEnter={() => setHoveredVehicle(vehicle.id)}
                    onMouseLeave={() => setHoveredVehicle(null)}
                    className="bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between group"
                  >
                    <div className="relative overflow-hidden aspect-[4/3] bg-slate-800">
                      <motion.img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-full object-cover"
                        animate={{ scale: hoveredVehicle === vehicle.id ? 1.1 : 1 }}
                        transition={{ duration: 0.6 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-slate-900 shadow-sm">
                        {vehicle.recommendedFor.split('&')[0]}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-slate-900/90 text-white px-3 py-1.5 rounded-xl text-sm font-black border border-white/10">
                        ${vehicle.pricePerDay}<span className="text-[10px] font-medium text-slate-400">/day</span>
                      </div>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredVehicle === vehicle.id ? 1 : 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm"
                      >
                        <div className="text-center space-y-2">
                          <div className="flex items-center justify-center gap-4 text-white text-xs font-bold">
                            <span className="flex items-center gap-1"><Gauge className="w-4 h-4" /> {vehicle.acceleration}</span>
                            <span className="flex items-center gap-1"><Wind className="w-4 h-4" /> {vehicle.range}</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <div className="p-6 flex-grow space-y-4">
                      <div>
                        <h3 className="text-lg font-extrabold text-white leading-tight group-hover:text-blue-400 transition-colors">
                          {vehicle.name.split('/')[0]}
                        </h3>
                        <span className="text-xs text-slate-500 font-semibold">{vehicle.name.split('/')[1] || 'Premium Range'}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-y-2 gap-x-1 border-y border-white/10 py-3 text-[11px] text-slate-400 font-semibold">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-blue-400" />
                          <span>{vehicle.seats} Seats</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                          <span>{vehicle.luggage} Cases</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
                          <span>{vehicle.gearbox}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          <span>{vehicle.fuel}</span>
                        </div>
                      </div>

                      <ul className="space-y-1">
                        {vehicle.features.slice(0, 3).map((feat, index) => (
                          <li key={index} className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 pt-0 grid grid-cols-2 gap-2">
                      <motion.button
                        onClick={() => setQuickviewVehicle(vehicle)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 rounded-xl transition-colors text-center cursor-pointer border border-white/10"
                      >
                        Specs Details
                      </motion.button>
                      <motion.button
                        onClick={() => handleSelectVehicle(vehicle.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-bold py-2.5 rounded-xl transition-colors text-center shadow-lg shadow-blue-500/10 cursor-pointer"
                      >
                        Quote &bull; Rent
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* INTERACTIVE REVIEW CENTER */}
        <section id="reviews" className="py-24 bg-slate-950 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-950 to-slate-950" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeInSection className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 shadow-sm text-xs font-bold text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Live Google Maps Reviews</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Highly Recommended &bull; 5.0 Rating
              </h2>
              <p className="text-slate-400 text-sm font-medium">
                Here is what our verified clients have to say about our O'Riordan St Mascot Sydney car rental services.
              </p>
            </FadeInSection>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

              {/* Testimonials Display */}
              <div className="lg:col-span-7 space-y-6">
                <AnimatePresence mode="popLayout">
                  {reviews.map((rev, i) => (
                    <motion.div
                      key={rev.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ delay: i * 0.1 }}
                      layout
                      className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-white/20 shadow-lg hover:shadow-xl transition-all space-y-4"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-sm uppercase">
                            {rev.avatar || rev.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-white">{rev.name}</h4>
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded">
                              {rev.tag}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-slate-500 font-semibold">{rev.date}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${
                              i < rev.rating ? 'fill-amber-400 stroke-amber-400' : 'text-slate-600'
                            }`} 
                          />
                        ))}
                        <span className="text-xs font-extrabold text-slate-400 ml-1">5.0</span>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed font-medium">
                        "{rev.comment}"
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Submit Review Card */}
              <div className="lg:col-span-5 bg-white/5 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-white/10 shadow-lg">
                <div className="space-y-2 mb-6">
                  <h3 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-400" />
                    Share Your Feedback
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">Have you rented from us recently? Submit your quick review live!</p>
                </div>

                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Alex Lartchenkov"
                      value={newReviewName}
                      onChange={(e) => setNewReviewName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:bg-white/10 rounded-xl py-2.5 px-4 text-xs font-semibold text-white outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Rating (Stars)
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.button
                          type="button"
                          key={star}
                          onClick={() => setNewReviewRating(star)}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-1 cursor-pointer"
                        >
                          <Star 
                            className={`w-7 h-7 transition-colors ${
                              star <= newReviewRating 
                                ? 'fill-amber-400 stroke-amber-400' 
                                : 'text-slate-600 stroke-slate-600'
                            }`} 
                          />
                        </motion.button>
                      ))}
                      <span className="text-xs font-extrabold text-slate-300 ml-2">({newReviewRating} Stars)</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Your Testimonial
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Share your experience... (e.g. communication, hassle-free transaction, vehicle quality)"
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:bg-white/10 rounded-xl py-2.5 px-4 text-xs font-semibold text-white outline-none transition-all resize-none"
                      required
                    ></textarea>
                  </div>

                  <AnimatePresence>
                    {reviewSuccessMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -10, height: 0 }}
                        className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 font-semibold flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        <span>Thank you! Your verified review has been posted on the live board.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs py-3 rounded-xl shadow-lg transition-colors cursor-pointer"
                  >
                    Publish Verified Review
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* MAP & LOCATION SECTION */}
        <section id="location" className="py-24 bg-slate-900/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              <div className="lg:col-span-5 space-y-6">
                <FadeInSection>
                  <span className="bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-blue-500/20 inline-block">
                    Sydney Location Guide
                  </span>
                </FadeInSection>

                <FadeInSection delay={0.1}>
                  <div className="space-y-3">
                    <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                      Visit Our Mascot Headquarters
                    </h2>
                    <p className="text-slate-400 text-sm font-medium">
                      Conveniently located on O'Riordan St. We service all terminals at Sydney Kingsford Smith Airport.
                    </p>
                  </div>
                </FadeInSection>

                <FadeInSection delay={0.2}>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 space-y-4">
                    <div className="flex gap-3">
                      <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-white">Physical Address</h4>
                        <p className="text-xs text-slate-400">182-196 O'Riordan St, Mascot NSW 2020, Australia</p>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText("182-196 O'Riordan St, Mascot NSW 2020, Australia");
                            alert('Address copied to clipboard!');
                          }}
                          className="text-[10px] font-bold text-blue-400 hover:underline mt-1 block"
                        >
                          Copy address
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Clock className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-white">Operating Hours</h4>
                        <p className="text-xs text-slate-400">Open 24 hours / 7 days a week (including holidays)</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Navigation className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-white">Terminal Proximities</h4>
                        <div className="grid grid-cols-2 gap-2 mt-1 text-[11px] text-slate-400 font-semibold">
                          <span className="bg-white/5 p-1.5 rounded border border-white/10">&#9992; T1 International: 2.5km</span>
                          <span className="bg-white/5 p-1.5 rounded border border-white/10">&#9992; T2/T3 Domestic: 1.8km</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeInSection>

                <FadeInSection delay={0.3}>
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Simulate Map View & Directions:</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'HQ', label: 'Mascot Head Office' },
                        { id: 'T1', label: 'T1 International Guide' },
                        { id: 'T2_T3', label: 'T2 / T3 Domestic Guide' }
                      ].map((btn) => (
                        <motion.button
                          key={btn.id}
                          onClick={() => setSelectedTerminal(btn.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`py-2 px-3 rounded-xl text-[10px] font-extrabold border transition-all cursor-pointer ${
                            selectedTerminal === btn.id 
                              ? 'bg-white border-white text-slate-900 shadow-lg' 
                              : 'bg-white/5 border-white/10 hover:border-white/20 text-slate-300'
                          }`}
                        >
                          {btn.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </FadeInSection>
              </div>

              {/* Interactive Map */}
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-800 aspect-video lg:aspect-[1.4/1]"
                >
                  <div className="absolute inset-0 bg-slate-800 flex flex-col justify-between p-6">

                    {/* Map Graphic Simulation */}
                    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
                      <div className="absolute top-[20%] left-[-10%] w-[120%] h-8 bg-slate-600 rotate-[5deg]"></div>
                      <div className="absolute top-[-10%] left-[45%] w-12 h-[120%] bg-slate-600 rotate-[-15deg]"></div>
                      <div className="absolute top-[-10%] left-[80%] w-10 h-[120%] bg-slate-600 rotate-[-10deg]"></div>
                      <div className="absolute bottom-0 left-0 w-full h-[25%] bg-blue-500/30"></div>
                      <div className="absolute bottom-[25%] left-[10%] w-[50%] h-[30%] border-4 border-dashed border-slate-500/40 bg-slate-700/40 rounded-lg"></div>
                    </div>

                    {/* Interactive Markers */}
                    <motion.div 
                      className={`absolute top-[25%] left-[43%] transition-all duration-300 ${
                        selectedTerminal === 'HQ' ? 'scale-110 z-20' : 'scale-90 opacity-60 z-10'
                      }`}
                      animate={{ y: selectedTerminal === 'HQ' ? [0, -5, 0] : 0 }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <div className="relative flex flex-col items-center">
                        <div className="bg-blue-500 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full shadow-md whitespace-nowrap border-2 border-white">
                          Speed Rentals Mascot HQ
                        </div>
                        <div className="w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm -mt-0.5"></div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className={`absolute bottom-[35%] left-[18%] transition-all duration-300 ${
                        selectedTerminal === 'T1' ? 'scale-110 z-20' : 'scale-90 opacity-60 z-10'
                      }`}
                      animate={{ y: selectedTerminal === 'T1' ? [0, -5, 0] : 0 }}
                      transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                    >
                      <div className="relative flex flex-col items-center">
                        <div className="bg-indigo-500 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full shadow-md whitespace-nowrap border-2 border-white">
                          &#9992; T1 International Terminal
                        </div>
                        <div className="w-3 h-3 bg-indigo-500 rounded-full border-2 border-white shadow-sm -mt-0.5"></div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className={`absolute bottom-[40%] left-[62%] transition-all duration-300 ${
                        selectedTerminal === 'T2_T3' ? 'scale-110 z-20' : 'scale-90 opacity-60 z-10'
                      }`}
                      animate={{ y: selectedTerminal === 'T2_T3' ? [0, -5, 0] : 0 }}
                      transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                    >
                      <div className="relative flex flex-col items-center">
                        <div className="bg-indigo-500 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full shadow-md whitespace-nowrap border-2 border-white">
                          &#9992; T2/T3 Domestic Terminals
                        </div>
                        <div className="w-3 h-3 bg-indigo-500 rounded-full border-2 border-white shadow-sm -mt-0.5"></div>
                      </div>
                    </motion.div>

                    {/* Route Lines */}
                    <AnimatePresence>
                      {selectedTerminal === 'T1' && (
                        <motion.svg
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 w-full h-full pointer-events-none"
                        >
                          <motion.path
                            d="M 220 220 Q 250 180 320 120"
                            fill="transparent"
                            stroke="#3b82f6"
                            strokeWidth="3"
                            strokeDasharray="6,4"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                          />
                        </motion.svg>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {selectedTerminal === 'T2_T3' && (
                        <motion.svg
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 w-full h-full pointer-events-none"
                        >
                          <motion.path
                            d="M 440 200 Q 380 160 320 120"
                            fill="transparent"
                            stroke="#3b82f6"
                            strokeWidth="3"
                            strokeDasharray="6,4"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                          />
                        </motion.svg>
                      )}
                    </AnimatePresence>

                    {/* Map Controls */}
                    <div className="flex justify-between items-start z-10">
                      <div className="bg-slate-900/95 backdrop-blur shadow-sm rounded-xl p-3 max-w-xs border border-white/10">
                        <h4 className="text-xs font-extrabold text-white">Map Simulator Controls</h4>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">Showing pickup shuttle route to Mascot O'Riordan St bay.</p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => alert('Zoom simulation active')} 
                          className="w-8 h-8 rounded-lg bg-slate-900 border border-white/10 shadow-sm flex items-center justify-center font-bold text-white text-sm hover:bg-slate-800 cursor-pointer"
                        >
                          +
                        </motion.button>
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => alert('Zoom simulation active')} 
                          className="w-8 h-8 rounded-lg bg-slate-900 border border-white/10 shadow-sm flex items-center justify-center font-bold text-white text-sm hover:bg-slate-800 cursor-pointer"
                        >
                          -
                        </motion.button>
                      </div>
                    </div>

                    {/* Bottom Info */}
                    <motion.div 
                      className="bg-slate-900/95 backdrop-blur text-white p-4 rounded-2xl z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border border-white/10"
                      layout
                    >
                      <div>
                        <span className="text-[9px] uppercase font-bold text-amber-400 tracking-wider">Directions Guide</span>
                        <h5 className="text-xs font-bold">
                          {selectedTerminal === 'HQ' && 'Mascot Head Office Base Station'}
                          {selectedTerminal === 'T1' && 'T1 International Terminals Shuttle Route'}
                          {selectedTerminal === 'T2_T3' && 'T2/T3 Domestic Terminals Shuttle Route'}
                        </h5>
                        <p className="text-[10px] text-slate-400">
                          {selectedTerminal === 'HQ' && 'Conveniently opposite Mascot local parks, with 24/7 key lockers.'}
                          {selectedTerminal === 'T1' && 'Shuttle meets at Arrivals Bay 12. Average transfer time: 6 minutes.'}
                          {selectedTerminal === 'T2_T3' && 'Shuttle meets near Priority Pickup. Average transfer time: 4 minutes.'}
                        </p>
                      </div>
                      <a 
                        href="https://maps.google.com/?q=182-196+O'Riordan+St,+Mascot+NSW+2020,+Australia" 
                        target="_blank" 
                        rel="noreferrer"
                        className="bg-white text-slate-900 px-3.5 py-1.5 rounded-xl text-[10px] font-extrabold shrink-0 hover:bg-slate-100 transition-colors whitespace-nowrap"
                      >
                        Open Real Maps
                      </a>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT CTA SECTION */}
        <section id="contact" className="bg-gradient-to-tr from-slate-950 via-indigo-950 to-slate-950 text-white py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">

            <FadeInSection className="max-w-2xl mx-auto space-y-4">
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                Redesign Concept Pitch For Speed Rentals Mascot
              </span>
              <h2 className="text-3xl sm:text-6xl font-black tracking-tight leading-tight">
                Ready to secure your Sydney Airport car hire?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                Whether you need a premium Tesla sedan for business or a spacious multi-seat passenger mover, we have you fully sorted with a 5.0-star experience.
              </p>
            </FadeInSection>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-4"
            >
              {[
                { icon: Phone, label: 'Direct Hotline 24/7', value: '+61 404 154 545', href: 'tel:+61404154545', color: 'blue' },
                { icon: MapPin, label: 'Mascot Depot NSW', value: "182-196 O'Riordan St", href: '#location', color: 'indigo' },
                { icon: Clock, label: 'Availability', value: 'Open 24 Hours / 7 Days', href: null, color: 'amber' }
              ].map((item, i) => (
                <motion.div key={i} variants={itemVariants}>
                  {item.href ? (
                    <motion.a
                      href={item.href}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl transition-all flex flex-col items-center space-y-3 group block"
                    >
                      <div className={`w-10 h-10 rounded-xl bg-${item.color}-500/20 text-${item.color}-400 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{item.label}</span>
                      <span className="text-lg font-bold">{item.value}</span>
                    </motion.a>
                  ) : (
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center space-y-3">
                      <div className={`w-10 h-10 rounded-xl bg-${item.color}-500/20 text-${item.color}-400 flex items-center justify-center`}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{item.label}</span>
                      <span className="text-lg font-bold">{item.value}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            <FadeInSection delay={0.3} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <motion.a 
                href="#booking-engine"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
              >
                Instant Online Booking
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="sms:+61404154545"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-900 font-extrabold px-8 py-4 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                SMS / WhatsApp Booking
              </motion.a>
            </FadeInSection>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-white/10 py-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white">
                  <Car className="w-4 h-4" />
                </div>
                <span className="text-sm font-black text-white tracking-tight">SPEED RENTALS</span>
              </div>
              <p className="text-slate-500 font-medium leading-relaxed">
                Premium car & passenger van hire business situated on O'Riordan St Mascot, Sydney NSW. Open 24/7.
              </p>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="text-white font-extrabold text-[11px] ml-1">5.0 Star rated (5 reviews)</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">Sitemap</h4>
              <ul className="space-y-2 font-medium">
                <li><a href="#fleet" className="hover:text-blue-400 transition-colors">Our Premium Fleet</a></li>
                <li><a href="#why-choose-us" className="hover:text-blue-400 transition-colors">Why Speed Rentals Mascot</a></li>
                <li><a href="#reviews" className="hover:text-blue-400 transition-colors">Verified Client Reviews</a></li>
                <li><a href="#location" className="hover:text-blue-400 transition-colors">Airport Shuttle Directions</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">Accepted Payments</h4>
              <p className="text-slate-500 leading-relaxed font-medium">
                We support completely automated payment gateways as well as counter-based card checkout.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-bold text-slate-300">
                <span className="bg-white/5 px-2.5 py-1 rounded border border-white/10">Credit Cards</span>
                <span className="bg-white/5 px-2.5 py-1 rounded border border-white/10">Debit Cards</span>
                <span className="bg-white/5 px-2.5 py-1 rounded border border-white/10">NFC Mobile Pay</span>
                <span className="bg-white/5 px-2.5 py-1 rounded border border-white/10">Apple Pay</span>
                <span className="bg-white/5 px-2.5 py-1 rounded border border-white/10">Google Pay</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">Redesign Proposal</h4>
              <p className="text-slate-500 leading-relaxed font-medium">
                This custom high-converting website layout proposal was designed especially for Speed Rentals. All details are derived from publicly verified maps metadata.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500 font-medium">
            <span>&copy; {new Date().getFullYear()} Speed Rentals Mascot. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-blue-400 transition-colors">Rental Agreement Terms</a>
              <a href="#shuttle-policy" className="hover:text-blue-400 transition-colors">Airport Shuttle Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {quickviewVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickviewVehicle(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 max-w-lg w-full z-10 relative flex flex-col"
            >
              <motion.button 
                onClick={() => setQuickviewVehicle(null)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full cursor-pointer transition-colors z-20"
              >
                <X className="w-4 h-4" />
              </motion.button>

              <div className="relative aspect-video bg-slate-800">
                <img 
                  src={quickviewVehicle.image} 
                  alt={quickviewVehicle.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white px-3 py-1.5 rounded-xl font-black text-sm border border-white/10">
                  ${quickviewVehicle.pricePerDay} / day estimate
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded tracking-wider border border-blue-500/20">
                    {quickviewVehicle.type.toUpperCase()} SPECIFICATIONS
                  </span>
                  <h3 className="text-2xl font-black text-white mt-2">{quickviewVehicle.name.split('/')[0]}</h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">Recommended for: {quickviewVehicle.recommendedFor}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-xs font-bold text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <Users className="w-4.5 h-4.5 text-blue-400" />
                    <span>{quickviewVehicle.seats} Seating Capacity</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="w-4.5 h-4.5 text-blue-400" />
                    <span>{quickviewVehicle.luggage} Standard Luggage Bags</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-4.5 h-4.5 text-blue-400" />
                    <span>{quickviewVehicle.gearbox} Transmission</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4.5 h-4.5 text-amber-400" />
                    <span>{quickviewVehicle.fuel} Drive Engine</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">Key Inclusions:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {quickviewVehicle.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
                        <Check className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-3">
                  <motion.button
                    onClick={() => setQuickviewVehicle(null)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3.5 rounded-2xl transition-colors cursor-pointer text-center border border-white/10"
                  >
                    Close Specs
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      handleSelectVehicle(quickviewVehicle.id);
                      setQuickviewVehicle(null);
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-bold py-3.5 rounded-2xl transition-colors cursor-pointer text-center shadow-lg shadow-blue-500/10"
                  >
                    Select vehicle
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BOOKING CONFIRMATION MODAL */}
      <AnimatePresence>
        {isBookingSubmitted && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingSubmitted(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 max-w-md w-full z-10 relative p-6 sm:p-8 space-y-6 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto shadow-sm border border-emerald-500/20"
              >
                <CheckCircle className="w-10 h-10 stroke-[2]" />
              </motion.div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white tracking-tight">Booking Request Received!</h3>
                <p className="text-xs text-slate-400 font-medium">Your reference number is <span className="font-bold text-white">{bookingRefNumber}</span></p>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-xs text-left space-y-2.5 font-medium text-slate-300">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-white">Vehicle selected:</span>
                  <span className="text-blue-400 font-bold">{selectedVehicle.name.split('/')[0]}</span>
                </div>

                <div className="flex justify-between">
                  <span>Pickup date/time:</span>
                  <span className="text-white font-bold">{pickupDate} &bull; {pickupTime}</span>
                </div>

                <div className="flex justify-between">
                  <span>Return date/time:</span>
                  <span className="text-white font-bold">{returnDate} &bull; {returnTime}</span>
                </div>

                <div className="flex justify-between">
                  <span>Pickup location:</span>
                  <span className="text-white font-bold text-right max-w-[200px] leading-tight truncate">{pickupLocation}</span>
                </div>

                <div className="flex justify-between border-t border-white/10 pt-2.5 font-bold text-white">
                  <span className="text-white">Amount to pay at Mascot base:</span>
                  <span className="text-base font-black text-blue-400">${pricingBreakdown.total} AUD</span>
                </div>
              </div>

              <div className="text-xs text-slate-400 leading-relaxed font-medium">
                Our representative will SMS/Email you within 5 minutes to confirm availability and schedule your complimentary terminal shuttle transfer.
              </div>

              <div className="pt-2 flex gap-3">
                <motion.a
                  href="tel:+61404154545"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 border border-white/10"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>Call to Verify</span>
                </motion.a>
                <motion.button
                  onClick={() => setIsBookingSubmitted(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/10 cursor-pointer"
                >
                  Done
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Mobile Action Bar */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2.5 sm:hidden">
        <motion.a 
          href="tel:+61404154545"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30"
        >
          <Phone className="w-5 h-5 fill-white" />
        </motion.a>
        <motion.a 
          href="#booking-engine"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg"
        >
          <Car className="w-5 h-5" />
        </motion.a>
      </div>
    </div>
  );
}
