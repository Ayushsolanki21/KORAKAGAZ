"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, X, Menu, Search, User, ShoppingBag, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { featuredProducts, kahaniyaanProducts } from "@/lib/products-data"
import Footer from "@/components/Footer"

const announcements = [
  "New Arrivals Kahaniyaan Collection is Now Live.",
  "COD Available.",
  "Free Shipping on Orders Above ₹2999",
]

// Carousel slides data with real product images
const carouselSlides = [
  {
    id: 1,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rozana_final_benner-ylhrOMO1eNUz4PaRQWkdYLFLlVuzAA.webp",
    title: "रोज़ाना",
    subtitle: "Everyday Elegance",
    description: "Discover comfort meets style in our daily wear collection",
    buttonText: "SHOP ROZANA",
    buttonLink: "/products?category=Kurta Sets",
    textColor: "text-white",
    bgOverlay: "bg-black bg-opacity-30",
  },
  {
    id: 2,
    image: "/images/blue-embroidered-kurta-full.webp",
    title: "SUNSHINE",
    subtitle: "& SHADOWS",
    description: "Embrace the beauty of contrasts",
    buttonText: "EXPLORE NOW",
    buttonLink: "/products",
    textColor: "text-white",
    bgOverlay: "bg-black bg-opacity-40",
  },
  {
    id: 3,
    image: "/images/cream-anarkali-set.webp",
    title: "KAHANIYAAN",
    subtitle: "Collection",
    description: "Stories woven in fabric",
    buttonText: "DISCOVER",
    buttonLink: "/products?category=Anarkali Sets",
    textColor: "text-white",
    bgOverlay: "bg-black bg-opacity-40",
  },
  {
    id: 4,
    image: "/images/red-geometric-kurta-full.webp",
    title: "FESTIVE",
    subtitle: "Elegance",
    description: "Celebrate in style",
    buttonText: "SHOP FESTIVE",
    buttonLink: "/products",
    textColor: "text-white",
    bgOverlay: "bg-black bg-opacity-35",
  },
  {
    id: 5,
    image: "/images/white-embroidered-kurta-1.webp",
    title: "NEW",
    subtitle: "ARRIVALS",
    description: "Fresh styles for the modern woman",
    buttonText: "VIEW ALL",
    buttonLink: "/products",
    textColor: "text-white",
    bgOverlay: "bg-black bg-opacity-30",
  },
]

const navigationItems = [
  {
    name: "New Arrivals",
    href: "/products",
    isActive: true,
    dropdown: [
      { name: "Latest Collection", href: "/products?sort=newest" },
      { name: "Trending Now", href: "/products?featured=true" },
      { name: "Limited Edition", href: "/products?category=Anarkali Sets" },
    ],
  },
  {
    name: "Apparel",
    href: "/products",
    dropdown: [
      { name: "Co-ord Set", href: "/products?category=Co-ord Sets" },
      { name: "Kurta & Suit Set", href: "/products?category=Kurta Sets" },
      { name: "Dresses", href: "/products?category=Anarkali Sets" },
      { name: "Kurta", href: "/products?category=Kurta Sets" },
      { name: "Bottoms", href: "/products" },
    ],
  },
  {
    name: "Occasion Wear",
    href: "/products",
    dropdown: [
      { name: "Wedding", href: "/products?occasion=wedding" },
      { name: "Festival", href: "/products?occasion=festival" },
      { name: "Party", href: "/products?occasion=party" },
      { name: "Casual", href: "/products?occasion=casual" },
    ],
  },
  {
    name: "Loungewear",
    href: "/products?category=Loungewear",
    dropdown: [
      { name: "Night Suits", href: "/products?type=night-suits" },
      { name: "Robes", href: "/products?type=robes" },
      { name: "Comfort Sets", href: "/products?type=comfort-sets" },
    ],
  },
  {
    name: "Ready To Ship",
    href: "/products?ready-to-ship=true",
  },
  {
    name: "Sale",
    href: "/products?sale=true",
    isSpecial: true,
    dropdown: [
      { name: "Up to 50% Off", href: "/products?discount=50" },
      { name: "Clearance", href: "/products?clearance=true" },
      { name: "End of Season", href: "/products?sale=end-season" },
    ],
  },
  {
    name: "Customer Support",
    href: "/support",
    dropdown: [
      { name: "Contact Us", href: "/support/contact" },
      { name: "Size Guide", href: "/support/size-guide" },
      { name: "Shipping Info", href: "/support/shipping" },
      { name: "Returns", href: "/support/returns" },
    ],
  },
  {
    name: "Gift Cards",
    href: "/gift-cards",
  },
]

