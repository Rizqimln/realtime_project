"use client"

import * as React from "react"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

/**
 * Simple e-commerce footer with navigation links, store info, and newsletter signup.
 */
export function Footer() {
  const [email, setEmail] = React.useState("")
  const [subscribed, setSubscribed] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail("")
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <footer id="footer" className="border-t bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShoppingBag className="size-4" />
              </span>
              <span className="text-base">NusaStore</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Toko online sederhana untuk kebutuhan gaya hidup, pakaian, dan perlengkapan rumah berkualitas.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Navigasi</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#home" className="transition-colors hover:text-foreground">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="#products" className="transition-colors hover:text-foreground">
                  Semua Produk
                </Link>
              </li>
              <li>
                <Link href="#footer" className="transition-colors hover:text-foreground">
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Bantuan</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Pengiriman &amp; Ongkir</li>
              <li>Kebijakan Pengembalian</li>
              <li>halo@nusastore.id</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Info Promo</h3>
            <p className="text-sm text-muted-foreground">
              Dapatkan kabar promo dan produk terbaru setiap minggu.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email untuk info promo"
              />
              <Button type="submit" size="default">
                Daftar
              </Button>
            </form>
            {subscribed && (
              <p className="text-xs text-muted-foreground">
                Terima kasih! Email Anda telah terdaftar.
              </p>
            )}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} NusaStore. Seluruh hak cipta dilindungi.</p>
          <p>Dibangun dengan Next.js, Tailwind CSS, dan shadcn/ui.</p>
        </div>
      </div>
    </footer>
  )
}
