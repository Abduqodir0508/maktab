'use client';

import Link from 'next/link';
import { School } from '@/data/schools';
import { MapPin, Star, DollarSign, BookOpen, Globe } from 'lucide-react';

interface SchoolCardProps {
  school: School;
}

export default function SchoolCard({ school }: SchoolCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
  };

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-accent-100 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-accent-200 transition-all duration-300">
              {school.image}
            </div>
            <div>
              <h3 className="text-lg font-bold text-primary-800 group-hover:text-accent-600 transition-colors duration-200">
                {school.name}
              </h3>
              <div className="flex items-center text-gray-500 text-sm mt-1">
                <MapPin className="h-3 w-3 mr-1" />
                {school.district} tumani
              </div>
            </div>
          </div>
          <div className="flex items-center bg-accent-50 px-2 py-1 rounded-lg">
            <Star className="h-4 w-4 text-accent-500 fill-accent-500" />
            <span className="ml-1 text-sm font-semibold text-accent-700">{school.rating}</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {school.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
            <Globe className="h-3 w-3 mr-1" />
            {school.language}
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent-100 text-accent-700">
            <BookOpen className="h-3 w-3 mr-1" />
            {school.direction}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center text-primary-600">
            <DollarSign className="h-4 w-4 mr-1" />
            <span className="text-sm font-medium">{formatPrice(school.price)}/oy</span>
          </div>
          <Link 
            href={`/schools/${school.id}`}
            className="px-4 py-2 bg-accent-600 text-white text-sm font-medium rounded-xl hover:bg-accent-700 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Batafsil
          </Link>
        </div>
      </div>
    </div>
  );
}