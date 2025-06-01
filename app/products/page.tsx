"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Grid, List, Search, SlidersHorizontal, Menu, User, ShoppingBag, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useCart } from "@/lib/cart-context"
import { allProducts } from "@/lib/products-data"

const categories = ["All", "Kurta Sets", "Anarkali Sets", "Co-ord Sets", "Loungewear"]
const colors = ["Black", "White", "Blue", "Green", "Pink", "Yellow", "Red", "Cream"]
const sizes = ["XS", "S", "M", "L", "XL", "XXL"]
const priceRanges = [
  { label: "Under ₹3,000", min: 0, max: 3000 },
  { label: "₹3,000 - ₹5,000", min: 3000, max: 5000 },
  { label: "₹5,000 - ₹7,000", min: 5000, max: 7000 },
  { label: "Above ₹7,000", min: 7000, max: Number.POSITIVE_INFINITY },
]

// Helper component for animated products
const AnimatedProduct: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const productRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 } // Adjust threshold as needed
    );

    if (productRef.current) {
      observer.observe(productRef.current);
    }

    return () => {
      if (productRef.current) {
        observer.unobserve(productRef.current);
      }
    };
  }, []);

  const handleAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    // Ensure the element remains visible after animation
    if (productRef.current) {
        productRef.current.classList.remove('opacity-0'); // Remove initial hidden state
    }
};

  return (
    <div ref={productRef} className="opacity-0" onAnimationEnd={handleAnimationEnd}>
      {children}
    </div>
  );
};

