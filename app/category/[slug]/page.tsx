import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { categories, products, type Category } from "../../lib/data";

type Params = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export default function CategoryPage({ params }: Params) {
  const category = categories.find((item) => item.slug === params.slug);
  if (!category) {
    return (
      <div className="min-h-screen bg-[#f7f7f7] text-slate-950">
        <Header />
        <main className="max-w-5xl mx-auto px-6 py-20">
          <p className="text-center text-xl font-semibold">Category not found.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const categoryProducts = products.filter((product) => product.type === category.filter);

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8 rounded-[2rem] bg-white p-8 shadow-sm shadow-slate-200/40">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Home / Category / {category.label}</p>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">{category.label}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{category.description}</p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Browse all products
            </Link>
          </div>
        </div>

        {categoryProducts.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] bg-white p-10 text-center shadow-sm shadow-slate-200/40">
            <p className="text-lg font-semibold text-slate-950">No products found in this category yet.</p>
            <p className="mt-3 text-sm text-slate-600">Check out our full shop for more styles and collections.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
