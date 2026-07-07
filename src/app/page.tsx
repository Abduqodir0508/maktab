'use client';

import { useState, useMemo } from 'react';
import { Search, School } from 'lucide-react';
import Navbar from '@/components/Navbar';
import SchoolCard from '@/components/SchoolCard';
import Filters, { FilterState } from '@/components/Filters';
import { schools } from '@/data/schools';

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    district: '',
    language: '',
    direction: '',
    minPrice: 0,
    maxPrice: 15000000,
    amenities: [],
    search: '',
  });

  const filteredSchools = useMemo(() => {
    return schools.filter(school => {
      if (filters.district && school.district !== filters.district) return false;
      if (filters.language && school.language !== filters.language) return false;
      if (filters.direction && school.direction !== filters.direction) return false;
      if (school.price < filters.minPrice || school.price > filters.maxPrice) return false;
      if (filters.amenities.length > 0 && !filters.amenities.every(a => school.amenities.includes(a))) return false;
      if (filters.search && !school.name.toLowerCase().includes(filters.search.toLowerCase()) && 
          !school.description.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050859084-7b2b0a2a7a0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] opacity-10 bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl text-gray-300 md:text-5xl font-bold mb-4">
              Toshkentdagi Eng Yaxshi <span className="text-accent-400">Xususiy Maktablar</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Farzandingiz uchun eng yaxshi ta'lim muhitini toping. Narx, joylashuv, yo'nalish va boshqa kriteriyalarga qarab filtrlang.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Maktab nomi yoki tavsif bo'yicha qidirish..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-0 focus:ring-2 focus:ring-accent-500 text-gray-900 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="schools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-80">
            <Filters onFilterChange={setFilters} />
          </aside>

          {/* Schools Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-primary-800">
                Maktablar ro'yxati
              </h2>
              <span className="text-sm text-gray-500">
                {filteredSchools.length} ta natija topildi
              </span>
            </div>

            {filteredSchools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredSchools.map(school => (
                  <SchoolCard key={school.id} school={school} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <School className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Hech qanday maktab topilmadi. Filtrlarni o'zgartiring.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">SchoolFinder</h3>
            <p className="text-gray-400">
              © 2024 Toshkent xususiy maktablari. Barcha huquqlar himoyalanadi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}