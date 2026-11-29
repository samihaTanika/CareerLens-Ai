import { bdDivisions } from '../data/jobCategoriesData';

/**
 * DivisionFilterBar — Adapted directly from BDJobs.com (/h/)
 * Horizontal scrollable quick-filter bar displaying all 8 administrative divisions of Bangladesh
 * with live estimated vacancies.
 */
export default function DivisionFilterBar({ 
  selectedDivision = 'all', 
  onSelectDivision = () => {},
  className = '' 
}) {
  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1.5 pt-0.5">
        <span className="text-xs font-bold text-slate-500 shrink-0 mr-1 flex items-center gap-1">
          <span>📍</span> Divisions:
        </span>
        {bdDivisions.map((div) => {
          const isSelected = selectedDivision.toLowerCase() === div.id.toLowerCase();
          return (
            <button
              key={div.id}
              type="button"
              onClick={() => onSelectDivision(div.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 border ${
                isSelected
                  ? 'bg-[#2a5992] text-white border-[#2a5992] shadow-2xs font-bold'
                  : 'bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <span>{div.name}</span>{' '}
              <span className={`text-[10px] ml-0.5 ${isSelected ? 'text-blue-100 font-normal' : 'text-slate-400'}`}>
                ({div.count})
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