// Helper component for animated sections
const AnimatedSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up'); // Assuming animate-fade-in-up provides slide up effect
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 } // Adjust threshold as needed
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        // Ensure observer is disconnected on component unmount
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    // Ensure the element remains visible after animation
    if (sectionRef.current) {
        sectionRef.current.classList.remove('opacity-0'); // Remove initial hidden state
    }
};

  return (
    <div ref={sectionRef} className="opacity-0" onAnimationEnd={handleAnimationEnd}>
      {children}
    </div>
  );
};

export default function HomePage() {
  const [currentAnnouncement, setCurrentAnnouncement] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [imageLoadErrors, setImageLoadErrors] = useState<{ [key: number]: boolean }>({})
  const headerRef = useRef<HTMLElement>(null)
  const [activeCollection, setActiveCollection] = useState("kurti")
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const { state } = useCart()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isSigninView, setIsSigninView] = useState(true)
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authConfirmPassword, setAuthConfirmPassword] = useState('')
  const [showSearchBar, setShowSearchBar] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  // Handle scroll event to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSignupModal(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Signup with email:", email)
    setShowSignupModal(false)
    setEmail("")
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1))
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const handleImageError = (slideId: number) => {
    console.log(`Image failed to load for slide ${slideId}`)
    setImageLoadErrors((prev) => ({ ...prev, [slideId]: true }))
  }

  const getImageSrc = (slide: (typeof carouselSlides)[0]) => {
    if (imageLoadErrors[slide.id]) {
      return "/placeholder.svg?height=800&width=1200"
    }
    return slide.image
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Announcement Bar */}
      <div className="bg-red-800 text-white py-2 px-4 relative z-50">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={() => setCurrentAnnouncement((prev) => (prev === 0 ? announcements.length - 1 : prev - 1))}
            className="p-1"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <p className="text-xs sm:text-sm text-center flex-1">{announcements[currentAnnouncement]}</p>
          <button onClick={() => setCurrentAnnouncement((prev) => (prev + 1) % announcements.length)} className="p-1">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Header - Different layout for mobile vs desktop */}
      <header
        ref={headerRef}
        className={`fixed w-full z-40 transition-all duration-300 ${
          isScrolled ? "top-0 bg-white shadow-md" : "top-8 bg-transparent"
        }`}
      >
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="flex items-center justify-between px-4 py-3">
            <button onClick={() => setMobileMenuOpen(true)} className="p-1">
              <Menu className="w-5 h-5 text-gray-700" />
            </button>

            <Link href="/" className="flex items-center justify-center flex-1 text-center mx-2">
              <Image
                src="/logo.jpeg"
                alt="Korakagaz Logo"
                width={35}
                height={30}
                className="-mr-0.5"
              />
              <span className="text-sm font-serif font-bold text-red-800 tracking-wide">
                KORAKAGAZ<sup className="text-xs">®</sup>
              </span>
            </Link>

            <div className="flex items-center space-x-2">
              <button className="p-1" onClick={() => setShowAuthModal(true)}>
                <User className="w-5 h-5 text-gray-700" />
              </button>
              <Link href="/cart" className="p-1 relative">
                <ShoppingBag className="w-5 h-5 text-gray-700" />
                {state.itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">
                    {state.itemCount}
                  </Badge>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className={`flex flex-col items-center ${isScrolled ? "py-2" : "py-4"}`}>
            {/* Logo (Centered) */}
            <Link href="/" className="flex-shrink-0 mb-2 flex items-center justify-center">
              <Image
                src="/logo.jpeg"
                alt="Korakagaz Logo"
                width={45}
                height={38}
                className="-mr-1"
              />
              <div className="text-3xl font-serif tracking-[0.25em] font-bold text-red-800">
                KORAKAGAZ
                <sup className="text-xs tracking-normal">®</sup>
              </div>
            </Link>

            {/* Desktop Navigation - Below Logo */}
            {showSearchBar ? (
              <div className="flex items-center w-full justify-center">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full max-w-md"
                />
                <button onClick={() => setShowSearchBar(false)} className="ml-2 p-2 text-gray-700 hover:text-gray-900">
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <nav className="flex justify-center w-full">
                <div className="flex space-x-8 relative">
                  {navigationItems.map((item, index) => (
                    <div
                      key={item.name}
                      className="relative group"
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <Link
                        href={item.href}
                        className={`relative py-2 px-1 transition-colors duration-200 flex items-center ${
                          item.isActive
                            ? "text-red-800 font-medium"
                            : item.isSpecial
                              ? "text-red-600 font-medium"
                              : isScrolled
                                ? "text-gray-700"
                                : "text-white"
                        } hover:text-red-800 group`}
                      >
                        {item.name}
                        {item.dropdown && <ChevronDown className="w-4 h-4 ml-1" />}

                        {/* Hover line animation */}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 transition-all duration-300 ease-out group-hover:w-full"></span>

                        {/* Active line */}
                        {item.isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-800"></span>}
                      </Link>

                      {/* Dropdown Menu */}
                      {item.dropdown && activeDropdown === item.name && (
                        <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                          <div className="py-2">
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                href={dropdownItem.href}
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-800 transition-colors duration-150"
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </nav>
            )}
          </div>

          {/* Right side icons - positioned at logo level */}
          <div className="absolute right-4 sm:right-6 lg:right-8 top-4 flex items-center space-x-4">
            <button className="p-2" onClick={() => setShowAuthModal(true)}>
              <User className="w-5 h-5 text-red-800" />
            </button>
            <button className="p-2" onClick={() => setShowSearchBar(!showSearchBar)}>
              <Search className="w-5 h-5 text-red-800" />
            </button>
            <Link href="/cart" className="p-2 relative">
              <ShoppingBag className="w-5 h-5 text-red-800" />
              {state.itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">
                  {state.itemCount}
                </Badge>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg overflow-y-auto">
            <div className="p-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center text-lg font-bold text-red-800">
                  <Image
                    src="/logo.jpeg"
                    alt="Korakagaz Logo"
                    width={40}
                    height={35}
                    className="-mr-0.5"
                  />
                  <span>KORAKAGAZ<sup>®</sup></span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mb-4">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                />
              </div>
              <nav className="space-y-3">
                {navigationItems.map((item) => (
                  <div key={item.name} className="py-1">
                    <Link
                      href={item.href}
                      className={`block text-sm ${
                        item.isActive
                          ? "text-red-800 font-medium"
                          : item.isSpecial
                            ? "text-red-600 font-medium"
                            : "text-gray-700"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                    {item.dropdown && (
                      <div className="ml-3 mt-1 space-y-1">
                        {item.dropdown.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.name}
                            href={dropdownItem.href}
                            className="block text-xs text-gray-600 hover:text-red-800 py-1"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {dropdownItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Hero Carousel Section - Reduced height on mobile */}
      <section className="relative h-[40vh] sm:h-[80vh] md:h-screen overflow-hidden">
        {/* Carousel Slides */}
        <div className="relative h-full">
          {carouselSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 transform translate-x-0"
                  : index < currentSlide
                    ? "opacity-0 transform -translate-x-full"
                    : "opacity-0 transform translate-x-full"
              }`}
            >
              {/* Background Image */}
              <div className="relative h-full w-full">
                <Image
                  src={getImageSrc(slide) || "/placeholder.svg"}
                  alt={slide.title}
                  fill
                  className="object-cover object-center"
                  priority={index === 0}
                  onError={() => handleImageError(slide.id)}
                  unoptimized={slide.image.startsWith("https://blob.v0.dev") || slide.image.startsWith("/images/")}
                />

                {/* Overlay */}
                <div className={`absolute inset-0 ${slide.bgOverlay}`}></div>

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`text-center z-10 ${slide.textColor} animate-fade-in-up px-4`}>
                    <div className="mb-3 md:mb-8">
                      {slide.subtitle && (
                        <p className="text-xs md:text-lg lg:text-xl mb-1 md:mb-2 italic animate-slide-in-left">
                          {slide.subtitle}
                        </p>
                      )}
                      <h1 className="text-lg md:text-4xl lg:text-6xl xl:text-8xl font-bold mb-2 md:mb-4 drop-shadow-lg animate-slide-in-left animation-delay-200">
                        {slide.title}
                      </h1>
                      {slide.description && (
                        <p className="text-xs md:text-lg lg:text-xl mb-3 md:mb-8 animate-slide-in-right animation-delay-400">
                          {slide.description}
                        </p>
                      )}
                    </div>
                    <div className="animate-slide-in-right animation-delay-600">
                      <Link href={slide.buttonLink}>
                        <Button
                          size="sm"
                          className={`px-3 md:px-8 py-1 md:py-3 text-xs md:text-lg font-semibold shadow-lg transform transition-all duration-300 hover:scale-105 ${
                            slide.textColor === "text-white"
                              ? "bg-white text-gray-900 hover:bg-gray-100"
                              : "bg-gray-900 text-white hover:bg-gray-800"
                          }`}
                        >
                          {slide.buttonText}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-1 md:p-3 rounded-full transition-all duration-200"
        >
          <ChevronLeft className="w-3 h-3 md:w-6 md:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-1 md:p-3 rounded-full transition-all duration-200"
        >
          <ChevronRight className="w-3 h-3 md:w-6 md:h-6" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-2 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-1 md:space-x-3 z-20">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-1.5 h-1.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white scale-125" : "bg-white bg-opacity-50 hover:bg-opacity-75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Spacer to account for the fixed header */}
      <div className="h-20"></div>

      {/* Featured Collections */}
      <AnimatedSection>
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Main Title */}
            <div className="text-center mb-8 animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">Featured Collection</h2>
            </div>

            {/* Collection Tabs */}
            <div className="text-center mb-8 sm:mb-12 animate-fade-in-up animation-delay-100">
              <div className="flex justify-center space-x-4 sm:space-x-8 mb-6 sm:mb-8">
                <button
                  onClick={() => setActiveCollection("kurti")}
                  className={`relative text-sm sm:text-lg font-medium transition-colors duration-200 group ${activeCollection === "kurti" ? "text-red-800" : "text-gray-600 hover:text-red-800"}`}
                >
                  Kurti
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-amber-700 transition-all duration-300 ease-out ${activeCollection === "kurti" ? "w-full" : "w-0 group-hover:w-full"}`}
                  ></span>
                </button>
                <button
                  onClick={() => setActiveCollection("kahaniyaan")}
                  className={`relative text-sm sm:text-lg font-medium transition-colors duration-200 group ${activeCollection === "kahaniyaan" ? "text-red-800" : "text-gray-600 hover:text-red-800"}`}
                >
                  Kahaniyaan
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-amber-700 transition-all duration-300 ease-out ${activeCollection === "kahaniyaan" ? "w-full" : "w-0 group-hover:w-full"}`}
                  ></span>
                </button>
              </div>
            </div>

            {/* Products Grid with Animation - Two Rows */}
            <div className="relative overflow-hidden">
              <div
                className={`transition-transform duration-500 ease-in-out ${activeCollection === "kurti" ? "transform translate-x-0" : "transform -translate-x-full"}`}
                style={{ display: activeCollection === "kurti" ? "block" : "none" }}
              >
                {/* First Row */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
                  {featuredProducts.filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4).map((product, productIndex) => (
                    <Link key={product.id} href={`/product/${product.id}`} className="animate-fade-in-up" style={{ animationDelay: `${productIndex * 50 + 200}ms` }}>
                      <div
                        className="group cursor-pointer"
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                      >
                        <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-gray-100 mb-2 sm:mb-4">
                          <Image
                            src={hoveredProduct === product.id ? product.images[1] : product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
                            unoptimized
                          />
                          {/* Brown line animation on hover */}
                          <div className="absolute bottom-0 left-0 h-1 bg-amber-700 transition-all duration-500 ease-out w-0 group-hover:w-full"></div>
                        </div>
                        <div className="text-center">
                          <h3 className="font-medium text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm leading-tight line-clamp-1 sm:line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-xs text-gray-600">₹{product.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                {/* Second Row */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                  {featuredProducts.filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(4, 8).map((product, productIndex) => (
                    <Link key={product.id} href={`/product/${product.id}`} className="animate-fade-in-up" style={{ animationDelay: `${(productIndex + 4) * 50 + 200}ms` }}>
                      <div
                        className="group cursor-pointer"
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                      >
                        <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-gray-100 mb-2 sm:mb-4">
                          <Image
                            src={hoveredProduct === product.id ? product.images[1] : product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
                            unoptimized
                          />
                          {/* Brown line animation on hover */}
                          <div className="absolute bottom-0 left-0 h-1 bg-amber-700 transition-all duration-500 ease-out w-0 group-hover:w-full"></div>
                        </div>
                        <div className="text-center">
                          <h3 className="font-medium text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm leading-tight line-clamp-1 sm:line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-xs text-gray-600">₹{product.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div
                className={`transition-transform duration-500 ease-in-out ${activeCollection === "kahaniyaan" ? "transform translate-x-0" : "transform translate-x-full"}`}
                style={{ display: activeCollection === "kahaniyaan" ? "block" : "none" }}
              >
                {/* First Row */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
                  {kahaniyaanProducts.filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4).map((product, productIndex) => (
                    <Link key={product.id} href={`/product/${product.id}`} className="animate-fade-in-up" style={{ animationDelay: `${productIndex * 50 + 200}ms` }}>
                      <div
                        className="group cursor-pointer"
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                      >
                        <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-gray-100 mb-2 sm:mb-4">
                          <Image
                            src={hoveredProduct === product.id ? product.images[1] : product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
                            unoptimized
                          />
                          {/* Brown line animation on hover */}
                          <div className="absolute bottom-0 left-0 h-1 bg-amber-700 transition-all duration-500 ease-out w-0 group-hover:w-full"></div>
                        </div>
                        <div className="text-center">
                          <h3 className="font-medium text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm leading-tight line-clamp-1 sm:line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-xs text-gray-600">₹{product.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                {/* Second Row */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                  {kahaniyaanProducts.filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(4, 8).map((product, productIndex) => (
                    <Link key={product.id} href={`/product/${product.id}`} className="animate-fade-in-up" style={{ animationDelay: `${(productIndex + 4) * 50 + 200}ms` }}>
                      <div
                        className="group cursor-pointer"
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                      >
                        <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-gray-100 mb-2 sm:mb-4">
                          <Image
                            src={hoveredProduct === product.id ? product.images[1] : product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
                            unoptimized
                          />
                          {/* Brown line animation on hover */}
                          <div className="absolute bottom-0 left-0 h-1 bg-amber-700 transition-all duration-500 ease-out w-0 group-hover:w-full"></div>
                        </div>
                        <div className="text-center">
                          <h3 className="font-medium text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm leading-tight line-clamp-1 sm:line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-xs text-gray-600">₹{product.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* View All Products Button */}
            <div className="text-center mt-12 animate-fade-in-up animation-delay-500">
              <Link href="/products">
                <Button
                  variant="outline"
                  className="px-8 py-3 border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-all duration-300"
                >
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Product Showcase Sections */}

      {/* Section 1: Festive Collection */}
      <AnimatedSection>
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6 lg:order-1 animate-fade-in-up">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight animate-fade-in-up">
                    Festive
                    <span className="block text-red-800">Collection</span>
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed animate-fade-in-up animation-delay-100">
                    Celebrate every moment with our exquisite festive wear. From traditional ceremonies to modern
                    celebrations, our collection brings together timeless elegance and contemporary style.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 animate-fade-in-up animation-delay-200">
                    <span>✨ Hand-crafted details</span>
                    <span>🎨 Rich fabrics</span>
                    <span>💫 Premium quality</span>
                  </div>
                </div>
                <div className="pt-4 animate-fade-in-up animation-delay-300">
                  <Link href="/products?category=Anarkali Sets">
                    <Button
                      size="lg"
                      className="bg-red-800 hover:bg-red-900 text-white px-8 py-3 rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Explore Festive Wear
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Images */}
              <div className="relative lg:order-2">
                <div className="grid grid-cols-2 gap-6">
                  {/* Small Image */}
                  <div className="group cursor-pointer animate-fade-in-up animation-delay-400">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:rotate-2">
                      <Image
                        src="/images/red-geometric-kurta-full.webp"
                        alt="Red Festive Kurta"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">Red Geometric Kurta</p>
                        <p className="text-sm">₹5,900</p>
                      </div>
                    </div>
                  </div>

                  {/* Large Image */}
                  <div className="group cursor-pointer -mt-8 animate-fade-in-up animation-delay-500">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:-rotate-1">
                      <Image
                        src="/images/cream-anarkali-set.webp"
                        alt="Cream Anarkali Set"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">Cream Anarkali Set</p>
                        <p className="text-sm">₹7,800</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-red-200 rounded-full opacity-60 animate-pulse animation-delay-600"></div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-orange-200 rounded-full opacity-40 animate-bounce animation-delay-700"></div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Section 2: Everyday Elegance */}
      <AnimatedSection>
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Right Images (First on mobile) */}
              <div className="relative order-1 lg:order-1">
                <div className="grid grid-cols-2 gap-6">
                  {/* Large Image */}
                  <div className="group cursor-pointer animate-fade-in-up">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <Image
                        src="/images/blue-embroidered-kurta-full.webp"
                        alt="Blue Embroidered Kurta"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">Blue Embroidered Kurta</p>
                        <p className="text-sm">₹5,200</p>
                      </div>
                    </div>
                  </div>

                  {/* Small Image */}
                  <div className="group cursor-pointer mt-8 animate-fade-in-up animation-delay-100">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:-rotate-2">
                      <Image
                        src="/images/pink-kurta-set-full.webp"
                        alt="Pink Kurta Set"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">Pink Kurta Set</p>
                        <p className="text-sm">₹3,800</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-6 -left-4 w-24 h-24 bg-blue-200 rounded-full opacity-50 animate-pulse animation-delay-200"></div>
                <div className="absolute -bottom-4 -right-6 w-18 h-18 bg-pink-200 rounded-full opacity-60 animate-bounce animation-delay-300"></div>
              </div>

              {/* Left Content */}
              <div className="space-y-6 order-2 lg:order-2 animate-fade-in-up">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight animate-fade-in-up">
                    Everyday
                    <span className="block text-blue-800">Elegance</span>
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed animate-fade-in-up animation-delay-100">
                    Discover comfort without compromising on style. Our everyday collection features versatile pieces that
                    transition seamlessly from morning meetings to evening gatherings.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 animate-fade-in-up animation-delay-200">
                    <span>🌸 Comfortable fabrics</span>
                    <span>✨ Versatile designs</span>
                    <span>💝 Affordable luxury</span>
                  </div>
                </div>
                <div className="pt-4 animate-fade-in-up animation-delay-300">
                  <Link href="/products?category=Kurta Sets">
                    <Button
                      size="lg"
                      className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Shop Everyday Wear
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Section 3: Wedding Special */}
      <AnimatedSection>
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-yellow-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6 lg:order-1 animate-fade-in-up">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight animate-fade-in-up">
                    Wedding
                    <span className="block text-amber-800">Special</span>
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed animate-fade-in-up animation-delay-100">
                    Make your special day unforgettable with our exclusive wedding collection. Each piece is carefully
                    crafted to make you feel like royalty on your most important day.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 animate-fade-in-up animation-delay-200">
                    <span>👑 Luxury fabrics</span>
                    <span>💎 Intricate embroidery</span>
                    <span>🌟 Bridal exclusive</span>
                  </div>
                </div>
                <div className="pt-4 animate-fade-in-up animation-delay-300">
                  <Link href="/products?occasion=wedding">
                    <Button
                      size="lg"
                      className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-3 rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Explore Wedding Collection
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Images */}
              <div className="relative lg:order-2">
                <div className="grid grid-cols-2 gap-6">
                  {/* Small Image */}
                  <div className="group cursor-pointer animate-fade-in-up animation-delay-400">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:rotate-2">
                      <Image
                        src="/images/white-embroidered-kurta-1.webp"
                        alt="White Embroidered Kurta"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">White Embroidered Kurta</p>
                        <p className="text-sm">₹6,500</p>
                      </div>
                    </div>
                  </div>

                  {/* Large Image */}
                  <div className="group cursor-pointer -mt-8 animate-fade-in-up animation-delay-500">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:-rotate-1">
                      <Image
                        src="/images/cream-striped-portrait.webp"
                        alt="Cream Wedding Set"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">Cream Wedding Set</p>
                        <p className="text-sm">₹8,500</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-amber-200 rounded-full opacity-60 animate-pulse animation-delay-600"></div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-yellow-200 rounded-full opacity-40 animate-bounce animation-delay-700"></div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Section 4: Comfort Wear */}
      <AnimatedSection>
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Right Images (First on mobile) */}
              <div className="relative order-1 lg:order-1">
                <div className="grid grid-cols-2 gap-6">
                  {/* Large Image */}
                  <div className="group cursor-pointer animate-fade-in-up">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <Image
                        src="/images/white-floral-kurta-full.webp"
                        alt="White Floral Comfort Set"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">White Floral Set</p>
                        <p className="text-sm">₹4,200</p>
                      </div>
                    </div>
                  </div>

                  {/* Small Image */}
                  <div className="group cursor-pointer mt-8 animate-fade-in-up animation-delay-100">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 transform transition-all duration-500 hover:scale-105 hover:-rotate-2">
                      <Image
                        src="/images/pink-oversized-kurta-1.webp"
                        alt="Pink Comfort Kurta"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <p className="font-medium">Pink Comfort Kurta</p>
                        <p className="text-sm">₹3,800</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-6 -left-4 w-24 h-24 bg-green-200 rounded-full opacity-50 animate-pulse animation-delay-200"></div>
                <div className="absolute -bottom-4 -right-6 w-18 h-18 bg-purple-200 rounded-full opacity-60 animate-bounce animation-delay-300"></div>
              </div>

              {/* Left Content */}
              <div className="space-y-6 order-2 lg:order-2 animate-fade-in-up">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight animate-fade-in-up">
                    Comfort
                    <span className="block text-green-800">Wear</span>
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed animate-fade-in-up animation-delay-100">
                    Embrace ultimate comfort with our loungewear collection. Perfect for relaxing at home or casual
                    outings, these pieces offer unmatched comfort without sacrificing style.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 animate-fade-in-up animation-delay-200">
                    <span>🏠 Home comfort</span>
                    <span>☁️ Soft fabrics</span>
                    <span>😌 Relaxed fit</span>
                  </div>
                </div>
                <div className="pt-4 animate-fade-in-up animation-delay-300">
                  <Link href="/products?category=Loungewear">
                    <Button
                      size="lg"
                      className="bg-green-800 hover:bg-green-900 text-white px-8 py-3 rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Shop Comfort Wear
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowSignupModal(false)} />
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full relative">
            <button
              onClick={() => setShowSignupModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex">
              <div className="w-1/2 relative">
                <Image
                  src="/images/white-abstract-kurta-1.webp"
                  alt="Product model"
                  width={200}
                  height={400}
                  className="object-cover rounded-l-lg"
                  unoptimized
                />
              </div>
              <div className="w-1/2 p-6">
                <h2 className="text-xl font-bold text-center mb-2">Sign Up & Save a Flat 10% on Your First Order</h2>
                <p className="text-sm text-gray-600 text-center mb-6 italic">
                  Get the latest updates on our New Collections and Exclusive Offers!
                </p>
                <form onSubmit={handleSignup}>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mb-4"
                    required
                  />
                  <Button type="submit" className="w-full bg-red-800 hover:bg-red-900">
                    GET 10% OFF!
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal (Signup/Signin) */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowAuthModal(false)} />
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full relative p-6">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">{isSigninView ? 'Sign In' : 'Sign Up'}</h2>

            {isSigninView ? (
              // Sign In Form
              <form onSubmit={(e) => {
                e.preventDefault();
                console.log('Signing in with:', authEmail, authPassword);
                // Add your signin logic here
                setShowAuthModal(false);
                setAuthEmail('');
                setAuthPassword('');
              }} className="space-y-4">
                <Input
                  type="email"
                  placeholder="Email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                />
                <Input
                  type="password"
                  placeholder="Password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  required
                />
                <Button type="submit" className="w-full bg-red-800 hover:bg-red-900 text-white">
                  Sign In
                </Button>
              </form>
            ) : (
              // Sign Up Form
              <form onSubmit={(e) => {
                e.preventDefault();
                console.log('Signing up with:', authEmail, authPassword, authConfirmPassword);
                // Add your signup logic here
                setShowAuthModal(false);
                setAuthEmail('');
                setAuthPassword('');
                setAuthConfirmPassword('');
              }} className="space-y-4">
                 <Input
                  type="email"
                  placeholder="Email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                />
                <Input
                  type="password"
                  placeholder="Password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  required
                />
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  value={authConfirmPassword}
                  onChange={(e) => setAuthConfirmPassword(e.target.value)}
                  required
                />
                <Button type="submit" className="w-full bg-red-800 hover:bg-red-900 text-white">
                  Sign Up
                </Button>
              </form>
            )}

            <div className="mt-6 text-center text-sm text-gray-600">
              {isSigninView ? (
                <p>
                  Don't have an account?{' '}
                  <button onClick={() => setIsSigninView(false)} className="text-red-800 hover:underline">Sign Up</button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button onClick={() => setIsSigninView(true)} className="text-red-800 hover:underline">Sign In</button>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  )
}
