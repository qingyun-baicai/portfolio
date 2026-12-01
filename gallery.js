const gallery = [
  {
    "id": "pendant",
    "name": "Pendant Light",
    "src": "assets/gallery/0.jpg",
    "width": 1286,
    "height": 1800
  },
  {
    "id": "terminal",
    "name": "China · Tianshan Airport",
    "src": "assets/gallery/1.jpg",
    "width": 1024,
    "height": 640
  },
  {
    "id": "ink",
    "name": "Landscape Painting",
    "src": "assets/gallery/mountain-fan.jpg",
    "width": 2881,
    "height": 4032
  },
  {
    "id": "glass",
    "name": "From Waste to Rebirth",
    "src": "assets/gallery/3.jpg",
    "width": 960,
    "height": 1440
  },
  {
    "id": "garden",
    "name": "Aviary Garden",
    "src": "assets/gallery/4.png",
    "width": 1704,
    "height": 1054
  },
  {
    "id": "classroom",
    "name": "Shanghai Jing’an Library",
    "src": "assets/gallery/5.jpg",
    "width": 2200,
    "height": 1228
  },
  {
    "id": "threshold",
    "name": "The Corrective Measures",
    "src": "assets/gallery/6.jpg",
    "width": 1920,
    "height": 1080
  },
  {
    "id": "courtyard",
    "name": "Courtyard",
    "src": "assets/gallery/meditation-puzzle.jpg",
    "width": 1920,
    "height": 1080
  },
  {
    "id": "growing-room",
    "name": "Growing Room",
    "src": "assets/gallery/8.png",
    "width": 1920,
    "height": 1080
  },
  {
    "id": "kunming",
    "name": "China · Kunming Airport",
    "src": "assets/gallery/9.png",
    "width": 2200,
    "height": 1100
  },
  {
    "id": "reading",
    "name": "Reading Landscape",
    "src": "assets/gallery/10.jpg",
    "width": 2200,
    "height": 1238
  },
  {id:'milk', name:'Milk Archive', src:'assets/gallery/milk-archive.jpg', width:480, height:645}
];
const cases={
  milk:['Milk Archive',0,'Milk Archive imagines the UAL Art Shop’s Millbank location as a fictional archive of British milk packaging. Drawn by hand from historical references, bottles, jugs and cartons from different eras sit side by side in a repeating wallpaper pattern.'],
  threshold:['The Corrective Measures',6,'Drawing on in-depth research into the symptoms of obsessive-compulsive disorder (OCD), this spatial intervention translates patterns of compulsive behaviour into four design categories. By interacting with the space, visitors can explore the internal logic of OCD and how it shapes the behaviours they see.'],
  pendant:['Three in One',4,'At Yogarise Peckham, our five-person team explored ways to bring greenery and ambient light into the studio. I developed the ceramic planter’s form and uses, and contributed to material tests, drawings and client interviews.'],
  garden:['Bird Forest',4,'At Ladywell Fields in London, this proposal uses a raised path, bird refuges and observation points to let visitors encounter urban wildlife while leaving room for nesting and foraging.'],
  courtyard:['Meditation Puzzle',4,'Movable platform modules fit together in different configurations to create spaces for meditation.'],
  reading:['Secret Garden',5,'On Exhibition Road, a sloping planted roof shelters an accessible public toilet and gives passers-by a place to sit.'],
  'growing-room':['Urban Habitat',5,'Two Victorian houses in Peckham become shared homes linked by a community greenhouse. Residents and neighbours grow, cook and compost food together.'],
  ink:['Landscape Painting',0,'These works come from years of studying Chinese landscape painting, from tall mountain scrolls to small landscapes painted on fans.']
};
function projectTitle(item) {
  return (chinese && chineseTitles[item.id]) || cases[item.id]?.[0] || item.name;
}
function imageDescription(item) {
  const descriptions = {
    terminal: 'A plane climbs above Tianshan Airport against the mountain skyline',
    kunming: 'Interior rendering of Kunming Airport with branching golden columns',
    ink: 'Ink landscape painted on a round fan with a bamboo handle',
    glass: 'Translucent suspended forms above a draped surface',
    classroom: 'Reading room with tables and seating at Shanghai Jing’an Library',
    threshold: 'Architectural view from The Corrective Measures'
  };
  return descriptions[item.id] || item.name;
}
const workOrder = [0, 1, 9, 2, 3, 4, 5, 6, 7, 8, 10, 11];
