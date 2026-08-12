import Link from "next/link";

const columns = [
  {
    title: "Company",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "Help",
    links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payment"],
  },
  {
    title: "Resources",
    links: ["Free eBook", "Development Tutorial", "How to - Blog", "Youtube Playlist"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
          <div className="rounded-[2rem] bg-slate-950 px-6 py-10 text-white md:px-10">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Stay upto date about our latest offers</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight">Stay upto date about our latest offers</h2>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <label className="flex flex-1 items-center gap-3 rounded-full bg-white/10 px-4 py-3 text-sm text-slate-100">
                <span className="text-lg">✉️</span>
                <input className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-300" placeholder="Enter your email address" />
              </label>
              <button className="inline-flex h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-slate-950 hover:bg-slate-100">
                Subscribe to Newsletter
              </button>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-slate-900">{column.title}</h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="hover:text-slate-950">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>Shop.co © 2000-2023. All Rights Reserved</p>
          <div className="mt-5 flex items-center gap-3 sm:mt-0">
            {['Visa', 'Mastercard', 'PayPal', 'Apple Pay', 'Google Pay'].map((name) => (
              <span key={name} className="rounded-2xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600">{name}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
