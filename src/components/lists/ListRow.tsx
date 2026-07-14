import React from 'react';
import { ChevronRight } from 'lucide-react';
/**
 * Shared informational list row — icon avatar, title + subtitle, right-aligned
 * meta, and a chevron. No action buttons: these are browse/view rows only.
 */
export function ListRow({
  icon: Icon,
  iconTone = 'bg-blue-50 text-blue-600',
  title,
  subtitle,
  metaTop,
  metaBottom,
  onClick








}: {icon: React.ElementType;iconTone?: string;title: string;subtitle?: string;metaTop?: string;metaBottom?: string;onClick?: () => void;}) {
  return (
    <button
      onClick={onClick}
      className="w-full px-6 py-4 flex items-center gap-4 text-left hover:bg-slate-50 transition-colors group">
      
      <div
        className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${iconTone}`}>
        
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-900 truncate">{title}</p>
        {subtitle &&
        <p className="text-sm text-slate-500 mt-0.5 truncate">{subtitle}</p>
        }
      </div>
      {(metaTop || metaBottom) &&
      <div className="text-right flex-shrink-0">
          {metaTop &&
        <p className="text-sm font-medium text-slate-900">{metaTop}</p>
        }
          {metaBottom && <p className="text-xs text-slate-500">{metaBottom}</p>}
        </div>
      }
      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0" />
    </button>);

}