export default function ProductsPage() {
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("")
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const { state } = useCart()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isSigninView, setIsSigninView] = useState(true)
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authConfirmPassword, setAuthConfirmPassword] = useState('')

  const applyFilters = () => {
    let filtered = allProducts

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Color filter
    if (selectedColors.length > 0) {
      filtered = filtered.filter((product) => product.colors.some((color) => selectedColors.includes(color)))
    }

    // Size filter
    if (selectedSizes.length > 0) {
      filtered = filtered.filter((product) => product.sizes.some((size) => selectedSizes.includes(size)))
    }

    // Price range filter
    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange)
      if (range) {
        filtered = filtered.filter((product) => product.price >= range.min && product.price <= range.max)
      }
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
    }

    setFilteredProducts(filtered)
  }

  useEffect(() => {
    applyFilters()
  }, [selectedCategory, selectedColors, selectedSizes, selectedPriceRange, sortBy, searchQuery])

  const handleColorChange = (color: string, checked: boolean) => {
    if (checked) {
      setSelectedColors([...selectedColors, color])
    } else {
      setSelectedColors(selectedColors.filter((c) => c !== color))
    }
  }

  const handleSizeChange = (size: string, checked: boolean) => {
    if (checked) {
      setSelectedSizes([...selectedSizes, size])
    } else {
      setSelectedSizes(selectedSizes.filter((s) => s !== size))
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-3 py-3">
          <button onClick={() => setShowFilters(true)} className="p-1">
            <Menu className="w-5 h-5 text-gray-700" />
          </button>

          <Link href="/" className="flex items-center justify-center flex-1 text-center mx-2">
            <Image
              src="/logo.jpeg"
              alt="Korakagaz Logo"
              width={40}
              height={35}
              className="-mr-0.5"
            />
            <span className="text-sm font-serif font-bold text-red-800 tracking-wide">
              KORAKAGAZ<sup className="text-xs">®</sup>
            </span>
          </Link>

          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3" />
              <Input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-7 w-24 text-xs h-8"
              />
            </div>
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
      </header>

      {/* Desktop Header */}
      <header className="hidden md:block border-b border-gray-200 sticky top-0 bg-white z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center py-4">
            <Link href="/" className="flex-shrink-0 mb-2 flex items-center justify-center">
              <Image
                src="/logo.jpeg"
                alt="Korakagaz Logo"
                width={60}
                height={50}
                className="-mr-1"
              />
              <div className="text-3xl font-serif tracking-[0.25em] font-bold text-red-800">
                KORAKAGAZ
                <sup className="text-xs tracking-normal">®</sup>
              </div>
            </Link>

            <nav className="flex justify-center w-full">
              <div className="flex space-x-8 relative">
                {[
                  { name: "New Arrivals", href: "/products", isActive: false },
                  { name: "Apparel", href: "/products" },
                  { name: "Occasion Wear", href: "/products" },
                  { name: "Loungewear", href: "/products?category=Loungewear" },
                  { name: "Ready To Ship", href: "/products?ready-to-ship=true" },
                  { name: "Sale", href: "/products?sale=true", isSpecial: true },
                  { name: "Customer Support", href: "/support" },
                  { name: "Gift Cards", href: "/gift-cards" },
                ].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative py-2 px-1 transition-colors duration-200 flex items-center ${
                      item.isActive
                        ? "text-red-800 font-medium"
                        : item.isSpecial
                          ? "text-red-600 font-medium"
                          : "text-gray-700"
                    } hover:text-red-800 group`}
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 transition-all duration-300 ease-out group-hover:w-full"></span>
                    {item.isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-800"></span>}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <div className="absolute right-4 sm:right-6 lg:right-8 top-4 flex items-center space-x-4">
            <button className="p-2" onClick={() => setShowAuthModal(true)}>
              <User className="w-5 h-5 text-red-800" />
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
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

      {/* Mobile Filters Overlay */}
      {showFilters && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowFilters(false)} />
          <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-lg overflow-y-auto">
            <div className="p-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="mr-2"
                      />
                      {category}
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Color</h4>
                <div className="space-y-2">
                  {colors.map((color) => (
                    <label key={color} className="flex items-center">
                      <Checkbox
                        checked={selectedColors.includes(color)}
                        onCheckedChange={(checked) => handleColorChange(color, checked as boolean)}
                        className="mr-2"
                      />
                      {color}
                    </label>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Size</h4>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map((size) => (
                    <label key={size} className="flex items-center">
                      <Checkbox
                        checked={selectedSizes.includes(size)}
                        onCheckedChange={(checked) => handleSizeChange(size, checked as boolean)}
                        className="mr-1"
                      />
                      <span className="text-sm">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Price Range</h4>
                <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select price range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    {priceRanges.map((range) => (
                      <SelectItem key={range.label} value={range.label}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={() => {
                  setSelectedCategory("All")
                  setSelectedColors([])
                  setSelectedSizes([])
                  setSelectedPriceRange("")
                  setSearchQuery("")
                  setShowFilters(false)
                }}
                variant="outline"
                className="w-full"
              >
                Clear All Filters
              </Button>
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
              <form onSubmit={(e) => {
                e.preventDefault();
                console.log('Signing in with:', authEmail, authPassword);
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
              <form onSubmit={(e) => {
                e.preventDefault();
                console.log('Signing up with:', authEmail, authPassword, authConfirmPassword);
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:w-64">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Filters</h3>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="mr-2"
                      />
                      {category}
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Color</h4>
                <div className="space-y-2">
                  {colors.map((color) => (
                    <label key={color} className="flex items-center">
                      <Checkbox
                        checked={selectedColors.includes(color)}
                        onCheckedChange={(checked) => handleColorChange(color, checked as boolean)}
                        className="mr-2"
                      />
                      {color}
                    </label>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Size</h4>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map((size) => (
                    <label key={size} className="flex items-center">
                      <Checkbox
                        checked={selectedSizes.includes(size)}
                        onCheckedChange={(checked) => handleSizeChange(size, checked as boolean)}
                        className="mr-1"
                      />
                      <span className="text-sm">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Price Range</h4>
                <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select price range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    {priceRanges.map((range) => (
                      <SelectItem key={range.label} value={range.label}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={() => {
                  setSelectedCategory("All")
                  setSelectedColors([])
                  setSelectedSizes([])
                  setSelectedPriceRange("")
                  setSearchQuery("")
                }}
                variant="outline"
                className="w-full"
              >
                Clear All Filters
              </Button>
            </div>
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Mobile Filter Bar */}
            <div className="md:hidden mb-4">
              <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                <button
                  onClick={() => setShowFilters(true)}
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                </button>
                <span className="text-sm text-gray-600">
                  Showing {filteredProducts.length} of {allProducts.length} products
                </span>
              </div>
            </div>

            {/* Desktop Toolbar */}
            <div className="hidden md:flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <p className="text-gray-600">
                Showing {filteredProducts.length} of {allProducts.length} products
              </p>

              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="name">Name: A to Z</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border border-gray-200 rounded">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid - 2 columns on mobile, 3 on desktop */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {filteredProducts.map((product) => (
                <AnimatedProduct key={product.id}>
                  <Link href={`/product/${product.id}`}>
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
                        {product.isNew && <Badge className="absolute top-2 left-2 bg-green-600 text-xs">New</Badge>}
                        {product.onSale && <Badge className="absolute top-2 right-2 bg-red-600 text-xs">Sale</Badge>}
                        <div className="absolute bottom-0 left-0 h-1 bg-amber-700 transition-all duration-500 ease-out w-0 group-hover:w-full"></div>
                      </div>
                      <div className="text-center">
                        <h3 className="font-medium text-gray-900 mb-1 sm:mb-2 text-xs sm:text-sm leading-tight line-clamp-1 sm:line-clamp-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <span className="text-xs text-gray-600">₹{product.price.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="text-xs text-gray-500 line-through">
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedProduct>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                <Button
                  onClick={() => {
                    setSelectedCategory("All")
                    setSelectedColors([])
                    setSelectedSizes([])
                    setSelectedPriceRange("")
                    setSearchQuery("")
                  }}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
