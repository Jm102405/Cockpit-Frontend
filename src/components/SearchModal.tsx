import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CornerDownLeft, Sparkles, ArrowUpRight } from 'lucide-react';
import { metrics } from '../data/metrics';
import { deadlinesThisWeek } from '../data/calendar';
type Answer = {
  question: string;
  answer: string;
  route?: string;
  routeLabel?: string;
};
// Small knowledge base — specific questions return a direct answer.
const buildAnswers = (): Answer[] => [
{
  question: 'How many new leads today?',
  answer: `You have ${metrics.newLeads} new leads today. Same count shows under Deals.`,
  route: '/deals',
  routeLabel: 'Open Deals'
},
{
  question: 'What needs my approval?',
  answer: `${metrics.needsApproval} items are waiting for your approval, including a contractor photo at 123 Main St.`,
  route: '/',
  routeLabel: 'Open Today'
},
{
  question: 'How many deals need a decision?',
  answer: `${metrics.needsDecision} deals need your decision: 2440 Willow Bend and 8910 Meadow Ln.`,
  route: '/deals',
  routeLabel: 'Open Deals'
},
{
  question: 'What is the DSCR on 2440 Willow Bend?',
  answer:
  'DSCR on 2440 Willow Bend is 1.25 (rent covers the loan payment 1.25×). Net cash flow is $450/mo.',
  route: '/deals',
  routeLabel: 'Open Deals'
},
{
  question: 'How many vacant properties?',
  answer: `${metrics.vacant} vacant, ${metrics.occupied} occupied, ${metrics.rentReady} rent-ready.`,
  route: '/rental',
  routeLabel: 'Open Rental'
},
{
  question: "What are this week's deadlines?",
  answer: `${deadlinesThisWeek(7).length} deadlines this week. Next up: closing on 789 Pine Rd. Meetings are tracked separately.`,
  route: '/',
  routeLabel: 'Open Today'
},
{
  question: 'Any unread emails?',
  answer:
  '3 unread deal emails — including an updated title commitment from Sarah Jenkins on 2440 Willow Bend.',
  route: '/comms',
  routeLabel: 'Open Comms'
}];

function scoreMatch(query: string, answer: Answer): number {
  const q = query.toLowerCase().trim();
  if (!q) return 0;
  const haystack = (answer.question + ' ' + answer.answer).toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  let score = 0;
  for (const w of words) {
    if (haystack.includes(w)) score += 1;
  }
  return score;
}
export function SearchModal({
  open,
  onClose



}: {open: boolean;onClose: () => void;}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const answers = useMemo(buildAnswers, []);
  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  const trimmed = query.trim();
  const ranked = trimmed ?
  answers.
  map((a) => ({
    a,
    s: scoreMatch(trimmed, a)
  })).
  filter((r) => r.s > 0).
  sort((x, y) => y.s - x.s).
  map((r) => r.a) :
  [];
  const topAnswer = ranked[0];
  const suggestions = trimmed ? ranked.slice(1, 4) : answers.slice(0, 4);
  const go = (route?: string) => {
    if (route) navigate(route);
    onClose();
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-28 px-4 bg-slate-900/30 backdrop-blur-sm animate-in fade-in duration-150"
      onMouseDown={onClose}>
      
      <div
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl shadow-slate-900/20 border border-slate-100 overflow-hidden animate-in slide-in-from-top-4 duration-200"
        onMouseDown={(e) => e.stopPropagation()}>
        
        {/* Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
          <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything — e.g. how many new leads today?"
            className="flex-1 text-base text-slate-900 placeholder:text-slate-400 outline-none bg-transparent" />
          
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-xs font-medium text-slate-400 bg-slate-100 rounded">
            Esc
          </kbd>
        </div>

        <div className="max-h-96 overflow-auto p-3">
          {/* Direct answer */}
          {trimmed && topAnswer &&
          <div className="mb-2 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
              <div className="flex items-center gap-2 mb-2 text-blue-600">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Answer
                </span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {topAnswer.answer}
              </p>
              {topAnswer.route &&
            <button
              onClick={() => go(topAnswer.route)}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700">
              
                  {topAnswer.routeLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
            }
            </div>
          }

          {/* No match */}
          {trimmed && !topAnswer &&
          <div className="p-6 text-center">
              <p className="text-sm text-slate-500">
                No answer for “{trimmed}”. Try “new leads”, “vacant”, “DSCR”, or
                “deadlines”.
              </p>
            </div>
          }

          {/* Suggestions */}
          {suggestions.length > 0 &&
          <div>
              <p className="px-3 pt-2 pb-1 text-xs font-medium text-slate-400 uppercase tracking-wide">
                {trimmed ? 'Related' : 'Try asking'}
              </p>
              {suggestions.map((s, i) =>
            <button
              key={i}
              onClick={() => setQuery(s.question)}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-50 transition-colors group">
              
                  <span className="text-sm text-slate-700">{s.question}</span>
                  <CornerDownLeft className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
                </button>
            )}
            </div>
          }
        </div>
      </div>
    </div>);

}