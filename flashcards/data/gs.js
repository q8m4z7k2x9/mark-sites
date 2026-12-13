export default {
  id: 'gs',
  name: 'General Science',
  abbr: 'GS',
  color: '#6fa8ff',
  blurb:
    'One big mix of science: measurement, Earth and space, living things, chemistry and physics. The test rewards broad recall, not deep math.',
  tips: [
    'General Science asks what you remember, so review the basics: units, cells, atoms, forces and the solar system.',
    'When a question has units in the answer choices, read the units first. They often rule out half the options.',
    'If two answers mean the same thing, neither is right. Look for the choice that is different.',
    'Use process of elimination. Cross out answers that are clearly wrong, then pick from what is left.',
    'Do not spend long on one hard question. Mark your best guess and move on; every question counts the same.',
    'For calculations, estimate first. If 150 divided by 3 is about 50, an answer of 500 is wrong at a glance.',
    'Words like always, never and only are often traps. Science answers are usually the cautious ones.',
    'Watch for the question word: which is NOT, which is MOST likely, which comes FIRST. Underline it in your mind.'
  ],
  cards: [
    {
      q: 'What is the SI base unit of mass?',
      a: 'The kilogram (kg).',
      choices: ['The gram (g).', 'The kilogram (kg).', 'The newton (N).', 'The liter (L).'],
      why: 'The SI system builds other units from base units, and mass is measured in kilograms, not grams. A gram is one thousandth of a kilogram.',
      tip: 'Remember the prefixes with King Henry Died By Drinking Chocolate Milk: kilo, hecto, deca, base, deci, centi, milli. Mass starts from the kilogram.'
    },
    {
      q: 'A car travels 150 kilometers in 3 hours. What is its average speed?',
      a: '50 kilometers per hour.',
      choices: [
        '30 kilometers per hour.',
        '450 kilometers per hour.',
        '150 kilometers per hour.',
        '50 kilometers per hour.'
      ],
      why: 'Average speed is total distance divided by total time: 150 divided by 3 is 50. The unit is kilometers per hour because distance is in kilometers and time is in hours.',
      tip: 'The unit labels give the formula away. If the answer must be per hour, divide kilometers by hours.'
    },
    {
      q: 'A metal block has a mass of 300 grams and a volume of 60 cubic centimeters. What is its density?',
      a: '5 grams per cubic centimeter (5 g/cm3).',
      choices: [
        '5 grams per cubic centimeter (5 g/cm3).',
        '0.2 grams per cubic centimeter (0.2 g/cm3).',
        '50 grams per cubic centimeter (50 g/cm3).',
        '18,000 grams per cubic centimeter (18,000 g/cm3).'
      ],
      why: 'Density is mass divided by volume: 300 divided by 60 is 5. The block is denser than water at 1 g/cm3, so it would sink.',
      tip: 'Think of density as mass packed into a space. Mass over volume, and the answer unit is g/cm3.'
    },
    {
      q: 'What causes the seasons on Earth?',
      a: 'The tilt of Earth on its axis as it orbits the Sun.',
      choices: [
        'The changing distance from Earth to the Sun during the year.',
        'The speed of Earth as it spins on its axis.',
        'The tilt of Earth on its axis as it orbits the Sun.',
        'The blocking of sunlight by the Moon during part of the year.'
      ],
      why: 'Earth leans about 23.5 degrees, so each part of the planet gets sunlight at a steeper angle and for more hours at different times of year.',
      tip: 'Seasons come from tilt, not distance. Earth is actually closest to the Sun during Northern Hemisphere winter, so any answer that blames distance is the trap.'
    },
    {
      q: 'Which planet is third from the Sun, and which two planets come before it?',
      a: 'Earth is third. Mercury and Venus come before it.',
      choices: [
        'Mars is third. Mercury and Venus come before it.',
        'Earth is third. Mercury and Venus come before it.',
        'Earth is third. Venus and Mars come before it.',
        'Venus is third. Mercury and Earth come before it.'
      ],
      why: 'The order from the Sun is Mercury, Venus, Earth, Mars, then Jupiter, Saturn, Uranus and Neptune.',
      tip: 'Mnemonic: My Very Educated Mother Just Served Us Noodles stands for Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'
    },
    {
      q: 'Which organelle is called the powerhouse of the cell, and what does it do?',
      a: 'The mitochondrion. It releases energy from food for the cell.',
      choices: [
        'The nucleus. It releases energy from food for the cell.',
        'The ribosome. It releases energy from food for the cell.',
        'The chloroplast. It releases energy from food for the cell.',
        'The mitochondrion. It releases energy from food for the cell.'
      ],
      why: 'Mitochondria break down glucose using oxygen to make ATP, the molecule that cells use as their energy source.',
      tip: 'Mighty mitochondria. Both the organelle and the word powerhouse point to energy.'
    },
    {
      q: 'Which organelle builds proteins, and what carries the instructions to it?',
      a: 'The ribosome builds proteins. Messenger RNA carries the instructions from DNA.',
      choices: [
        'The ribosome builds proteins. Messenger RNA carries the instructions from DNA.',
        'The nucleus builds proteins. Transfer RNA carries the instructions from DNA.',
        'The ribosome builds proteins. DNA itself carries the instructions out of the nucleus.',
        'The mitochondrion builds proteins. Messenger RNA carries the instructions from DNA.'
      ],
      why: 'DNA is copied into messenger RNA in the nucleus, and ribosomes read that message to link amino acids into a protein.',
      tip: 'DNA is the recipe book, mRNA is the copied order, and the ribosome is the kitchen that makes the dish.'
    },
    {
      q: 'Name two structures a plant cell has that an animal cell does not.',
      a: 'A cell wall and chloroplasts.',
      choices: [
        'A nucleus and ribosomes.',
        'Mitochondria and a cell membrane.',
        'A cell wall and chloroplasts.',
        'A cytoskeleton and a cell membrane.'
      ],
      why: 'The cell wall is a stiff outer layer that supports the plant, and chloroplasts hold chlorophyll for photosynthesis. Animal cells have neither.',
      tip: 'Plants build with a wall and cook food in chloroplasts. Animal cells only have a thin, flexible membrane.'
    },
    {
      q: 'What gas do plants take in for photosynthesis, and what gas do they release?',
      a: 'They take in carbon dioxide and release oxygen.',
      choices: [
        'They take in oxygen and release carbon dioxide.',
        'They take in nitrogen and release oxygen.',
        'They take in carbon dioxide and release nitrogen.',
        'They take in carbon dioxide and release oxygen.'
      ],
      why: 'Using light energy and water, plants turn carbon dioxide into glucose and give off oxygen. This is almost the reverse of respiration.',
      tip: 'Photosynthesis looks like plant breathing backwards: carbon dioxide in, oxygen out. Respiration is oxygen in, carbon dioxide out.'
    },
    {
      q: 'Which body system moves oxygen around the body?',
      a: 'The circulatory system, using the heart and blood.',
      choices: [
        'The respiratory system, using the lungs and airways.',
        'The circulatory system, using the heart and blood.',
        'The nervous system, using the brain and nerves.',
        'The digestive system, using the stomach and intestines.'
      ],
      why: 'Red blood cells contain hemoglobin, which picks up oxygen in the lungs and carries it to cells. The heart pumps this blood through arteries, veins and capillaries.',
      tip: 'Circulatory means circle. The heart runs a loop from the lungs, around the body and back.'
    },
    {
      q: 'In DNA, which base always pairs with adenine (A)?',
      a: 'Thymine (T).',
      choices: ['Thymine (T).', 'Guanine (G).', 'Cytosine (C).', 'Uracil (U).'],
      why: 'DNA bases pair adenine with thymine and cytosine with guanine. These pairs fit together and hold the two strands of the DNA ladder together.',
      tip: 'There are only two pairs to learn: A with T, and C with G. Say it as AT the Grand Canyon, CG.'
    },
    {
      q: 'In a food chain, where does the first energy come from, and which organism is the producer?',
      a: 'The first energy comes from the Sun, and plants are the producers.',
      choices: [
        'The first energy comes from the soil, and plants are the producers.',
        'The first energy comes from the Sun, and animals are the producers.',
        'The first energy comes from the Sun, and plants are the producers.',
        'The first energy comes from other plants, and the Sun is the producer.'
      ],
      why: 'Producers make their own food by photosynthesis using sunlight. Consumers get that energy by eating producers or other consumers.',
      tip: 'A food chain always starts with the Sun and a producer. If an answer starts with an animal, it is wrong.'
    },
    {
      q: 'What are the three parts of an atom, and which one decides the element?',
      a: 'Protons, neutrons and electrons. The number of protons decides the element.',
      choices: [
        'Protons, neutrons and electrons. The number of electrons decides the element.',
        'Protons and electrons only. The number of neutrons decides the element.',
        'Protons, neutrons and electrons. The number of neutrons decides the element.',
        'Protons, neutrons and electrons. The number of protons decides the element.'
      ],
      why: 'The atomic number is the count of protons. Changing the number of protons makes a different element, while changing electrons only makes an ion.',
      tip: 'Protons are positive and set the identity. Neutrons are neutral. Electrons are negative and move outside the nucleus.'
    },
    {
      q: 'What happens when a gas changes to a liquid, and what is the change called?',
      a: 'The particles lose energy and move closer together. The change is called condensation.',
      choices: [
        'The particles lose energy and move closer together. The change is called condensation.',
        'The particles gain energy and move further apart. The change is called condensation.',
        'The particles lose energy and move closer together. The change is called evaporation.',
        'The particles line up in a fixed pattern. The change is called sublimation.'
      ],
      why: 'Cooling slows the particles until attractions pull them together into a liquid, as when water vapor forms droplets on a cold glass.',
      tip: 'Condense means become dense, so a gas becomes a denser liquid. The reverse, liquid to gas, is evaporation.'
    },
    {
      q: 'On the pH scale, is a solution with pH 3 an acid or a base?',
      a: 'It is an acid.',
      choices: ['It is a base.', 'It is an acid.', 'It is neutral.', 'It is a salt.'],
      why: 'The pH scale runs from 0 to 14. A value of 7 is neutral, anything below 7 is acidic and anything above 7 is basic. Lower numbers are stronger acids.',
      tip: 'Acid is below 7, base is above 7, and 7 is neutral like pure water. Acid and low both start with a short sound.'
    },
    {
      q: 'Is burning wood a physical change or a chemical change? Is melting ice?',
      a: 'Burning wood is a chemical change. Melting ice is a physical change.',
      choices: [
        'Burning wood is a physical change. Melting ice is a chemical change.',
        'Both are physical changes.',
        'Burning wood is a chemical change. Melting ice is a physical change.',
        'Both are chemical changes.'
      ],
      why: 'Burning makes new substances such as ash and smoke, and you cannot turn them back into wood. Melting only changes the state of the same water, so it is reversible.',
      tip: 'Ask yourself: can I get the original back? If yes, the change was physical. If a new substance formed, it was chemical.'
    },
    {
      q: 'State the first law of motion.',
      a: 'An object at rest stays at rest, and an object in motion keeps the same speed and direction, unless a net force acts on it.',
      choices: [
        'An object at rest stays at rest unless a force acts on it, and a moving object slowly loses speed even with no force at all.',
        'Force equals mass times acceleration, so a bigger force gives a bigger acceleration.',
        'For every action there is an equal and opposite reaction.',
        'An object at rest stays at rest, and an object in motion keeps the same speed and direction, unless a net force acts on it.'
      ],
      why: 'Objects resist changes to their motion. This resistance is called inertia, and it grows with mass.',
      tip: 'First law means inertia. No net force means no change in motion, which is why a seatbelt is needed when a car stops suddenly.'
    },
    {
      q: 'A roller coaster car waits at the top of a hill. Which kind of energy does it have the most of?',
      a: 'Potential energy.',
      choices: ['Potential energy.', 'Kinetic energy.', 'Thermal energy.', 'Electrical energy.'],
      why: 'Height gives an object gravitational potential energy. As the car rolls down, that stored energy changes into kinetic energy, the energy of motion.',
      tip: 'Potential means parked and high. Kinetic means moving. The two swap back and forth, and the total stays the same when you ignore friction.'
    },
    {
      q: 'How are frequency, wavelength and wave speed related?',
      a: 'Speed equals frequency times wavelength.',
      choices: [
        'Speed equals wavelength divided by frequency.',
        'Speed equals frequency times wavelength.',
        'Speed equals frequency divided by wavelength.',
        'Speed equals frequency plus wavelength.'
      ],
      why: 'A wave advances one wavelength in each cycle, so in one second it covers frequency times wavelength. If speed is fixed, a higher frequency means a shorter wavelength.',
      tip: 'Let the units remind you: cycles per second times meters per cycle gives meters per second.'
    },
    {
      q: "What does Ohm's law say about voltage, current and resistance, and what happens to current if resistance rises?",
      a: 'Voltage equals current times resistance (V = I x R). If resistance rises and voltage stays the same, current falls.',
      choices: [
        'Voltage equals current times resistance (V = I x R). If resistance rises and voltage stays the same, current rises.',
        'Current equals voltage times resistance (I = V x R). If resistance rises and voltage stays the same, current falls.',
        'Voltage equals current times resistance (V = I x R). If resistance rises and voltage stays the same, current falls.',
        'Voltage equals current divided by resistance (V = I / R). If resistance rises and voltage stays the same, current falls.'
      ],
      why: 'Current is the flow of charge. With the same push from the voltage, a larger resistance allows less flow, the way a narrow pipe carries less water.',
      tip: 'Draw the VIR triangle with V on top and I and R below. Cover the quantity you want and read the formula that is left.'
    }
  ]
};
