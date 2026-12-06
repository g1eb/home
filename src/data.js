// All site content lives here. Edit this file to update the page.

export const profile = {
  name: 'Gleb Satyukov',
  handle: 'g1eb',
  tagline: 'Developer and educator. I build full-stack software and teach computer science.',
  bio: "Twelve years of building web applications, data visualizations and research software, most recently at USC's Information Sciences Institute. Five years of teaching programming and databases at Chapman, USC and UCLA.",
  email: 'mail@g1eb.com',
  github: 'https://github.com/g1eb',
  scholar: 'https://scholar.google.com/citations?user=bM_vetkAAAAJ',
}

// Newest first. `demo` is the live URL; leave it null until the project is on
// GitHub Pages and the card will link to the repository instead. `demoLabel`
// replaces the words "Live demo" on the card, e.g. for a store listing.
// `image` is optional: put a screenshot of the live demo in /public/previews
// (960px wide is plenty) and set e.g. image: './previews/wikitown.jpg'. Until
// then the card shows the drawn thumbnail named in `thumb`.
export const projects = [
  {
    title: 'WikiTown',
    year: 2026,
    description: 'Wikipedia as a small illustrated town of hexagonal tiles. Each building opens a reading list of related articles.',
    tags: ['React', 'Vite', 'GSAP'],
    thumb: 'town',
    image: './previews/wikitown.jpg',
    demo: 'https://g1eb.github.io/WikiTown/',
    repo: 'https://github.com/g1eb/WikiTown',
  },
  {
    title: 'Psych.cat',
    year: 2026,
    description: 'Psychology and mental health, explained with cats.',
    tags: ['Web'],
    thumb: 'cat',
    demo: 'https://psych.cat',
    repo: null,
  },
  {
    title: 'React datetime inputs',
    year: 2017,
    description: 'React components for picking a date and a time without a calendar popup.',
    tags: ['React'],
    thumb: 'datetime',
    demo: null,
    repo: 'https://github.com/g1eb/react-datetime-inputs',
  },
  {
    title: 'React text animation',
    year: 2017,
    description: 'A React component that floats text across the screen, letter by letter.',
    tags: ['React'],
    thumb: 'text',
    demo: null,
    repo: 'https://github.com/g1eb/react-text-animation',
  },
  {
    title: 'Angular scroll events',
    year: 2017,
    description: 'Angular directives that run your code when the user scrolls up or down over an element.',
    tags: ['Angular'],
    thumb: 'scroll',
    demo: null,
    repo: 'https://github.com/g1eb/angular-scroll-events',
  },
  {
    title: 'React calendar heatmap',
    year: 2017,
    description: 'A d3.js calendar heatmap for React with year, month, week and day views.',
    tags: ['React', 'd3.js'],
    thumb: 'heatmap',
    demo: null,
    repo: 'https://github.com/g1eb/reactjs-calendar-heatmap',
  },
  {
    title: 'RAM-z',
    year: 2017,
    description: 'An early prototype.',
    tags: ['Prototype'],
    thumb: 'ram',
    demo: null,
    repo: 'https://github.com/g1eb/ramz-prototype',
  },
  {
    title: 'Samples',
    year: 2017,
    description: 'An electronic sample sequencer and controller that runs in the browser.',
    tags: ['JavaScript', 'Audio'],
    thumb: 'sequencer',
    demo: 'https://g1eb.github.io/samples/',
    repo: 'https://github.com/g1eb/samples',
  },
  {
    title: 'Angular 2 calendar heatmap',
    year: 2017,
    description: 'The calendar heatmap rebuilt as a component for Angular 2 and later.',
    tags: ['Angular', 'd3.js'],
    thumb: 'heatmap3',
    demo: null,
    repo: 'https://github.com/g1eb/angular2-calendar-heatmap',
  },
  {
    title: 'Calendar heatmap',
    year: 2016,
    description: 'The calendar heatmap in plain JavaScript and d3.js, with no framework needed.',
    tags: ['JavaScript', 'd3.js'],
    thumb: 'heatmap4',
    demo: null,
    repo: 'https://github.com/g1eb/calendar-heatmap',
  },
  {
    title: 'Wordcloud',
    year: 2016,
    description: 'Turn any text into a word cloud.',
    tags: ['JavaScript', 'd3.js'],
    thumb: 'cloud',
    demo: null,
    repo: 'https://github.com/g1eb/wordcloud',
  },
  {
    title: 'Notes',
    year: 2016,
    description: 'A minimal notes app. It ran g1eb.com before this site did.',
    tags: ['JavaScript'],
    thumb: 'notes',
    demo: null,
    repo: 'https://github.com/g1eb/notes',
  },
  {
    title: 'Angular text animation',
    year: 2016,
    description: 'The original floating text animation, as an Angular directive.',
    tags: ['Angular'],
    thumb: 'text2',
    demo: null,
    repo: 'https://github.com/g1eb/angular-text-animation',
  },
  {
    title: 'g1b-tab',
    year: 2016,
    description: 'A Chrome extension that swaps the default new tab page for a better looking one.',
    tags: ['Chrome extension'],
    thumb: 'tab',
    demo: 'https://chromewebstore.google.com/detail/g1b/nnddcgoiijlgjmeeodhhbebcjlmgdnnh',
    demoLabel: 'Chrome Web Store',
    repo: 'https://github.com/g1eb/g1b-tab',
  },
  {
    title: 'Angular datetime inputs',
    year: 2016,
    description: 'Angular directives for date and time input fields.',
    tags: ['Angular'],
    thumb: 'datetime2',
    demo: null,
    repo: 'https://github.com/g1eb/angular-datetime-inputs',
  },
  {
    title: 'Angular datetime range',
    year: 2016,
    description: 'An Angular directive for choosing a start and end date and time.',
    tags: ['Angular'],
    thumb: 'range',
    demo: null,
    repo: 'https://github.com/g1eb/angular-datetime-range',
  },
  {
    title: 'Angular calendar heatmap',
    year: 2016,
    description: 'The first calendar heatmap: an Angular directive built on d3.js.',
    tags: ['Angular', 'd3.js'],
    thumb: 'heatmap2',
    demo: null,
    repo: 'https://github.com/g1eb/angular-calendar-heatmap',
  },
  {
    title: 'NewTab++',
    year: 2015,
    description: 'A Chrome extension with a minimal new tab page: a quiet gateway to the rest of the web.',
    tags: ['Chrome extension'],
    thumb: 'tab2',
    demo: 'https://chromewebstore.google.com/detail/newtab++/kjmkkbgkkcobcmepmdljdfdfanmmhjjp',
    demoLabel: 'Chrome Web Store',
    repo: 'https://github.com/g1eb/NewTab',
  },
]

