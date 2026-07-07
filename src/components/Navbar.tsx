'use client';

import Link from 'next/link';
import { GraduationCap, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-accent-100 rounded-xl group-hover:bg-accent-200 transition-all duration-300">
              <GraduationCap className="h-6 w-6 text-accent-600" />
            </div>
            <span className="text-xl font-bold text-primary-800">
              School<span className="text-accent-600">Finder</span>
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-primary-800 font-medium transition-colors duration-200">
              Bosh sahifa
            </Link>
            <Link href="/#schools" className="text-gray-600 hover:text-primary-800 font-medium transition-colors duration-200">
              Maktablar
            </Link>
            <Link href="/#contact" className="text-gray-600 hover:text-primary-800 font-medium transition-colors duration-200">
              Aloqa
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}