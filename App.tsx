import React, { useMemo, useState } from 'react';
import { RAW_LAUNCH_DATA } from './constants';
import { LaunchNode } from './types';
import { calculateDaysDiff, formatDate } from './utils/dateUtils';
import TimelineItem from './components/TimelineItem';
import FilterDropdown from './components/FilterDropdown';
import { BrainCircuit, Clock, ArrowDown } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);

  // 1. Get unique companies for filter
  const companies = useMemo(() => {
    const unique = new Set(RAW_LAUNCH_DATA.map(d => d.company));
    return Array.from(unique).sort();
  }, []);

  // 2. Process data: Filter -> Sort -> Calculate Gaps
  const processedData = useMemo(() => {
    // A. Filter
    let filtered = RAW_LAUNCH_DATA;
    if (selectedCompanies.length > 0) {
      filtered = RAW_LAUNCH_DATA.filter(item => 
        selectedCompanies.includes(item.company)
      );
    }

    // B. Sort (Ensure chronological order)
    const sorted = [...filtered].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    // C. Map to nodes with ID and Gap info
    const nodes: LaunchNode[] = sorted.map((item, index) => {
      let daysSinceLast: number | undefined = undefined;
      
      // Calculate gap if filtering is active (per requirements)
      if (selectedCompanies.length > 0 && index > 0) {
        daysSinceLast = calculateDaysDiff(sorted[index - 1].date, item.date);
      }

      return {
        ...item,
        id: `${item.model}-${item.date}-${index}`,
        daysSinceLast
      };
    });

    return nodes;
  }, [selectedCompanies]);

  // Calculate gap to now if filters are active
  const lastLaunchDate = processedData.length > 0 
    ? processedData[processedData.length - 1].date 
    : undefined;
  
  const gapToNow = lastLaunchDate 
    ? calculateDaysDiff(new Date().toISOString(), lastLaunchDate) 
    : 0;

  const isFilterActive = selectedCompanies.length > 0;

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-blue-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-blue-900/10 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-purple-900/10 rounded-full blur-[100px] opacity-30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        
        <div className="grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-16 items-start">
            
            {/* Sidebar (Desktop) / Top (Mobile) */}
            <aside className="lg:sticky lg:top-8 z-20">
               <FilterDropdown 
                  companies={companies}
                  selectedCompanies={selectedCompanies}
                  onChange={setSelectedCompanies}
               />
            </aside>

            {/* Main Timeline Content */}
            <main className="min-h-[500px]">
              {processedData.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 border border-dashed border-gray-800 rounded-3xl bg-gray-900/30">
                  <BrainCircuit className="w-16 h-16 text-gray-700 mb-6" />
                  <p className="text-gray-400 text-lg font-medium">No launches match your filter.</p>
                  <button 
                    onClick={() => setSelectedCompanies([])}
                    className="mt-4 px-6 py-2 rounded-full bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 transition-colors font-medium text-sm"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-0 pt-2">
                   {processedData.map((item, index) => (
                     <TimelineItem 
                        key={item.id} 
                        data={item} 
                        isLast={!isFilterActive && index === processedData.length - 1} 
                     />
                   ))}

                   {/* "Gap to Now" Node - Only visible when filtered */}
                   {isFilterActive && lastLaunchDate && (
                      <div className="group animate-in fade-in slide-in-from-top-4 duration-700">
                          {/* Gap Connector */}
                          <div className="flex gap-6 md:gap-8 h-20">
                                <div className="flex flex-col items-center flex-shrink-0 w-6 md:w-8 relative">
                                    <div className="absolute top-0 bottom-0 left-1/2 -ml-px w-[2px] bg-gray-800"></div>
                                    <div className="relative z-10 my-auto bg-gray-950 border border-gray-800 px-2 py-1 rounded-full text-[10px] font-mono text-gray-500 flex items-center gap-1 shadow-sm whitespace-nowrap">
                                        <ArrowDown className="w-3 h-3 text-indigo-500" />
                                        <span>{gapToNow}d</span>
                                    </div>
                                </div>
                          </div>

                          {/* "Today" Card */}
                          <div className="relative flex gap-6 md:gap-8">
                                <div className="flex flex-col items-center flex-shrink-0 w-6 md:w-8 relative">
                                    {/* Fade out line */}
                                    <div className="absolute top-0 h-1/2 left-1/2 -ml-px w-[2px] bg-gradient-to-b from-gray-800 to-transparent"></div>
                                    
                                    <div className="relative z-10 w-3 h-3 md:w-4 md:h-4 rounded-full border-[3px] mt-6 bg-gray-950 border-gray-700 shadow-[0_0_12px_rgba(255,255,255,0.1)]"></div>
                                </div>
                                <div className="flex-1 pb-12 min-w-0 pt-1">
                                     <div className="flex items-center gap-3 mb-3">
                                        <span className="text-sm md:text-base font-mono font-bold text-gray-400">
                                            {formatDate(new Date().toISOString())}
                                        </span>
                                        <span className="text-[10px] md:text-xs text-gray-600 font-semibold uppercase tracking-wider border border-gray-800 px-2 py-0.5 rounded-full">
                                            Today
                                        </span>
                                    </div>
                                    <div className="bg-gray-900/20 border border-dashed border-gray-800 rounded-2xl p-5 flex items-center gap-4 text-gray-500">
                                        <Clock className="w-5 h-5 text-gray-600" />
                                        <div className="text-sm">
                                            <span className="font-semibold text-gray-400">{gapToNow} days</span> since the last {processedData[processedData.length - 1].company} launch.
                                        </div>
                                    </div>
                                </div>
                          </div>
                      </div>
                   )}
                   
                   {/* Standard End Marker (When no filter) */}
                   {!isFilterActive && (
                       <div className="flex gap-8 pl-0 opacity-40 mt-[-24px]">
                           <div className="w-6 md:w-8 flex justify-center">
                              <div className="w-[2px] h-12 bg-gradient-to-b from-gray-800 to-transparent"></div>
                           </div>
                           <div className="pt-8 text-sm text-gray-600 font-mono">
                               ...
                           </div>
                       </div>
                   )}
                </div>
              )}
            </main>
        </div>
      </div>
    </div>
  );
};

export default App;