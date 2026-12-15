"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartButton() {
  const { totalCount } = useCart();

  return (
    <Link
      href="/cart"
      className="order-2 ml-auto flex shrink-0 items-center gap-2 rounded-lg bg-[#002B5A] px-3 py-2.5 text-sm font-medium text-white sm:order-3 sm:ml-0 sm:px-4"
    >
      <ShoppingCart size={18} />
      Cart
      {totalCount > 0 && <span>{totalCount}</span>}
    </Link>
  );
}
