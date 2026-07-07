'use client';

import { notFound } from 'next/navigation';
import { School as SchoolIcon, MapPin, Star, DollarSign, BookOpen, Globe, Phone, Mail, Waves, Bus, Utensils, Building2, Monitor, Cpu, Dumbbell, Languages, Microscope, Palette, FileText } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { schools, School } from '@/data/schools';

interface PageProps {
  params: {
    id: string;
  };
}

const amenityIcons: Record<string, React.ReactNode> = {
  "Basseyn": <Waves className="h-5 w-5" />,
  "Transport": <Bus className="h-5 w-5" />,
  "3 mahal ovqat": <Utensils className="h-5 w-5" />,
  "Kampus": <Building2 className="h-5 w-5" />,
  "IT laboratoriyasi": <Monitor className="h-5 w-5" />,
  "Robototexnika": <Cpu className="h-5 w-5" />,
  "Sport zallari": <Dumbbell className="h-5 w-5" />,
  "Ingliz til kurslari": <Languages className="h-5 w-5" />,
  "Fan laboratoriyalari": <Microscope className="h-5 w-5" />,
  "San'at zallari": <Palette className="h-5 w-5" />,
  "IELTS kurslari": <FileText className="h-5 w-5" />,
  "Grant dasturlari": <FileText className="h-5 w-5" />,
  "Matematika kurslari": <FileText className="h-5 w-5" />,
};

export default function SchoolPage({ params }: PageProps) {
  const schoolId = parseInt(params.id);
  const school = schools.find(s => s.id === schoolId);

  if (!school) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Banner Section */}
      <section className="relative h-64 bg-gradient-to-br from-primary-800 to-primary-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050859084-7b2b0a2a7a0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] opacity-20 bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-5xl border border-white/20">
              {school.image}
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{school.name}</h1>
              <div className="flex items-center space-x-4 text-gray-300">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {school.district} tumani
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-1 text-accent-400 fill-accent-400" />
                  {school.rating} reyting
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description Card */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h2 className="text-xl font-bold text-primary-800 mb-4">Maktab haqida</h2>
              <p className="text-gray-600 leading-relaxed">{school.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-primary-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-1">
                    <Globe className="h-4 w-4 text-accent-600" />
                    <span className="text-sm font-medium text-gray-500">Ta'lim tili</span>
                  </div>
                  <span className="font-semibold text-primary-800">{school.language}</span>
                </div>
                <div className="bg-primary-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-1">
                    <BookOpen className="h-4 w-4 text-accent-600" />
                    <span className="text-sm font-medium text-gray-500">Yo'nalish</span>
                  </div>
                  <span className="font-semibold text-primary-800">{school.direction}</span>
                </div>
                <div className="bg-primary-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-1">
                    <DollarSign className="h-4 w-4 text-accent-600" />
                    <span className="text-sm font-medium text-gray-500">Narx</span>
                  </div>
                  <span className="font-semibold text-primary-800">{formatPrice(school.price)}/oy</span>
                </div>
              </div>
            </div>

            {/* Amenities Card */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h2 className="text-xl font-bold text-primary-800 mb-4">Sharoitlar</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {school.amenities.map(amenity => (
                  <div 
                    key={amenity} 
                    className="flex items-center space-x-2 p-3 bg-accent-50 rounded-xl border border-accent-100"
                  >
                    <div className="text-accent-600">
                      {amenityIcons[amenity] || <SchoolIcon className="h-5 w-5" />}
                    </div>
                    <span className="text-sm font-medium text-accent-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-white rounded-2xl shadow-sm p-8 h-fit">
            <h2 className="text-xl font-bold text-primary-800 mb-4">Aloqa ma'lumotlari</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Manzil</p>
                  <p className="font-medium text-primary-800">{school.address}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-accent-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Telefon</p>
                  <p className="font-medium text-primary-800">{school.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-accent-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-primary-800">{school.email}</p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-6 py-3 bg-accent-600 text-white font-medium rounded-xl hover:bg-accent-700 transition-all duration-300 shadow-sm hover:shadow-md">
              Ro'yxatdan o'tish
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}