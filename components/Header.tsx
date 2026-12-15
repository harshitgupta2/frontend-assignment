import { Suspense } from "react";
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import SearchBox from "@/components/SearchBox";

export default function Header() {
  return (
    <header className="bg-[#0758A8]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-4 sm:flex-nowrap sm:gap-6 sm:px-6">
        <Link href="/" className="shrink-0 text-2xl font-bold text-white sm:text-3xl">
          Logo
        </Link>

        <button
          type="button"
          className="order-2 ml-auto flex shrink-0 items-center gap-2 rounded-lg bg-[#002B5A] px-3 py-2.5 text-sm font-medium text-white sm:order-3 sm:ml-0 sm:px-4"
        >
          <ShoppingCart size={18} />
          Cart
        </button>

        <div className="order-3 flex w-full items-center gap-2 rounded-l-xl rounded-r-xl border border-[#7EADD4] bg-[#044E9E] px-4 py-2.5 sm:order-2 sm:mx-auto sm:w-auto sm:max-w-xl sm:flex-1">
          <Search className="shrink-0 text-white" size={18} />
          <Suspense
            fallback={
              <input
                type="search"
                placeholder="Search for products..."
                aria-label="Search for products"
                readOnly
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/80"
              />
            }
          >
            <SearchBox />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