export const teaching = [
  {
    school: 'Chapman University',
    when: 'Fall 2026',
    courses: ['CPSC 231 Computer Science II', 'CPSC 408 Database Management'],
    note: 'Object-oriented programming in Java, and databases from ER modeling to SQL. Students ship a semester-long project as Docker images.',
  },
  {
    school: 'UCLA, Institute of the Environment and Sustainability',
    when: '2025',
    courses: ['ENVIRON 175 Programming with Big Environmental Datasets'],
    note: 'Statistics and data wrangling in R for more than 100 undergraduates, most of them new to programming.',
  },
  {
    school: 'USC Viterbi School of Engineering',
    when: '2022 to 2024',
    courses: ['DSCI 510 Principles of Programming for Data Science'],
    note: 'Python, web crawling and data engineering for more than 80 graduate students each semester, three years running.',
  },
  {
    school: 'VU Amsterdam',
    when: '2012',
    courses: ['Introduction to Programming in Python'],
    note: 'Teaching assistant: lab sessions and assignments.',
  },
]

// Each title links to the paper's page on Google Scholar. The id is the last
// part of that page's address (citation_for_view=<user>:<id>).
const scholarPage = (id) =>
  `https://scholar.google.com/citations?view_op=view_citation&hl=en&user=bM_vetkAAAAJ&citation_for_view=bM_vetkAAAAJ:${id}`

export const publications = [
  { title: 'Operational Collective Intelligence of Humans and Machines', venue: 'arXiv', year: 2024, url: scholarPage('zYLM7Y9cAGgC') },
  { title: 'Hybrid Forecasting of Geopolitical Events', venue: 'AI Magazine', year: 2023, url: scholarPage('IjCSPb-OGe4C') },
  { title: 'User-Friendly Comparison of Similarity Algorithms on Wikidata', venue: 'CEUR-WS', year: 2021, url: scholarPage('UeHWp8X0CEIC') },
  { title: 'SAGE: A Hybrid Geopolitical Event Forecasting System', venue: 'IJCAI', year: 2019, url: scholarPage('qjMakFHDy7sC') },
  { title: 'Topical Generalization for Presentation of User Profiles', venue: 'arXiv', year: 2016, url: scholarPage('9yKSN-GCB0IC') },
  { title: 'Topical Generalization of Expertise Profiles: Toward a Usable Up-To-Date Profile Page', venue: 'SWJ', year: 2016, url: scholarPage('2osOgNQ5qMEC') },
  { title: 'Discovering and Visualising Stories in News', venue: 'LREC', year: 2014, url: scholarPage('u5HHmVD_uO8C') },
]
