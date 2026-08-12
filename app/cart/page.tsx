import Header from "../components/Header";
import Footer from "../components/Footer";
import { cartItems } from "../lib/data";

export default function CartPage() {
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = Math.round(subtotal * 0.2);
  const delivery = 15;
  const total = subtotal - discount + delivery;

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Home / Cart</p>
          <h1 className="mt-4 text-4xl font-black text-slate-950">Your Cart</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_0.9fr]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-28 w-28 rounded-3xl bg-slate-100" />
                    <div>
                      <h2 className="text-lg font-semibold text-slate-950">{item.name}</h2>
                      <p className="mt-2 text-sm text-slate-600">Size: {item.size}</p>
                      <p className="text-sm text-slate-600">Color: {item.color}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-lg font-bold text-slate-950">${item.price}</p>
                    <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3">
                      <button aria-label="Decrease quantity" className="text-slate-700">−</button>
                      <span className="font-semibold">{item.quantity}</span>
                      <button aria-label="Increase quantity" className="text-slate-700">+</button>
                    </div>
                    <button className="rounded-full border border-rose-200 bg-rose-50 px-3 py-3 text-rose-600 hover:bg-rose-100" aria-label="Remove item">
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-sm shadow-slate-200/40">
            <h2 className="text-2xl font-black text-slate-950">Order Summary</h2>
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-950">${subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-rose-600">
                <span>Discount (-20%)</span>
                <span className="font-semibold">-${discount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery Fee</span>
                <span className="font-semibold text-slate-950">${delivery}</span>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5 text-lg font-black text-slate-950">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Add promo code</span>
                <input className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900" placeholder="Enter promo code" />
              </label>
              <button className="w-full rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white hover:bg-black">Apply</button>
            </div>
            <button className="mt-6 w-full rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white hover:bg-black">
              Go to Checkout →
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
