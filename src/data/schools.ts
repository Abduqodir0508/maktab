export interface School {
  id: number;
  name: string;
  description: string;
  district: string;
  language: 'O\'zbek' | 'Rus' | 'Ingliz';
  direction: 'IT' | 'STEAM' | 'Gumanitar' | 'Xalqaro';
  price: number;
  rating: number;
  amenities: string[];
  image: string;
  phone: string;
  email: string;
  address: string;
}

export const schools: School[] = [
  {
    id: 1,
    name: "Toshkent Internatsional School",
    description: "Xorijiy va O'zbek curriculayasi asosida chuqur ta'lim beruvchi premium darajadagi maktab. Ajoyib infrastructure va malakali o'qituvchilar.",
    district: "Yunusobod",
    language: "Ingliz",
    direction: "Xalqaro",
    price: 8500000,
    rating: 4.9,
    amenities: ["Basseyn", "Transport", "3 mahal ovqat", "Kampus", "Sport zallari", "Ingliz til kurslari"],
    image: "🏫",
    phone: "+998 71 200 00 01",
    email: "info@tis.uz",
    address: "Toshkent sh., Yunusobod t., Amir Temur ko'chasi, 102"
  },
  {
    id: 2,
    name: "Future Generation School",
    description: "Zamonaviy IT va dasturlash yo'nalishi bo'yicha yetakchi maktab. Bolalar innovatsiyalarni o'rganishlari uchun zamonaviy laboratoriyalar.",
    district: "Chilonzor",
    language: "Ingliz",
    direction: "IT",
    price: 7200000,
    rating: 4.8,
    amenities: ["IT laboratoriyasi", "Transport", "3 mahal ovqat", "Robototexnika", "Ingliz til kurslari"],
    image: "💻",
    phone: "+998 71 200 00 02",
    email: "contact@fgs.uz",
    address: "Toshkent sh., Chilonzor t., Buyuk Ipak yo'li k., 15"
  },
  {
    id: 3,
    name: "Prestige Russian School",
    description: "Rossiya curriculayasi asosida chiqarilgan, ilmiy-fan yo'nalishida kuchli. Malakali pedagoglar va individual yondashuv.",
    district: "Mirzo Ulug'bek",
    language: "Rus",
    direction: "STEAM",
    price: 6500000,
    rating: 4.7,
    amenities: ["Transport", "3 mahal ovqat", "Kampus", "Fan laboratoriyalari", "Matematika kurslari"],
    image: "📚",
    phone: "+998 71 200 00 03",
    email: "info@prs.uz",
    address: "Toshkent sh., Mirzo Ulug'bek t., Farobiy k., 28"
  },
  {
    id: 4,
    name: "Innovation STEM Academy",
    description: "STEM va engineering yo'nalishlariga ixtisoslashgan maktab. Bolalar uchun zamonaviy texnologiyalar va innovatsion metodikalar.",
    district: "Yunusobod",
    language: "Ingliz",
    direction: "STEAM",
    price: 9200000,
    rating: 4.9,
    amenities: ["IT laboratoriyasi", "Basseyn", "Transport", "3 mahal ovqat", "Robototexnika", "Kampus"],
    image: "🔬",
    phone: "+998 71 200 00 04",
    email: "admissions@ista.uz",
    address: "Toshkent sh., Yunusobod t., Mustaqillik k., 45"
  },
  {
    id: 5,
    name: "O'zbek Gumanitar Lyceum",
    description: "O'zbekiston madaniyati va gumanitar fanlariga bag'ishlangan maktab. Chuqur adabiyot, tarix va san'at darslari.",
    district: "Chilonzor",
    language: "O'zbek",
    direction: "Gumanitar",
    price: 4800000,
    rating: 4.6,
    amenities: ["3 mahal ovqat", "Transport", "San'at zallari", "Kampus"],
    image: "🎨",
    phone: "+998 71 200 00 05",
    email: "lyceum@ugl.uz",
    address: "Toshkent sh., Chilonzor t., Navoiy k., 67"
  },
  {
    id: 6,
    name: "Global Bridge International",
    description: "Ikki tillli (O'zbek-Ingliz) curriculaya. Xalqaro standartlarga mos ta'lim va AQSh universitetlariga grant dasturi.",
    district: "Serg'ali",
    language: "Ingliz",
    direction: "Xalqaro",
    price: 10500000,
    rating: 4.9,
    amenities: ["Basseyn", "Transport", "3 mahal ovqat", "Kampus", "IELTS kurslari", "Grant dasturlari"],
    image: "🌍",
    phone: "+998 71 200 00 06",
    email: "admissions@gbi.uz",
    address: "Toshkent sh., Serg'ali t., Bunyodkorlar k., 33"
  }
];

export const districts = ["Chilonzor", "Yunusobod", "Mirzo Ulug'bek", "Serg'ali", "Mirobod", "Olmazor"];
export const languages = ["O'zbek", "Rus", "Ingliz"];
export const directions = ["IT", "STEAM", "Gumanitar", "Xalqaro"];
export const amenitiesList = ["Basseyn", "Transport", "3 mahal ovqat", "Kampus", "IT laboratoriyasi", "Robototexnika", "Sport zallari", "Ingliz til kurslari", "Fan laboratoriyalari", "San'at zallari", "IELTS kurslari", "Grant dasturlari"];