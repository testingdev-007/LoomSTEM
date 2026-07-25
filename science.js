// File version: 4
/* LoomSTEM Cells — Science
   See cells/maths.js for the shape every Cell follows.
   Lab Cells additionally carry a `palette` — extra draggable blocks
   specific to that experiment, since "add friction" means nothing in
   the chemistry Cell and "add drops of acid" means nothing in the
   falling-object one. */
window.LOOMSTEM_CELLS = window.LOOMSTEM_CELLS || [];
window.LOOMSTEM_CELLS.push(
  {
    id: 'fall',
    title: 'Falling object',
    subjects: ['science'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'KS2 Forces: gravity pulling unsupported objects down; KS3 Physics: speed = distance ÷ time',
    world: 'lab',
    labView: 'fall',
    palette: [
      {type:'action', label:'Add friction', code:'velocity = velocity * 0.98'},
      {type:'action', label:'Bounce off ground', code:'velocity = velocity * -0.6'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Run experiment"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>gravity</b> to <input type="number" value="2" step="0.5" data-k="v1"/>', code:v=>`set gravity = ${v.v1}`, vals:{v1:2}},
      {type:'variable', indent:1, label:'Set <b>velocity</b> to 0', code:'set velocity = 0'},
      {type:'variable', indent:1, label:'Set <b>position</b> to 0', code:'set position = 0'},
      {type:'loop', indent:1, label:'Repeat <input type="number" value="30" min="5" max="60" data-k="v2"/> ticks', code:v=>`repeat ${v.v2} times {`, vals:{v2:30}},
      {type:'action', indent:2, label:'velocity = velocity + gravity', code:'velocity = velocity + gravity'},
      {type:'action', indent:2, label:'position = position + velocity', code:'position = position + velocity'},
      {type:'condition', indent:2, label:'If position &gt;= <input type="number" value="230" min="50" max="230" data-k="v3"/>', code:v=>`if position >= ${v.v3} {`, vals:{v3:230}},
      {type:'action', indent:3, label:'Say "Landed!"', code:'say("Landed!")'},
      {type:'close', indent:2, label:'End if', code:'}'},
      {type:'close', indent:1, label:'End repeat', code:'}'}
    ]
  },
  {
    id: 'coaster',
    title: 'Rollercoaster',
    subjects: ['science', 'engineering'],
    keyStage: ['KS3'],
    curriculum: 'KS3 Physics: forces and motion, energy conservation (v = √(2·gravity·Δheight))',
    world: 'lab',
    labView: 'coaster',
    featured: true,
    palette: [
      {type:'action', label:'Add a track point', code:'trackPoint(30)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Launch"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>gravity</b> to <input type="number" value="9.8" step="0.1" data-k="v1"/>', code:v=>`set gravity = ${v.v1}`, vals:{v1:9.8}},
      {type:'action', indent:1, label:'Track point: height <input type="number" value="80" min="0" max="100" data-k="v2"/>m (start)', code:v=>`trackPoint(${v.v2})`, vals:{v2:80}},
      {type:'action', indent:1, label:'Track point: height <input type="number" value="10" min="0" max="100" data-k="v3"/>m (big drop!)', code:v=>`trackPoint(${v.v3})`, vals:{v3:10}},
      {type:'action', indent:1, label:'Track point: height <input type="number" value="55" min="0" max="100" data-k="v4"/>m', code:v=>`trackPoint(${v.v4})`, vals:{v4:55}},
      {type:'action', indent:1, label:'Track point: height <input type="number" value="20" min="0" max="100" data-k="v5"/>m', code:v=>`trackPoint(${v.v5})`, vals:{v5:20}},
      {type:'action', indent:1, label:'Track point: height <input type="number" value="45" min="0" max="100" data-k="v6"/>m (end)', code:v=>`trackPoint(${v.v6})`, vals:{v6:45}}
    ]
  },
  {
    id: 'chemistry',
    title: 'Chemistry: states & pH',
    subjects: ['science'],
    keyStage: ['KS3'],
    curriculum: 'KS3 Chemistry: particle model of states of matter; acids/alkalis; neutralisation; pH scale',
    world: 'lab',
    labView: 'chemistry',
    palette: [
      {type:'action', label:'Heat by 20°', code:'heat(20)'},
      {type:'action', label:'Cool by 20°', code:'cool(20)'},
      {type:'action', label:'Add 2 drops of acid', code:'addDrops("acid", 2)'},
      {type:'action', label:'Add 2 drops of alkali', code:'addDrops("alkali", 2)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Run reaction"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>temperature</b> to <input type="number" value="20" data-k="v1"/>', code:v=>`set temperature = ${v.v1}`, vals:{v1:20}},
      {type:'variable', indent:1, label:'Set <b>pH</b> to <input type="number" value="7" min="0" max="14" data-k="v2"/>', code:v=>`set pH = ${v.v2}`, vals:{v2:7}},
      {type:'action', indent:1, label:'Heat by <input type="number" value="60" data-k="v3"/>°', code:v=>`heat(${v.v3})`, vals:{v3:60}},
      {type:'action', indent:1, label:'Add <input type="number" value="4" data-k="v4"/> drops of "acid"', code:v=>`addDrops("acid", ${v.v4})`, vals:{v4:4}},
      {type:'action', indent:1, label:'Cool by <input type="number" value="90" data-k="v5"/>°', code:v=>`cool(${v.v5})`, vals:{v5:90}},
      {type:'action', indent:1, label:'Add <input type="number" value="6" data-k="v6"/> drops of "alkali"', code:v=>`addDrops("alkali", ${v.v6})`, vals:{v6:6}}
    ]
  },
  {
    id: 'reactivity',
    title: 'Metal + acid reactivity',
    subjects: ['science'],
    keyStage: ['KS3'],
    curriculum: 'KS3 Chemistry: reactions of acids with metals produce a salt plus hydrogen; the reactivity series ranks how vigorously different metals react',
    world: 'lab',
    labView: 'chemistry',
    featured: true,
    palette: [
      {type:'action', label:'Add potassium', code:'addMetal("potassium")'},
      {type:'action', label:'Add magnesium', code:'addMetal("magnesium")'},
      {type:'action', label:'Add zinc', code:'addMetal("zinc")'},
      {type:'action', label:'Add copper', code:'addMetal("copper")'},
      {type:'action', label:'Add gold', code:'addMetal("gold")'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Run reaction"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>temperature</b> to 20', code:'set temperature = 20'},
      {type:'variable', indent:1, label:'Set <b>pH</b> to 1 (a strong acid)', code:'set pH = 1'},
      {type:'action', indent:1, label:'Add potassium — predict this one first', code:'addMetal("potassium")'},
      {type:'action', indent:1, label:'Add copper', code:'addMetal("copper")'}
    ]
  },
  {
    id: 'solar',
    title: 'Solar system: real orbits',
    subjects: ['science', 'maths'],
    keyStage: ['KS2'],
    curriculum: 'KS2 Year 5 Earth & Space: describe the movement of Earth and other planets relative to the Sun; the eight planets in order from the Sun',
    world: 'lab',
    labView: 'solar',
    featured: true,
    palette: [
      {type:'action', label:'Simulate 1 more year', code:'orbit(365)'},
      {type:'action', label:'Simulate 100 years', code:'orbit(36500)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Let time pass"', code:'on start:'},
      {type:'action', indent:1, label:'Add Mercury', code:'addPlanet("mercury")'},
      {type:'action', indent:1, label:'Add Venus', code:'addPlanet("venus")'},
      {type:'action', indent:1, label:'Add Earth', code:'addPlanet("earth")'},
      {type:'action', indent:1, label:'Add Mars', code:'addPlanet("mars")'},
      {type:'action', indent:1, label:'Add Jupiter', code:'addPlanet("jupiter")'},
      {type:'action', indent:1, label:'Add Saturn', code:'addPlanet("saturn")'},
      {type:'action', indent:1, label:'Add Uranus', code:'addPlanet("uranus")'},
      {type:'action', indent:1, label:'Add Neptune', code:'addPlanet("neptune")'},
      {type:'action', indent:1, label:'Let <input type="number" value="3650" min="365" max="60190" data-k="v1"/> Earth-days pass', code:v=>`orbit(${v.v1})`, vals:{v1:3650}}
    ]
  },
  {
    id: 'pool',
    title: 'Pool: reflection off the rails',
    subjects: ['science', 'maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'KS3 Physics: reflection (angle of incidence = angle of reflection); KS2/KS3 Maths: angles and geometry',
    world: 'lab',
    labView: 'pool',
    featured: true,
    palette: [
      {type:'action', label:'Try a bank shot (40°)', code:'shoot(40)'},
      {type:'action', label:'Try a shot that misses (0°)', code:'shoot(0)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Take the shot"', code:'on start:'},
      {type:'action', indent:1, label:'Shoot at <input type="number" value="15" min="0" max="359" data-k="v1"/>°', code:v=>`shoot(${v.v1})`, vals:{v1:15}}
    ]
  }
);
