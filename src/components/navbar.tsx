"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import {
  Minus,
  Moon,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sun,
  Trash2,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { formatRupiah } from "@/lib/products"
import { useCart } from "@/providers/cart-provider"

/**
 * Top navigation bar with brand links, live product search, theme switcher, and cart drawer.
 */
export function Navbar() {
  const { setTheme } = useTheme()
  const {
    items,
    searchQuery,
    setSearchQuery,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart()
  const [checkedOut, setCheckedOut] = React.useState(false)

  const handleCheckout = () => {
    clearCart()
    setCheckedOut(true)
    setTimeout(() => setCheckedOut(false), 3000)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShoppingBag className="size-4" />
            </span>
            <span className="text-base sm:text-lg">NusaStore</span>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-muted-foreground md:flex">
            <Link href="#home" className="transition-colors hover:text-foreground">
              Beranda
            </Link>
            <Link href="#products" className="transition-colors hover:text-foreground">
              Produk
            </Link>
            <Link href="#footer" className="transition-colors hover:text-foreground">
              Tentang
            </Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
          <div className="relative hidden w-full max-w-xs sm:block">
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

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="icon" aria-label="Ubah tema">
                  <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                  <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                </Button>
              }
            />
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>
                Terang
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                Gelap
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                Sistem
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="outline" size="sm" className="gap-2">
                  <ShoppingCart className="size-4" />
                  <span className="hidden sm:inline">Keranjang</span>
                  {totalItems > 0 && (
                    <Badge variant="default" className="h-5 min-w-5 px-1.5">
                      {totalItems}
                    </Badge>
                  )}
                </Button>
              }
            />
            <SheetContent className="flex flex-col">
              <SheetHeader>
                <SheetTitle>Keranjang Belanja</SheetTitle>
                <SheetDescription>
                  {totalItems > 0
                    ? `${totalItems} item siap dipesan.`
                    : "Keranjang Anda masih kosong."}
                </SheetDescription>
              </SheetHeader>

              <Separator />

              <div className="flex-1 overflow-y-auto px-4">
                {checkedOut ? (
                  <div className="flex h-full flex-col items-center justify-center gap-2 py-12 text-center">
                    <p className="font-medium text-foreground">Pesanan berhasil dibuat!</p>
                    <p className="text-sm text-muted-foreground">
                      Terima kasih telah berbelanja di NusaStore.
                    </p>
                  </div>
                ) : items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-2 py-12 text-center">
                    <ShoppingCart className="size-10 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground">
                      Pilih produk terlebih dahulu untuk menambahkannya ke keranjang.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y">
                    {items.map(({ product, quantity }) => (
                      <li key={product.id} className="flex items-center gap-3 py-3">
                        <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatRupiah(product.price)}
                          </p>
                          <div className="mt-2 flex items-center gap-1.5">
                            <Button
                              variant="outline"
                              size="icon-xs"
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              aria-label={`Kurangi ${product.name}`}
                            >
                              <Minus className="size-3" />
                            </Button>
                            <span className="w-6 text-center text-xs font-medium">
                              {quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon-xs"
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              aria-label={`Tambah ${product.name}`}
                            >
                              <Plus className="size-3" />
                            </Button>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Hapus ${product.name}`}
                        >
                          <Trash2 className="size-3.5 text-destructive" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <>
                  <Separator />
                  <SheetFooter className="gap-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total</span>
                      <span className="text-base font-semibold">
                        {formatRupiah(totalPrice)}
                      </span>
                    </div>
                    <Button className="w-full" size="lg" onClick={handleCheckout}>
                      Checkout Sekarang
                    </Button>
                  </SheetFooter>
                </>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
