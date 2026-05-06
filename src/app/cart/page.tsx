"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Lock,
  Truck,
  Tag,
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function CartPage() {
  const { items, cartTotal, cartCount, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const shipping = cartTotal > 56000 ? 0 : 4200;
  const tax = cartTotal * 0.17; // 17% sales tax in Pakistan
  const total = cartTotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/5">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="mt-6 font-heading text-3xl font-bold">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-muted-foreground">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Link href="/shop">
          <Button className="mt-6 bg-rose-500 text-white hover:bg-rose-600">
            Continue Shopping
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-muted-foreground">
            {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        <Button
          variant="ghost"
          className="text-muted-foreground hover:text-rose-400"
          onClick={clearCart}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Clear All
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <Card
                key={item.product.id}
                className="border-white/5 bg-white/[0.02]"
              >
                <CardContent className="flex gap-4 p-4 sm:gap-6 sm:p-6">
                  {/* Image */}
                  <Link href={`/shop/${item.product.id}`}>
                    <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-900 transition-transform hover:scale-105 sm:h-32 sm:w-32">
                      <div
                        className="absolute inset-0 z-0 opacity-40"
                        style={{ background: item.product.gradient }}
                      />
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="relative z-10 h-full w-full object-cover"
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div>
                        <Link
                          href={`/shop/${item.product.id}`}
                          className="text-base font-semibold transition-colors hover:text-rose-400 sm:text-lg"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {item.product.collection}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2 text-sm text-muted-foreground">
                          <span>Size: {item.selectedSize}</span>
                          <span>·</span>
                          <span>Color: {item.selectedColor}</span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-rose-400"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      {/* Quantity */}
                      <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-lg font-bold">
                          Rs. {(item.product.price * item.quantity).toLocaleString()}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-muted-foreground">
                            Rs. {item.product.price.toLocaleString()} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-4">
            <Link href="/shop">
              <Button variant="ghost" className="text-muted-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 border-white/5 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-lg">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Promo Code */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Promo code"
                    className="border-white/10 bg-white/5 pl-10"
                  />
                </div>
                <Button
                  variant="outline"
                  className="border-white/10 bg-white/5"
                >
                  Apply
                </Button>
              </div>

              <Separator className="bg-white/10" />

              {/* Price Breakdown */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  {shipping === 0 ? (
                    <Badge className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      FREE
                    </Badge>
                  ) : (
                    <span className="font-medium">Rs. {shipping.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (17%)</span>
                  <span className="font-medium">Rs. {tax.toLocaleString()}</span>
                </div>
              </div>

              <Separator className="bg-white/10" />

              <div className="flex justify-between">
                <span className="text-base font-semibold">Total</span>
                <span className="text-xl font-bold">Rs. {total.toLocaleString()}</span>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-muted-foreground">
                  <Truck className="mr-1 inline h-3 w-3" />
                  Add Rs. {(56000 - cartTotal).toLocaleString()} more for free shipping
                </p>
              )}

              <Button className="w-full bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-lg shadow-rose-500/25 hover:from-rose-600 hover:to-amber-600">
                <Lock className="mr-2 h-4 w-4" />
                Secure Checkout
              </Button>

              <div className="flex items-center justify-center gap-4 pt-2">
                {["Visa", "MC", "Amex", "PayPal"].map((method) => (
                  <span
                    key={method}
                    className="text-xs text-muted-foreground"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
