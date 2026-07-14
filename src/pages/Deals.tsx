import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Users,
  Briefcase,
  FileCheck,
  MapPin } from
'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { LeadsPanel } from '../components/lists/LeadsPanel';
import { DealsInProgressPanel } from '../components/lists/DealsInProgressPanel';
import { metrics } from '../data/metrics';
export function Deals() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [openPanel, setOpenPanel] = useState<'leads' | 'progress' | null>(null);
  const toggle = (p: 'leads' | 'progress') =>
  setOpenPanel((cur) => cur === p ? null : p);
  const deals = [
  {
    id: 1,
    address: '2440 Willow Bend, Austin',
    status: 'Needs offer approval',
    price: '$450,000',
    source: 'Direct Mail',
    stage: 'Underwriting',
    nextAction: 'Approve initial offer',
    dscr: '1.25',
    cashFlow: '$450/mo'
  },
  {
    id: 2,
    address: '8910 Meadow Ln, Dallas',
    status: 'Inspection review needed',
    price: '$320,000',
    source: 'Wholesaler',
    stage: 'Due Diligence',
    nextAction: 'Review foundation report',
    dscr: '1.40',
    cashFlow: '$600/mo'
  }];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-semibold text-slate-900 tracking-tight">
          Deals
        </h2>
        <p className="text-slate-500 mt-1.5">
          Only the deals that need a decision from you.
        </p>
      </header>

      <div className="grid grid-cols-3 gap-6">
        <KpiCard
          title="New leads"
          value={metrics.newLeads}
          trend={15.7}
          icon={Users}
          onClick={() => toggle('leads')}
          active={openPanel === 'leads'} />
        
        <KpiCard
          title="In progress"
          value={metrics.dealsInProgress}
          trend={4.2}
          icon={Briefcase}
          onClick={() => toggle('progress')}
          active={openPanel === 'progress'} />
        
        <KpiCard
          title="Deals needing review"
          value={metrics.needsDecision}
          icon={FileCheck}
          highlight />
        
      </div>

      {openPanel === 'leads' && <LeadsPanel />}
      {openPanel === 'progress' && <DealsInProgressPanel />}

      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">
          Deals needing review
        </h3>
        <div className="space-y-4">
          {deals.map((deal) => {
            const expanded = expandedId === deal.id;
            return (
              <div
                key={deal.id}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                
                <button
                  className="w-full p-6 text-left flex items-center justify-between"
                  onClick={() => setExpandedId(expanded ? null : deal.id)}>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-slate-900">
                        {deal.address}
                      </p>
                      <p className="text-sm text-amber-600 mt-0.5">
                        {deal.status}
                      </p>
                    </div>
                  </div>
                  {expanded ?
                  <ChevronDown className="w-5 h-5 text-slate-400" /> :

                  <ChevronRight className="w-5 h-5 text-slate-400" />
                  }
                </button>

                {expanded &&
                <div className="px-6 pb-6 pt-2 animate-in slide-in-from-top-2 duration-200">
                    <div className="bg-slate-50 rounded-2xl p-6 grid grid-cols-2 gap-y-5 gap-x-8 text-sm">
                      <div>
                        <p className="text-slate-500 mb-1">Purchase Price</p>
                        <p className="font-medium text-slate-900">
                          {deal.price}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500 mb-1">Lead Source</p>
                        <p className="font-medium text-slate-900">
                          {deal.source}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500 mb-1">Current Stage</p>
                        <p className="font-medium text-slate-900">
                          {deal.stage}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500 mb-1">Next Action</p>
                        <p className="font-medium text-slate-900">
                          {deal.nextAction}
                        </p>
                      </div>
                      <div className="col-span-2 pt-5 mt-1 border-t border-slate-200 grid grid-cols-2 gap-8">
                        <div>
                          <p className="text-slate-500 mb-1">
                            DSCR{' '}
                            <span className="text-slate-400 font-normal">
                              (rent vs. loan payment)
                            </span>
                          </p>
                          <p className="font-medium text-slate-900">
                            {deal.dscr}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-500 mb-1">
                            Net cash flow{' '}
                            <span className="text-slate-400 font-normal">
                              (monthly profit)
                            </span>
                          </p>
                          <p className="font-medium text-slate-900">
                            {deal.cashFlow}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                }
              </div>);

          })}
        </div>
      </section>
    </div>);

}