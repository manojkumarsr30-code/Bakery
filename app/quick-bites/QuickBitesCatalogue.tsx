import ProductCard from "@/components/ProductCard";
import { categories, categoryId, products } from "@/lib/products";

export default function QuickBitesCatalogue() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <h1 className="font-display text-5xl">Quick Bites</h1>
      <nav aria-label="Quick Bites categories" className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <a
            key={category}
            href={`#${categoryId(category)}`}
            className="rounded-full border border-choc/30 px-4 py-2 text-sm transition hover:border-choc"
          >
            {category}
          </a>
        ))}
      </nav>

      <div className="mt-10">
        {categories.map((category, categoryIndex) => (
          <section
            key={category}
            id={categoryId(category)}
            aria-labelledby={`${categoryId(category)}-heading`}
            className="scroll-mt-24 border-t border-choc/15 py-10 first:border-t-0 first:pt-0"
          >
            <header className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-[.25em] text-caramel">
                Category {String(categoryIndex + 1).padStart(2, "0")}
              </p>
              <h2
                id={`${categoryId(category)}-heading`}
                className="mt-2 font-display text-3xl md:text-4xl"
              >
                {category}
              </h2>
            </header>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products
                .filter((product) => product.category === category)
                .map((product, index) => (
                  <ProductCard key={product.slug} p={product} i={index} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
