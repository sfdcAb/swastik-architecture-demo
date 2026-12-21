import { asset } from '../asset'

export const INSTAGRAM_STUDIO = 'https://www.instagram.com/swastikarchitecture/'
export const INSTAGRAM_PRINCIPAL = 'https://www.instagram.com/p_avitar_/'

export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Interiors'
  | 'Turnkey Construction'

export type Project = {
  id: string
  index: string
  title: string
  subtitle: string
  year: string
  typology: string
  categories: ProjectCategory[]
  cover: string
  gallery: { src: string; alt: string }[]
  summary: string
  concept: string
  specs: { label: string; value: string }[]
  palette: { name: string; hex: string }[]
}

export const philosophy = [
  'Transforming spaces. Elevating everyday living.',
  'Designed with vision. Built with precision.',
  'Where warmth meets sophistication.',
  'From foundations to reinforcement, every detail matters — even the ones you’ll never see.',
  'We could see it even when it was covered in dust. Now you can too.',
] as const

export const filters: Array<'All' | ProjectCategory> = [
  'All',
  'Residential',
  'Commercial',
  'Interiors',
  'Turnkey Construction',
]

export const projects: Project[] = [
  {
    id: 'mittal',
    index: '01',
    title: "Mittal's Residence",
    subtitle: 'Modern Contemporary',
    year: '2025',
    typology: 'Residential · 2,500 sq. ft.',
    categories: ['Residential', 'Interiors', 'Turnkey Construction'],
    cover: asset('images/mittal.jpg'),
    gallery: [
      { src: asset('images/mittal.jpg'), alt: "Mittal's Residence, completed 2025" },
      { src: asset('images/hero-facade.jpg'), alt: 'Stone cladding, timber screens, and planted balconies' },
      { src: asset('images/plan.jpg'), alt: 'Residential floor plan published by the studio' },
      { src: asset('images/living.jpg'), alt: 'Finished living room with marble and warm neutrals' },
    ],
    summary:
      'A 2,500 sq. ft. residence with modern contemporary design. The family of four asked for an interior that reflects the temporal values of the home.',
    concept:
      'Warm neutral tones, seamless wood and stone detailing, and a facade of stacked stone, timber screens, and planted balconies. Architecture, interior, and construction were delivered together.',
    specs: [
      { label: 'Status', value: 'Completed 2025' },
      { label: 'Area', value: '2,500 sq. ft.' },
      { label: 'Programme', value: 'Family residence' },
      { label: 'Scope', value: 'Architecture · Interior · Construction' },
    ],
    palette: [
      { name: 'Warm stone', hex: '#8d8478' },
      { name: 'Timber', hex: '#8a5a32' },
      { name: 'Ivory plaster', hex: '#e8dfd2' },
      { name: 'Charcoal rail', hex: '#2a2926' },
    ],
  },
  {
    id: 'sphinx',
    index: '02',
    title: 'Goyal’s Banquet — “The Sphinx”',
    subtitle: 'Contemporary Classical',
    year: '2025',
    typology: 'Commercial · Hospitality',
    categories: ['Commercial', 'Interiors', 'Turnkey Construction'],
    cover: asset('images/goyal.jpg'),
    gallery: [
      { src: asset('images/sphinx.jpg'), alt: 'Goyal’s Banquet “The Sphinx” dining hall' },
      { src: asset('images/goyal.jpg'), alt: 'Goyal’s Banquet lounge with coffered ceiling and floral arches' },
    ],
    summary:
      'A small yet elegant banquet hall, kept within a careful budget and still luxurious. Neutral earth tones carry highlights of gold, blue, and onion.',
    concept:
      'Hues of gold and blue, with earthy backdrops, give the room its Indian character. The entry corridor is adorned with mirrors and mouldings. Classical proportion meets contemporary hospitality.',
    specs: [
      { label: 'Banquet post', value: 'Completed 2025' },
      { label: 'Sphinx cover', value: 'Reads completed 2026' },
      { label: 'Programme', value: 'Banquet hall' },
      { label: 'Scope', value: 'Architecture · Interior · Construction' },
    ],
    palette: [
      { name: 'Onion', hex: '#c4a0a8' },
      { name: 'Gold', hex: '#c4a574' },
      { name: 'Ink blue', hex: '#1d2a44' },
      { name: 'Ivory', hex: '#efe6d8' },
    ],
  },
  {
    id: 'suite',
    index: '03',
    title: 'The Quiet Luxury Suite',
    subtitle: 'Bespoke master bedroom',
    year: 'Studio',
    typology: 'Interiors · Residential',
    categories: ['Interiors', 'Residential'],
    cover: asset('images/suite.jpg'),
    gallery: [
      { src: asset('images/suite.jpg'), alt: 'Master bedroom with fluted timber and a cove of light' },
      { src: asset('images/niche.jpg'), alt: 'Illuminated timber niches beside a stone panel' },
      { src: asset('images/living.jpg'), alt: 'Living room with bookmatched marble and cove lighting' },
    ],
    summary:
      'A master suite of fluted timber, a softly lit arched headboard wall, and quiet bedding in warm neutrals.',
    concept:
      'Where warmth meets sophistication. Vertical timber grain, a continuous cove of light, and tailored millwork keep the room calm without becoming spare.',
    specs: [
      { label: 'Focus', value: 'Master bedroom' },
      { label: 'Millwork', value: 'Fluted timber panelling' },
      { label: 'Light', value: 'Cove and linear wall light' },
      { label: 'Scope', value: 'Interior architecture' },
    ],
    palette: [
      { name: 'Warm oak', hex: '#b08962' },
      { name: 'Linen', hex: '#e7ddd0' },
      { name: 'Olive', hex: '#6d7358' },
      { name: 'Cove glow', hex: '#f0d7a8' },
    ],
  },
  {
    id: 'villa',
    index: '04',
    title: 'Dusk Villa Elevation',
    subtitle: 'Contemporary residence',
    year: 'Studio',
    typology: 'Residential · Architecture',
    categories: ['Residential', 'Turnkey Construction'],
    cover: asset('images/villa.jpg'),
    gallery: [
      { src: asset('images/villa.jpg'), alt: 'Villa elevation with cantilever, timber soffit, and glass rail' },
      { src: asset('images/villa-entry.jpg'), alt: 'Villa entry with black steel frame and timber soffit' },
      { src: asset('images/plan-site.jpg'), alt: 'Site plan with decks and landscape published by the studio' },
    ],
    summary:
      'A contemporary elevation of deep cantilevers, illuminated timber soffits, and large glazed openings set in warm stone.',
    concept:
      'The massing steps back as it rises. Timber soffits hold the light at dusk, and the entry canopy repeats the same black steel and timber language.',
    specs: [
      { label: 'Focus', value: 'Elevation and entry' },
      { label: 'Elements', value: 'Cantilever · timber soffit · glazing' },
      { label: 'Cladding', value: 'Warm stone' },
      { label: 'Scope', value: 'Architecture' },
    ],
    palette: [
      { name: 'Travertine', hex: '#cbb79a' },
      { name: 'Timber soffit', hex: '#a56a38' },
      { name: 'Graphite', hex: '#3a3d40' },
      { name: 'Dusk sky', hex: '#7f9fbe' },
    ],
  },
  {
    id: 'site-stories',
    index: '05',
    title: 'Site Stories: From Dust to Detail',
    subtitle: 'Turnkey construction',
    year: 'Process',
    typology: 'Turnkey Construction',
    categories: ['Turnkey Construction', 'Interiors'],
    cover: asset('images/after.jpg'),
    gallery: [
      { src: asset('images/site-before.jpg'), alt: 'Reinforcement stage on a construction site' },
      { src: asset('images/after.jpg'), alt: 'Finished interior published by the studio' },
      { src: asset('images/living.jpg'), alt: 'Completed living room with marble wall' },
      { src: asset('images/plan.jpg'), alt: 'Planning drawing published by the studio' },
    ],
    summary:
      'We could see it even when it was covered in dust. Now you can too. The studio’s work runs from foundations and reinforcement through to the finished room.',
    concept:
      'From foundations to reinforcement, every detail matters — even the ones you’ll never see. The finished interior is the studio’s published work. The site frame shows the reinforcement stage that precedes it.',
    specs: [
      { label: 'Start', value: 'Foundations and reinforcement' },
      { label: 'Middle', value: 'Structure, services, and finishes' },
      { label: 'End', value: 'Turnkey handover' },
      { label: 'Scope', value: 'Turnkey construction' },
    ],
    palette: [
      { name: 'Site grey', hex: '#6d6a64' },
      { name: 'Walnut', hex: '#7a4e2d' },
      { name: 'Plaster', hex: '#efe8dc' },
      { name: 'Cove light', hex: '#f3e0b8' },
    ],
  },
]

