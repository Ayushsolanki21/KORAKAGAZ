'use client'

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, X, Menu, Search, User, ShoppingBag, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const announcements = [
  "New Arrivals Kahaniyaan Collection is Now Live.",
  "COD Available.",
  "Free Shipping on Orders Above ₹2999",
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
      { name: "Contact Us", href: "/contact" },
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

export default function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  const [currentAnnouncement, setCurrentAnnouncement] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const { state } = useCart()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isSigninView, setIsSigninView] = useState(true)
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authConfirmPassword, setAuthConfirmPassword] = useState('')
  const [showSearchBar, setShowSearchBar] = useState(false)


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length)
    }, 4000)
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

  return (
    <header
        ref={headerRef}
        className={`fixed w-full z-40 transition-all duration-300 ${isScrolled ? "top-0 bg-white shadow-md" : "top-8 bg-transparent"}`}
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
                        className={`relative py-2 px-1 transition-colors duration-200 flex items-center ${item.isActive ? "text-red-800 font-medium" : item.isSpecial ? "text-red-600 font-medium" : isScrolled ? "text-gray-700" : "text-white"} hover:text-red-800 group`}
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
                        className={`block text-sm ${item.isActive ? "text-red-800 font-medium" : item.isSpecial ? "text-red-600 font-medium" : "text-gray-700"}`}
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
      </header>
  );
} 