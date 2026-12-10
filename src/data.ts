// All CV content lives here so the site is easy to update.

export const profile = {
  name: 'David Tobar',
  role: 'MSc student in Physics · Astrophysics',
  affiliation: 'Universidad Técnica Federico Santa María',
  location: 'Santiago, Chile',
  email: 'david.tobar@usm.cl',
  tagline: 'How dark matter halos spin, merge and align inside the cosmic web.',
  bio: [
    'I study large-scale structure and the evolution of galaxies and dark matter halos, with a focus on bridging cosmological simulations and real observations.',
    'My MSc thesis follows how the spins of dark matter halos align with the filaments and walls of the cosmic web across cosmic time, using N-body simulations and tidal torque theory.',
  ],
  interests: ['Large-scale structure', 'Dark matter halos', 'Cosmic web', 'Tidal torque theory', 'N-body simulations', 'Galaxy evolution'],
}

export const publications = [
  {
    year: 2026,
    title: 'The evolution of the spin alignments of dark matter halos in the cosmic web',
    authors: ['David Tobar', 'Rory Smith', 'Antonio D. Montero-Dorta', 'Katarina Kraljic', 'Pablo López'],
    venue: 'Astronomy & Astrophysics',
    details: 'Vol. 714, A470, pp. 1–13',
    url: 'https://ui.adsabs.harvard.edu/search/q=author%3A%22Tobar%2C%20David%22',
  },
]

export type Talk = {
  title: string
  event: string
  place: string
  date: string
  kind: 'Oral' | 'Poster' | 'Attendee'
}

export const talks: Talk[] = [
  {
    title: 'Disruptive Dynamical Events in Dark Matter Halos within Cosmic Filaments',
    event: 'XXI SOCHIAS Annual Meeting',
    place: 'UTFSM, Valparaíso, Chile',
    date: 'Oct 2026',
    kind: 'Oral',
  },
  {
    title: 'The Evolution of the Spin Alignments of Dark Matter Halos in the Cosmic Web',
    event: 'Student Colloquium — Universidad de Chile',
    place: 'Santiago, Chile',
    date: 'Apr 2026',
    kind: 'Oral',
  },
  {
    title: 'The Evolution of the Spin Alignments of Dark Matter Halos in the Cosmic Web',
    event: 'From Decoupling to Galaxies and the Large-Scale Structure — Celebrating the Career of Diego García Lambas',
    place: 'IATE, Córdoba, Argentina',
    date: 'Dec 2025',
    kind: 'Poster',
  },
  {
    title: 'The Evolution of the Spin Alignments of Dark Matter Halos in the Cosmic Web',
    event: 'IV Workshop on the Halo–Galaxy Connection',
    place: 'IATE, Córdoba, Argentina',
    date: 'Dec 2025',
    kind: 'Oral',
  },
  {
    title: 'The Evolution of the Spin Alignments of Dark Matter Halos in the Cosmic Web',
    event: 'XX SOCHIAS Annual Meeting',
    place: 'Universidad Austral, Puerto Montt, Chile',
    date: 'Oct 2025',
    kind: 'Oral',
  },
  {
    title: 'Escuela de Física Teórica USS 2025',
    event: 'Universidad San Sebastián',
    place: 'Valdivia, Chile',
    date: 'Jan 2025',
    kind: 'Attendee',
  },
  {
    title: 'Cosmofisix Workshop',
    event: 'Organized by CECFA',
    place: 'Universidad Austral, Valdivia, Chile',
    date: 'Nov 2023',
    kind: 'Attendee',
  },
]

export const education = [
  {
    degree: 'MSc in Physics',
    school: 'Universidad Técnica Federico Santa María',
    period: '2024 — present',
    thesis: 'The Evolution of the Spin Alignments of Dark Matter Halos in the Cosmic Web',
    supervisors: 'Antonio Montero-Dorta & Rory Smith',
    collaborators: 'Katarina Kraljic (Strasbourg) · Pablo López (IATE, Córdoba)',
    topics: ['Large-scale structure formation', 'Dark matter halo evolution', 'Tidal torque theory', 'N-body simulations'],
  },
  {
    degree: 'BSc in Astrophysics',
    school: 'Universidad Técnica Federico Santa María',
    period: '2020 — 2024',
    thesis: 'Evolutionary and morphological analysis of satellite galaxies in IllustrisTNG',
    supervisors: 'Antonio Montero-Dorta',
    topics: ['Hubble sequence', 'Stripping mechanisms in galaxies', 'Data management in IllustrisTNG'],
  },
]

export const teaching = [
  { course: 'Astrophysics', topic: 'Hands-on course on an advanced project', period: '2025' },
  { course: 'Cosmology', topic: 'Introduction to general relativity and cosmology', period: '2024' },
  { course: 'General Physics III', topic: 'Waves, thermodynamics and fluids', period: '2023 — 2024' },
  { course: 'Circumstellar Media', topic: 'Introduction to stellar evolution', period: '2023' },
  { course: 'General Physics IV', topic: 'Introductory quantum mechanics', period: '2022' },
  { course: 'General Physics II', topic: 'Introductory electromagnetism', period: '2021 — 2025' },
]

export const skills = [
  { group: 'Programming', items: ['Python', 'MATLAB', 'SQL'] },
  { group: 'Simulations', items: ['RAMSES', 'MUSIC', '1DREAM', 'Amiga Halo Finder', 'IllustrisTNG'] },
  { group: 'Astronomy tools', items: ['MAGPHYS', 'IRAF', 'SPLAT-VO', 'TOPCAT', 'SAOImage DS9'] },
  { group: 'Languages', items: ['Spanish (native)', 'English (B1)'] },
]
