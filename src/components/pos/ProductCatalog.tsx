import React, { useState } from 'react';
import { LayoutGrid, Star, Search } from 'lucide-react';
import { ProductItem } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onSelectProduct,
}) => {
  const [activeTab, setActiveTab] = useState<'category' | 'brands'>('category');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique categories and brands
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const brands = ['All', ...Array.from(new Set(products.map((p) => p.brand)))];

  const currentFilters = activeTab === 'category' ? categories : brands;

  const filteredProducts = products.filter((p) => {
    const matchesFilter =
      selectedFilter === 'All' ||
      (activeTab === 'category' ? p.category === selectedFilter : p.brand === selectedFilter);
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="w-full lg:w-[32%] xl:w-[30%] flex flex-col bg-white border border-[#dbe4f0] rounded-2xl p-2.5 sm:p-3 shadow-2xs h-full min-h-0 overflow-hidden">
      {/* Top Tab Switchers: Category & Brands */}
      <div className="grid grid-cols-2 gap-2 mb-3 shrink-0">
        <button
          type="button"
          onClick={() => {
            setActiveTab('category');
            setSelectedFilter('All');
          }}
          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            activeTab === 'category'
              ? 'bg-[#3b3dbf] text-white shadow-sm'
              : 'bg-[#4338ca]/80 text-white/90 hover:bg-[#3b3dbf]'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Category</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('brands');
            setSelectedFilter('All');
          }}
          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            activeTab === 'brands'
              ? 'bg-[#3b3dbf] text-white shadow-sm'
              : 'bg-[#4338ca]/80 text-white/90 hover:bg-[#3b3dbf]'
          }`}
        >
          <Star className="w-3.5 h-3.5" />
          <span>Brands</span>
        </button>
      </div>

      {/* Sub-filter chips (if user wants to narrow down) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-[11px] mb-2 shrink-0">
        {currentFilters.map((f) => (
          <button
            key={f}
            onClick={() => setSelectedFilter(f)}
            className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors cursor-pointer ${
              selectedFilter === f
                ? 'bg-indigo-50 text-[#3b3dbf] font-bold border border-indigo-200'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200/80'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Search Bar for fast item access */}
      <div className="relative mb-2.5 shrink-0">
        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search product, service or code..."
          className="w-full pl-8 pr-3 py-1.5 bg-[#f8fafc] border border-gray-200 rounded-lg text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
        />
      </div>

      {/* Products Grid (3 columns matching screenshot) */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {filteredProducts.map((prod, idx) => (
            <ProductCard
              key={`${prod.id}-${idx}`}
              product={prod}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-xs">
            No products found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};
