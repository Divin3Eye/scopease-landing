export interface DemoChange {
  id: string;
  n: string;
  label: string;
  amount: number;
  days: number;
  status: 'approved' | 'pending' | 'declined';
  when: string;
}

export interface DemoData {
  name: string;
  scope: number;
  changes: DemoChange[];
  pro: { monthly: number };
}

// Single source of truth for demo numbers (§84/§85).
// Content identical to the original app.js — do not edit copy here,
// edit the components instead.
export const demo: DemoData = {
  name: 'Northstar Coffee',
  scope: 2800,
  changes: [
    { id: 'change-01', n: '01', label: 'Additional copy page', amount: 180, days: 1, status: 'approved', when: 'AUG 29 · 2:15 PM' },
    { id: 'change-02', n: '02', label: 'Newsletter integration', amount: 220, days: 1, status: 'approved', when: 'SEP 01 · 11:02 AM' },
    { id: 'change-03', n: '03', label: 'Pricing calculator', amount: 480, days: 3, status: 'approved', when: 'SEP 02 · 4:47 PM' },
  ],
  pro: { monthly: 12 },
};

export const approvedTotal =
  demo.scope +
  demo.changes.filter((c) => c.status === 'approved').reduce((s, c) => s + c.amount, 0);
