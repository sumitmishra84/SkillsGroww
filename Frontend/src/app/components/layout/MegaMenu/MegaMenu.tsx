'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import CourseCategories from './CourseCategories';
import FeaturedCourses from './FeaturedCourses';
import { MENU_DATA } from '@/data/megaMenuData';

export default function MegaMenu() {
  const [activeCategory, setActiveCategory] = useState(MENU_DATA[0].id);

  // Find the data for the active category
  const activeData = MENU_DATA.find((c) => c.id === activeCategory) || MENU_DATA[0];

  return (
    <div className="relative group">
      {/* Trigger Button */}
      <button className="flex items-center gap-2 h-[48px] px-6 rounded-md bg-white text-blue-600 font-semibold transition-all duration-200 shadow-sm hover:shadow-md border border-transparent hover:border-blue-100">
        <Image src="/images/CopySimple.svg" alt="Courses" width={20} height={20} />
        <span className="flex items-center gap-1">
          Courses
          <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
        </span>
      </button>

      {/* Full Width Dropdown */}
      <div className="fixed left-0 top-[84px] w-full h-[calc(100vh-84px)] bg-black/20 backdrop-blur-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-40">
        
        {/* The actual menu container */}
        <div className="bg-white border-t border-gray-100 shadow-2xl max-h-[80vh] overflow-y-auto">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-12 gap-0">
              
              {/* LEFT: Categories (3 Cols) */}
              <div className="col-span-12 lg:col-span-3">
                <CourseCategories 
                    categories={MENU_DATA} 
                    activeCategory={activeCategory} 
                    onSelect={setActiveCategory} 
                />
              </div>

              {/* RIGHT: Featured Content (9 Cols) */}
              <div className="col-span-12 lg:col-span-9">
                <FeaturedCourses data={activeData} />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}