import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ cartCount }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* brand logo click also navigate to home */}
        <div 
          className="cursor-pointer text-2xl font-black tracking-tighter text-slate-900 transition-opacity hover:opacity-80"
          onClick={() => navigate('/')}
        >
          LUXE<span className="text-indigo-600">.</span>STORE
        </div>

        {/* navigate to home */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => navigate('/')}
            className={`text-sm font-bold transition-all hover:scale-105 ${
              isActive('/') ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Shop
          </button>

          {/* navigate to cart */}
          <div 
            className="group relative cursor-pointer p-2 transition-transform active:scale-90"
            onClick={() => navigate('/Cart')}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-6 w-6 transition-colors ${
                isActive('/cart') ? 'text-indigo-600' : 'text-slate-700 group-hover:text-slate-900'
              }`} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>

            {/* notification */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white ring-2 ring-white animate-bounce-short">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;