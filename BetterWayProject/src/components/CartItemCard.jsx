import React, { memo } from 'react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const { title, price, image, quantity, rating } = item;

    //check weaterb item still in stock before add   
  const isAtLimit = quantity >= rating.count;

  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-3 border border-slate-100 shadow-sm transition-all hover:border-slate-300">
      {/* item image */}
      <div className="h-16 w-16 flex-shrink-0 rounded-lg bg-slate-50 p-1.5 border border-slate-50">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* item info */}
      <div className="flex flex-1 flex-col min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="truncate text-xs font-bold text-slate-800 uppercase tracking-tight" title={title}>
            {title}
          </h4>
          <button 
            onClick={() => onRemove(item.id)}
            className="text-slate-300 hover:text-red-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <p className="text-[10px] font-medium text-slate-400 mb-2">${price.toFixed(2)} each</p>

        {/*qnt. and price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-slate-200 rounded-md bg-slate-50/50">
            <button
              onClick={() => onUpdateQuantity(item.id, -1)}
              disabled={quantity <= 1}
              className="px-2 py-0.5 text-slate-500 hover:text-slate-900 disabled:opacity-25"
            >
              −
            </button>
            <span className="px-2 text-xs font-bold text-slate-700">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.id, 1)}
              disabled={isAtLimit}
              className="px-2 py-0.5 text-slate-500 hover:text-slate-900 disabled:opacity-25"
            >
              +
            </button>
          </div>
          
          <span className="text-sm font-black text-slate-900">
            ${(price * quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default memo(CartItem);