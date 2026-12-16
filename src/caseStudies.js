// Design & development case studies.
//
// Each entry renders at #case-study/<slug> and is listed under Selected Projects.
// Images go in /case-studies/<slug>/ at the repo root and are referenced by filename.
//
// Shape:
// {
//   slug, title, year, summary,
//   meta:     [{ label, value }]            — the at-a-glance facts row
//   sections: [{ heading, body: [paragraph, …], list?: [item, …], image?: { file, caption }, mockup?: key }]
//   mockup keys map to interactive components in CaseStudy.jsx (e.g. 'contract-risk').
// }
//
// Suggested sections: The problem → The original build → Challenges → Improvements → Outcome → Reflections.
// Use whichever fit; order is up to you.

export const caseStudies = [
  {
    // Placeholder name: the real tool name stays out until it's cleared for the portfolio.
    slug: 'contract-risk',
    title: 'Project Codename',
    year: '2024–present',
    summary: 'An internal Booz Allen tool for analyzing contract risk, built to bring contracting data into one place. I was the lead developer.',
    meta: [
      { label: 'Role', value: 'Lead developer' },
      { label: 'Organization', value: 'Booz Allen Hamilton' },
      { label: 'Timeline', value: 'December 2024 – present' },
      { label: 'Stack', value: 'React, Vite, Microsoft Dataverse' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Contracting data lived everywhere. Reporting slides were built in different places by different people, and PowerPoint decks were emailed back and forth to keep everyone up to date.',
          'With no single source of truth, it was hard to know which version was current or where to find a given number.',
          'TODO — Who felt this most, and what did it cost them (time, missed risks, rework)?',
        ],
      },
      {
        heading: 'How I set out to solve it',
        body: [
          'I started in December 2024 with one goal: put all of the contracting data in one place, so risk could be seen and acted on instead of reassembled every reporting cycle.',
          'TODO — Your approach: who you talked to, what you decided to build first, and why.',
        ],
      },
      {
        heading: 'The original build',
        body: [
          'We built it as a React app on Vite, with Microsoft Dataverse as the backend.',
          'TODO — What did the first version look like and let people do?',
        ],
      },
      {
        heading: 'The main screens',
        body: [
          'A rebuild of the main screens with invented data. Every contract, ID, agency and number below is fake; the real tool and its data are internal.',
          'TODO — Walk through how people moved from the portfolio view to a single contract.',
        ],
        mockup: 'contract-risk',
      },
      {
        heading: 'Challenges',
        body: ['TODO — What got in the way: data quality, access, adoption, constraints?'],
      },
      {
        heading: 'Improvements',
        body: ['TODO — What changed after real use, and why?'],
      },
      {
        heading: 'Outcome',
        body: ['TODO — Who uses it now and what difference it makes. Numbers help if you can share them.'],
      },
      {
        heading: 'Reflections',
        body: ['TODO — What you learned and what you would do differently.'],
      },
    ],
  },
]
