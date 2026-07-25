// File version: 4
/* LoomSTEM Cells — Engineering
   See cells/maths.js for the shape every Cell follows.
*/
window.LOOMSTEM_CELLS = window.LOOMSTEM_CELLS || [];
window.LOOMSTEM_CELLS.push(
  {
    id: 'gears',
    title: 'Gear ratio',
    subjects: ['engineering', 'maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'KS2 D&T: mechanical systems — gears, pulleys, cams, levers; KS2/KS3 Maths: ratio and proportion',
    world: 'lab',
    labView: 'gears',
    featured: true,
    palette: [
      {type:'action', label:'Try equal gears (10, 10)', code:'setGears(10, 10)'},
      {type:'action', label:'Try a big jump (6, 30)', code:'setGears(6, 30)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Spin"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>speed</b> to <input type="number" value="20" min="1" max="60" data-k="v1"/>', code:v=>`set speed = ${v.v1}`, vals:{v1:20}},
      {type:'action', indent:1, label:'Set gears: <input type="number" value="8" min="3" max="24" data-k="v2"/> teeth &amp; <input type="number" value="24" min="3" max="24" data-k="v3"/> teeth', code:v=>`setGears(${v.v2}, ${v.v3})`, vals:{v2:8, v3:24}},
      {type:'action', indent:1, label:'Spin gear A at (speed)', code:'spin(speed)'}
    ]
  },
  {
    id: 'circuit',
    title: 'Circuit brightness',
    subjects: ['engineering', 'science'],
    keyStage: ['KS2'],
    curriculum: 'KS2 Year 6 Electricity: associate the brightness of a lamp with the number and voltage of cells used in the circuit',
    world: 'lab',
    labView: 'circuit',
    palette: [
      {type:'action', label:'Try 6 cells (probably too many!)', code:'buildCircuit(6, 1.5)'},
      {type:'action', label:'Try just 1 cell', code:'buildCircuit(1, 1.5)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Build circuit"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>cells</b> to <input type="number" value="2" min="1" max="8" data-k="v1"/>', code:v=>`set cells = ${v.v1}`, vals:{v1:2}},
      {type:'variable', indent:1, label:'Set <b>volts</b> to <input type="number" value="1.5" step="0.5" data-k="v2"/> per cell', code:v=>`set volts = ${v.v2}`, vals:{v2:1.5}},
      {type:'action', indent:1, label:'Build circuit with (cells) cells at (volts) each', code:'buildCircuit(cells, volts)'}
    ]
  },
  {
    id: 'tower',
    title: 'Tower load test',
    subjects: ['engineering', 'maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'KS2/KS3 D&T: exploring how structures can be made stronger, stiffer and more stable; testing designs against constraints',
    world: 'lab',
    labView: 'tower',
    featured: true,
    palette: [
      {type:'action', label:'Add one block', code:'addBlock()'},
      {type:'action', label:'Try a narrow base (2)', code:'buildTower(2)'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Build tower"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>width</b> to <input type="number" value="3" min="1" max="6" data-k="v1"/>', code:v=>`set width = ${v.v1}`, vals:{v1:3}},
      {type:'action', indent:1, label:'Build tower with base (width)', code:'buildTower(width)'},
      {type:'loop', indent:1, label:'Repeat <input type="number" value="8" min="1" max="20" data-k="v2"/> times', code:v=>`repeat ${v.v2} times {`, vals:{v2:8}},
      {type:'action', indent:2, label:'Add one block', code:'addBlock()'},
      {type:'close', indent:1, label:'End repeat', code:'}'}
    ]
  }
);


