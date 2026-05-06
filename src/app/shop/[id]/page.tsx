"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { getProductById, products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ProductCard } from "@/components/ProductCard";
import {
  Star,
  ShoppingBag,
  Heart,
  Minus,
  Plus,
  ArrowLeft,
  Check,
  Truck,
  RotateCcw,
  Shield,
} from "lucide-react";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = getProductById(id);
  const router = useRouter();
  const { addToCart, isInCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const inCart = product ? isInCart(product.id) : false;

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-muted-foreground">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button
          className="mt-4"
          onClick={() => router.push("/shop")}
        >
          Back to Shop
        </Button>
      </div>
    );
  }

  // Default selections
  if (!selectedSize && product.sizes.length > 0) {
    setSelectedSize(product.sizes[0]);
  }
  if (!selectedColor && product.colors.length > 0) {
    setSelectedColor(product.colors[0].name);
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const relatedProducts = products
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        className="mb-6 text-muted-foreground hover:text-foreground"
        onClick={() => router.back()}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Product Image */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900 lg:sticky lg:top-24">
          <div
            className="absolute inset-0 z-0 opacity-40"
            style={{ background: product.gradient }}
          />
          <img
            src={product.image}
            alt={product.name}
            className="relative z-10 h-full w-full object-cover"
          />
          {product.badge && (
            <div className="absolute left-4 top-4 z-20">
              <Badge className="bg-rose-500 px-3 py-1 text-sm text-white">
                {product.badge}
              </Badge>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wider text-rose-400">
            {product.collection}
          </p>

          <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-zinc-700 text-zinc-700"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold">Rs. {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  Rs. {product.originalPrice.toLocaleString()}
                </span>
                <Badge className="bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  Save Rs.
                  {(product.originalPrice - product.price).toLocaleString()}
                </Badge>
              </>
            )}
          </div>

          <Separator className="my-6 bg-white/10" />

          {/* Description */}
          <p className="text-base leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider">
              Size
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] rounded-lg transition-all ${
                    selectedSize === size
                      ? "border-rose-500 bg-rose-500/10 text-rose-400"
                      : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-white/20"
                  }`}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider">
              Color:{" "}
              <span className="font-normal text-muted-foreground">
                {selectedColor}
              </span>
            </h3>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`relative h-10 w-10 rounded-full border-2 transition-all ${
                    selectedColor === color.name
                      ? "border-rose-500 ring-2 ring-rose-500/30"
                      : "border-white/20 hover:border-white/40"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {selectedColor === color.name && (
                    <Check className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-md" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <Button
              className="flex-1 bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-500/25 hover:from-rose-600 hover:to-rose-700"
              size="lg"
              onClick={handleAddToCart}
            >
              {inCart ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Add to Cart — Rs. {(product.price * quantity).toLocaleString()}
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-white/10 bg-white/5 hover:bg-white/10"
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>

          {/* Guarantees */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { icon: Truck, label: "Free Shipping" },
              { icon: RotateCcw, label: "30-Day Returns" },
              { icon: Shield, label: "Authenticity" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-center"
              >
                <Icon className="h-5 w-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>

          {/* Product Details */}
          <div className="mt-8">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider">
              Details
            </h3>
            <ul className="space-y-2">
              {product.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 font-heading text-2xl font-bold">
            You May Also Like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
