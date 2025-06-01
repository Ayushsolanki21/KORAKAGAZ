export interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  description: string
  features: string[]
  sizes: string[]
  colors: string[]
  inStock: boolean
  isNew?: boolean
  onSale?: boolean
}

export const allProducts: Product[] = [
  {
    id: 1,
    name: "White Abstract Woven Kurta Set",
    price: 4900,
    originalPrice: 5900,
    images: ["/images/white-abstract-kurta-1.webp", "/images/white-abstract-kurta-2.webp"],
    category: "Kurta Sets",
    description:
      "Elegant white kurta with intricate black abstract patterns. Crafted from premium cotton blend for comfort and style.",
    features: ["Premium cotton blend", "Abstract woven pattern", "Comfortable fit", "Machine washable"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"],
    inStock: true,
    isNew: true,
    onSale: true,
  },
  {
    id: 2,
    name: "Black Striped Cotton Kurta Set",
    price: 3300,
    images: ["/images/black-striped-kurta-1.webp", "/images/black-striped-kurta-2.webp"],
    category: "Kurta Sets",
    description: "Modern black kurta with horizontal striped patterns. Perfect for contemporary ethnic wear.",
    features: ["Cotton fabric", "Geometric patterns", "Relaxed fit", "Easy care"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey"],
    inStock: true,
    isNew: false,
  },
  {
    id: 3,
    name: "Pink Floral Print Kurta Set",
    price: 3300,
    images: ["/images/pink-floral-kurta-1.webp", "/images/pink-floral-kurta-2.webp"],
    category: "Kurta Sets",
    description:
      "Beautiful rose-colored kurta with delicate floral prints. Ideal for casual and semi-formal occasions.",
    features: ["Floral print", "Soft cotton", "Comfortable cut", "Matching pants"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pink", "Rose"],
    inStock: true,
    isNew: true,
  },
  {
    id: 4,
    name: "Yellow Floral Cotton Kurta Set",
    price: 4900,
    images: ["/images/yellow-floral-kurta-1.webp", "/images/yellow-floral-kurta-detail.webp"],
    category: "Kurta Sets",
    description: "Vibrant mustard kurta with traditional floral motifs. A perfect blend of tradition and modernity.",
    features: ["Traditional motifs", "Premium cotton", "Button details", "Classic fit"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Yellow", "Mustard"],
    inStock: true,
    isNew: false,
  },
  {
    id: 5,
    name: "White Embroidered Kurta Set",
    price: 6500,
    images: ["/images/white-embroidered-kurta-1.webp", "/images/white-embroidered-kurta-2.webp"],
    category: "Kurta Sets",
    description: "Exquisite white kurta with intricate embroidered details and decorative neckline.",
    features: ["Hand embroidery", "Premium fabric", "Decorative neckline", "Elegant design"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Cream"],
    inStock: true,
    isNew: true,
  },
  {
    id: 6,
    name: "Blue Embroidered Kurta Set",
    price: 5200,
    images: ["/images/blue-embroidered-kurta-detail.webp", "/images/blue-embroidered-kurta-full.webp"],
    category: "Kurta Sets",
    description: "Beautiful blue kurta with delicate floral embroidery. Perfect for festive occasions.",
    features: ["Floral embroidery", "Cotton fabric", "Traditional design", "Comfortable wear"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Navy"],
    inStock: true,
    isNew: false,
  },
  {
    id: 7,
    name: "Pink Oversized Kurta Set",
    price: 3800,
    images: ["/images/pink-oversized-kurta-1.webp", "/images/pink-kurta-set-full.webp"],
    category: "Kurta Sets",
    description: "Contemporary pink oversized kurta with modern silhouette. Ideal for casual wear.",
    features: ["Oversized fit", "Modern design", "Soft fabric", "Versatile styling"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pink", "Magenta"],
    inStock: true,
    isNew: true,
  },
  {
    id: 8,
    name: "Red Geometric Kurta Set",
    price: 5900,
    images: ["/images/red-geometric-kurta-full.webp", "/images/red-geometric-kurta-detail.webp"],
    category: "Kurta Sets",
    description: "Bold red kurta with striking geometric patterns. A statement piece for special occasions.",
    features: ["Geometric patterns", "Bold design", "Premium quality", "Eye-catching"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Maroon"],
    inStock: true,
    isNew: false,
  },
  {
    id: 9,
    name: "Cream Anarkali Set",
    price: 7800,
    originalPrice: 8500,
    images: ["/images/cream-anarkali-set.webp", "/images/cream-striped-portrait.webp"],
    category: "Anarkali Sets",
    description: "Elegant cream anarkali with dupatta and palazzo pants. Perfect for weddings and celebrations.",
    features: ["Anarkali style", "Dupatta included", "Palazzo pants", "Festive wear"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Beige"],
    inStock: true,
    isNew: true,
    onSale: true,
  },
  {
    id: 10,
    name: "White Floral Kurta Set",
    price: 4200,
    images: ["/images/white-floral-kurta-detail.webp", "/images/white-floral-kurta-full.webp"],
    category: "Kurta Sets",
    description: "Delicate white kurta with subtle floral prints. Perfect for everyday elegance.",
    features: ["Subtle prints", "Comfortable fabric", "Classic design", "Easy maintenance"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Off-white"],
    inStock: true,
    isNew: false,
  },
]

export const featuredProducts = allProducts.slice(0, 4)
export const kahaniyaanProducts = allProducts.slice(4, 8)
