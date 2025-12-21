import { Typography } from '@/app/components/ui/Typography';
// import { CategoryData } from '@/data/megaMenuData';
import { CategoryData } from '@/data/megaMenuData';

interface Props {
  data: CategoryData;
}

export default function FeaturedCourses({ data }: Props) {
  return (
    <div className="pl-8 animate-in fade-in duration-300 py-6">
      {/* Category Title */}
      <Typography variant="h3" className="mb-8 font-bold text-gray-900 !mt-0">
        {data.label}
      </Typography>

      {/* Render Sections */}
      {data.sections.map((section, idx) => (
        <div key={idx} className="mb-10 last:mb-0">
          <Typography variant="b2" className="text-gray-500 uppercase font-semibold tracking-wider mb-6">
            {section.heading}
          </Typography>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.courses.map((course, cIdx) => (
              <a
                key={cIdx}
                href="#"
                className="group block bg-white rounded-xl p-5 border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 h-full flex flex-col"
              >
                {/* Logo Placeholder */}
                <div className="bg-gray-100 border border-gray-200 rounded-lg w-12 h-12 mb-4 flex items-center justify-center text-xs text-gray-400">
                   Logo
                </div>
                
                <Typography variant="caption" className="font-medium text-gray-500 mb-2 uppercase">
                  {course.uni}
                </Typography>
                
                <Typography variant="s2" className="font-bold text-gray-900 group-hover:text-blue-600 line-clamp-2 leading-snug">
                  {course.title}
                </Typography>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}