
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Wardrobe from './components/Wardrobe';
import Planner from './components/Planner';
import ItemForm from './components/ItemForm';
import { WardrobeItem, Outfit, View } from './types';
import { INITIAL_ITEMS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<View>('WARDROBE');
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>(() => {
    const saved = localStorage.getItem('om_wardrobe');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });
  const [history, setHistory] = useState<Outfit[]>(() => {
    const saved = localStorage.getItem('om_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('om_wardrobe', JSON.stringify(wardrobe));
  }, [wardrobe]);

  useEffect(() => {
    localStorage.setItem('om_history', JSON.stringify(history));
  }, [history]);

  const handleAddItem = (item: WardrobeItem) => {
    setWardrobe([...wardrobe, item]);
    setView('WARDROBE');
  };

  const handleDeleteItem = (id: string) => {
    if (confirm("CONFIRM_DELETION?")) {
      setWardrobe(wardrobe.filter(item => item.id !== id));
    }
  };

  const handleDeleteOutfit = (id: string) => {
    if (confirm("CLEAR_LOG_ENTRY?")) {
      setHistory(history.filter(o => o.id !== id));
    }
  };

  const handleLogOutfit = (outfit: Outfit) => {
    setHistory([outfit, ...history]);
    setWardrobe(prev => prev.map(item => {
      const isUsed = [outfit.top?.id, outfit.bottom?.id, outfit.shoes?.id, outfit.outerwear?.id].includes(item.id);
      if (isUsed) {
        return { 
          ...item, 
          usageCount: item.usageCount + 1,
          lastWornDate: Date.now()
        };
      }
      return item;
    }));
    setView('HISTORY');
  };

  const renderContent = () => {
    switch (view) {
      case 'WARDROBE':
        return <Wardrobe items={wardrobe} onDeleteItem={handleDeleteItem} />;
      case 'PLANNER':
        return <Planner items={wardrobe} onLogOutfit={handleLogOutfit} />;
      case 'ADD_ITEM':
        return <ItemForm onAdd={handleAddItem} onCancel={() => setView('WARDROBE')} />;
      case 'HISTORY':
        return (
          <div className="flex flex-col h-full">
            <div className="p-3 border-b-2 border-[#0f380f] bg-[#9bbc0f]">
              <h2 className="text-xl font-bold uppercase">LOG_ARCHIVE</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {history.length === 0 ? (
                <div className="text-center py-20 opacity-60 italic">- NO_RECORDS_FOUND -</div>
              ) : (
                history.map(outfit => (
                  <div key={outfit.id} className="border-2 border-[#0f380f] bg-[#9bbc0f] p-2 flex flex-col gap-2 relative">
                     <div className="flex justify-between text-[9px] font-bold uppercase">
                        <span>{new Date(outfit.date).toLocaleDateString()}</span>
                        <span className="bg-[#0f380f] text-[#9bbc0f] px-1">{outfit.occasion}</span>
                     </div>
                     <div className="flex gap-2">
                        {[outfit.top, outfit.bottom, outfit.shoes, outfit.outerwear].filter(Boolean).map((item, i) => (
                          <div key={i} className="w-12 h-12 border border-[#0f380f]">
                            <img src={item?.imageUrl} className="w-full h-full object-cover" />
                          </div>
                        ))}
                     </div>
                     <button 
                      onClick={() => handleDeleteOutfit(outfit.id)}
                      className="text-[8px] font-bold underline uppercase self-end hover:text-red-900"
                     >
                       ERASE_RECORD
                     </button>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="h-full flex flex-col relative">
        <div className="flex-1 overflow-hidden">
          {renderContent()}
        </div>

        {/* Command Bar Navigation */}
        {view !== 'ADD_ITEM' && (
          <div className="bg-[#306230] p-1 border-t-4 border-[#0f380f] grid grid-cols-4 gap-1 z-20">
            <button 
              onClick={() => setView('WARDROBE')}
              className={`py-2 text-[9px] font-bold uppercase leading-none border-2 border-[#0f380f] ${view === 'WARDROBE' ? 'bg-[#9bbc0f] text-[#0f380f]' : 'text-[#9bbc0f]'}`}
            >
              DB_WARD
            </button>
            <button 
              onClick={() => setView('PLANNER')}
              className={`py-2 text-[9px] font-bold uppercase leading-none border-2 border-[#0f380f] ${view === 'PLANNER' ? 'bg-[#9bbc0f] text-[#0f380f]' : 'text-[#9bbc0f]'}`}
            >
              PLAN_RUN
            </button>
            <button 
              onClick={() => setView('HISTORY')}
              className={`py-2 text-[9px] font-bold uppercase leading-none border-2 border-[#0f380f] ${view === 'HISTORY' ? 'bg-[#9bbc0f] text-[#0f380f]' : 'text-[#9bbc0f]'}`}
            >
              LOG_VIEW
            </button>
            <button 
              onClick={() => setView('ADD_ITEM')}
              className="py-2 text-[9px] font-bold uppercase leading-none border-2 border-[#0f380f] bg-yellow-500 text-black"
            >
              CMD_ADD
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
