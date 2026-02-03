import React, { useState } from 'react';
import { Check, X, Filter, ChevronDown, ChevronUp } from 'lucide-react';

interface FilterDropdownProps {
  companies: string[];
  selectedCompanies: string[];
  onChange: (selected: string[]) => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({ 
  companies, 
  selectedCompanies, 
  onChange,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleCompany = (company: string) => {
    if (selectedCompanies.includes(company)) {
      onChange(selectedCompanies.filter(c => c !== company));
    } else {
      onChange([...selectedCompanies, company]);
    }
  };

  return (
    <div className="bg-gray-900/50 rounded-xl border border-gray-800 backdrop-blur-sm shadow-xl overflow-hidden">
      {/* Header - Always visible */}
      <div 
        className="p-4 flex items-center justify-between cursor-pointer lg:cursor-default"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-blue-400" />
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Filter Models
            </h2>
            {selectedCompanies.length > 0 && (
                <span className="lg:hidden ml-2 px-2 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold">
                    {selectedCompanies.length}
                </span>
            )}
        </div>
        
        {/* Mobile Toggle Icons */}
        <div className="lg:hidden text-gray-400">
            {isMobileOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>

        {/* Desktop Clear Button */}
        {selectedCompanies.length > 0 && (
          <button 
            onClick={(e) => {
                e.stopPropagation();
                onChange([]);
            }}
            className="hidden lg:flex text-xs text-blue-400 hover:text-blue-300 items-center gap-1 transition-colors"
          >
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>
      
      {/* List - Collapsible on Mobile, Visible on Desktop */}
      <div className={`
        ${isMobileOpen ? 'block' : 'hidden'} 
        lg:block px-4 pb-4 border-t border-gray-800 lg:border-t-0 lg:pt-0
      `}>
        {/* Mobile Clear Button */}
        {selectedCompanies.length > 0 && (
             <div className="lg:hidden py-2 mb-2 flex justify-end">
                <button 
                    onClick={() => onChange([])}
                    className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                    <X className="w-3 h-3" /> Clear Filters
                </button>
             </div>
        )}

        <div className="space-y-1">
            {companies.map(company => {
                const isSelected = selectedCompanies.includes(company);
                return (
                    <button
                        key={company}
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent toggling the mobile menu
                            toggleCompany(company);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group text-left ${
                            isSelected 
                            ? 'bg-blue-500/10 text-white border border-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.15)]' 
                            : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200 border border-transparent'
                        }`}
                    >
                        <span className="truncate pr-2">{company}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 flex-shrink-0 text-blue-400" />}
                    </button>
                )
            })}
        </div>
      </div>
    </div>
  );
};

export default FilterDropdown;