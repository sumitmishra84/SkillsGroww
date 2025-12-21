import { Typography } from '@/app/components/ui/Typography';
import { ChevronRight } from 'lucide-react';
// import { CategoryData } from '@/data/megaMenuData';
import { CategoryData } from '@/data/megaMenuData';

interface Props {
  categories: CategoryData[];
  activeCategory: string;
  onSelect: (id: string) => void;
}

export default function CourseCategories({ categories, activeCategory, onSelect }: Props) {
  return (
    <div className="pr-4 border-r border-gray-100 min-h-[400px] py-4">
      <div className="flex items-center gap-3 mb-6 px-4">
        {/* Grey Icon Box */}
        <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
            <div className="w-3 h-3 bg-gray-400 rounded-sm"></div>
        </div>
        <Typography variant="h4" className="font-bold text-gray-900 !mb-0 !mt-0">
          Domains
        </Typography>
      </div>

      <div className="space-y-1">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onMouseEnter={() => onSelect(cat.id)} 
              className={`w-full flex items-center justify-between py-3 px-4 rounded-lg transition-all group text-left ${
                isActive
                  ? 'bg-pink-50 text-[#eb4d4b] font-medium border-l-4 border-[#eb4d4b]'
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <Typography 
                variant="s1" 
                className={`!text-[15px] ${isActive ? 'font-semibold' : 'font-normal group-hover:text-blue-600'}`}
              >
                {cat.label}
              </Typography>
              
              {isActive && (
                <ChevronRight className="w-4 h-4 text-[#eb4d4b]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}