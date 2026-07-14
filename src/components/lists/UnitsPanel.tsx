import React from 'react';
import { DoorOpen, Home, Sparkles } from 'lucide-react';
import { KpiPanel } from './KpiPanel';
import { ListRow } from './ListRow';
import { Unit } from '../../data/lists';
type Variant = 'vacant' | 'occupied' | 'rentReady';
const config: Record<
  Variant,
  {
    title: string;
    icon: React.ElementType;
    tone: string;
  }> =
{
  vacant: {
    title: 'Vacant units',
    icon: DoorOpen,
    tone: 'bg-amber-50 text-amber-600'
  },
  occupied: {
    title: 'Occupied units',
    icon: Home,
    tone: 'bg-emerald-50 text-emerald-600'
  },
  rentReady: {
    title: 'Rent-ready units',
    icon: Sparkles,
    tone: 'bg-blue-50 text-blue-600'
  }
};
/**
 * Rental units list. One reusable panel, three read-only variants.
 * Informational only — no action buttons.
 */
export function UnitsPanel({
  variant,
  units



}: {variant: Variant;units: Unit[];}) {
  const { title, icon: Icon, tone } = config[variant];
  return (
    <KpiPanel title={title} count={units.length} icon={Icon} iconTone={tone}>
      {units.map((u) => {
        let subtitle = '';
        let metaTop = '';
        let metaBottom = '';
        if (variant === 'vacant') {
          subtitle = `Last move-out ${u.lastMoveOut}`;
          metaTop = `${u.daysVacant}d`;
          metaBottom = 'vacant';
        } else if (variant === 'occupied') {
          subtitle = u.tenant || '';
          metaTop = 'Lease ends';
          metaBottom = u.leaseEnd || '';
        } else {
          subtitle = `Ready since ${u.readySince}`;
          metaTop = 'Ready';
          metaBottom = 'to list';
        }
        return (
          <ListRow
            key={u.id}
            icon={Icon}
            iconTone={tone}
            title={u.unit}
            subtitle={subtitle}
            metaTop={metaTop}
            metaBottom={metaBottom} />);


      })}
    </KpiPanel>);

}