"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Plus, Minus, Trash2 } from "lucide-react";
import Link from "next/link";

export function CartSheet() {
  const { items, cartCount, cartTotal, updateQuantity, removeFromCart } =
    useCart();

  return (
    <Sheet>
      <SheetTrigger
        className="relative inline-flex shrink-0 items-center justify-center rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
      >
        <ShoppingBag className="h-5 w-5" />
        {cartCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
            {cartCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col border-white/10 bg-zinc-950 sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-foreground">
            <ShoppingBag className="h-5 w-5" />
            Your Cart ({cartCount})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-4 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium text-foreground">Your cart is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Discover our creative collections
              </p>
            </div>
            <Link href="/shop">
              <Button className="bg-rose-500 text-white hover:bg-rose-600">
                Browse Shop
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              <div className="flex flex-col gap-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-3"
                  >
                    {/* Product Image */}
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-900">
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

                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium leading-tight text-foreground">
                            {item.product.name}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {item.selectedSize} · {item.selectedColor}
                          </p>
                        </div>
                        <button
                          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/5 hover:text-rose-400"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5">
                          <button
                            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-foreground">
                          Rs. {(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <SheetFooter className="flex flex-col gap-3 sm:flex-col">
              <Separator className="bg-white/10" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold text-foreground">
                  Rs. {cartTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-muted-foreground">
                  {cartTotal > 56000 ? (
                    <span className="text-emerald-400">FREE</span>
                  ) : (
                    "Rs. 4,200"
                  )}
                </span>
              </div>
              <Separator className="bg-white/10" />
              <div className="flex items-center justify-between">
                <span className="text-base font-medium">Total</span>
                <span className="text-lg font-bold">
                  Rs. {cartTotal.toLocaleString()}
                </span>
              </div>
              <Link href="/cart" className="w-full">
                <Button className="w-full bg-rose-500 text-white hover:bg-rose-600">
                  View Full Cart
                </Button>
              </Link>
              <Button className="w-full bg-gradient-to-r from-rose-500 to-amber-500 text-white hover:from-rose-600 hover:to-amber-600">
                Checkout
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
