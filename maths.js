// File version: 3
/* LoomSTEM Cells — Maths
   Pure data. No interpreter logic lives here — edit freely without
   touching loomstem.html's core. Each Cell is a self-contained starter
   program for one LoomSTEM world.

   Shape:
     id         — unique key, also used as the Cell's identity in the URL
                  (?example=id for Art world, ?experiment=id for Lab world)
     title      — shown on the picker button and in any future catalogue view
     subjects   — array; a Cell can legitimately belong to more than one
     keyStage   — array of UK key stages this fits
     curriculum — one-line citation of what it's grounded in
     world      — which LoomSTEM world this Cell opens in ('art' | 'lab' | 'game' | 'story')
     featured   — optional; marks it with a star in the picker
     palette    — optional; extra draggable blocks specific to this Cell (Lab only)
     starter    — the block program itself, same shape used everywhere else
*/
window.LOOMSTEM_CELLS = window.LOOMSTEM_CELLS || [];
window.LOOMSTEM_CELLS.push(
  {
    id: 'polygon',
    title: 'Regular polygon (sides + colour rule)',
    subjects: ['maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'Angles at a point make one whole turn (360°); finding angles in regular polygons',
    world: 'art',
    starter: [
      {type:'event', indent:0, label:'When you press "Draw"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>size</b> to <input type="number" value="50" data-k="v1"/>', code:v=>`set size = ${v.v1}`, vals:{v1:50}},
      {type:'loop', indent:1, label:'Repeat <input type="number" value="4" min="1" max="12" data-k="v2"/> times', code:v=>`repeat ${v.v2} times {`, vals:{v2:4}},
      {type:'action', indent:2, label:'Move forward (size)', code:'forward(size)'},
      {type:'action', indent:2, label:'Turn right 90°', code:'turn(90)'},
      {type:'close', indent:1, label:'End repeat', code:'}'},
      {type:'condition', indent:1, label:'If size &gt; 100', code:'if size > 100 {'},
      {type:'action', indent:2, label:'Change color to teal', code:'setColor("teal")'},
      {type:'close', indent:1, label:'End if', code:'}'}
    ]
  },
  {
    id: 'square',
    title: 'Square',
    subjects: ['maths'],
    keyStage: ['KS1', 'KS2'],
    curriculum: 'Properties of shape — right angles',
    world: 'art',
    starter: [
      {type:'event', indent:0, label:'When you press "Draw"', code:'on start:'},
      {type:'loop', indent:1, label:'Repeat <input type="number" value="4" min="3" max="12" data-k="v1"/> times', code:v=>`repeat ${v.v1} times {`, vals:{v1:4}},
      {type:'action', indent:2, label:'Move forward 60', code:'forward(60)'},
      {type:'action', indent:2, label:'Turn right 90°', code:'turn(90)'},
      {type:'close', indent:1, label:'End repeat', code:'}'}
    ]
  },
  {
    id: 'triangle',
    title: 'Triangle',
    subjects: ['maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'Angles in triangles; exterior angle relationships',
    world: 'art',
    starter: [
      {type:'event', indent:0, label:'When you press "Draw"', code:'on start:'},
      {type:'loop', indent:1, label:'Repeat 3 times', code:'repeat 3 times {'},
      {type:'action', indent:2, label:'Move forward 80', code:'forward(80)'},
      {type:'action', indent:2, label:'Turn right 120° (360 ÷ 3)', code:'turn(120)'},
      {type:'close', indent:1, label:'End repeat', code:'}'}
    ]
  },
  {
    id: 'star',
    title: 'Five-pointed star',
    subjects: ['maths'],
    keyStage: ['KS3'],
    curriculum: 'Angle prediction beyond simple regular polygons',
    world: 'art',
    starter: [
      {type:'event', indent:0, label:'When you press "Draw"', code:'on start:'},
      {type:'loop', indent:1, label:'Repeat 5 times', code:'repeat 5 times {'},
      {type:'action', indent:2, label:'Move forward 100', code:'forward(100)'},
      {type:'action', indent:2, label:'Turn right 144° — predict this one first!', code:'turn(144)'},
      {type:'close', indent:1, label:'End repeat', code:'}'}
    ]
  },
  {
    id: 'spiral',
    title: 'Growing spiral',
    subjects: ['maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'Arithmetic sequences — a value that increases by a fixed amount each step',
    world: 'art',
    starter: [
      {type:'event', indent:0, label:'When you press "Draw"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>len</b> to <input type="number" value="4" data-k="v1"/>', code:v=>`set len = ${v.v1}`, vals:{v1:4}},
      {type:'loop', indent:1, label:'Repeat 40 times', code:'repeat 40 times {'},
      {type:'action', indent:2, label:'Move forward (len)', code:'forward(len)'},
      {type:'action', indent:2, label:'Turn right 91°', code:'turn(91)'},
      {type:'variable', indent:2, label:'len = len + 4', code:'len = len + 4'},
      {type:'close', indent:1, label:'End repeat', code:'}'}
    ]
  },
  {
    id: 'savings',
    title: 'Savings growth: compound interest',
    subjects: ['maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'KS2 percentages; KS3 Maths: compound percentage change and rates of change',
    world: 'lab',
    labView: 'savings',
    featured: true,
    palette: [
      {type:'action', label:'Try a higher rate (10%)', code:'set rate = 10'},
      {type:'action', label:'Save for longer (20 years)', code:'set years = 20'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Grow my savings"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>balance</b> to £<input type="number" value="100" min="1" max="1000" data-k="v1"/>', code:v=>`set balance = ${v.v1}`, vals:{v1:100}},
      {type:'variable', indent:1, label:'Set <b>rate</b> to <input type="number" value="5" min="0" max="20" data-k="v2"/>% each year', code:v=>`set rate = ${v.v2}`, vals:{v2:5}},
      {type:'variable', indent:1, label:'Save for <input type="number" value="10" min="1" max="30" data-k="v3"/> years', code:v=>`set years = ${v.v3}`, vals:{v3:10}},
      {type:'loop', indent:1, label:'Repeat (years) times', code:'repeat years times {'},
      {type:'variable', indent:2, label:'balance = balance + balance × rate ÷ 100', code:'balance = balance + balance * rate / 100'},
      {type:'action', indent:2, label:'Show this year\'s balance', code:'showYear(balance)'},
      {type:'close', indent:1, label:'End repeat', code:'}'}
    ]
  },
  {
    id: 'bowling',
    title: 'Ten-pin bowling: real scoring',
    subjects: ['maths', 'technology'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'KS2/KS3 Maths: addition, sequences of dependent calculations; KS3 Computing: algorithms with lookahead/dependency',
    world: 'lab',
    labView: 'bowling',
    featured: true,
    palette: [
      {type:'action', label:'Roll a gutter ball (0)', code:'roll(0)'},
      {type:'action', label:'Try for a strike', code:'roll(10)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Bowl"', code:'on start:'},
      {type:'action', indent:1, label:'roll(10) — a strike', code:'roll(10)'},
      {type:'action', indent:1, label:'roll(7)', code:'roll(7)'},
      {type:'action', indent:1, label:'roll(2) — open frame', code:'roll(2)'},
      {type:'action', indent:1, label:'roll(6)', code:'roll(6)'},
      {type:'action', indent:1, label:'roll(4) — a spare', code:'roll(4)'},
      {type:'action', indent:1, label:'roll(10) — another strike', code:'roll(10)'},
      {type:'action', indent:1, label:'roll(3)', code:'roll(3)'},
      {type:'action', indent:1, label:'roll(3) — open frame', code:'roll(3)'}
    ]
  }
);
