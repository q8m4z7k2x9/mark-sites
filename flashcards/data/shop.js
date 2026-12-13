export default {
  id: 'si',
  name: 'Shop Information',
  abbr: 'SI',
  color: '#d9a066',
  blurb: 'Hand tools, power tools, measuring and materials. Each item names a job, and you pick the tool or material made for it.',
  tips: [
    'Tool questions name a job. Pick the tool made for that job and that material: fine teeth for metal, coarse teeth for wood.',
    'Learn the teeth rule: more teeth per inch cuts smoother and slower, fewer teeth cuts faster and rougher.',
    'Match the fastener to the drive: slotted, Phillips, hex and Torx each need their own bit.',
    'For safety questions, pick the answer that removes the danger first, such as unplugging the tool or clamping the work.',
    'Hardwood comes from broad leaf trees, softwood from conifers. Plywood is thin layers glued in crossed grain.',
    'Read the whole answer. A choice that is true but does not answer the question is a trap.'
  ],
  cards: [
    {
      q: 'Which ratcheting tool turns a bolt with a square drive and a socket?',
      a: 'A socket wrench.',
      choices: ['A socket wrench.', 'A pipe wrench.', 'A torque wrench.', 'A hex key.'],
      why: 'A socket fits over a bolt head or nut, and the ratchet handle turns it in tight spaces.',
      tip: 'Socket wrench for bolt heads and close spaces; open end or box wrench in the open.'
    },
    {
      q: 'What is the difference between a Phillips and a flathead screwdriver?',
      a: 'The Phillips has a cross shaped tip; the flathead has one flat blade.',
      choices: [
        'The Phillips has a square tip; the flathead has a star tip.',
        'The Phillips has a cross shaped tip; the flathead has one flat blade.',
        'The Phillips turns nuts; the flathead turns bolts.',
        'The Phillips has six points; the flathead has four.',
      ],
      why: 'The Phillips tip centers itself and slips out instead of stripping the screw. The flathead fits a single straight slot.',
      tip: 'Phillips is a plus sign; flathead is one flat line.'
    },
    {
      q: 'What is a circular saw used for, and what safety step comes first?',
      a: 'Cutting wood and other flat stock; check the guard and wear eye protection first.',
      choices: [
        'Cutting metal pipe; unplug the saw and change the blade first.',
        'Sanding a flat surface; wear gloves and start the saw slowly.',
        'Cutting wood and other flat stock; check the guard and wear eye protection first.',
        'Drilling large holes; clamp the work and add cutting oil first.',
      ],
      why: 'The spinning blade cuts fast and throws chips. The guard covers the blade when it is not cutting, and glasses protect the eyes.',
      tip: 'Power tool questions: the safest answer is the first correct step, not the fastest one.'
    },
    {
      q: 'What does a caliper measure?',
      a: 'Inside, outside and depth dimensions.',
      choices: [
        'Only outside diameters.',
        'Only the angle of a cut.',
        'Only the depth of a hole.',
        'Inside, outside and depth dimensions.',
      ],
      why: 'The jaws measure outside and inside widths, and the sliding rod measures depth. A micrometer is used for finer, more precise work.',
      tip: 'Caliper gives several measurements in one tool. Micrometer gives very small, precise ones.'
    },
    {
      q: 'How is a bolt different from a screw, and what holds a bolt on?',
      a: 'A bolt needs a nut, usually with a washer; a screw threads into the material itself.',
      choices: [
        'A bolt threads into the material itself; a screw needs a nut.',
        'A bolt needs a nut, usually with a washer; a screw threads into the material itself.',
        'A bolt holds with glue; a screw holds with a pin.',
        'A bolt is always larger than a screw and needs no nut.',
      ],
      why: 'A bolt passes through a hole and is held by a nut. A screw cuts or forms its own thread in wood or metal.',
      tip: 'Bolt plus nut. Screw alone. A washer spreads the load.'
    },
    {
      q: 'Name three basic shop safety rules.',
      a: 'Wear safety glasses, tie back loose clothing, and unplug tools before you change parts.',
      choices: [
        'Wear safety glasses, tie back loose clothing, and unplug tools before you change parts.',
        'Work fast, keep one hand free, and leave the guard off for a clear view.',
        'Wear gloves near a spinning blade, keep the shop warm, and change parts while the tool runs.',
        'Keep the floor clear, wear open shoes, and use the largest tool you have.',
      ],
      why: 'Eye protection stops flying chips, loose clothing can catch in a spinning tool, and unplugging removes any chance of a surprise start.',
      tip: 'Safety answers protect the eyes, the hands and the power source.'
    },
    {
      q: 'Which hammer drives and pulls nails, and which hammer shapes metal?',
      a: 'The claw hammer drives and pulls nails; the ball peen hammer shapes metal.',
      choices: [
        'The claw hammer shapes metal; the ball peen hammer drives and pulls nails.',
        'The claw hammer cuts wood; the ball peen hammer bends pipe.',
        'The claw hammer drives and pulls nails; the ball peen hammer shapes metal.',
        'The claw hammer splits logs; the ball peen hammer pulls nails.',
      ],
      why: 'The claw hammer has a flat face for driving and a split claw for pulling. The ball peen has a rounded face for striking metal without dents.',
      tip: 'Claw for nails and wood. Ball peen for metal work.'
    },
    {
      q: 'What is a wood chisel used for, and what must it never cut?',
      a: 'It cuts and shaves wood; it must never be used on metal.',
      choices: [
        'It cuts and shaves metal; it must never be used on wood.',
        'It tightens bolts; it must never turn a nut.',
        'It cuts brick; it must never shave wood.',
        'It cuts and shaves wood; it must never be used on metal.',
      ],
      why: 'The chisel has a sharp, flat blade that slices wood along the grain or across it. A metal cut would chip and dull the edge.',
      tip: 'Chisels are for wood only. Keep both hands behind the cutting edge.'
    },
    {
      q: 'What does a file do, and on which stroke does it cut?',
      a: 'It smooths or shapes metal; it cuts on the forward stroke.',
      choices: [
        'It cuts wood; it cuts on the return stroke.',
        'It smooths or shapes metal; it cuts on the forward stroke.',
        'It polishes paint; it cuts in both directions.',
        'It drills holes; it cuts only when turned clockwise.',
      ],
      why: 'The file has many small, hard teeth that shave a little material with each push. Dragging it back dulls the teeth and loads them with chips.',
      tip: 'Push to cut, lift on the return. Clean the file with a card file brush.'
    },
    {
      q: 'Which saw cuts metal, and why does it use fine teeth?',
      a: 'A hacksaw. Fine teeth cut thin metal without snagging or tearing it.',
      choices: [
        'A hacksaw. Fine teeth cut thin metal without snagging or tearing it.',
        'A crosscut saw. Coarse teeth clear wood chips fast.',
        'A rip saw. Large teeth lift long shavings along the grain.',
        'A coping saw. A wide blade keeps the cut straight.',
      ],
      why: 'A hacksaw blade has many small teeth per inch, so each tooth takes a light bite. That keeps the blade from catching on thin wall pipe and sheet metal.',
      tip: 'Hacksaw for metal, handsaw for wood. Fine teeth mean a smooth, slow cut.'
    },
    {
      q: 'How does the number of teeth per inch change a saw cut?',
      a: 'More teeth per inch give a smoother, slower cut; fewer teeth give a faster, rougher cut.',
      choices: [
        'More teeth per inch give a faster, rougher cut; fewer teeth give a smoother cut.',
        'The teeth count changes only the width of the saw plate, not the cut.',
        'More teeth per inch give a smoother, slower cut; fewer teeth give a faster, rougher cut.',
        'More teeth per inch cut metal, and fewer teeth cut only plastic.',
      ],
      why: 'Each tooth removes a small amount of material. Many small teeth leave a clean edge, while few large teeth clear waste fast and leave a rough edge.',
      tip: 'Smooth and slow, or fast and rough. Crosscut saws have more teeth than rip saws.'
    },
    {
      q: 'Which drill bit do you use for wood, metal and concrete?',
      a: 'A twist bit for wood and metal, a spade bit for large holes in wood, and a masonry bit for concrete or brick.',
      choices: [
        'A masonry bit for wood and metal, a twist bit for concrete, and a spade bit for tile.',
        'A spade bit for metal, a twist bit for concrete, and a masonry bit for wood.',
        'One all purpose bit cuts wood, metal, concrete and brick with the same tip.',
        'A twist bit for wood and metal, a spade bit for large holes in wood, and a masonry bit for concrete or brick.',
      ],
      why: 'Each bit has a tip made for its material. A masonry bit has a carbide tip that grinds hard, brittle concrete instead of cutting it.',
      tip: 'Match the bit to the material. A wood bit in concrete burns out fast.'
    },
    {
      q: 'What does a try square do, and what does a level do?',
      a: 'The try square checks a square 90 degree corner; the level checks that a surface is horizontal (level) or vertical (plumb).',
      choices: [
        'The try square checks that a surface is level; the level checks a 90 degree corner.',
        'The try square checks a square 90 degree corner; the level checks that a surface is horizontal (level) or vertical (plumb).',
        'The try square measures lengths; the level measures angles.',
        'The try square finds the center of a board; the level finds the grain direction.',
      ],
      why: 'The square compares two edges against a fixed right angle. The level uses a bubble in a liquid tube to show when the surface is level or plumb.',
      tip: 'Square checks corners. Level checks horizontal or straight up (plumb).'
    },
    {
      q: 'How is hardwood different from softwood, and what is plywood?',
      a: 'Hardwood comes from broad leaf trees and softwood from conifers; plywood is thin layers of wood glued in crossed grain.',
      choices: [
        'Hardwood comes from conifers and softwood from broad leaf trees; plywood is one solid slab.',
        'Hardwood is any wood that is heavy; softwood is any wood that is light; plywood is sawdust pressed into a board.',
        'Hardwood comes from broad leaf trees and softwood from conifers; plywood is thin layers of wood glued in crossed grain.',
        'Hardwood is pine and fir; softwood is oak and maple; plywood is a plastic sheet.',
      ],
      why: 'Oak and maple are hardwoods, pine and fir are softwoods. Crossing the grain in plywood makes the sheet strong in both directions.',
      tip: 'Leaves mean hardwood, needles mean softwood. Crossed layers make plywood strong and stable.'
    }
  ]
};
