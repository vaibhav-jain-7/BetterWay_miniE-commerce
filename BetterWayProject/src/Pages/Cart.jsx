import React from 'react';
import { useStore } from '../Store.jsx';
import CartItem from '../components/CartItemCard.jsx';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, totalPrice, updateQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();

  const shipping = 0.00;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-20">
      <main className="mx-auto max-w-[1200px] px-6 py-12">
        
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <button 
              onClick={() => navigate('/')}
              className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
              Continue Shopping
            </button>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Your Bag<span className="text-indigo-600">.</span></h1>
          </div>
          <p className="text-sm font-medium text-slate-500">{cart.length} items ready to ship</p>
        </div>

        {cart.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="mb-6 rounded-full bg-slate-50 p-10">
              <svg className="h-12 w-12 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Your bag is empty</h2>
            <p className="text-slate-400 mb-8">Looks like you haven't added any premium items yet.</p>
            <button 
              onClick={() => navigate('/')}
              className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* left side*/}
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 gap-4">
                {cart.map((item) => (
                  <CartItem 
                    key={item.id} 
                    item={item} 
                    onUpdateQuantity={updateQuantity} 
                    onRemove={removeFromCart} 
                  />
                ))}
              </div>
            </div>

            {/* right side */}
            <aside className="w-full lg:w-[400px] sticky top-32">
              <div className="rounded-3xl bg-white p-8 border border-slate-100 shadow-2xl shadow-slate-200/50">
                <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Order Summary</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium text-sm">Subtotal</span>
                    <span className="text-slate-900 font-bold text-sm">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium text-sm">Estimated Shipping</span>
                    <span className="text-emerald-500 font-bold text-sm">FREE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium text-sm">Tax (8%)</span>
                    <span className="text-slate-900 font-bold text-sm">${tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="h-px bg-slate-100 my-6"></div>
                  
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Total Amount</span>
                      <span className="text-3xl font-black text-slate-900 tracking-tighter">${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button className="group relative w-full overflow-hidden rounded-2xl bg-slate-900 py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-indigo-600 shadow-xl shadow-indigo-100 active:scale-[0.98]">
                  <span className="relative z-10">Secure Checkout</span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
                </button>

                <div className="mt-6 flex items-center justify-center gap-2 opacity-30">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                  <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encrypted</span>
                </div>
              </div>
            </aside>

          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;