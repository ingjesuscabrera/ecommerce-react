import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import { brandNames, categories, newArrivals, topSelling, products } from "./lib/data";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <section className="rounded-[2.5rem] bg-white px-6 py-10 shadow-sm shadow-slate-200/50 lg:flex lg:items-center lg:justify-between lg:px-12 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.45em] text-slate-500">Shop.co</p>
            <h1 className="mt-6 text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Find clothes that match your style
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Browse our curated collections and discover premium outfits for every occasion.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#shop"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:bg-black"
              >
                Shop Now
              </a>
              <div className="grid grid-cols-3 gap-4 text-center sm:grid-cols-3">
                <div>
                  <p className="text-2xl font-black">200+</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">International Brands</p>
                </div>
                <div>
                  <p className="text-2xl font-black">2,000+</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">High-Quality Products</p>
                </div>
                <div>
                  <p className="text-2xl font-black">30,000+</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 grid place-items-center lg:mt-0 lg:w-[420px]">
            <div className="relative h-[420px] w-full overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-xl shadow-slate-200/60">
              <Image
                src="/images/product-1.png"
                alt="Featured product"
                fill
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 to-transparent" />
            </div>
          </div>
        </section>

        <section className="mt-12 overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-8 text-white shadow-xl shadow-slate-950/10">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {brandNames.map((brand) => (
              <span key={brand} className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-200/90">
                {brand}
              </span>
            ))}
          </div>
        </section>

        <section id="shop" className="mt-14">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">New Arrivals</h2>
            </div>
            <Link
              href="/shop"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
            >
              View All
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">Top Selling</h2>
            </div>
            <Link
              href="/shop"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
            >
              View All
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {topSelling.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2.5rem] bg-slate-100 px-6 py-8 shadow-sm shadow-slate-200/50">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">Browse by Dress Style</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
                Select the best look for formal, casual, party and gym styles.
              </p>
            </div>
            <Link
              href="/shop"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
            >
              Explore all styles
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-sm shadow-slate-200 transition hover:-translate-y-1"
              >
                <div className="relative overflow-hidden rounded-[2rem] bg-slate-100">
                  <div className="relative h-56 w-full">
                    <Image src={category.imageSrc} alt={category.label} fill className="object-cover" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-950">
                      {category.label}
                    </div>
                    <p className="mt-3 text-lg font-semibold text-white drop-shadow-sm">{category.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-black tracking-tight text-slate-950">Our Happy Customers</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-200/50">
                <p className="text-sm font-semibold text-amber-500">★★★★★</p>
                <h3 className="mt-4 font-semibold text-slate-950">{product.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  “I’m blown away by the quality and style of the clothes I received from Shop.co. Every piece has exceeded my expectations.”
                </p>
                <p className="mt-4 text-sm font-semibold text-slate-900">Sarah M.</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
