import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MapPin, Clock, Star, Instagram, ChevronUp, Menu as MenuIcon, X, ExternalLink, Utensils, Music, Martini, Users, MessageCircle } from 'lucide-react'

type TabType = 'home' | 'menu' | 'reviews' | 'info' | 'instagram'

const tabs: { id: TabType; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'info', label: 'Info & Hours' },
  { id: 'instagram', label: 'Instagram' },
]

const WHATSAPP_URL = 'https://wa.me/233594815559'

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home')
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7] font-['Poppins']">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#FFF8E7]/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#8B5A2B] rounded-xl flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 64 64" className="w-7 h-7 md:w-8 md:h-8" fill="none">
                  <rect width="64" height="64" rx="12" fill="#8B5A2B"/>
                  <path d="M20 24 L24 20 L40 20 L44 24 L44 40 L40 44 L24 44 L20 40 Z" fill="#D4A373" stroke="#F4A261" strokeWidth="2"/>
                  <path d="M26 28 L38 28 L36 36 L28 36 Z" fill="#8B5A2B"/>
                  <circle cx="32" cy="32" r="4" fill="#F4A261"/>
                  <path d="M16 48 Q32 56 48 48" stroke="#F4A261" strokeWidth="3" strokeLinecap="round" fill="none"/>
                  <path d="M14 52 Q32 60 50 52" stroke="#F4A261" strokeWidth="2" strokeLinecap="round" fill="none"/>
                </svg>
              </div>
              <div>
                <h1 className="font-['Playfair_Display'] font-bold text-[#8B5A2B] text-lg md:text-xl leading-tight">
                  Brown Sugar
                </h1>
                <p className="text-[#D4A373] text-xs font-medium tracking-wide">LOUNGE & RESTAURANT</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                    activeTab === tab.id
                      ? 'text-[#8B5A2B] bg-[#D4A373]/20'
                      : 'text-[#4A2C2A]/70 hover:text-[#8B5A2B] hover:bg-[#D4A373]/10'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#F4A261] rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#8B5A2B] hover:bg-[#D4A373]/20 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden overflow-hidden"
              >
                <nav className="py-4 flex flex-col gap-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id)
                        setMobileMenuOpen(false)
                      }}
                      className={`px-4 py-3 text-left text-sm font-medium transition-all rounded-lg ${
                        activeTab === tab.id
                          ? 'text-[#8B5A2B] bg-[#D4A373]/20'
                          : 'text-[#4A2C2A]/70 hover:text-[#8B5A2B] hover:bg-[#D4A373]/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && <HomeTab key="home" onViewMenu={() => setActiveTab('menu')} />}
          {activeTab === 'menu' && <MenuTab key="menu" />}
          {activeTab === 'reviews' && <ReviewsTab key="reviews" />}
          {activeTab === 'info' && <InfoTab key="info" />}
          {activeTab === 'instagram' && <InstagramTab key="instagram" />}
        </AnimatePresence>
      </main>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 transition-all duration-300 hover:scale-105"
      >
        <MessageCircle size={20} className="animate-pulse" />
        <span className="font-semibold hidden sm:inline">Order on WhatsApp</span>
      </a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-40 bg-[#F4A261] hover:bg-[#E8914F] text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-[#8B5A2B] text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo & About */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#D4A373] rounded-xl flex items-center justify-center">
                  <svg viewBox="0 0 64 64" className="w-8 h-8" fill="none">
                    <rect width="64" height="64" rx="12" fill="#8B5A2B"/>
                    <path d="M20 24 L24 20 L40 20 L44 24 L44 40 L40 44 L24 44 L20 40 Z" fill="#D4A373" stroke="#F4A261" strokeWidth="2"/>
                    <circle cx="32" cy="32" r="4" fill="#F4A261"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] font-bold text-xl">Brown Sugar</h3>
                  <p className="text-[#D4A373] text-sm">Lounge & Restaurant</p>
                </div>
              </div>
              <p className="text-[#D4A373]/80 text-sm leading-relaxed max-w-md">
                A cozy dining spot in Accra known for its relaxed atmosphere and diverse menu. 
                Experience great cocktails, live music, and delicious food.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-['Playfair_Display'] font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#F4A261] mt-0.5 flex-shrink-0" />
                  <span className="text-[#D4A373]/90">25 Orphan Cres, Labone, Accra, Ghana</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-[#F4A261] flex-shrink-0" />
                  <a href="tel:+233594815559" className="text-[#D4A373]/90 hover:text-[#F4A261] transition-colors">
                    +233 59 481 5559
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={18} className="text-[#F4A261] flex-shrink-0" />
                  <span className="text-[#D4A373]/90">Daily, 10am – Late</span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-['Playfair_Display'] font-semibold text-lg mb-4">Connect</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="https://brownsugargha.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#D4A373]/90 hover:text-[#F4A261] transition-colors"
                  >
                    <ExternalLink size={16} />
                    brownsugargha.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/brownsugargha_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#D4A373]/90 hover:text-[#F4A261] transition-colors"
                  >
                    <Instagram size={18} />
                    @brownsugargha_
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#D4A373]/30 mt-10 pt-6 text-center">
            <p className="text-[#D4A373]/70 text-sm">
              © {new Date().getFullYear()} Brown Sugar Lounge and Restaurant, Accra. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Home Tab Component
function HomeTab({ onViewMenu }: { onViewMenu: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2A]/90 via-[#4A2C2A]/40 to-transparent z-10" />
        <img
          src="/images/fried-rice-chicken.jpg"
          alt="Fried Rice with Grilled Chicken - Brown Sugar signature dish"
          className="w-full h-[60vh] md:h-[70vh] object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-[#F4A261] text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                <Star size={12} fill="currentColor" />
                4.0 (44 reviews)
              </span>
              <span className="bg-[#D4A373]/90 text-white px-3 py-1 rounded-full text-xs font-semibold">
                GH₵100–150 per person
              </span>
            </div>
            <h2 className="font-['Playfair_Display'] font-bold text-4xl md:text-6xl text-white mb-3 leading-tight">
              Brown Sugar
            </h2>
            <p className="text-[#F4A261] text-lg md:text-xl font-medium mb-4">
              Outdoor seating · Great cocktails · Live music
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg"
              >
                <MessageCircle size={18} />
                Order on WhatsApp
              </a>
              <button
                onClick={onViewMenu}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-2 border-white/30 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
              >
                View Menu
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="font-['Playfair_Display'] font-bold text-3xl md:text-4xl text-[#8B5A2B] mb-6">
            Your Cozy Escape in Labone
          </h3>
          <p className="text-[#4A2C2A]/80 text-lg leading-relaxed mb-8">
            Brown Sugar Lounge and Restaurant is your cozy escape in Labone, Accra. Enjoy delicious fried rice with grilled chicken, assorted beef fried rice, and more – all paired with great cocktails and live music. Dine outdoors or inside, and let the good vibes roll.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-[#FFF8E7] px-4 py-2 rounded-full">
              <Utensils size={20} className="text-[#F4A261]" />
              <span className="text-[#4A2C2A] font-medium">Delicious Food</span>
            </div>
            <div className="flex items-center gap-2 bg-[#FFF8E7] px-4 py-2 rounded-full">
              <Martini size={20} className="text-[#F4A261]" />
              <span className="text-[#4A2C2A] font-medium">Great Cocktails</span>
            </div>
            <div className="flex items-center gap-2 bg-[#FFF8E7] px-4 py-2 rounded-full">
              <Music size={20} className="text-[#F4A261]" />
              <span className="text-[#4A2C2A] font-medium">Live Music</span>
            </div>
            <div className="flex items-center gap-2 bg-[#FFF8E7] px-4 py-2 rounded-full">
              <Users size={20} className="text-[#F4A261]" />
              <span className="text-[#4A2C2A] font-medium">Group Friendly</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Menu Tab Component
function MenuTab() {
  const menuItems = [
    {
      name: 'Fried Rice with Grilled Chicken',
      description: 'Fluffy fried rice topped with juicy grilled chicken',
      image: '/images/fried-rice-chicken.jpg',
      category: 'Signature Dish',
      featured: true,
    },
    {
      name: 'Assorted Beef Fried Rice',
      description: 'Fried rice with assorted beef cuts',
      image: '/images/beef-fried-rice.jpg',
      category: 'Signature Dish',
      featured: true,
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-center mb-12">
        <h2 className="font-['Playfair_Display'] font-bold text-4xl md:text-5xl text-[#8B5A2B] mb-4">
          Our Menu
        </h2>
        <p className="text-[#4A2C2A]/70 text-lg max-w-2xl mx-auto">
          Discover our signature dishes and special offerings, crafted with love and the finest ingredients.
        </p>
      </div>

      {/* Featured Dishes */}
      <div className="mb-12">
        <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#8B5A2B] mb-6 flex items-center gap-2">
          <span className="w-8 h-0.5 bg-[#F4A261]"></span>
          Signature Dishes
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#F4A261] text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-['Playfair_Display'] font-bold text-xl text-[#8B5A2B] mb-2">
                  {item.name}
                </h4>
                <p className="text-[#4A2C2A]/70 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* More Offerings */}
      <div className="mb-12">
        <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#8B5A2B] mb-6 flex items-center gap-2">
          <span className="w-8 h-0.5 bg-[#F4A261]"></span>
          More Offerings
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Utensils, title: 'Small Plates', desc: 'Appetizers & starters' },
            { icon: Martini, title: 'Cocktails', desc: 'Signature drinks' },
            { icon: Music, title: 'Live Music', desc: 'Night specials' },
            { icon: Users, title: 'Group Dining', desc: 'Sharing platters' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              className="bg-gradient-to-br from-[#D4A373]/20 to-[#F4A261]/20 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#8B5A2B] rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon size={28} className="text-[#F4A261]" />
              </div>
              <h4 className="font-semibold text-[#8B5A2B] mb-1">{item.title}</h4>
              <p className="text-[#4A2C2A]/60 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-[#8B5A2B] to-[#6B4423] rounded-3xl p-8 md:p-12 text-center">
        <h3 className="font-['Playfair_Display'] font-bold text-2xl md:text-3xl text-white mb-4">
          Explore Our Full Menu
        </h3>
        <p className="text-[#D4A373]/90 mb-6 max-w-xl mx-auto">
          Visit our website for the complete menu, daily specials, and seasonal offerings.
        </p>
        <a
          href="https://brownsugargha.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#F4A261] hover:bg-[#E8914F] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
        >
          View Full Menu
          <ExternalLink size={18} />
        </a>
      </div>
    </motion.div>
  )
}

// Reviews Tab Component
function ReviewsTab() {
  const reviews = [
    {
      text: "Cozy atmosphere and friendly staff. The perfect spot for a relaxed evening in Accra.",
      author: "Google Reviewer",
      rating: 5,
    },
    {
      text: "The fried rice with grilled chicken is delicious! Perfect portions and amazing flavors.",
      author: "Google Reviewer",
      rating: 5,
    },
    {
      text: "Great place for live music and cocktails. The vibes are unmatched in Labone.",
      author: "Google Reviewer",
      rating: 4,
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Rating Overview */}
      <div className="bg-gradient-to-br from-[#8B5A2B] to-[#6B4423] rounded-3xl p-8 md:p-12 text-center text-white mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          {[...Array(4)].map((_, i) => (
            <Star key={i} size={32} className="fill-[#F4A261] text-[#F4A261]" />
          ))}
          <Star size={32} className="text-[#F4A261]/50" />
        </div>
        <div className="font-['Playfair_Display'] font-bold text-5xl md:text-6xl mb-2">4.0</div>
        <p className="text-[#D4A373] text-lg">Based on 44 Google Reviews</p>
      </div>

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-[#F4A261] text-[#F4A261]" />
              ))}
              {[...Array(5 - review.rating)].map((_, i) => (
                <Star key={i} size={16} className="text-[#D4A373]/30" />
              ))}
            </div>
            <p className="text-[#4A2C2A]/80 text-sm leading-relaxed mb-4 italic">
              "{review.text}"
            </p>
            <p className="text-[#8B5A2B] font-semibold text-sm">– {review.author}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 bg-[#F4A261] hover:bg-[#E8914F] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
        >
          <Star size={20} className="fill-white" />
          Read All 44 Reviews on Google
          <ExternalLink size={18} />
        </a>
      </div>
    </motion.div>
  )
}

// Info Tab Component
function InfoTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-center mb-12">
        <h2 className="font-['Playfair_Display'] font-bold text-4xl md:text-5xl text-[#8B5A2B] mb-4">
          Info & Hours
        </h2>
        <p className="text-[#4A2C2A]/70 text-lg max-w-2xl mx-auto">
          Everything you need to know about visiting Brown Sugar Lounge and Restaurant.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact & Location */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#8B5A2B] mb-6 flex items-center gap-2">
            <MapPin className="text-[#F4A261]" />
            Location & Contact
          </h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-[#8B5A2B] font-semibold mb-2">Address</h4>
              <a
                href="https://maps.google.com/?q=Brown+Sugar+Lounge+Labone+Accra"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4A2C2A]/80 hover:text-[#F4A261] transition-colors flex items-start gap-2"
              >
                <span>25 Orphan Cres, Labone, Accra, Ghana</span>
                <ExternalLink size={16} className="flex-shrink-0 mt-1" />
              </a>
            </div>
            <div>
              <h4 className="text-[#8B5A2B] font-semibold mb-2">Phone</h4>
              <a
                href="tel:+233594815559"
                className="text-[#4A2C2A]/80 hover:text-[#F4A261] transition-colors flex items-center gap-2"
              >
                <Phone size={18} />
                <span>+233 59 481 5559</span>
              </a>
            </div>
            <div>
              <h4 className="text-[#8B5A2B] font-semibold mb-2">Website</h4>
              <a
                href="https://brownsugargha.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4A2C2A]/80 hover:text-[#F4A261] transition-colors flex items-center gap-2"
              >
                <span>brownsugargha.com</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Hours & Info */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#8B5A2B] mb-6 flex items-center gap-2">
            <Clock className="text-[#F4A261]" />
            Hours & Info
          </h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-[#8B5A2B] font-semibold mb-2">Opening Hours</h4>
              <div className="flex items-center gap-2">
                <span className="bg-[#F4A261]/20 text-[#8B5A2B] px-3 py-1 rounded-full text-sm font-medium">
                  Closed · Opens 10am
                </span>
              </div>
              <p className="text-[#4A2C2A]/60 text-sm mt-2">Daily, 10am – Late</p>
            </div>
            <div>
              <h4 className="text-[#8B5A2B] font-semibold mb-2">Price Range</h4>
              <p className="text-[#4A2C2A]/80">GH₵100–150 per person</p>
            </div>
            <div>
              <h4 className="text-[#8B5A2B] font-semibold mb-2">Popular Times</h4>
              <p className="text-[#4A2C2A]/80">Usually a little busy at 6pm</p>
              <p className="text-[#4A2C2A]/60 text-sm">No wait time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mt-8 bg-white rounded-3xl p-8 shadow-xl">
        <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#8B5A2B] mb-6">
          Features & Amenities
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Utensils, title: 'Outdoor Seating' },
            { icon: Martini, title: 'Great Cocktails' },
            { icon: Music, title: 'Live Music' },
            { icon: Users, title: 'Group Friendly' },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-[#FFF8E7] rounded-xl p-4"
            >
              <div className="w-10 h-10 bg-[#8B5A2B] rounded-full flex items-center justify-center flex-shrink-0">
                <feature.icon size={20} className="text-[#F4A261]" />
              </div>
              <span className="text-[#4A2C2A] font-medium">{feature.title}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// Instagram Tab Component
function InstagramTab() {
  const galleryImages = [
    {
      src: '/images/fried-rice-chicken.jpg',
      alt: 'Fried Rice with Grilled Chicken',
      title: 'Signature Dish',
    },
    {
      src: '/images/beef-fried-rice.jpg',
      alt: 'Assorted Beef Fried Rice',
      title: 'Beef Fried Rice',
    },
    {
      src: '/images/lounge-interior.jpg',
      alt: 'Lounge interior with live music',
      title: 'Our Lounge',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Instagram Header */}
      <div className="bg-gradient-to-r from-[#8B5A2B] via-[#D4A373] to-[#F4A261] rounded-3xl p-8 md:p-12 text-center text-white mb-12">
        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
          <Instagram size={40} />
        </div>
        <h2 className="font-['Playfair_Display'] font-bold text-3xl md:text-4xl mb-2">@brownsugargha_</h2>
        <p className="text-[#FFF8E7]/90 text-lg mb-4">1.6k+ Followers</p>
        <a
          href="https://www.instagram.com/brownsugargha_"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#8B5A2B] px-6 py-3 rounded-full font-semibold hover:bg-[#FFF8E7] transition-all duration-300 hover:scale-105"
        >
          Follow on Instagram
          <ExternalLink size={18} />
        </a>
      </div>

      {/* Location Note */}
      <div className="bg-[#D4A373]/20 border-2 border-[#D4A373]/30 rounded-2xl p-6 mb-12 text-center">
        <p className="text-[#4A2C2A] font-medium">
          📍 We are located at Labone 25 Orphan Crescent. Type "Brown Sugar lounge" in your Google map app to find us.
        </p>
      </div>

      {/* Gallery */}
      <div className="mb-8">
        <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#8B5A2B] mb-6 flex items-center gap-2">
          <span className="w-8 h-0.5 bg-[#F4A261]"></span>
          Gallery
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg aspect-square"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <h4 className="text-white font-semibold">{image.title}</h4>
                  <p className="text-[#D4A373] text-sm">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* More on Instagram */}
      <div className="text-center">
        <a
          href="https://www.instagram.com/brownsugargha_"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#8B5A2B] to-[#D4A373] hover:from-[#6B4423] hover:to-[#C49363] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
        >
          <Instagram size={20} />
          See More on Instagram
          <ExternalLink size={18} />
        </a>
      </div>
    </motion.div>
  )
}

export default App
