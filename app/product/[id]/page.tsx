"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Heart,
  Star,
  Minus,
  Plus,
  ShoppingBag,
  Share2,
  Truck,
  RotateCcw,
  Shield,
  User,
  Search,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCart } from "@/lib/cart-context"
import { allProducts } from "@/lib/products-data"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"

export default function ProductPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const productId = Number.parseInt(params.id)
  const product = allProducts.find((p) => p.id === productId)

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { state, dispatch } = useCart()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isSigninView, setIsSigninView] = useState(true)
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authConfirmPassword, setAuthConfirmPassword] = useState('')

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  const relatedProducts = allProducts.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3)

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size")
      return
    }

    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        category: product.category,
      },
    })
  }

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size")
      return
    }

    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        category: product.category,
      },
    })

    router.push("/cart")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-40">
        {/* Mobile Header */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-3 py-3">
            <button className="p-1" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
              <button className="p-1" onClick={() => setShowAuthModal(true)}>
                <User className="w-4 h-4 text-red-800" />
              </button>
              <button className="p-1">
                <Search className="w-4 h-4 text-red-800" />
              </button>
              <Link href="/cart" className="p-1 relative">
                <ShoppingBag className="w-4 h-4 text-red-800" />
                {state.itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">
                    {state.itemCount}
                  </Badge>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Menu (Conditional Rendering) */}
          {isMobileMenuOpen && (
            <div className="bg-white shadow-md border-t border-gray-200">
              <nav className="p-4">
                <Link href="/products" className="block py-2 text-gray-700 hover:text-red-800">
                  All Products
                </Link>
                <button onClick={() => router.back()} className="block py-2 text-gray-700 hover:text-red-800">
                  Back
                </button>
              </nav>
            </div>
          )}
        </div>

        {/* Desktop Header */}
        <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
            <button className="p-2">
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

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="text-sm text-gray-500">
          <Link href="/" className="hover:text-red-800">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-red-800">
            Products
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/products?category=${product.category}`} className="hover:text-red-800">
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-gray-100">
              <Image
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                unoptimized
              />
              {product.isNew && <Badge className="absolute top-4 left-4 bg-green-600">New</Badge>}
              {product.onSale && <Badge className="absolute top-4 right-4 bg-red-600">Sale</Badge>}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-2 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square relative overflow-hidden rounded-lg border-2 ${
                    selectedImage === index ? "border-red-800" : "border-gray-200"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">4.5 (24 reviews)</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                    <Badge className="bg-red-100 text-red-800">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </Badge>
                  </>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-medium mb-3">Size</h3>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-4 border rounded-lg text-center font-medium ${
                      selectedSize === size
                        ? "border-red-800 bg-red-50 text-red-800"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <Link href="/size-guide" className="text-sm text-red-800 hover:underline mt-2 inline-block">
                Size Guide
              </Link>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-medium mb-3">Quantity</h3>
              <div className="flex items-center border border-gray-300 rounded-lg w-32">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-50">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-50">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-red-800 hover:bg-red-900 text-white py-3"
                  size="lg"
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button onClick={() => setIsWishlisted(!isWishlisted)} variant="outline" size="lg" className="px-4">
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
              </div>

              <Button onClick={handleBuyNow} variant="outline" className="w-full py-3" size="lg">
                Buy Now
              </Button>

              <Button variant="ghost" className="w-full">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-sm">Free Shipping</p>
                  <p className="text-xs text-gray-600">On orders above ₹2999</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-sm">Easy Returns</p>
                  <p className="text-xs text-gray-600">15 days return policy</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium text-sm">Secure Payment</p>
                  <p className="text-xs text-gray-600">100% secure checkout</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="care">Care Instructions</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-gray-700 leading-relaxed">{product.description}</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="features" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-red-800 rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="care" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-red-800 rounded-full mr-3"></span>
                      Machine wash cold with like colors
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-red-800 rounded-full mr-3"></span>
                      Do not bleach
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-red-800 rounded-full mr-3"></span>
                      Tumble dry low
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-red-800 rounded-full mr-3"></span>
                      Iron on low heat if needed
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                  <div className="group cursor-pointer">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-gray-100 mb-4">
                      <Image
                        src={relatedProduct.images[0] || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        unoptimized
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-medium text-gray-900 mb-2 text-sm leading-tight line-clamp-2">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-xs text-gray-600">₹{relatedProduct.price.toLocaleString()}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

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
    </div>
  )
}
