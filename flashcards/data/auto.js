export default {
  id: 'ai',
  name: 'Auto Information',
  abbr: 'AI',
  color: '#f0a6ca',
  blurb: 'How a car works: engine, cooling, fuel, brakes and tires. The test uses the real names of parts, so learn what each one does.',
  tips: [
    'Think of the engine in four steps: air in, air squeezed, fuel burned, gas out.',
    'Do not mix up the crankshaft (spins the engine) and the camshaft (opens the valves).',
    'Many correct answers name the part that controls or protects something: a thermostat controls heat, a filter cleans.',
    'Learn the systems as loops: cooling, lubrication, charging and braking all move something around a circle.',
    'For safety questions, pick the answer that removes the danger first, such as setting the parking brake or wearing eye protection.',
    'Read the whole answer. A choice that is true but does not answer the question is a trap.'
  ],
  cards: [
    {
      q: 'What is the order of the four strokes in a four stroke engine?',
      a: 'Intake, compression, power, exhaust.',
      choices: [
        'Compression, intake, power, exhaust.',
        'Intake, compression, power, exhaust.',
        'Intake, power, compression, exhaust.',
        'Power, intake, compression, exhaust.'
      ],
      why: 'The piston moves down on intake, up on compression, is pushed down by burning fuel on power, and pushes out burned gas on exhaust.',
      tip: 'Suck, squeeze, bang, blow.'
    },
    {
      q: 'What does the piston do?',
      a: 'It slides in the cylinder and passes force to the crankshaft.',
      choices: [
        'It opens and closes the valves in the cylinder head.',
        'It turns the engine motion into rotation at the transmission.',
        'It slides in the cylinder and passes force to the crankshaft.',
        'It sprays fuel into the cylinder and mixes it with air.'
      ],
      why: 'The piston squeezes the fuel and air mix and is pushed down by the burning gas. The connecting rod carries that force to the crankshaft.',
      tip: 'The piston goes straight up and down. The crankshaft turns that motion into rotation.'
    },
    {
      q: 'What is the difference between the crankshaft and the camshaft?',
      a: "The crankshaft turns the engine's up and down motion into rotation; the camshaft opens and closes the valves.",
      choices: [
        "The crankshaft turns the engine's up and down motion into rotation; the camshaft opens and closes the valves.",
        "The crankshaft opens and closes the valves; the camshaft turns the engine's up and down motion into rotation.",
        'The crankshaft pumps coolant around the block; the camshaft drives the oil pump.',
        'The crankshaft sprays fuel into the cylinder; the camshaft sets the spark timing.'
      ],
      why: 'The crankshaft is driven by the pistons and sends power to the transmission. The camshaft turns at half crankshaft speed and its lobes push the valves open.',
      tip: 'Crank means turning. Cam means bumps that push the valves.'
    },
    {
      q: 'What starts the burning of fuel in a gasoline engine?',
      a: 'The spark plug.',
      choices: [
        'The fuel injector.',
        'The spark plug.',
        'The glow plug.',
        'The starter motor.'
      ],
      why: 'The spark plug fires at the end of compression and ignites the fuel and air mix. A diesel engine uses the heat of compression instead.',
      tip: 'Gasoline needs a spark; diesel ignites from pressure alone.'
    },
    {
      q: 'Name the main parts of an engine cooling system.',
      a: 'Radiator, water pump, thermostat, hoses and coolant.',
      choices: [
        'Radiator, oil pump, spark plugs, hoses and coolant.',
        'Radiator, water pump, alternator, hoses and coolant.',
        'Radiator, water pump, thermostat, hoses and coolant.',
        'Condenser, water pump, thermostat, hoses and refrigerant.'
      ],
      why: 'The water pump moves coolant through the engine, where it picks up heat, and then through the radiator, where air carries the heat away.',
      tip: 'Coolant travels in a loop: engine, pump, radiator, back to engine.'
    },
    {
      q: 'What does the thermostat do?',
      a: 'It controls coolant flow to keep the engine at the right temperature.',
      choices: [
        'It controls coolant flow to keep the engine at the right temperature.',
        'It switches the cooling fan on and off as the engine heats up.',
        'It holds pressure in the cooling system so the coolant boils later.',
        'It measures the outside air temperature for the computer.'
      ],
      why: 'When the engine is cold the thermostat stays closed so the engine warms up fast. It opens when the engine is hot and sends coolant to the radiator.',
      tip: 'A thermostat is a temperature valve, not a switch for the cooling fan.'
    },
    {
      q: 'What are the jobs of motor oil?',
      a: 'It reduces friction, carries heat away and brings dirt to the filter.',
      choices: [
        'It seals the piston rings, quietens the valves and raises fuel pressure.',
        'It cleans the spark plugs, cools the battery and lubricates the starter motor.',
        'It reduces friction, adds heat to the engine and keeps dirt in the oil pan.',
        'It reduces friction, carries heat away and brings dirt to the filter.'
      ],
      why: 'Oil forms a film between moving parts, moves heat away from them, and holds debris that the oil filter traps.',
      tip: 'Check the oil with the dipstick when the engine is off and the car is on level ground.'
    },
    {
      q: 'What does the alternator do?',
      a: 'It charges the battery and powers electrical parts while the engine runs.',
      choices: [
        'It stores power for starting and for times when the engine is off.',
        'It charges the battery and powers electrical parts while the engine runs.',
        'It turns the engine over until it starts on its own.',
        'It steps up voltage to fire the spark plugs.'
      ],
      why: 'The engine turns the alternator, which makes electricity. The battery stores power for starting and for times when the engine is off.',
      tip: 'Alternator makes power; battery stores power.'
    },
    {
      q: 'How do hydraulic brakes stop a car?',
      a: 'Brake fluid carries force to the brakes, which press pads against the discs.',
      choices: [
        'A cable pulls the brake shoes against the inside of the drum.',
        'Air pressure pushes the caliper pistons outward.',
        'Brake fluid carries force to the brakes, which press pads against the discs.',
        'Brake fluid adds heat to the pads so they grip the discs.'
      ],
      why: 'Pressing the pedal pushes fluid through the lines. The pressure moves the caliper pistons, and friction turns motion into heat.',
      tip: 'Fluid cannot be squeezed, so pressure passes through the lines almost unchanged.'
    },
    {
      q: 'What do the clutch and the transmission do?',
      a: 'The clutch connects and disconnects the engine; the transmission changes speed and torque.',
      choices: [
        'The clutch connects and disconnects the engine; the transmission changes speed and torque.',
        'The clutch changes speed and torque; the transmission connects and disconnects the engine.',
        'The clutch locks the differential; the transmission sets the wheel alignment.',
        'The clutch sends power to the rear wheels; the transmission cools the fluid.'
      ],
      why: 'The clutch lets the driver change gears and start from a stop. The transmission uses gears to match engine speed to road speed.',
      tip: 'Low gear gives more force and less speed. High gear gives less force and more speed.'
    },
    {
      q: 'What do the muffler and the catalytic converter do?',
      a: 'The muffler quiets the exhaust; the converter reduces pollution.',
      choices: [
        'The muffler reduces pollution; the converter quiets the exhaust.',
        'The muffler cools the exhaust gas; the converter adds oxygen to the gas.',
        'The muffler traps water from the gas; the converter burns the gas.',
        'The muffler quiets the exhaust; the converter reduces pollution.'
      ],
      why: 'Exhaust gas passes through the muffler, which absorbs sound. The catalytic converter changes harmful gases into less harmful ones.',
      tip: 'Muffler for sound, converter for cleaner air. Both sit in the exhaust line.'
    },
    {
      q: 'Why check tire pressure, and when should you check it?',
      a: 'Correct pressure gives even wear and good grip; check when the tires are cold.',
      choices: [
        'Correct pressure gives even wear and good grip; check right after a long drive.',
        'Correct pressure gives even wear and good grip; check when the tires are cold.',
        'High pressure gives even wear and good grip; check when the tires are hot.',
        'Correct pressure softens the ride; check when the tires are warm from a drive.'
      ],
      why: 'Low pressure makes tires hot and wears the edges; high pressure wears the center and cuts grip. Heat raises pressure, so a hot reading is wrong.',
      tip: 'Use the pressure on the door sticker, not the maximum on the tire sidewall.'
    }
  ]
};
