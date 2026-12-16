"use client";

import Link from "next/link";
import CartItem from "@/components/CartItem";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

export default function CartPage() {
  const { items, isReady } = useCart();

  const lines = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.id);

    if (!product) {
      return [];
    }

    return [{ product, quantity: item.quantity }];
  });

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-[#102A43]">Cart</h1>
      {!isReady ? (
        <p className="mt-6 text-[#102A43]">Loading cart...</p>
      ) : lines.length === 0 ? (
        <div className="mt-6">
          <p className="text-[#102A43]">Your cart is empty.</p>
          <Link href="/" className="mt-4 inline-block text-[#035BB2]">
            Back to products
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {lines.map((line) => (
              <CartItem key={line.product.id} product={line.product} quantity={line.quantity} />
            ))}
          </div>
          <section className="mt-6 rounded-lg bg-white p-5 text-[#102A43] sm:ml-auto sm:max-w-sm">
            <h2 className="text-xl font-bold">Price summary</h2>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span>Subtotal ({itemCount} items)</span>
              <span>${subtotal}</span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3 text-lg font-bold">
              <span>Total</span>
              <span>${subtotal}</span>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
