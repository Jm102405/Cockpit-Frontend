/**
 * Dummy data for the click-through KPI lists.
 *
 * Each list is a simple array of typed objects so real data can be swapped in
 * later without touching any UI — the list components read only these shapes.
 */

export type Lead = {
  id: number;
  name: string;
  source: string;
  dateAdded: string;
  property?: string;
};

export type DealInProgress = {
  id: number;
  address: string;
  stage: string;
  daysInStage: number;
};

export type Unit = {
  id: number;
  unit: string;
  // Vacant
  daysVacant?: number;
  lastMoveOut?: string;
  // Occupied
  tenant?: string;
  leaseEnd?: string;
  // Rent-ready
  readySince?: string;
};

/* ---------- New leads (12) — shared by Today + Deals ---------- */
export const leads: Lead[] = [
{
  id: 1,
  name: 'Marcus Bell',
  source: 'Texas — inbound',
  dateAdded: 'Jul 8',
  property: '2440 Willow Bend, Austin'
},
{ id: 2, name: 'Dana Whitfield', source: 'PPC — Google', dateAdded: 'Jul 8' },
{
  id: 3,
  name: 'Priya Nair',
  source: 'Referral — agent',
  dateAdded: 'Jul 8',
  property: '8910 Meadow Ln, Dallas'
},
{ id: 4, name: 'Cole Jensen', source: 'Direct mail', dateAdded: 'Jul 8' },
{
  id: 5,
  name: 'Ava Romero',
  source: 'Texas — inbound',
  dateAdded: 'Jul 8',
  property: '512 Cypress St, Houston'
},
{ id: 6, name: 'Nathan Brooks', source: 'Wholesaler', dateAdded: 'Jul 7' },
{
  id: 7,
  name: 'Sofia Delgado',
  source: 'PPC — Facebook',
  dateAdded: 'Jul 7'
},
{
  id: 8,
  name: 'Elliot Chen',
  source: 'Referral — past seller',
  dateAdded: 'Jul 7',
  property: '77 Lakeview Dr, Plano'
},
{ id: 9, name: 'Grace Okafor', source: 'Direct mail', dateAdded: 'Jul 7' },
{
  id: 10,
  name: 'Tyler Muñoz',
  source: 'Texas — inbound',
  dateAdded: 'Jul 7'
},
{
  id: 11,
  name: 'Hannah Kim',
  source: 'Cold call',
  dateAdded: 'Jul 6',
  property: '19 Birch Ct, Frisco'
},
{ id: 12, name: 'Owen Patterson', source: 'Wholesaler', dateAdded: 'Jul 6' }];


/* ---------- Deals in progress (14) — Karen's working list ---------- */
export const dealsInProgress: DealInProgress[] = [
{
  id: 1,
  address: '2440 Willow Bend, Austin',
  stage: 'Underwriting',
  daysInStage: 3
},
{
  id: 2,
  address: '8910 Meadow Ln, Dallas',
  stage: 'Due Diligence',
  daysInStage: 6
},
{
  id: 3,
  address: '512 Cypress St, Houston',
  stage: 'Screening',
  daysInStage: 1
},
{
  id: 4,
  address: '77 Lakeview Dr, Plano',
  stage: 'Underwriting',
  daysInStage: 4
},
{ id: 5, address: '19 Birch Ct, Frisco', stage: 'Screening', daysInStage: 2 },
{
  id: 6,
  address: '330 Elm Ave, Austin',
  stage: 'Due Diligence',
  daysInStage: 8
},
{
  id: 7,
  address: '1450 Oak Hill Rd, Dallas',
  stage: 'Underwriting',
  daysInStage: 5
},
{
  id: 8,
  address: '88 Ridgeway, Houston',
  stage: 'Screening',
  daysInStage: 1
},
{
  id: 9,
  address: '204 Maple Ct, Plano',
  stage: 'Underwriting',
  daysInStage: 7
},
{
  id: 10,
  address: '61 Sunset Ter, Frisco',
  stage: 'Due Diligence',
  daysInStage: 9
},
{
  id: 11,
  address: '900 River Rd, Austin',
  stage: 'Screening',
  daysInStage: 2
},
{
  id: 12,
  address: '15 Aspen Way, Dallas',
  stage: 'Underwriting',
  daysInStage: 3
},
{
  id: 13,
  address: '742 Pine Crest, Houston',
  stage: 'Due Diligence',
  daysInStage: 6
},
{
  id: 14,
  address: '38 Harbor View, Plano',
  stage: 'Screening',
  daysInStage: 1
}];


/* ---------- Rental units ---------- */
export const vacantUnits: Unit[] = [
{ id: 1, unit: '1204 Sunset Blvd', daysVacant: 12, lastMoveOut: 'Jun 26' },
{ id: 2, unit: '8821 North Ave #2', daysVacant: 5, lastMoveOut: 'Jul 3' },
{ id: 3, unit: '450 West St', daysVacant: 21, lastMoveOut: 'Jun 17' },
{ id: 4, unit: '17 Grove Ln #B', daysVacant: 3, lastMoveOut: 'Jul 5' }];


export const occupiedUnits: Unit[] = Array.from({ length: 32 }).map((_, i) => {
  const streets = [
  'Maple Ave',
  'Oak St',
  'Cedar Ln',
  'Birch Ct',
  'Pine Rd',
  'Elm Dr',
  'Willow Way',
  'Aspen Ter'];

  const tenants = [
  'J. Carter',
  'M. Flores',
  'R. Adeyemi',
  'S. Park',
  'T. Nguyen',
  'L. Rossi',
  'A. Khan',
  'D. Meyer'];

  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  return {
    id: i + 1,
    unit: `${100 + i * 3} ${streets[i % streets.length]}${i % 4 === 0 ? ' #' + (i % 3 + 1) : ''}`,
    tenant: tenants[i % tenants.length],
    leaseEnd: `${months[i % months.length]} ${2026 + i % 2}`
  };
});

export const rentReadyUnits: Unit[] = [
{ id: 1, unit: '1204 Sunset Blvd', readySince: 'Jul 6' },
{ id: 2, unit: '450 West St', readySince: 'Jul 8' }];