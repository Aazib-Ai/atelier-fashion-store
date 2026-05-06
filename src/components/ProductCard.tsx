"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { ShoppingBag, Star, Check } from "lucide-react";

const badgeVariants: Record<string, string> = {
  New: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Sale: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  Hot: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Limited: "bg-violet-500/20 text-violet-400 border-violet-500/30",
};

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCart) {
      addToCart(product, 1, product.sizes[0], product.colors[0].name);
    }
  };

  return (
    <Link href={`/shop/${product.id}`}>
      <Card className="group overflow-hidden border-white/5 bg-white/[0.02] transition-all duration-300 hover:border-white/15 hover:bg-white/[0.04] hover:shadow-lg hover:shadow-rose-500/5">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900">
          <div
            className="absolute inset-0 z-0 h-full w-full opacity-50"
            style={{ background: product.gradient }}
          />
          <img
            src={product.image}
            alt={product.name}
            className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {/* Badge */}
          {product.badge && (
            <div className="absolute left-3 top-3">
              <Badge
                variant="outline"
                className={`text-xs font-medium ${badgeVariants[product.badge]}`}
              >
                {product.badge}
              </Badge>
            </div>
          )}

          {/* Quick Add */}
          <div className="absolute bottom-3 right-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Button
              size="icon"
              onClick={handleAddToCart}
              className={`h-10 w-10 rounded-full shadow-lg ${
                inCart
                  ? "bg-emerald-500 text-white hover:bg-emerald-600"
                  : "bg-white text-zinc-900 hover:bg-white/90"
              }`}
            >
              {inCart ? (
                <Check className="h-4 w-4" />
              ) : (
                <ShoppingBag className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        <CardContent className="p-4">
          {/* Collection */}
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.collection}
          </p>

          {/* Name */}
          <h3 className="mt-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-rose-400">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-zinc-700 text-zinc-700"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="mt-2.5 flex items-center gap-2">
            <span className="text-base font-bold text-foreground">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
            {product.originalPrice && (
              <Badge
                variant="outline"
                className="border-rose-500/30 bg-rose-500/10 text-xs text-rose-400"
              >
                {Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100
                )}
                % OFF
              </Badge>
            )}
          </div>

          {/* Colors */}
          <div className="mt-3 flex items-center gap-1.5">
            {product.colors.map((color) => (
              <div
                key={color.name}
                className="h-4 w-4 rounded-full border border-white/20"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
