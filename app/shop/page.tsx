"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { categories, categoryFilters, filterColors, products, sizes } from "../lib/data";

const sortOptions = ["Most Popular", "Newest", "Price: Low to High", "Price: High to Low"];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [sortValue, setSortValue] = useState(sortOptions[0]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => (selectedFilter ? product.type === selectedFilter : true))
      .filter((product) => (selectedColor ? product.colors.some((color) => color.toLowerCase() === selectedColor) : true))
      .filter((product) => (selectedSize ? product.sizes.includes(selectedSize) : true))
      .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));
  }, [search, selectedFilter, selectedColor, selectedSize]);

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8 rounded-[2rem] bg-white p-8 shadow-sm shadow-slate-200/40">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Home / Shop</p>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Shop All Collections</h1>
              <p className="mt-2 text-sm text-slate-600">Discover your next outfit with curated filters and premium styles.</p>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 md:hidden"
                onClick={() => setFiltersOpen(true)}
              >
                <span>Filters</span>
                <span>▾</span>
              </button>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 text-slate-700">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16v4l-4 10H8L4 8V4Z" />
                </svg>
              </div>
              <label className="sr-only" htmlFor="sort">Sort by</label>
              <select
                id="sort"
                className="h-12 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-900"
                value={sortValue}
                onChange={(event) => setSortValue(event.target.value)}
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    Sort by: {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                {category.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="hidden rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-200/40 lg:block">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
              <span>Filters</span>
              <button type="button" className="text-slate-500 hover:text-slate-900">
                Clear
              </button>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Categories</h2>
                <div className="space-y-3">
                  {categoryFilters.map((filter) => (
                    <button
                      key={filter.label}
                      type="button"
                      onClick={() => setSelectedFilter(filter.value)}
                      className={`w-full rounded-3xl border px-4 py-3 text-left text-sm ${
                        selectedFilter === filter.value
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Price</h2>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>$50</span>
                    <span>$200</span>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-slate-300">
                    <div className="h-2 w-3/4 rounded-full bg-slate-950" />
                  </div>
                </div>
              </div>
              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Colors</h2>
                <div className="flex flex-wrap gap-3">
                  {filterColors.map((color) => {
                    const bgClass =
                      color.value === "white"
                        ? "bg-white"
                        : color.value === "black"
                        ? "bg-slate-950"
                        : color.value === "red"
                        ? "bg-rose-500"
                        : color.value === "green"
                        ? "bg-emerald-500"
                        : color.value === "blue"
                        ? "bg-sky-500"
                        : color.value === "yellow"
                        ? "bg-amber-400"
                        : color.value === "purple"
                        ? "bg-violet-500"
                        : "bg-slate-400";
                    return (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setSelectedColor(color.value)}
                        className={`h-10 w-10 rounded-full border ${
                          selectedColor === color.value ? "border-slate-950 shadow" : "border-slate-200"
                        } ${bgClass}`}
                        aria-label={color.label}
                      />
                    );
                  })}
                </div>
              </div>
              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Size</h2>
                <div className="flex flex-wrap gap-3">
                  {sizes.slice(2, 6).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-full border px-4 py-3 text-sm ${
                        selectedSize === size
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Dress Style</h2>
                <div className="space-y-3">
                  {categoryFilters.slice(0, 4).map((filter) => (
                    <button
                      key={filter.label}
                      type="button"
                      className="flex w-full items-center justify-between rounded-3xl border border-slate-200 px-4 py-3 text-sm text-slate-700 hover:border-slate-300"
                    >
                      {filter.label}
                      <span>›</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button className="mt-4 w-full rounded-full bg-slate-950 px-4 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white hover:bg-black">
              Apply Filter
            </button>
          </aside>

          <section>
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/50">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  placeholder="Search styles..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
              <p className="text-sm text-slate-500">Showing {filteredProducts.length} products</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-4 rounded-full border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 shadow-sm shadow-slate-200/50 sm:flex-row sm:items-center sm:justify-between">
              <button className="rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-slate-50">Previous</button>
              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-full bg-slate-950 px-4 py-3 text-white">1</button>
                <button className="rounded-full border border-slate-200 px-4 py-3">2</button>
                <span className="text-slate-400">...</span>
                <button className="rounded-full border border-slate-200 px-4 py-3">10</button>
              </div>
              <button className="rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-slate-50">Next</button>
            </div>
          </section>
        </div>
      </main>

      {filtersOpen ? (
        <div className="fixed inset-0 z-30 bg-slate-950/60 px-4 py-6 backdrop-blur-sm md:hidden">
          <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] bg-white p-6 shadow-lg shadow-slate-900/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Filters</p>
                <p className="mt-1 text-sm font-semibold text-slate-950">Refine search</p>
              </div>
              <button type="button" className="text-slate-700" onClick={() => setFiltersOpen(false)}>
                Close
              </button>
            </div>
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Categories</h3>
                <div className="grid gap-3">
                  {categoryFilters.map((filter) => (
                    <button
                      key={filter.label}
                      type="button"
                      onClick={() => setSelectedFilter(filter.value)}
                      className={`w-full rounded-3xl border px-4 py-3 text-left text-sm ${
                        selectedFilter === filter.value
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Color</h3>
                <div className="flex flex-wrap gap-3">
                  {filterColors.map((color) => {
                    const bgClass =
                      color.value === "white"
                        ? "bg-white"
                        : color.value === "black"
                        ? "bg-slate-950"
                        : color.value === "red"
                        ? "bg-rose-500"
                        : color.value === "green"
                        ? "bg-emerald-500"
                        : color.value === "blue"
                        ? "bg-sky-500"
                        : color.value === "yellow"
                        ? "bg-amber-400"
                        : color.value === "purple"
                        ? "bg-violet-500"
                        : "bg-slate-400";
                    return (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setSelectedColor(color.value)}
                        className={`h-10 w-10 rounded-full border ${
                          selectedColor === color.value ? "border-slate-950 shadow" : "border-slate-200"
                        } ${bgClass}`}
                        aria-label={color.label}
                      />
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.27em] text-slate-700">Size</h3>
                <div className="flex flex-wrap gap-3">
                  {sizes.slice(2, 6).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-full border px-4 py-3 text-sm ${
                        selectedSize === size
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                className="flex-1 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-black"
                onClick={() => setFiltersOpen(false)}
              >
                Apply filters
              </button>
              <button
                type="button"
                className="flex-1 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700"
                onClick={() => {
                  setSelectedFilter("");
                  setSelectedColor("");
                  setSelectedSize("");
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <Footer />
    </div>
  );
}
