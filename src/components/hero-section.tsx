import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ShieldCheck, Sparkles, Truck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { formatRupiah } from "@/lib/products"

/**
 * Simple homepage hero banner highlighting store value proposition and featured promo item.
 */
export function HeroSection() {
  return (
    <section id="home" className="border-b bg-muted/30">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="space-y-6">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <Sparkles className="size-3.5" />
            Koleksi Pilihan 2026
          </Badge>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Belanja Kebutuhan Harian yang Simpel &amp; Berkualitas
            </h1>
            <p className="max-w-lg text-base text-muted-foreground sm:text-lg">
              Temukan pilihan pakaian, aksesoris, dan perlengkapan rumah minimalis dengan harga jujur dan pengiriman cepat ke seluruh Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#products"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Belanja Sekarang
              <ArrowRight className="size-4" />
            </Link>
            <Button variant="outline" size="lg" nativeButton={false} render={<Link href="#products" />}>
              Lihat Katalog
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 text-sm text-muted-foreground sm:flex sm:flex-wrap sm:gap-6">
            <div className="flex items-center gap-2">
              <Truck className="size-4 text-foreground" />
              <span>Gratis Ongkir</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-foreground" />
              <span>Garansi Resmi</span>
            </div>
          </div>
        </div>

        <Card className="overflow-hidden border bg-background p-0 shadow-sm">
          <CardContent className="grid gap-4 p-6 sm:grid-cols-2 sm:items-center">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg bg-muted">
              <Image
                src="/products/headphone.svg"
                alt="Headphone Nirkabel Studio"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="space-y-3">
              <Badge>Produk Unggulan</Badge>
              <h2 className="text-lg font-semibold leading-snug">
                Headphone Nirkabel Studio
              </h2>
              <p className="text-sm text-muted-foreground">
                Suara jernih untuk kerja dan hiburan, baterai tahan hingga 30 jam.
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold">{formatRupiah(649000)}</span>
                <span className="text-xs text-muted-foreground line-through">
                  {formatRupiah(799000)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
