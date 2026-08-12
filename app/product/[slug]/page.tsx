import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { products, productColors, reviews } from "../../lib/data";

type Params = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductDetailPage({ params }: Params) {
  const product = products.find((item) => item.slug === params.slug);
  if (!product) {
    return (
      <div className="min-h-screen bg-[#f7f7f7] text-slate-950">
        <Header />
        <main className="max-w-5xl mx-auto px-6 py-20">
          <p className="text-center text-xl font-semibold">Product not found.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10 rounded-[2.5rem] bg-white p-8 shadow-sm shadow-slate-200/50">
          <div className="grid gap-10 lg:grid-cols-[440px_minmax(0,1fr)] lg:items-start">
            <div>
              <div className="overflow-hidden rounded-[2.5rem] bg-slate-100 p-8 shadow-inner shadow-slate-200/70">
                <div className="h-[420px] rounded-[2.25rem] bg-slate-200" />
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="h-24 rounded-[1.75rem] bg-slate-100" />
                  ))}
                </div>
              </div>
            </div>
            <div>
              <div className="mb-6 flex flex-col gap-4">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Home / Shop / Men / {product.type}</p>
                <h1 className="text-4xl font-black text-slate-950">{product.name}</h1>
                <div className="flex items-center gap-3 text-amber-500">
                  <span>★★★★★</span>
                  <span className="text-sm text-slate-600">{product.rating.toFixed(1)}/5</span>
                </div>
                <div className="flex items-center gap-3 text-2xl font-black text-slate-950">
                  ${product.price}
                  {product.oldPrice ? <span className="text-base font-medium text-slate-500 line-through">${product.oldPrice}</span> : null}
                  {product.oldPrice ? <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">-40%</span> : null}
                </div>
                <p className="max-w-xl text-sm leading-7 text-slate-600">{product.description}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-700">Select Colors</h2>
                  <div className="flex items-center gap-3">
                    {productColors.map((color) => (
                      <button key={color.value} className="h-10 w-10 rounded-full border border-slate-200 bg-slate-900 text-transparent shadow-sm" aria-label={color.label} />
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-700">Choose Size</h2>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map((size) => (
                      <button key={size} type="button" className={`rounded-full border px-5 py-3 text-sm font-semibold ${size === "Large" ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4 rounded-full border border-slate-200 bg-slate-50 px-4 py-3">
                    <button className="text-slate-700">−</button>
                    <span className="text-sm font-semibold">1</span>
                    <button className="text-slate-700">+</button>
                  </div>
                  <button className="min-w-[220px] rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-black">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(320px,0.4fr)]">
          <div className="rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-200/40">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <button className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-700">Rating & Reviews</button>
              <button className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700">Write a Review</button>
            </div>
            <div className="mt-6 space-y-6">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{review.name}</p>
                      <p className="text-xs text-slate-500">{review.date}</p>
                    </div>
                    <span className="text-amber-500">★★★★★</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-700">{review.comment}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <button className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-50">Load More Reviews</button>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-200/40">
            <h2 className="text-3xl font-black tracking-tight text-slate-950">You might also like</h2>
            <div className="mt-5 grid gap-4">
              {products.slice(1, 5).map((item) => (
                <Link key={item.id} href={`/product/${item.slug}`} className="flex items-center gap-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-4 transition hover:border-slate-300">
                  <div className="h-16 w-16 rounded-2xl bg-slate-200" />
                  <div>
                    <p className="font-semibold text-slate-950">{item.name}</p>
                    <p className="text-sm text-slate-600">${item.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
