"use client"

import * as React from "react"
import Image from "next/image"
import { Check, Search, ShoppingCart, Star } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
  formatRupiah,
} from "@/lib/products"
import { useCart } from "@/providers/cart-provider"

/**
 * Product catalog grid with category tabs, search filtering, and add-to-cart actions.
 */
export function ProductSection() {
  const { addItem, searchQuery, setSearchQuery } = useCart()
  const [selectedCategory, setSelectedCategory] =
    React.useState<ProductCategory>("Semua")
  const [recentlyAddedId, setRecentlyAddedId] = React.useState<string | null>(null)

  const filteredProducts = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "Semua" || product.category === selectedCategory
      const matchesSearch =
        query === "" ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  const handleAddToCart = (product: Product) => {
    addItem(product)
    setRecentlyAddedId(product.id)
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev))
    }, 1200)
  }

  return (
    <section id="products" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Produk Pilihan
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Pilih kategori atau cari produk favorit Anda di bawah ini.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative sm:hidden">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
              aria-label="Cari produk"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <Card className="mt-8 py-12 text-center">
          <CardContent className="space-y-3">
            <p className="text-base font-medium">Produk tidak ditemukan</p>
            <p className="text-sm text-muted-foreground">
              Coba kata kunci lain atau tampilkan semua kategori.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedCategory("Semua")
                setSearchQuery("")
              }}
            >
              Reset Filter
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id
            return (
              <Card key={product.id} className="flex flex-col justify-between pt-0">
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-muted">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover/card:scale-105"
                  />
                  {product.badge && (
                    <Badge className="absolute top-3 left-3">{product.badge}</Badge>
                  )}
                </div>

                <CardHeader className="pt-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{product.category}</span>
                    <span className="flex items-center gap-1 font-medium text-foreground">
                      <Star className="size-3.5 fill-amber-400 text-amber-400" />
                      {product.rating}
                    </span>
                  </div>
                  <CardTitle className="mt-1">{product.name}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {product.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold">
                      {formatRupiah(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">
                        {formatRupiah(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    variant={isAdded ? "secondary" : "default"}
                    onClick={() => handleAddToCart(product)}
                  >
                    {isAdded ? (
                      <>
                        <Check className="size-4" />
                        Ditambahkan
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="size-4" />
                        Tambah ke Keranjang
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      )}
    </section>
  )
}