export const services = [
  {
    index: '01',
    title: 'Architecture',
    copy: '2D and 3D planning for residences, commercial rooms, and renovations — drawn so the built work can follow the idea.',
  },
  {
    index: '02',
    title: 'Interiors',
    copy: 'Bespoke finishes, millwork, lighting, and material palettes. Warmth held together with quieter, more precise detailing.',
  },
  {
    index: '03',
    title: 'Turnkey Construction',
    copy: 'Structural foundations and reinforcement through to handover. One studio carries the work from the first drawing to the finished room.',
  },
] as const

export const processSteps = [
  {
    index: '01',
    title: 'Listen',
    copy: 'The brief starts with how the rooms will be lived in — a family residence, a banquet hall, a quieter suite.',
  },
  {
    index: '02',
    title: 'Draw',
    copy: '2D and 3D planning set the plan, the elevation, and the interior before anything is covered on site.',
  },
  {
    index: '03',
    title: 'Build',
    copy: 'Foundations, reinforcement, and structure come first. The details that will never be seen are still drawn and checked.',
  },
  {
    index: '04',
    title: 'Hand over',
    copy: 'Bespoke finishes, lighting, and the last millwork joint. The room is ready to be lived in.',
  },
] as const

export const materials = [
  {
    id: 'marble',
    name: 'Marble',
    note: 'Bookmatched stone, used as a quiet focal wall in the studio’s published living interiors.',
    image: asset('images/material-marble.jpg'),
    swatch: '#d9d6d1',
  },
  {
    id: 'timber',
    name: 'Timber',
    note: 'Fluted panelling, soffits, and millwork. Warm grain against plaster and stone.',
    image: asset('images/material-wood.jpg'),
    swatch: '#8a5a32',
  },
  {
    id: 'travertine',
    name: 'Travertine',
    note: 'Porous warm stone for cladding and floors, close in tone to the studio’s elevations.',
    image: asset('images/material-travertine.jpg'),
    swatch: '#cbb79a',
  },
  {
    id: 'brass',
    name: 'Brass',
    note: 'A restrained metal accent — hardware, light, and the thin line that finishes a room.',
    image: asset('images/material-brass.jpg'),
    swatch: '#c8ad7f',
  },
] as const
