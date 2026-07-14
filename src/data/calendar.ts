import { addDays, subDays } from 'date-fns';

/**
 * A single source of truth for every date-based record in the app.
 *
 * type:
 *   - "deadline" = a date with a real consequence if missed (closings, permit
 *     expirations, inspection cutoffs, 83(b) elections). Always linked to a
 *     property/deal.
 *   - "meeting"  = a scheduled sync or call with no external consequence if
 *     rescheduled. Carries a calendar_source (whose calendar it came from).
 */
export type CalendarRecord = {
  id: number;
  type: 'deadline' | 'meeting';
  title: string;
  date: Date;
  time: string;
  // Deadline-only: the property/deal this deadline is tied to.
  property?: string;
  // Deadline-only: which kind of entity it links to — a deal (any stage) or a
  // rental property. Drives where clicking the deadline routes.
  entityType?: 'deal' | 'rental';
  // Meeting-only: whose calendar this came from.
  calendar_source?: 'rishi' | 'karen';
};

const today = new Date();

/** Route a deadline to its real underlying entity. */
export function routeForDeadline(record: CalendarRecord): string {
  return record.entityType === 'rental' ? '/rental' : '/deals';
}

export const calendar: CalendarRecord[] = [
// ---- Deadlines (linked to a property/deal) ----
{
  id: 1,
  type: 'deadline',
  title: 'Closing date',
  date: addDays(today, 2),
  time: '11:00 AM',
  property: '789 Pine Rd',
  entityType: 'deal'
},
{
  id: 2,
  type: 'deadline',
  title: 'Permit expiration',
  date: addDays(today, 4),
  time: '5:00 PM',
  property: '1204 Sunset Blvd',
  // Rehab/rental property — not an active deal.
  entityType: 'rental'
},
{
  id: 3,
  type: 'deadline',
  title: '83(b) election filing',
  date: addDays(today, 5),
  time: '11:59 PM',
  property: '2440 Willow Bend',
  entityType: 'deal'
},
{
  id: 4,
  type: 'deadline',
  title: 'Inspection cutoff',
  date: addDays(today, 6),
  time: '4:00 PM',
  property: '8910 Meadow Ln',
  entityType: 'deal'
},
{
  id: 5,
  type: 'deadline',
  title: 'Roof inspection signed off',
  date: subDays(today, 5),
  time: '9:00 AM',
  property: '450 West St',
  // Rehab/rental property.
  entityType: 'rental'
},

// ---- Meetings (Rishi's + Karen's calendars) ----
{
  id: 6,
  type: 'meeting',
  title: 'Contractor Sync',
  date: today,
  time: '2:00 PM',
  calendar_source: 'rishi'
},
{
  id: 7,
  type: 'meeting',
  title: 'Weekly sync with Property Manager',
  date: today,
  time: '4:00 PM',
  calendar_source: 'rishi'
},
{
  id: 8,
  type: 'meeting',
  title: 'Closing prep call',
  date: addDays(today, 1),
  time: '10:00 AM',
  calendar_source: 'karen'
},
{
  id: 9,
  type: 'meeting',
  title: 'Contractor walkthrough: 101 Elm St',
  date: addDays(today, 3),
  time: '1:30 PM',
  calendar_source: 'rishi'
},
{
  id: 10,
  type: 'meeting',
  title: 'New lead intro call',
  date: addDays(today, 4),
  time: '3:30 PM',
  calendar_source: 'karen'
},
{
  id: 11,
  type: 'meeting',
  title: 'Property Walkthrough',
  date: subDays(today, 2),
  time: '10:00 AM',
  calendar_source: 'rishi'
}];


/** Deadlines only, within the given number of days from today (inclusive). */
export function deadlinesThisWeek(days = 7): CalendarRecord[] {
  const now = new Date();
  const end = addDays(now, days);
  return calendar.
  filter(
    (r) =>
    r.type === 'deadline' &&
    r.date >= new Date(now.getFullYear(), now.getMonth(), now.getDate()) &&
    r.date <= end
  ).
  sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** Meetings only (both calendars), chronologically sorted. */
export function meetings(): CalendarRecord[] {
  return calendar.
  filter((r) => r.type === 'meeting').
  sort((a, b) => a.date.getTime() - b.date.getTime());
}