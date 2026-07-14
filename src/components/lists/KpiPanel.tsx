import React from 'react';
/**
 * Shared expandable panel that opens beneath a KPI card.
 * Matches the established "deadlines this week" panel style so every
 * click-through list looks identical.
 */
export function KpiPanel({
  title,
  count,
  icon: Icon,
  iconTone = 'bg-blue-50 text-blue-600',
  children






}: {title: string;count: number;icon: React.ElementType;iconTone?: string;children: React.ReactNode;}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-in slide-in-from-top-2 duration-200">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
        <span
          className={`w-6 h-6 rounded-lg flex items-center justify-center ${iconTone}`}>
          
          <Icon className="w-3.5 h-3.5" />
        </span>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <span className="text-xs text-slate-400">({count})</span>
      </div>
      <div className="divide-y divide-slate-100 max-h-[28rem] overflow-auto">
        {children}
      </div>
    </div>);

}