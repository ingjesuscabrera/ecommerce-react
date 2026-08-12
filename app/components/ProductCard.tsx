import Image from "next/image";
import Link from "next/link";
import type { Product } from "../lib/data";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-100">
          <div className="relative h-72 w-full">
            <Image src={product.imageSrc} alt={product.imageAlt} fill className="object-cover" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-900">
              {product.type}
            </span>
          </div>
        </div>
        <div className="space-y-3 p-5">
          <div>
            <h3 className="text-base font-semibold text-slate-950">{product.name}</h3>
            <div className="mt-3 flex items-center gap-2 text-sm text-amber-500">
              <span>{"★".repeat(Math.round(product.rating))}</span>
              <span className="text-slate-500">{product.rating.toFixed(1)}/5</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-lg font-semibold text-slate-950">${product.price}</p>
              {product.oldPrice ? <p className="text-sm text-slate-500 line-through">${product.oldPrice}</p> : null}
            </div>
            {product.badge ? (
              <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-rose-700">
                {product.badge}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
