// Array order sets the order of both views. Fields: ID, title, Work image filename, optional Creative Space image filename.
const projects = [
  ['growing-room','Growing Room','spatial.jpg'],
  ['pendant','Pendant Light','objects.jpg'],
  ['ink','Mountain Study','paper.svg'],
  ['terminal','Terminal at Dusk','practice.png'],
  ['canopy','Canopy Study','canopy.jpg'],
  ['glow','Amber Light','glow.jpg'],
  ['planting','Planting Detail','planting.jpg'],
  ['facade','Facade Rhythm','facade.jpg'],
  ['threshold','Threshold','threshold.jpg'],
  ['shade','Glass Shade','shade.jpg']
].map(([id,name,file,hero=file]) => ({id,name,cover:'assets/'+file,hero:'assets/'+hero}));
