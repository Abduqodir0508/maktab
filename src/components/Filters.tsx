'use client';

import { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { districts, languages, directions, amenitiesList } from '@/data/schools';

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  district: string;
  language: string;
  direction: string;
  minPrice: number;
  maxPrice: number;
  amenities: string[];
  search: string;
}

const initialFilters: FilterState = {
  district: '',
  language: '',
  direction: '',
  minPrice: 0,
  maxPrice: 15000000,
  amenities: [],
  search: '',
};

export default function Filters({ onFilterChange }: FiltersProps) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (key: keyof FilterState, value: string | number | string[]) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    handleFilterChange('amenities', newAmenities);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    onFilterChange(initialFilters);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-accent-600" />
          <h2 className="text-lg font-semibold text-primary-800">Filtrlash</h2>
        </div>
        <button
          onClick={resetFilters}
          className="text-sm text-gray-500 hover:text-accent-600 transition-colors duration-200"
        >
          Tozalash
        </button>
      </div>

      <div className="space-y-6">
        {/* District Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tuman</label>
          <select
            value={filters.district}
            onChange={(e) => handleFilterChange('district', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-all duration-200 bg-gray-50"
          >
            <option value="">Barcha tumanlar</option>
            {districts.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Language Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ta'lim tili</label>
          <select
            value={filters.language}
            onChange={(e) => handleFilterChange('language', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-all duration-200 bg-gray-50"
          >
            <option value="">Barcha tillar</option>
            {languages.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        {/* Direction Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Yo'nalish</label>
          <select
            value={filters.direction}
            onChange={(e) => handleFilterChange('direction', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-200 transition-all duration-200 bg-gray-50"
          >
            <option value="">Barcha yo'nalishlar</option>
            {directions.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Narx oralimi: {new Intl.NumberFormat('uz-UZ').format(filters.minPrice)} - {new Intl.NumberFormat('uz-UZ').format(filters.maxPrice)} so'm
          </label>
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="15000000"
              step="100000"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent-600"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>0</span>
              <span>15 mln</span>
            </div>
          </div>
        </div>

        {/* Amenities Filter */}
        <div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between w-full text-sm font-medium text-gray-700 mb-2"
          >
            <span>Sharoitlar</span>
            <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          </button>
          {isOpen && (
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto scrollbar-hide">
              {amenitiesList.map(amenity => (
                <label
                  key={amenity}
                  className="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  <input
                    type="checkbox"
                    checked={filters.amenities.includes(amenity)}
                    onChange={() => handleAmenityToggle(amenity)}
                    className="w-4 h-4 text-accent-600 border-gray-300 rounded focus:ring-accent-500"
                  />
                  <span className="text-xs text-gray-600">{amenity}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}