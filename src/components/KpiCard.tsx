import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
type KpiCardProps = {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: number;
  /** Use a highlighted (blue) treatment for the most important metric. */
  highlight?: boolean;
  /** When provided, the whole card becomes an interactive button. */
  onClick?: () => void;
  /** Marks the card as expanded (used with onClick) for a subtle active ring. */
  active?: boolean;
};
export function KpiCard({
  title,
  value,
  icon: Icon,
  trend,
  highlight,
  onClick,
  active
}: KpiCardProps) {
  const isPositive = (trend ?? 0) >= 0;
  const Wrapper: any = onClick ? 'button' : 'div';
  return (
    <Wrapper
      onClick={onClick}
      className={`p-6 rounded-3xl border shadow-sm flex items-center justify-between w-full text-left ${highlight ? 'bg-blue-50 border-blue-100' : 'bg-white border-slate-100'} ${onClick ? 'hover:shadow-md transition-shadow cursor-pointer' : ''} ${active ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}>
      
      <div>
        <p
          className={`text-sm font-medium mb-2 ${highlight ? 'text-blue-600' : 'text-slate-500'}`}>
          
          {title}
        </p>
        <div className="flex items-baseline gap-3">
          <p
            className={`text-3xl font-semibold ${highlight ? 'text-blue-700' : 'text-slate-900'}`}>
            
            {value}
          </p>
          {typeof trend === 'number' &&
          <div
            className={`flex items-center text-xs font-medium ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
            
              {isPositive ?
            <TrendingUp className="w-3 h-3 mr-1" /> :

            <TrendingDown className="w-3 h-3 mr-1" />
            }
              {Math.abs(trend)}%
            </div>
          }
        </div>
      </div>
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${highlight ? 'bg-blue-600 shadow-blue-200' : 'bg-blue-600 shadow-blue-200'}`}>
        
        <Icon className="w-6 h-6 text-white" />
      </div>
    </Wrapper>);

}