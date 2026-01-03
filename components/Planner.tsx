
import React, { useState } from 'react';
import { WardrobeItem, Weather, Occasion, Outfit } from '../types';
import { WEATHERS, OCCASIONS } from '../constants';

interface PlannerProps {
  items: WardrobeItem[];
  onLogOutfit: (outfit: Outfit) => void;
}

const Planner: React.FC<PlannerProps> = ({ items, onLogOutfit }) => {
  const [selectedWeather, setSelectedWeather] = useState<Weather>('Warm');
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion>('Casual lecture wear');
  const [suggestedOutfit, setSuggestedOutfit] = useState<Outfit | null>(null);

  const generateOutfit = () => {
    const validTops = items.filter(i => i.category === 'Top' && i.weather.includes(selectedWeather));
    const validBottoms = items.filter(i => i.category === 'Bottom' && i.weather.includes(selectedWeather));
    const validShoes = items.filter(i => i.category === 'Shoes' && i.weather.includes(selectedWeather));
    const validOuterwear = items.filter(i => i.category === 'Outerwear' && i.weather.includes(selectedWeather));

    if (validTops.length === 0 || validBottoms.length === 0 || validShoes.length === 0) {
      alert("INSUFFICIENT ITEMS FOR THIS CONFIGURATION");
      return;
    }

    const scoreItem = (item: WardrobeItem) => {
      let score = 0;
      if (item.occasion === selectedOccasion) score += 20;
      score -= (item.usageCount * 5); 
      return score;
    };

    const top = [...validTops].sort((a, b) => scoreItem(b) - scoreItem(a))[0];
    const bottom = [...validBottoms].sort((a, b) => scoreItem(b) - scoreItem(a))[0];
    const shoes = [...validShoes].sort((a, b) => scoreItem(b) - scoreItem(a))[0];
    const outerwear = validOuterwear.length > 0 ? [...validOuterwear].sort((a, b) => scoreItem(b) - scoreItem(a))[0] : undefined;

    const newOutfit: Outfit = {
      id: Math.random().toString(36).substr(2, 9),
      top,
      bottom,
      shoes,
      outerwear,
      date: Date.now(),
      score: scoreItem(top) + scoreItem(bottom) + scoreItem(shoes) + (outerwear ? scoreItem(outerwear) : 0),
      occasion: selectedOccasion
    };

    setSuggestedOutfit(newOutfit);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b-2 border-[#0f380f] bg-[#9bbc0f]">
        <h2 className="text-xl font-bold uppercase">PLANNER_SYSTEM</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <div className="bg-[#9bbc0f] p-3 border-2 border-[#0f380f] space-y-3">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold">WEATHER_INPUT</label>
            <select 
              className="bg-[#8bac0f] border-2 border-[#0f380f] p-2 text-sm outline-none w-full"
              value={selectedWeather}
              onChange={(e) => setSelectedWeather(e.target.value as Weather)}
            >
              {WEATHERS.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold">CAMPUS_OCCASION</label>
            <select 
              className="bg-[#8bac0f] border-2 border-[#0f380f] p-2 text-sm outline-none w-full"
              value={selectedOccasion}
              onChange={(e) => setSelectedOccasion(e.target.value as Occasion)}
            >
              {OCCASIONS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          <button 
            onClick={generateOutfit}
            className="w-full bg-[#0f380f] text-[#9bbc0f] p-3 font-bold uppercase hover:bg-[#306230] transition-colors"
          >
            EXECUTE_PLAN
          </button>
        </div>

        {suggestedOutfit && (
          <div className="bg-[#0f380f] p-3 text-[#9bbc0f] animate-in slide-in-from-bottom duration-300">
            <h3 className="text-sm font-bold border-b border-[#9bbc0f] mb-2 uppercase">OUTPUT_RESULT</h3>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {[suggestedOutfit.top, suggestedOutfit.bottom, suggestedOutfit.shoes, suggestedOutfit.outerwear].filter(Boolean).map((item, idx) => (
                <div key={idx} className="bg-[#306230] p-1 border border-[#9bbc0f]">
                  <img src={item?.imageUrl} className="w-full h-16 object-cover mb-1 border border-[#0f380f]" alt="" />
                  <div className="text-[8px] font-bold truncate leading-tight uppercase">{item?.name}</div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => {
                onLogOutfit(suggestedOutfit);
                setSuggestedOutfit(null);
              }}
              className="w-full bg-[#9bbc0f] text-[#0f380f] p-2 text-sm font-bold uppercase hover:bg-white"
            >
              COMMIT_LOG
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Planner;
