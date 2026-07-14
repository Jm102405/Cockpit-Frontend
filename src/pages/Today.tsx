import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  format,
  addDays,
  subDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  getDay } from
'date-fns';
import {
  Check,
  X,
  FileCheck,
  Users,
  MapPin,
  Calendar as CalendarIcon,
  Camera,
  DollarSign,
  Clock,
  ChevronRight,
  AlertTriangle } from
'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { LeadsPanel } from '../components/lists/LeadsPanel';
import { metrics } from '../data/metrics';
import { calendar, deadlinesThisWeek, routeForDeadline } from '../data/calendar';
type FeedItem = {
  id: number;
  type: 'photo' | 'decision' | 'deadline';
  label: string;
  context: string;
  priority: 'red' | 'amber' | 'green';
  status: string;
  image?: string;
};
export function Today() {
  const todayDate = format(new Date(), 'EEEE, MMMM do');
  const navigate = useNavigate();
  const [openPanel, setOpenPanel] = useState<'leads' | 'deadlines' | null>(null);
  const toggle = (p: 'leads' | 'deadlines') =>
  setOpenPanel((cur) => cur === p ? null : p);
  const weekDeadlines = deadlinesThisWeek(7);
  const [feed, setFeed] = useState<FeedItem[]>([
  {
    id: 1,
    type: 'photo',
    label: 'Contractor Photo Approval',
    context: '123 Main St - Kitchen Demo Complete',
    priority: 'amber',
    status: 'pending',
    image:
    'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    type: 'decision',
    label: 'Budget decision needed',
    context: '456 Oak Ave - Foundation repair is $2k over budget',
    priority: 'red',
    status: 'pending'
  },
  {
    id: 3,
    type: 'deadline',
    label: 'Closing Deadline',
    context: '789 Pine Rd - Closing scheduled for this Friday',
    priority: 'green',
    status: 'pending'
  }]
  );
  const handleAction = (id: number, action: 'approve' | 'reject') => {
    setFeed(
      feed.map((item) =>
      item.id === id ?
      {
        ...item,
        status: action
      } :
      item
      )
    );
  };
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Greeting */}
      <header>
        <h2 className="text-3xl font-semibold text-slate-900 tracking-tight">
          Good morning, Rishi
        </h2>
        <p className="text-slate-500 mt-1.5">{todayDate}</p>
      </header>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-3 gap-6">
        <KpiCard
          title="Needs your approval"
          value={metrics.needsApproval}
          trend={12.6}
          icon={FileCheck} />
        
        <KpiCard
          title="New leads today"
          value={metrics.newLeads}
          trend={15.7}
          icon={Users}
          onClick={() => toggle('leads')}
          active={openPanel === 'leads'} />
        
        <KpiCard
          title="This week's deadlines"
          value={weekDeadlines.length}
          icon={CalendarIcon}
          onClick={() => toggle('deadlines')}
          active={openPanel === 'deadlines'} />
        
      </div>

      {/* New leads list (opened from the KPI card) */}
      {openPanel === 'leads' && <LeadsPanel />}

      {/* Expandable deadlines-only list (opened from the KPI card) */}
      {openPanel === 'deadlines' &&
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-in slide-in-from-top-2 duration-200">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-slate-900">
              Deadlines this week
            </h3>
            <span className="text-xs text-slate-400">
              ({weekDeadlines.length})
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {weekDeadlines.length === 0 &&
          <p className="px-6 py-5 text-sm text-slate-400">
                No deadlines this week.
              </p>
          }
            {weekDeadlines.map((d) =>
          <button
            key={d.id}
            onClick={() => navigate(routeForDeadline(d))}
            className="w-full px-6 py-4 flex items-center gap-4 text-left hover:bg-slate-50 transition-colors group">
            
                <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900">
                    {d.title}
                  </p>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{d.property}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-medium text-slate-900">
                    {format(d.date, 'EEE, MMM d')}
                  </p>
                  <p className="text-xs text-slate-500">{d.time}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0" />
              </button>
          )}
          </div>
        </div>
      }

      <div className="grid grid-cols-3 gap-8">
        {/* Left Column: Priority Feed */}
        <div className="col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">
              Priority Feed
            </h3>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              View all
            </button>
          </div>

          <div className="space-y-4">
            {feed.map((item) =>
            <FeedCard key={item.id} item={item} onAction={handleAction} />
            )}
          </div>
        </div>

        {/* Right Column: Agenda Calendar */}
        <div className="col-span-1">
          <AgendaCalendar navigate={navigate} />
        </div>
      </div>
    </div>);

}
/* ---------- Priority Feed Card ---------- */
const priorityMeta: Record<
  FeedItem['priority'],
  {
    label: string;
    text: string;
    dot: string;
  }> =
{
  red: {
    label: 'Urgent',
    text: 'text-red-600',
    dot: 'bg-red-500'
  },
  amber: {
    label: 'Pending',
    text: 'text-amber-600',
    dot: 'bg-amber-500'
  },
  green: {
    label: 'On Track',
    text: 'text-emerald-600',
    dot: 'bg-emerald-500'
  }
};
const typeIcon: Record<FeedItem['type'], React.ElementType> = {
  photo: Camera,
  decision: DollarSign,
  deadline: Clock
};
function PriorityTag({ priority }: {priority: FeedItem['priority'];}) {
  const meta = priorityMeta[priority];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 ${meta.text}`}>
      
      <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`}></span>
      {meta.label}
    </span>);

}
function ActionRow({
  item,
  onAction



}: {item: FeedItem;onAction: (id: number, action: 'approve' | 'reject') => void;}) {
  if (item.status !== 'pending') {
    return (
      <div className="flex items-center justify-center py-2 px-4 text-sm font-medium text-slate-400 bg-slate-50 rounded-xl capitalize w-40">
        {item.status}d
      </div>);

  }
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onAction(item.id, 'reject')}
        className="flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-50 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors">
        
        <X className="w-4 h-4" />
        Decline
      </button>
      <button
        onClick={() => onAction(item.id, 'approve')}
        className="flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-sm">
        
        <Check className="w-4 h-4" />
        Approve
      </button>
    </div>);

}
function FeedCard({
  item,
  onAction



}: {item: FeedItem;onAction: (id: number, action: 'approve' | 'reject') => void;}) {
  const Icon = typeIcon[item.type];
  // Photo approval cards show the uploaded image; everything else is text-forward.
  if (item.type === 'photo' && item.image) {
    return (
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 hover:shadow-md transition-shadow flex gap-5">
        <div className="relative w-40 h-40 rounded-2xl overflow-hidden flex-shrink-0">
          <img
            src={item.image}
            alt={item.label}
            className="w-full h-full object-cover" />
          
          <div className="absolute top-2.5 left-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm shadow-sm text-slate-700">
              <Camera className="w-3 h-3" />
              Photo
            </span>
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-between py-1">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h4 className="font-semibold text-slate-900">{item.label}</h4>
              <PriorityTag priority={item.priority} />
            </div>
            <div className="flex items-start gap-1.5 text-slate-500 text-sm">
              <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>{item.context}</p>
            </div>
          </div>
          <div className="pt-4">
            <ActionRow item={item} onAction={onAction} />
          </div>
        </div>
      </div>);

  }
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow flex items-center gap-5">
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${item.priority === 'red' ? 'bg-red-50 text-red-600' : item.priority === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
        
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <h4 className="font-semibold text-slate-900">{item.label}</h4>
          <PriorityTag priority={item.priority} />
        </div>
        <div className="flex items-start gap-1.5 text-slate-500 text-sm">
          <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>{item.context}</p>
        </div>
      </div>
      <div className="flex-shrink-0">
        <ActionRow item={item} onAction={onAction} />
      </div>
    </div>);

}
/* ---------- Agenda 30-day Calendar ---------- */
function AgendaCalendar({ navigate }: {navigate: (route: string) => void;}) {
  const [filter, setFilter] = useState<'past' | 'upcoming'>('upcoming');
  const today = new Date();
  // Mixed glance-view: both deadlines and meetings, everything on the radar.
  const events = calendar;
  // Active range: past week = last 7 days, upcoming = today + next 30 days
  const inRange = (d: Date) => {
    if (filter === 'past') {
      return d <= today && d >= subDays(today, 7);
    }
    return d >= today && d <= addDays(today, 30);
  };
  const visibleEvents = events.
  filter((e) => inRange(e.date)).
  sort((a, b) => a.date.getTime() - b.date.getTime());
  const hasEvent = (d: Date) => events.some((e) => isSameDay(e.date, d));
  // Build month grid
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const days = eachDayOfInterval({
    start: monthStart,
    end: monthEnd
  });
  const leadingBlanks = getDay(monthStart); // 0 = Sunday
  const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sticky top-6">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-lg font-semibold text-slate-900">Agenda</h3>
      </div>
      <p className="text-sm text-slate-500 mb-4">
        {format(today, 'MMMM yyyy')}
      </p>

      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-5">
        <button
          onClick={() => setFilter('past')}
          className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${filter === 'past' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>
          
          Past Week
        </button>
        <button
          onClick={() => setFilter('upcoming')}
          className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${filter === 'upcoming' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>
          
          Upcoming
        </button>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {weekdays.map((w) =>
        <div
          key={w}
          className="text-center text-xs font-medium text-slate-400 py-1">
          
            {w}
          </div>
        )}
      </div>
      <div className="grid grid-cols-7 gap-1 mb-6">
        {Array.from({
          length: leadingBlanks
        }).map((_, i) =>
        <div key={`blank-${i}`} />
        )}
        {days.map((d) => {
          const active = inRange(d);
          const event = hasEvent(d);
          const isCurrent = isToday(d);
          return (
            <div
              key={d.toISOString()}
              className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm relative transition-colors ${isCurrent ? 'bg-blue-600 text-white font-semibold' : active ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-300'}`}>
              
              {format(d, 'd')}
              {event && !isCurrent &&
              <span
                className={`absolute bottom-1 w-1 h-1 rounded-full ${active ? 'bg-blue-500' : 'bg-slate-200'}`}>
              </span>
              }
              {event && isCurrent &&
              <span className="absolute bottom-1 w-1 h-1 rounded-full bg-white"></span>
              }
            </div>);

        })}
      </div>

      {/* Event list for active range */}
      <div className="space-y-2 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
            {filter === 'past' ? 'Last 7 days' : 'Coming up'}
          </p>
          {/* Type legend */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[11px] text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              Deadline
            </span>
            <span className="flex items-center gap-1 text-[11px] text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              Meeting
            </span>
          </div>
        </div>
        {visibleEvents.length === 0 &&
        <p className="text-sm text-slate-400 py-3 text-center">
            Nothing scheduled.
          </p>
        }
        {visibleEvents.map((e) => {
          const isCurrent = isToday(e.date);
          const isDeadline = e.type === 'deadline';
          return (
            <button
              key={e.id}
              onClick={() =>
              navigate(isDeadline ? routeForDeadline(e) : '/comms')
              }
              className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group">
              
              <div
                className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center flex-shrink-0 leading-none relative ${isCurrent ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                
                <span className="text-[10px] font-medium uppercase">
                  {format(e.date, 'MMM')}
                </span>
                <span className="text-sm font-semibold">
                  {format(e.date, 'd')}
                </span>
                {/* Type dot */}
                <span
                  className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-white ${isDeadline ? 'bg-amber-500' : 'bg-blue-500'}`}>
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">
                  {e.title}
                </p>
                <p className="text-xs text-slate-500">
                  {e.time}
                  {isDeadline && e.property ? ` · ${e.property}` : ''}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
            </button>);

        })}
      </div>
    </div>);

}