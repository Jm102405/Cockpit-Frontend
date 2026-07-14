import React, { useEffect, useState, useRef } from 'react';
import { Bell, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
type Alert = {
  id: number;
  title: string;
  detail: string;
  time: string;
  tone: 'urgent' | 'info' | 'success';
};
const ALERTS: Alert[] = [
{
  id: 1,
  title: 'Budget over on 456 Oak Ave',
  detail: 'Foundation repair is $2k over budget',
  time: '10m ago',
  tone: 'urgent'
},
{
  id: 2,
  title: 'New photos to approve',
  detail: 'Kitchen demo complete at 123 Main St',
  time: '1h ago',
  tone: 'info'
},
{
  id: 3,
  title: 'Closing confirmed',
  detail: '789 Pine Rd closes Friday',
  time: '3h ago',
  tone: 'success'
}];

const toneStyles: Record<
  Alert['tone'],
  {
    bg: string;
    icon: React.ElementType;
  }> =
{
  urgent: {
    bg: 'bg-red-50 text-red-600',
    icon: AlertTriangle
  },
  info: {
    bg: 'bg-blue-50 text-blue-600',
    icon: Clock
  },
  success: {
    bg: 'bg-emerald-50 text-emerald-600',
    icon: CheckCircle2
  }
};
export function NotificationsBell() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="p-2.5 text-slate-400 hover:bg-slate-50 hover:text-slate-900 rounded-full transition-colors relative"
        aria-label="Notifications">
        
        <Bell className="w-5 h-5" />
        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </button>

      {open &&
      <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/60 z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">Alerts</p>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              {ALERTS.length} new
            </span>
          </div>
          <div className="divide-y divide-slate-50 max-h-96 overflow-auto">
            {ALERTS.map((a) => {
            const { bg, icon: Icon } = toneStyles[a.tone];
            return (
              <button
                key={a.id}
                className="w-full text-left px-5 py-4 flex gap-3 hover:bg-slate-50 transition-colors">
                
                  <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${bg}`}>
                  
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {a.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{a.detail}</p>
                    <p className="text-xs text-slate-400 mt-1">{a.time}</p>
                  </div>
                </button>);

          })}
          </div>
          <button className="w-full px-5 py-3 text-sm font-medium text-blue-600 hover:bg-slate-50 transition-colors border-t border-slate-100">
            View all alerts
          </button>
        </div>
      }
    </div>);

}