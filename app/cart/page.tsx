"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, User, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"

export default function CartPage() {
  const { state, dispatch } = useCart()
  const [promoCode, setPromoCode] = useState("")
  const [discount, setDiscount] = useState(0)

  const updateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(index)
      return
    }
    const item = state.items[index]
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id: item.id, quantity: newQuantity },
    })
  }

  const removeItem = (index: number) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: index,
    })
  }

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "welcome10") {
      setDiscount(0.1)
      alert("Promo code applied! 10% discount")
    } else if (promoCode.toLowerCase() === "save20") {
      setDiscount(0.2)
      alert("Promo code applied! 20% discount")
    } else {
      alert("Invalid promo code")
    }
  }

  const discountAmount = state.total * discount
  const shipping = state.total > 2999 ? 0 : 199
  const finalTotal = state.total - discountAmount + shipping

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white">
          {/* Mobile Header */}
          <div className="md:hidden">
            <div className="flex items-center justify-between px-3 py-3">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <Menu className="h-4 w-4" />
                </Button>
              </Link>

              <Link href="/" className="flex-1 text-center mx-2">
                <span className="text-sm font-serif font-bold text-red-800 tracking-wide">
                  KORAKAGAZ<sup className="text-xs">®</sup>
                </span>
              </Link>

              <div className="flex items-center space-x-2">
                <button className="p-1">
                  <User className="w-4 h-4 text-red-800" />
                </button>
                <button className="p-1">
                  <Search className="w-4 h-4 text-red-800" />
                </button>
                <Link href="/products" className="text-xs text-gray-600 hover:text-red-800">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Desktop Header */}
          <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="flex flex-col items-center py-4">
              <Link href="/" className="flex-shrink-0 mb-2">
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
              <button className="p-2">
                <User className="w-5 h-5 text-red-800" />
              </button>
              <button className="p-2">
                <Search className="w-5 h-5 text-red-800" />
              </button>
              <Link href="/products" className="flex items-center text-gray-600 hover:text-red-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Continue Shopping
              </Link>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link href="/products">
            <Button className="bg-red-800 hover:bg-red-900">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        {/* Mobile Header */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-3 py-3">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <Menu className="h-4 w-4" />
              </Button>
            </Link>

            <Link href="/" className="flex-1 text-center mx-2">
              <span className="text-sm font-serif font-bold text-red-800 tracking-wide">
                KORAKAGAZ<sup className="text-xs">®</sup>
              </span>
            </Link>

            <div className="flex items-center space-x-2">
              <button className="p-1">
                <User className="w-4 h-4 text-red-800" />
              </button>
              <button className="p-1">
                <Search className="w-4 h-4 text-red-800" />
              </button>
              <Link href="/products" className="text-xs text-gray-600 hover:text-red-800">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center py-4">
            <Link href="/" className="flex-shrink-0 mb-2">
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
            <button className="p-2">
              <User className="w-5 h-5 text-red-800" />
            </button>
            <button className="p-2">
              <Search className="w-5 h-5 text-red-800" />
            </button>
            <Link href="/products" className="flex items-center text-gray-600 hover:text-red-800">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart ({state.itemCount} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item, index) => (
              <Card key={`${item.id}-${item.size}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-full sm:w-32 aspect-[3/4] relative overflow-hidden rounded-lg bg-gray-100">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>

                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">Size: {item.size}</p>
                        <p className="text-sm text-gray-600">Category: {item.category}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-lg font-bold text-gray-900">₹{item.price.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(index, item.quantity - 1)}
                            className="p-2 hover:bg-gray-50"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, item.quantity + 1)}
                            className="p-2 hover:bg-gray-50"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</span>
                          <button onClick={() => removeItem(index)} className="p-2 text-red-600 hover:text-red-800">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal ({state.itemCount} items)</span>
                    <span>₹{state.total.toLocaleString()}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({(discount * 100).toFixed(0)}%)</span>
                      <span>-₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>₹{finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-6">
                  <div className="flex gap-2">
                    <Input placeholder="Promo code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} />
                    <Button onClick={applyPromoCode} variant="outline">
                      Apply
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Try: WELCOME10 or SAVE20</p>
                </div>

                <Button className="w-full mt-6 bg-red-800 hover:bg-red-900" size="lg">
                  Proceed to Checkout
                </Button>

                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    {shipping === 0
                      ? "🎉 You qualify for free shipping!"
                      : `Add ₹${(2999 - state.total).toLocaleString()} more for free shipping`}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
