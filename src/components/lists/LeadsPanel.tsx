import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { KpiPanel } from './KpiPanel';
import { ListRow } from './ListRow';
import { leads } from '../../data/lists';
/**
 * New-leads list. Reused on both Today and Deals.
 * Informational browse list — tapping a lead views its detail (routes to Deals).
 */
export function LeadsPanel() {
  const navigate = useNavigate();
  return (
    <KpiPanel
      title="New leads today"
      count={leads.length}
      icon={UserPlus}
      iconTone="bg-blue-50 text-blue-600">
      
      {leads.map((lead) =>
      <ListRow
        key={lead.id}
        icon={UserPlus}
        title={lead.name}
        subtitle={`${lead.source}${lead.property ? ' · ' + lead.property : ''}`}
        metaTop="Added"
        metaBottom={lead.dateAdded}
        onClick={() => navigate('/deals')} />

      )}
    </KpiPanel>);

}