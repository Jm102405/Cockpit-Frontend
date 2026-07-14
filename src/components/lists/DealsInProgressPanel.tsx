import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { KpiPanel } from './KpiPanel';
import { ListRow } from './ListRow';
import { dealsInProgress } from '../../data/lists';
/**
 * Deals currently in screening/underwriting — Karen's working list.
 * Informational only (Rishi is just viewing), no action buttons.
 */
export function DealsInProgressPanel() {
  const navigate = useNavigate();
  return (
    <KpiPanel
      title="In progress"
      count={dealsInProgress.length}
      icon={Briefcase}
      iconTone="bg-slate-100 text-slate-600">
      
      {dealsInProgress.map((deal) =>
      <ListRow
        key={deal.id}
        icon={Briefcase}
        iconTone="bg-slate-100 text-slate-600"
        title={deal.address}
        subtitle={deal.stage}
        metaTop={`${deal.daysInStage} ${deal.daysInStage === 1 ? 'day' : 'days'}`}
        metaBottom="in stage"
        onClick={() => navigate('/deals')} />

      )}
    </KpiPanel>);

}