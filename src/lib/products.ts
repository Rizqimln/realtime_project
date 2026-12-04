export type ProductCategory = "Semua" | "Pakaian" | "Aksesoris" | "Elektronik" | "Rumah"

export interface Product {
  id: string
  name: string
  category: Exclude<ProductCategory, "Semua">
  price: number
  originalPrice?: number
  badge?: string
  description: string
  image: string
  rating: number
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Semua",
  "Pakaian",
  "Aksesoris",
  "Elektronik",
  "Rumah",
]

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Kaos Katun Minimalis",
    category: "Pakaian",
    price: 149000,
    originalPrice: 189000,
    badge: "Terlaris",
    description: "Bahan katun combed 24s yang lembut, adem, dan nyaman untuk aktivitas harian.",
    image: "/products/tshirt.svg",
    rating: 4.9,
  },
  {
    id: "prod-2",
    name: "Tas Ransel Kanvas",
    category: "Aksesoris",
    price: 329000,
    badge: "Baru",
    description: "Ransel harian tahan percikan air dengan kompartemen laptop hingga 15 inci.",
    image: "/products/backpack.svg",
    rating: 4.8,
  },
  {
    id: "prod-3",
    name: "Headphone Nirkabel Studio",
    category: "Elektronik",
    price: 649000,
    originalPrice: 799000,
    badge: "Promo",
    description: "Audio jernih dengan peredam bising pasif dan daya tahan baterai hingga 30 jam.",
    image: "/products/headphone.svg",
    rating: 4.9,
  },
  {
    id: "prod-4",
    name: "Lampu Meja Minimalis",
    category: "Rumah",
    price: 259000,
    description: "Pencahayaan hangat 3 tingkat kecerahan untuk meja kerja maupun kamar tidur.",
    image: "/products/lamp.svg",
    rating: 4.7,
  },
  {
    id: "prod-5",
    name: "Jaket Hoodie Harian",
    category: "Pakaian",
    price: 299000,
    description: "Fleece premium yang hangat namun ringan, cocok dipakai di dalam maupun luar ruangan.",
    image: "/products/hoodie.svg",
    rating: 4.8,
  },
  {
    id: "prod-6",
    name: "Jam Tangan Klasik",
    category: "Aksesoris",
    price: 459000,
    originalPrice: 529000,
    badge: "Hemat",
    description: "Desain dial bersih berpadu tali kulit sintetis tahan lama dan tahan air 3 ATM.",
    image: "/products/watch.svg",
    rating: 4.8,
  },
]

/**
 * Formats a numeric amount into Indonesian Rupiah currency string.
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount)
}
