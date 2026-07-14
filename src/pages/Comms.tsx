import React from 'react';
import { format, isToday, isTomorrow } from 'date-fns';
import { Mail, CalendarDays } from 'lucide-react';
import { meetings as getMeetings } from '../data/calendar';
// Relative-date grouping label: Today / Tomorrow / [Weekday].
function relativeLabel(date: Date): string {
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'EEEE');
}
export function Comms() {
  const emails = [
  {
    id: 1,
    sender: 'Sarah Jenkins',
    subject: 'Updated title commitment',
    property: '2440 Willow Bend'
  },
  {
    id: 2,
    sender: 'Mike Contractor',
    subject: 'Invoice for foundation work',
    property: '8910 Meadow Ln'
  },
  {
    id: 3,
    sender: 'City Permits',
    subject: 'Permit approved',
    property: '1204 Sunset Blvd'
  }];

  // Meetings only (deadlines never appear here), both Rishi's and Karen's
  // calendars merged chronologically. Read-only.
  const meetings = getMeetings();
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-semibold text-slate-900 tracking-tight">
          Communications
        </h2>
        <p className="text-slate-500 mt-1.5">
          Just what needs your attention this week.
        </p>
      </header>

      <div className="grid gap-8">
        {/* Unread emails */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">
              Unread — deal related
            </h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              See all
            </button>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-100">
            {emails.map((email) =>
            <div
              key={email.id}
              className="p-5 hover:bg-slate-50 transition-colors cursor-pointer flex items-start gap-4">
              
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1 gap-3">
                    <p className="text-sm font-semibold text-slate-900">
                      {email.sender}
                    </p>
                    <span className="text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full font-medium flex-shrink-0">
                      {email.property}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">{email.subject}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Meetings */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">
              This week's meetings
            </h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              See all
            </button>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-100">
            {meetings.map((meeting) =>
            <div
              key={meeting.id}
              className="p-5 hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-4">
              
                <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div className="w-32 flex-shrink-0">
                  <p className="text-sm font-semibold text-slate-900">
                    {relativeLabel(meeting.date)}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {meeting.time}
                  </p>
                </div>
                <div className="flex-1 flex items-center gap-2 min-w-0">
                  <p className="text-sm text-slate-700 truncate">
                    {meeting.title}
                  </p>
                  {meeting.calendar_source === 'karen' &&
                <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full flex-shrink-0">
                      Karen's calendar
                    </span>
                }
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>);

}