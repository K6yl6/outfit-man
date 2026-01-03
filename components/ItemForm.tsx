
import React, { useState, useRef } from 'react';
import { WardrobeItem, Category, Weather, Occasion } from '../types';
import { CATEGORIES, WEATHERS, OCCASIONS } from '../constants';
import { analyzeClothingImage } from '../services/geminiService';

interface ItemFormProps {
  onAdd: (item: WardrobeItem) => void;
  onCancel: () => void;
}

const ItemForm: React.FC<ItemFormProps> = ({ onAdd, onCancel }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Top' as Category,
    color: '',
    weather: [] as Weather[],
    occasion: 'Casual lecture wear' as Occasion
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    const result = await analyzeClothingImage(image);
    if (result) {
      setFormData({
        name: result.name || '',
        category: (CATEGORIES.includes(result.category as Category) ? result.category : 'Top') as Category,
        color: result.color || '',
        weather: (result.weather || []).filter((w: string) => WEATHERS.includes(w as Weather)) as Weather[],
        occasion: (OCCASIONS.includes(result.formality as any) ? result.formality : 'Casual lecture wear') as any
      });
    }
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!image || !formData.name) return;

    const newItem: WardrobeItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      imageUrl: image,
      usageCount: 0
    };
    onAdd(newItem);
  };

  const toggleWeather = (w: Weather) => {
    setFormData(prev => ({
      ...prev,
      weather: prev.weather.includes(w) 
        ? prev.weather.filter(x => x !== w) 
        : [...prev.weather, w]
    }));
  };

  return (
    <div className="flex flex-col h-full bg-[#8bac0f]">
      <div className="p-3 border-b-2 border-[#0f380f] bg-[#9bbc0f]">
        <h2 className="text-xl font-bold uppercase">ENTRY_PORTAL</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <form onSubmit={handleSubmit} className="space-y-4 pb-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-48 border-4 border-dashed border-[#0f380f] bg-[#9bbc0f] flex items-center justify-center cursor-pointer overflow-hidden relative"
          >
            {image ? (
              <img src={image} className="w-full h-full object-contain" alt="Preview" />
            ) : (
              <div className="text-center p-4">
                <span className="text-sm font-bold uppercase opacity-60">LOAD_IMAGE.EXE</span>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageChange} 
              className="hidden" 
              accept="image/*"
            />
          </div>

          {image && (
            <button 
              type="button"
              onClick={handleAnalyze}
              disabled={loading}
              className={`w-full p-2 text-sm font-bold uppercase border-2 border-[#0f380f] ${loading ? 'opacity-50' : 'bg-[#306230] text-[#9bbc0f] animate-pulse'}`}
            >
              {loading ? 'ANALYZING_PACKETS...' : 'AI_SCANNER.RUN'}
            </button>
          )}

          <div className="space-y-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase">IDENTIFIER</label>
              <input 
                required
                className="bg-[#9bbc0f] border-2 border-[#0f380f] p-2 text-sm outline-none uppercase"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase">CLASS</label>
                <select 
                  className="bg-[#9bbc0f] border-2 border-[#0f380f] p-2 text-sm outline-none"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value as Category})}
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase">HEX_COLOR</label>
                <input 
                  required
                  className="bg-[#9bbc0f] border-2 border-[#0f380f] p-2 text-sm outline-none uppercase"
                  value={formData.color}
                  onChange={e => setFormData({...formData, color: e.target.value})}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase">CLIMATE_TAGS</label>
              <div className="flex flex-wrap gap-1">
                {WEATHERS.map(w => (
                  <button
                    type="button"
                    key={w}
                    onClick={() => toggleWeather(w)}
                    className={`text-[9px] px-2 py-1 border-2 border-[#0f380f] font-bold uppercase ${formData.weather.includes(w) ? 'bg-[#0f380f] text-[#9bbc0f]' : 'bg-[#9bbc0f] text-[#0f380f]'}`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase">WEAR_CRITERIA</label>
              <select 
                className="bg-[#9bbc0f] border-2 border-[#0f380f] p-2 text-sm outline-none"
                value={formData.occasion}
                onChange={e => setFormData({...formData, occasion: e.target.value as Occasion})}
              >
                {OCCASIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <button 
              type="button"
              onClick={onCancel}
              className="flex-1 bg-red-900 text-white p-3 font-bold uppercase border-2 border-black"
            >
              ABORT
            </button>
            <button 
              type="submit"
              className="flex-1 bg-[#0f380f] text-[#9bbc0f] p-3 font-bold uppercase border-2 border-black"
            >
              SAVE_DATA
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ItemForm;
