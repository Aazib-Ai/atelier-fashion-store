"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { ArrowRight, Sparkles, Truck, Shield, RotateCcw } from "lucide-react";

const collections = [
  {
    name: "Avant-Garde",
    description: "Defy convention",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Streetwear",
    description: "Urban expression",
    gradient: "linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #48dbfb 100%)",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Minimalist",
    description: "Quiet luxury",
    gradient: "linear-gradient(135deg, #f5f0e1 0%, #d5c4a1 50%, #c4b89c 100%)",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Accessories",
    description: "Statement pieces",
    gradient: "linear-gradient(135deg, #d4a853 0%, #b8860b 50%, #8b6914 100%)",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
  },
];

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $200",
  },
  {
    icon: Shield,
    title: "Authenticity",
    description: "100% genuine designer pieces",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy",
  },
  {
    icon: Sparkles,
    title: "Exclusive Drops",
    description: "Limited edition collections",
  },
];

export default function HomePage() {
  const featuredProducts = products.slice(0, 8);
  const newArrivals = products.filter((p) => p.badge === "New");

  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-zinc-950">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68624d5517?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-transparent to-zinc-950" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(225,29,72,0.15),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(212,168,83,0.1),_transparent_50%)]" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge
              variant="outline"
              className="mb-6 animate-fade-in-up border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-sm text-rose-400"
            >
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              New Season Collection 2025
            </Badge>

            <h1 className="animate-fade-in-up-delay-1 font-heading text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Fashion for the{" "}
              <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-amber-400 bg-clip-text text-transparent">
                Creatively Bold
              </span>
            </h1>

            <p className="mt-6 animate-fade-in-up-delay-2 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Discover avant-garde designer clothing that pushes boundaries.
              Where artistic vision meets impeccable craftsmanship in every
              stitch.
            </p>

            <div className="mt-8 flex animate-fade-in-up-delay-3 flex-wrap gap-4">
              <Link href="/shop">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-rose-500 to-rose-600 px-8 text-white shadow-lg shadow-rose-500/25 transition-all hover:from-rose-600 hover:to-rose-700 hover:shadow-rose-500/40"
                >
                  Explore Collection
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/15 bg-white/5 px-8 hover:bg-white/10"
                >
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating accent */}
        <div className="absolute -right-20 top-1/4 h-72 w-72 animate-float rounded-full bg-gradient-to-br from-rose-500/10 to-amber-500/10 blur-3xl" />
        <div className="absolute -left-20 bottom-1/4 h-52 w-52 animate-float rounded-full bg-gradient-to-br from-violet-500/10 to-rose-500/10 blur-3xl" style={{ animationDelay: "3s" }} />
      </section>

      {/* Features Strip */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-500/10">
                  <feature.icon className="h-5 w-5 text-rose-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {feature.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Collections
            </h2>
            <p className="mt-2 text-muted-foreground">
              Curated categories for every creative expression
            </p>
          </div>
          <Link href="/shop">
            <Button
              variant="ghost"
              className="hidden text-rose-400 hover:text-rose-300 sm:flex"
            >
              View All
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((col) => (
            <Link href="/shop" key={col.name}>
              <Card className="group cursor-pointer overflow-hidden border-white/5 bg-white/[0.02] transition-all duration-300 hover:border-white/15 hover:shadow-lg hover:shadow-rose-500/5">
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                  <div
                    className="absolute inset-0 z-0 opacity-40 transition-transform duration-500 group-hover:scale-110"
                    style={{ background: col.gradient }}
                  />
                  <img
                    src={col.image}
                    alt={col.name}
                    className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 z-20 bg-black/40 transition-colors group-hover:bg-black/20" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-lg font-bold text-white">{col.name}</h3>
                    <p className="text-sm text-white/70">{col.description}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gradient-to-b from-transparent via-white/[0.01] to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Featured Pieces
              </h2>
              <p className="mt-2 text-muted-foreground">
                Handpicked by our creative directors
              </p>
            </div>
            <Link href="/shop">
              <Button
                variant="ghost"
                className="hidden text-rose-400 hover:text-rose-300 sm:flex"
              >
                Shop All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12">
            <Badge
              variant="outline"
              className="mb-4 border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
            >
              Just Arrived
            </Badge>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              New Arrivals
            </h2>
            <p className="mt-2 text-muted-foreground">
              Fresh from the studio to your wardrobe
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 via-transparent to-amber-500/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl">
            Join the{" "}
            <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
              Creative Movement
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Be the first to access exclusive drops, behind-the-scenes content,
            and members-only pricing.
          </p>
          <div className="mt-8">
            <Link href="/shop">
              <Button
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-amber-500 px-10 text-white shadow-lg shadow-rose-500/25 hover:from-rose-600 hover:to-amber-600"
              >
                Start Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
