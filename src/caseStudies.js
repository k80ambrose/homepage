// Design & development case studies.
//
// Each entry renders at #case-study/<slug> and is listed under Selected Projects.
// Images go in /case-studies/<slug>/ at the repo root and are referenced by filename.
//
// Shape:
// {
//   slug, title, year, summary,
//   meta:     [{ label, value }]            — the at-a-glance facts row
//   sections: [{ heading, body: [paragraph, …], list?: [item, …], image?: { file, caption } }]
// }
//
// Suggested sections: The problem → The original build → Challenges → Improvements → Outcome → Reflections.
// Use whichever fit; order is up to you.

export const caseStudies = [
  {
    slug: 'gds-prime',
    title: 'GDS PRIME',
    year: '2025',
    summary: 'An internal Booz Allen tool that brings contracting data into one place. I was the lead developer.',
    meta: [
      { label: 'Role', value: 'Lead developer' },
      { label: 'Organization', value: 'Booz Allen Hamilton' },
      { label: 'Started', value: 'January 2025' },
      { label: 'Stack', value: 'React, Vite, Microsoft Dataverse' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Contracting data lived everywhere. Reporting slides were built in different places by different people, and PowerPoint decks were emailed back and forth to keep everyone up to date.',
          'With no single source of truth, it was hard to know which version was current or where to find a given number.',
        ],
      },
      {
        heading: 'The original build',
        body: [
          'We started in January 2025 with one goal: put all of the contracting data in one place.',
          'We built it as a React app on Vite, with Microsoft Dataverse as the backend.',
          'TODO — What did the first version look like and let people do?',
        ],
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
