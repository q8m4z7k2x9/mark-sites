export default {
  id: 'ao',
  name: 'Assembling Objects',
  abbr: 'AO',
  color: '#9db4c0',
  blurb: 'Jigsaw and line-connecting puzzles. There are no facts to memorize; the test measures how fast you see shapes.',
  tips: [
    'Rotation is allowed, reflection is not. Cross out any choice that looks like a mirror image.',
    'Every piece is used. A choice that leaves a piece out, adds a tab or overlaps pieces is wrong.',
    'For jigsaw items, find the most unusual feature first: a single notch, a sharp point or a double curve.',
    'For line-connecting items, ignore how far the points moved. Check which points are joined to which.',
    'Start at end points and corners. They have fewer possible connections, so they eliminate choices fast.',
    'Compare the four choices with each other. The place where they differ tells you what to check.',
    'Keep about one minute per item. If you are stuck, mark it and return when the easy items are done.',
    'Practice rotated shapes every day. Speed here comes from pattern spotting, not from thinking longer.'
  ],
  cards: [
    {
      q: 'In Assembling Objects, may you turn a piece over to make it fit the answer?',
      a: 'No. A piece may be rotated in the plane, but it may not be flipped or mirrored.',
      choices: [
        'Yes, as long as every other piece is flipped too.',
        'No. A piece may be rotated in the plane, but it may not be flipped or mirrored.',
        'Yes, but only on the paper version of the test.',
        'No. A piece may not be moved at all; it must keep its drawn direction.',
      ],
      why: 'The test uses rotation only. The wrong choices often show a piece that fits after a flip, which makes them traps for anyone who turns the page in their head.',
      tip: 'Rotation is fair, reflection is not. Before you test any fit, check for a mirrored piece and drop that choice.'
    },
    {
      q: 'When the pieces are combined, how many of them must you use? May pieces overlap?',
      a: 'All the pieces must be used. They join edge to edge with no gaps and no overlap.',
      choices: [
        'Use any three pieces. They may overlap if the outline looks right.',
        'Use all the pieces, and they may overlap where they join.',
        'Use all the pieces, but small gaps are allowed at the corners.',
        'All the pieces must be used. They join edge to edge with no gaps and no overlap.',
      ],
      why: 'The finished shape must match the original outline exactly. A choice that hides a piece or doubles one changes that outline.',
      tip: 'Count the pieces first, then the outline. A choice with the right outline but the wrong piece count is still wrong.'
    },
    {
      q: 'On a jigsaw item, what should you study before you look at the answer choices?',
      a: 'The outline of the finished shape and its odd features: notches, tabs, points and curves.',
      choices: [
        'The outline of the finished shape and its odd features: notches, tabs, points and curves.',
        'The number of pieces and the color of each piece.',
        'The largest piece only, then go straight to the answer choices.',
        'The straight edges only, because curves are easy to see.',
      ],
      why: 'Odd features appear in fewer pieces, so they survive fewer transformations and are easier to track. The smooth, ordinary edges tell you the least.',
      tip: 'Hunt the weird bit. One sharp point or one deep notch usually decides the whole item.'
    },
    {
      q: 'In a line-connecting item, what must the correct answer show?',
      a: 'The same points joined as in the original. The lines may stretch or bend, but each line must link the same pair of points.',
      choices: [
        'The same line lengths and angles as the original, with the same points joined.',
        'The same overall shape as the original, even if the connections change.',
        'The same points joined as in the original. The lines may stretch or bend, but each line must link the same pair of points.',
        'The same number of lines, joined in any order that looks tidy.',
      ],
      why: 'The points move to new places between the original and the answers. Only the pattern of connections is fixed.',
      tip: 'Ignore the shape the lines make. Follow the connections, point by point.'
    },
    {
      q: 'Four choices look almost the same. What is the fastest way to pick one?',
      a: 'Find a single feature that the original has and only one choice has, then check that feature.',
      choices: [
        'Pick the choice that looks most like the original drawing.',
        'Find a single feature that the original has and only one choice has, then check that feature.',
        'Compare all four choices on every edge before you decide.',
        'Choose the choice with the fewest sharp corners.',
      ],
      why: 'Comparing choices narrows the work. You do not need to judge every detail, only the detail where the choices differ.',
      tip: 'Let the choices tell you what to check. The differences between them are the test.'
    },
    {
      q: 'A choice has the right outline, but one curved edge bends the opposite way. What does that mean?',
      a: 'The piece is mirrored, so the choice is wrong.',
      choices: [
        'The piece is only rotated, so the choice is correct.',
        'The edge is drawn badly, but the choice may still be correct.',
        'The curve is too small, so the piece must be scaled up.',
        'The piece is mirrored, so the choice is wrong.',
      ],
      why: 'A flip reverses the direction of every curve and the clockwise order of every corner. A mirrored piece can look correct at a glance.',
      tip: 'Check curve direction and corner order. Mirrors keep lengths but reverse the turn.'
    },
    {
      q: 'In a line-connecting item the points move to new places. What may change, and what must stay the same?',
      a: 'The line lengths and angles change. Which points are joined must stay the same.',
      choices: [
        'The line lengths and angles change. Which points are joined must stay the same.',
        'The connections change. The line lengths and angles must stay the same.',
        'Nothing changes. The drawing is only moved across the page.',
        'The line lengths stay the same, but the connections may change.',
      ],
      why: 'Moving a point changes its distance to the other points, so the drawing looks different. The connection list is the part that never changes.',
      tip: 'Say the connections out loud as a list: one to three, three to four, four to two. Then match the list, not the picture.'
    },
    {
      q: 'Where is the best place to start on a line-connecting item?',
      a: 'At an end point with only one line, or a point where three lines meet.',
      choices: [
        'In the middle of the drawing, where the most lines overlap.',
        'At the point that sits closest to the center of the page.',
        'At an end point with only one line, or a point where three lines meet.',
        'Anywhere. Every point is equally useful to check.',
      ],
      why: 'A point with an unusual number of connections appears in few choices. Checking it removes most wrong answers at once.',
      tip: 'Count the lines at each point. A point with one line or three lines is a fast filter.'
    },
    {
      q: 'Why is it useful to compare the answer choices with each other, not only with the original?',
      a: 'The differences between the choices show which feature decides the item.',
      choices: [
        'The choices are always the same, so comparing them wastes time.',
        'The differences between the choices show which feature decides the item.',
        'The choices show which pieces were left out of the original.',
        'The choices are ranked, so the neatest one is the answer.',
      ],
      why: 'If three choices join the same two points and one does not, the odd choice is either the trap or the answer. Either way, that connection is the key.',
      tip: 'Find the one connection or edge that is not shared by all four choices. Test only that.'
    },
    {
      q: 'A piece shaped like the letter L is rotated 90 degrees clockwise. Which features must stay the same?',
      a: 'The length of both arms and the 90-degree corner. Only the direction the arms point changes.',
      choices: [
        'The direction the arms point and the length of the arms both change.',
        'The 90-degree corner becomes a 45-degree corner after the turn.',
        'The long arm grows to twice its length after the turn.',
        'The length of both arms and the 90-degree corner. Only the direction the arms point changes.',
      ],
      why: 'Rotation turns every point around a center without changing any distance or angle. A flip would reverse the corner.',
      tip: 'Rotation keeps every length and angle. Check lengths first, then direction.'
    },
    {
      q: 'One choice fits the main outline, but its shape has an extra tab. Should you pick it?',
      a: 'No. The finished shape must match the original outline exactly, with no added parts.',
      choices: [
        'Yes. A small extra tab is allowed if the main outline fits.',
        'Yes, but only if the tab is hidden behind another piece.',
        'No. The finished shape must match the original outline exactly, with no added parts.',
        'No. The choice must also use one piece fewer than the original.',
      ],
      why: 'Every piece and every edge comes from the original drawing. An extra tab means a piece was used twice or the wrong piece was chosen.',
      tip: 'Compare the outer edge all the way around, not just the middle. Traps often hide a small bump.'
    },
    {
      q: 'You are halfway through the items with half your time left. What should you do?',
      a: 'Keep going at about one minute per item and move on when an item stalls.',
      choices: [
        'Slow down and spend two minutes on each of the items that are left.',
        'Skip the rest of the items and check the ones you have finished.',
        'Keep going at about one minute per item and move on when an item stalls.',
        'Guess on every remaining item to save time for the last one.',
      ],
      why: 'The items are worth the same. A slow item costs you the chance to answer two easy ones, so a fast, steady pace scores higher.',
      tip: 'One minute per item. Mark a hard one, finish the easy ones, then come back.'
    },
    {
      q: 'How can you spot a mirrored shape quickly, without checking every edge?',
      a: 'Follow the corners in clockwise order. On a mirrored shape that order is reversed.',
      choices: [
        'Follow the corners in clockwise order. On a mirrored shape that order is reversed.',
        'Count the corners. A mirrored shape always has one fewer.',
        'Measure the longest edge. A mirrored shape has a shorter one.',
        'Look for sharp corners. A mirrored shape has none.',
      ],
      why: 'A reflection reverses handedness. A corner that ran clockwise now runs counterclockwise, even though every length still looks right.',
      tip: 'Pick three corners and walk clockwise. If the sequence is backwards, the shape is flipped.'
    },
    {
      q: 'What is the best way to prepare for this subtest?',
      a: 'Practice rotating shapes in your head every day, and time yourself on sample items.',
      choices: [
        'Memorize the answer patterns from one practice test the night before.',
        'Read the rules of rotation once, then trust your first guess.',
        'Practice drawing the pieces perfectly, with no clock running.',
        'Practice rotating shapes in your head every day, and time yourself on sample items.',
      ],
      why: 'This subtest has no facts to memorize. Speed comes from repeated pattern spotting, and a timer teaches you when to move on.',
      tip: 'Ten minutes a day beats one long session. Practice with a clock so the real test feels slow.'
    }
  ]
};
