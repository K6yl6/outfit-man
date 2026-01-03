
import React from 'react';
import { WardrobeItem } from '../types';

interface WardrobeProps {
  items: WardrobeItem[];
  onDeleteItem: (id: string) => void;
}

const Wardrobe: React.FC<WardrobeProps> = ({ items, onDeleteItem }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b-2 border-[#0f380f] bg-[#9bbc0f] flex justify-between items-center">
        <h2 className="text-xl font-bold uppercase">WARDROBE_DB</h2>
        <span className="bg-[#0f380f] text-[#9bbc0f] px-2 text-xs py-1">TOTAL: {items.length}</span>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {items.length === 0 ? (
          <div className="text-center py-20 opacity-60 italic uppercase">
            - DATABASE EMPTY -<br/>
            INSERT ITEMS
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {items.map((item) => (
              <div key={item.id} className="border-2 border-[#0f380f] bg-[#9bbc0f] p-1 flex flex-col group relative">
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="w-full h-32 object-cover border border-[#0f380f]"
                />
                <div className="p-1 space-y-1">
                  <div className="text-[10px] font-bold truncate uppercase">{item.name}</div>
                  <div className="text-[8px] opacity-75 uppercase leading-none block h-4">
                    {item.occasion}
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteItem(item.id);
                    }}
                    className="w-full bg-[#306230] text-[#9bbc0f] text-[10px] p-1 font-bold hover:bg-red-900 hover:text-white transition-colors uppercase"
                  >
                    PURGE
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wardrobe;
