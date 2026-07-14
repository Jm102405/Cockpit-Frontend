import React, { useState } from 'react';
import { DoorOpen, Home, Sparkles, MapPin } from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { UnitsPanel } from '../components/lists/UnitsPanel';
import { metrics } from '../data/metrics';
import { vacantUnits, occupiedUnits, rentReadyUnits } from '../data/lists';
export function Rental() {
  const [openPanel, setOpenPanel] = useState<
    'vacant' | 'occupied' | 'rentReady' | null>(
    null);
  const toggle = (p: 'vacant' | 'occupied' | 'rentReady') =>
  setOpenPanel((cur) => cur === p ? null : p);
  const properties = [
  {
    id: 1,
    address: '1204 Sunset Blvd',
    status: 'Rehab',
    readyDate: 'Oct 15'
  },
  {
    id: 2,
    address: '8821 North Ave',
    status: 'Final Touch-ups',
    readyDate: 'Oct 2'
  },
  {
    id: 3,
    address: '450 West St',
    status: 'Cleaning',
    readyDate: 'Sep 30'
  }];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-semibold text-slate-900 tracking-tight">
          Rental Operations
        </h2>
        <p className="text-slate-500 mt-1.5">
          Where every property stands right now.
        </p>
      </header>

      <div className="grid grid-cols-3 gap-6">
        <KpiCard
          title="Vacant"
          value={metrics.vacant}
          icon={DoorOpen}
          onClick={() => toggle('vacant')}
          active={openPanel === 'vacant'} />
        
        <KpiCard
          title="Occupied"
          value={metrics.occupied}
          icon={Home}
          onClick={() => toggle('occupied')}
          active={openPanel === 'occupied'} />
        
        <KpiCard
          title="Rent-ready"
          value={metrics.rentReady}
          icon={Sparkles}
          highlight
          onClick={() => toggle('rentReady')}
          active={openPanel === 'rentReady'} />
        
      </div>

      {openPanel === 'vacant' &&
      <UnitsPanel variant="vacant" units={vacantUnits} />
      }
      {openPanel === 'occupied' &&
      <UnitsPanel variant="occupied" units={occupiedUnits} />
      }
      {openPanel === 'rentReady' &&
      <UnitsPanel variant="rentReady" units={rentReadyUnits} />
      }

      <section className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">
          Rehab to Rent Transition
        </h3>
        <div className="space-y-4">
          {properties.map((prop) =>
          <div
            key={prop.id}
            className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow flex items-center justify-between cursor-pointer">
            
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-900">
                    {prop.address}
                  </p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Expected ready: {prop.readyDate}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                {prop.status}
              </span>
            </div>
          )}
        </div>
      </section>
    </div>);

}