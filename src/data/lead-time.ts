/** Lead-time check: copy, sample gantt rows (illustrative) and the mini-form options. */
export const leadTime = {
  pill: 'Free lead-time check',
  heading: 'Send your schedule.<br />We flag the <em>long-lead items.</em>',
  lede: 'Share a spec section, a takeoff or a schedule. Within one business day you get the items most likely to hold up your project, with current lead times and approved alternatives.',
  sample: {
    title: 'Sample result',
    tag: 'Ordered today',
    /** Share of the axis (today to +30 wks) where the on-site date falls: 18 / 30. */
    siteFraction: 0.6,
    axis: { from: 'Today', to: '+30 wks' },
    aria: 'Sample result: three products ordered today against an on-site date 18 weeks out. Curtain wall arrives 8 weeks late.',
    rows: [
      { name: 'Curtain wall', weeks: 26, status: 'late', note: '8 wks late' },
      { name: 'Metal panels', weeks: 16, status: 'tight', note: '2 wks spare' },
      { name: 'Access floor', weeks: 11, status: 'ok', note: '' },
    ],
    caption: 'Approved alternative found: 9 wks sooner.',
    totalWeeks: 30,
  },
  form: {
    heading: 'Tell us about the project',
    projectTypes: ['Data center', 'Healthcare facility', 'Commercial building', 'Mixed-use project', 'Other'],
    neededBy: ['Within 3 months', 'In 3 to 6 months', 'In 6 to 12 months', 'Later than 12 months'],
    defaultNeededBy: 'In 3 to 6 months',
    fileLabel: 'Attach spec or schedule',
    submit: 'Check my lead times',
    note: 'Reply within one business day. No obligation.',
    successKicker: 'Received',
    successTitle: 'Thanks. Your lead-time review is on its way.',
  },
};
