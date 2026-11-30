"use client"

import { products } from "@/lib/products"
import { ProductCard } from "./product-card"

export function FeaturedProducts() {
  return (
    <section id="shop" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-script text-2xl text-primary mb-3">
            The Collection
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
            Pick Your Glow
          </h2>
          <div className="mx-auto mt-8 max-w-xl rounded-2xl bg-secondary px-6 py-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-foreground">Buy 2, get both for</p>
            <p className="font-serif text-2xl font-bold text-primary">400 EGP</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose any two shades · Regular price <span className="line-through">500 EGP</span> · Save 100 EGP
            </p>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-14">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
