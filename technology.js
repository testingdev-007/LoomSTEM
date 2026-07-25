// File version: 3
/* LoomSTEM Cells — Technology
   See cells/maths.js for the shape every Cell follows. */
window.LOOMSTEM_CELLS = window.LOOMSTEM_CELLS || [];
window.LOOMSTEM_CELLS.push(
  {
    id: 'function',
    title: 'Reusable shape (a real function)',
    subjects: ['technology', 'maths'],
    keyStage: ['KS2', 'KS3'],
    curriculum: 'KS2 Computing: sequence, selection, repetition; designing modular, reusable code',
    world: 'art',
    featured: true,
    starter: [
      {type:'define', indent:0, label:'Define <b>drawSquare</b>(size)', code:'define drawSquare(size) {'},
      {type:'loop', indent:1, label:'Repeat 4 times', code:'repeat 4 times {'},
      {type:'action', indent:2, label:'Move forward (size)', code:'forward(size)'},
      {type:'action', indent:2, label:'Turn right 90°', code:'turn(90)'},
      {type:'close', indent:1, label:'End repeat', code:'}'},
      {type:'close', indent:0, label:'End define', code:'}'},
      {type:'event', indent:0, label:'When you press "Draw"', code:'on start:'},
      {type:'action', indent:1, label:'drawSquare(40)', code:'drawSquare(40)'},
      {type:'action', indent:1, label:'drawSquare(80)', code:'drawSquare(80)'}
    ]
  },
  {
    id: 'logic',
    title: 'Logic gates: AND / OR / NOT',
    subjects: ['technology'],
    keyStage: ['KS3'],
    curriculum: 'KS3 Computing: simple Boolean logic (AND, OR, NOT) and its uses in circuits and programming',
    world: 'lab',
    labView: 'logic',
    featured: true,
    palette: [
      {type:'action', label:'Both sensors off', code:'set doorOpen = 0'},
      {type:'action', label:'Both sensors on', code:'set motionDetected = 1'}
    ],
    starter: [
      {type:'event', indent:0, label:'When you press "Run gates"', code:'on start:'},
      {type:'variable', indent:1, label:'Set <b>doorOpen</b> to <input type="number" value="1" min="0" max="1" data-k="v1"/>', code:v=>`set doorOpen = ${v.v1}`, vals:{v1:1}},
      {type:'variable', indent:1, label:'Set <b>motionDetected</b> to <input type="number" value="0" min="0" max="1" data-k="v2"/>', code:v=>`set motionDetected = ${v.v2}`, vals:{v2:0}},
      {type:'variable', indent:1, label:'bothTrue = doorOpen and motionDetected', code:'set bothTrue = doorOpen and motionDetected'},
      {type:'variable', indent:1, label:'eitherTrue = doorOpen or motionDetected', code:'set eitherTrue = doorOpen or motionDetected'},
      {type:'variable', indent:1, label:'doorClosed = not doorOpen', code:'set doorClosed = not doorOpen'},
      {type:'action', indent:1, label:'showGates(bothTrue, eitherTrue, doorClosed)', code:'showGates(bothTrue, eitherTrue, doorClosed)'}
    ]
  },
  {
    id: 'search',
    title: 'Binary search: guess my number',
    subjects: ['technology', 'maths'],
    keyStage: ['KS3'],
    curriculum: 'KS3 Computing: understand and compare the efficiency of searching algorithms (linear vs binary search)',
    world: 'lab',
    labView: 'search',
    featured: true,
    palette: [
      {type:'action', label:'Try a bigger range (1-1000)', code:'pickNumber(1000)'}
    ],
    starter: [
      {type:'define', indent:0, label:'Define <b>binarySearch</b>(max)', code:'define binarySearch(max) {'},
      {type:'variable', indent:1, label:'Set <b>low</b> to 1', code:'set low = 1'},
      {type:'variable', indent:1, label:'Set <b>high</b> to (max)', code:'set high = max'},
      {type:'loop', indent:1, label:'Repeat 10 times', code:'repeat 10 times {'},
      {type:'variable', indent:2, label:'mid = (low + high) / 2', code:'set mid = (low + high) / 2'},
      {type:'variable', indent:2, label:'result = checkGuess(mid)', code:'set result = checkGuess(mid)'},
      {type:'condition', indent:2, label:'If result == 0 (correct!)', code:'if result == 0 {'},
      {type:'define', indent:3, label:'Return mid', code:'return mid'},
      {type:'close', indent:2, label:'End if', code:'}'},
      {type:'condition', indent:2, label:'If result == 1 (too low)', code:'if result == 1 {'},
      {type:'variable', indent:3, label:'low = mid + 1', code:'low = mid + 1'},
      {type:'close', indent:2, label:'End if', code:'}'},
      {type:'condition', indent:2, label:'If result == -1 (too high)', code:'if result == -1 {'},
      {type:'variable', indent:3, label:'high = mid - 1', code:'high = mid - 1'},
      {type:'close', indent:2, label:'End if', code:'}'},
      {type:'close', indent:1, label:'End repeat', code:'}'},
      {type:'close', indent:0, label:'End define', code:'}'},
      {type:'event', indent:0, label:'When you press "Search"', code:'on start:'},
      {type:'action', indent:1, label:'pickNumber(100)', code:'pickNumber(100)'},
      {type:'action', indent:1, label:'binarySearch(100)', code:'binarySearch(100)'}
    ]
  }
);
