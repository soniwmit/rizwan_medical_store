import React, { useState, useMemo } from 'react';
import { Search, Filter, CheckCircle2, AlertTriangle, XCircle, ShoppingBag, Info, RefreshCw } from 'lucide-react';
import medicineStockData from '../data/medicineStock.json';

interface MedicineItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  mrp: number;
  quantity: number;
  expiry: string;
  status: 'Available' | 'Limited Stock' | 'Out of Stock' | string;
  description: string;
  dosage: string;
}

interface MedicineStockCheckerProps {
  onSelectOrder?: (medicineName: string) => void;
  compactMode?: boolean;
}

export const MedicineStockChecker: React.FC<MedicineStockCheckerProps> = ({
  onSelectOrder,
  compactMode = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Categories list
  const categories = useMemo(() => {
    const set = new Set<string>();
    medicineStockData.forEach((item) => set.add(item.category));
    return ['All', ...Array.from(set)];
  }, []);

  // Filtered dataset
  const filteredMedicines = useMemo(() => {
    return (medicineStockData as MedicineItem[]).filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesStat = selectedStatus === 'All' || item.status === selectedStatus;

      return matchesSearch && matchesCat && matchesStat;
    });
  }, [searchTerm, selectedCategory, selectedStatus]);

  const handleQuickOrder = (item: MedicineItem) => {
    if (onSelectOrder) {
      onSelectOrder(`${item.name} (${item.brand})`);
    } else {
      const text = `Hello Rizwan Medical Store, I want to inquire about availability and price for: ${item.name} (${item.brand})`;
      window.open(`https://wa.me/916200908743?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Banner & Search Header */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-sky-800 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-md">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} /> Real-Time Pharmacy Inventory
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Live Medicine Availability Checker
          </h2>
          <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
            Search genuine medicines, health equipment, and OTC products stocked at Rizwan Medical Store in Sigodi, Bihar.
          </p>

          {/* Search Box */}
          <div className="pt-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search medicine name, salt (e.g. Paracetamol, Dolo, Pan 40, Omron)..."
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm md:text-base font-medium shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-semibold px-2 py-1 rounded-md bg-slate-100"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">Category:</span>
          {categories.slice(0, compactMode ? 4 : 8).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Status:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-600 focus:outline-none"
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Limited Stock">Limited Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
        <span>
          Showing <strong>{filteredMedicines.length}</strong> of {medicineStockData.length} inventory items
        </span>
        {searchTerm && (
          <span>
            Search query: &quot;<strong>{searchTerm}</strong>&quot;
          </span>
        )}
      </div>

      {/* Inventory Grid / Cards */}
      {filteredMedicines.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-3xl bg-slate-100 dark:bg-slate-800/40 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
          <Info className="w-10 h-10 text-amber-500 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
            Medicine Not Found in Quick Table?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Don&apos;t worry! We stock over 5,000+ prescription and healthcare brands. Contact our pharmacist directly on WhatsApp to check availability.
          </p>
          <button
            onClick={() => {
              const text = `Hello Rizwan Medical Store, I am looking for medicine: ${searchTerm}`;
              window.open(`https://wa.me/916200908743?text=${encodeURIComponent(text)}`, '_blank');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#0A8F6A] text-white font-semibold text-xs shadow-md hover:bg-[#087557]"
          >
            <ShoppingBag className="w-4 h-4" /> Ask Pharmacist on WhatsApp
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMedicines.slice(0, compactMode ? 6 : filteredMedicines.length).map((med) => {
            const isAvailable = med.status === 'Available';
            const isLimited = med.status === 'Limited Stock';

            return (
              <div
                key={med.id}
                className="group relative p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {med.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isAvailable
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : isLimited
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {isAvailable && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                      {isLimited && <AlertTriangle className="w-3 h-3 text-amber-600" />}
                      {!isAvailable && !isLimited && <XCircle className="w-3 h-3 text-rose-600" />}
                      {med.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {med.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Brand: <span className="text-slate-700 dark:text-slate-300">{med.brand}</span>
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                    {med.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold block">MRP Price</span>
                    <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                      ₹{med.mrp.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleQuickOrder(med)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0A8F6A] hover:bg-[#087557] text-white font-semibold text-xs shadow-md shadow-[#0A8F6A]/20 transition-all active:scale-95"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Order Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
