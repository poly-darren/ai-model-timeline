import React from 'react';
import { Building2, Tag, ArrowDown } from 'lucide-react';
import { LaunchNode } from '../types';
import { formatDate } from '../utils/dateUtils';

interface TimelineItemProps {
  data: LaunchNode;
  isLast: boolean;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ data, isLast }) => {
  const isPast = new Date(data.date) < new Date();
  
  return (
    <div className="group">
        
        {/* Gap Indicator (Above the item, on the timeline axis) */}
        {data.daysSinceLast !== undefined && data.daysSinceLast > 0 && (
            <div className="flex gap-6 md:gap-8 h-20">
                 {/* Line Column */}
                 <div className="flex flex-col items-center flex-shrink-0 w-6 md:w-8 relative">
                     <div className="absolute top-0 bottom-0 left-1/2 -ml-px w-[2px] bg-gray-800"></div>
                     <div className="relative z-10 my-auto bg-gray-950 border border-gray-800 px-2 py-1 rounded-full text-[10px] font-mono text-gray-500 flex items-center gap-1 shadow-sm whitespace-nowrap">
                        <ArrowDown className="w-3 h-3 text-indigo-500" />
                        <span>{data.daysSinceLast}d</span>
                     </div>
                 </div>
                 {/* Empty Content Column */}
                 <div className="flex-1 hidden md:flex items-center">
                    <div className="h-px w-8 bg-gradient-to-r from-gray-800 to-transparent"></div>
                    <span className="text-xs text-gray-600 font-mono pl-2">Gap of {data.daysSinceLast} days</span>
                 </div>
            </div>
        )}

        <div className="relative flex gap-6 md:gap-8">
            {/* Line Column */}
            <div className="flex flex-col items-center flex-shrink-0 w-6 md:w-8 relative">
                {/* The Line */}
                <div className={`absolute top-0 bottom-0 left-1/2 -ml-px w-[2px] ${isLast ? 'h-8 bg-gradient-to-b from-gray-800 to-transparent' : 'bg-gray-800'}`}></div>
                
                {/* The Dot */}
                <div className={`relative z-10 w-3 h-3 md:w-4 md:h-4 rounded-full border-[3px] mt-6 transition-all duration-300 box-content ${
                    isPast 
                    ? 'bg-gray-950 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]' 
                    : 'bg-gray-950 border-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.5)]'
                }`}></div>
            </div>

            {/* Content Column */}
            <div className="flex-1 pb-12 min-w-0 pt-1">
                
                {/* Date Label (Mobile: Top) */}
                <div className="flex items-center gap-3 mb-3">
                    <span className={`text-sm md:text-base font-mono font-bold ${isPast ? 'text-emerald-400' : 'text-blue-400'}`}>
                        {formatDate(data.date)}
                    </span>
                    <span className="text-[10px] md:text-xs text-gray-500 font-semibold uppercase tracking-wider border border-gray-800 px-2 py-0.5 rounded-full">
                        {data.day_of_week}
                    </span>
                </div>

                {/* Card */}
                <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-5 md:p-6 hover:border-gray-700 hover:bg-gray-900/60 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-black/20">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-2">
                            {data.model}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
                                <Building2 className="w-4 h-4 text-gray-500" />
                                {data.company}
                            </div>
                        </div>
                        
                        {/* Status Badge */}
                        <div className={`self-start px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                            isPast 
                            ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20' 
                            : 'bg-blue-500/5 text-blue-500 border-blue-500/20'
                        }`}>
                            {isPast ? 'Released' : 'Upcoming'}
                        </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-5 border-t border-gray-800/50 pt-3 mt-3">
                    {data.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                    {/* Auto tags */}
                    {data.description.toLowerCase().includes('reasoning') && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-300 text-xs font-medium border border-purple-500/10">
                            <Tag className="w-3 h-3" /> Reasoning
                        </span>
                    )}
                    {data.description.toLowerCase().includes('agent') && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 text-xs font-medium border border-amber-500/10">
                            <Tag className="w-3 h-3" /> Agentic
                        </span>
                    )}
                    {data.description.toLowerCase().includes('multimodal') && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-pink-500/10 text-pink-300 text-xs font-medium border border-pink-500/10">
                            <Tag className="w-3 h-3" /> Multimodal
                        </span>
                    )}
                    {data.description.toLowerCase().includes('code') && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 text-xs font-medium border border-cyan-500/10">
                            <Tag className="w-3 h-3" /> Coding
                        </span>
                    )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default TimelineItem;