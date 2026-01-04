import React, { memo } from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const { title, price, category, image, rating, description } = product;

  const isOutOfStock = rating.count === 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative aspect-square w-full overflow-hidden bg-slate-50 p-8">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
        />
        {/*Category*/}
        <div className="absolute top-4 left-4">
          <span className="rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 shadow-sm backdrop-blur-md border border-slate-100">
            {category}
          </span>
        </div>
      </div>

      {/*Content*/}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 line-clamp-1 text-base font-bold text-slate-900 tracking-tight" title={title}>
          {title}
        </h3>

        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-500 font-medium">
          {description}
        </p>

        <div className="mb-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Price</span>
            <p className="text-2xl font-black text-slate-900">${price.toFixed(2)}</p>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <span className={`h-2 w-2 rounded-full ${isOutOfStock ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`}></span>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${isOutOfStock ? 'text-red-600' : 'text-emerald-600'}`}>
              {isOutOfStock ? 'Sold Out' : 'Available'}
            </span>
          </div>
        </div>

        {/*ActionButton*/}
        <button
          onClick={() => onAddToCart(product)}
          disabled={isOutOfStock}
          className={`mt-auto w-full rounded-xl py-4 text-xs font-black uppercase tracking-widest transition-all duration-300 
            ${isOutOfStock 
              ? 'cursor-not-allowed bg-slate-100 text-slate-400' 
              : 'bg-slate-900 text-white hover:bg-indigo-600 active:scale-[0.97] shadow-lg shadow-slate-200 hover:shadow-indigo-100'}`}
        >
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default memo(ProductCard);