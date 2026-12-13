export default {
  id: 'ei',
  name: 'Electronics Information',
  abbr: 'EI',
  color: '#4fd1c5',
  blurb: 'Circuits, current, components and safety. Expect Ohm\'s law and power formulas you can solve with simple math.',
  tips: [
    'Learn VIR and PIE first. Most electronics questions are Ohm\'s law or power in disguise.',
    'Watch the units. One milliamp is one thousandth of an amp, so change milliamps to amps before you calculate.',
    'In a series circuit the current is the same everywhere. In a parallel circuit the voltage is the same across each branch.',
    'Picture each symbol: diode arrow, capacitor plates, inductor coil, battery with one long and one short line.',
    'If two answers both look right, pick the one with the correct unit.',
    'For safety questions, pick the most careful step: switch off the power, then test that it is dead.'
  ],
  cards: [
    {
      q: 'What does Ohm\'s law say in words?',
      a: 'Voltage equals current times resistance.',
      choices: [
        'Current equals voltage times resistance.',
        'Resistance equals voltage times current.',
        'Voltage equals current times resistance.',
        'Power equals voltage times resistance.'
      ],
      why: 'Ohm\'s law links the three basic parts of a circuit: the push (volts), the flow (amps) and the opposition (ohms). If you know two of them, you can find the third.',
      tip: 'Remember VIR: Voltage = I (current) x R (resistance).'
    },
    {
      q: 'What are the units of voltage, current and resistance?',
      a: 'Volts, amperes (amps) and ohms.',
      choices: [
        'Volts, amperes (amps) and ohms.',
        'Amperes (amps), watts and ohms.',
        'Ohms, farads and henries.',
        'Volts, watts and hertz.'
      ],
      why: 'Voltage is measured in volts, current in amperes and resistance in ohms. Every formula uses these base units, so keep the names straight.',
      tip: 'Say the order out loud: Volts, Amps, Ohms.'
    },
    {
      q: 'A 12 volt source is connected across a 3 ohm resistor. How much current flows?',
      a: '4 amps.',
      choices: ['0.25 amps.', '36 amps.', '9 amps.', '4 amps.'],
      why: 'Use I = V / R. Then 12 / 3 = 4 amps.',
      tip: 'Cover the unknown in the VIR triangle. Covering I leaves V over R.'
    },
    {
      q: 'What formula gives electrical power?',
      a: 'Power equals voltage times current: P = V x I.',
      choices: [
        'Power equals voltage divided by current: P = V / I.',
        'Power equals voltage times current: P = V x I.',
        'Power equals current times resistance: P = I x R.',
        'Power equals voltage squared times current: P = V^2 x I.'
      ],
      why: 'One volt pushing one amp delivers one watt, so volts times amps gives watts.',
      tip: 'Use PIE: Power = I (current) x E (voltage).'
    },
    {
      q: 'A lamp draws 2 amps at 120 volts. What power does it use?',
      a: '240 watts.',
      choices: ['24 watts.', '122 watts.', '240 watts.', '60 watts.'],
      why: 'P = V x I, so 120 x 2 = 240 watts.',
      tip: 'A small amp reading at household voltage gives a large watt answer, so do not be surprised by big numbers.'
    },
    {
      q: 'How do you find the total resistance of resistors in series?',
      a: 'Add them: R total = R1 + R2 and so on.',
      choices: [
        'Add them: R total = R1 + R2 and so on.',
        'Divide them: R total = R1 / R2.',
        'Multiply them: R total = R1 x R2.',
        'Keep only the smallest value.'
      ],
      why: 'In a series circuit the same current passes through every resistor, so the resistances add together.',
      tip: 'Series is one path. Resistances add like extra lengths of pipe.'
    },
    {
      q: 'Two 4 ohm resistors are in parallel. What is the total resistance?',
      a: '2 ohms.',
      choices: ['1 ohm.', '4 ohms.', '8 ohms.', '2 ohms.'],
      why: 'Parallel branches give current more paths. Equal resistors together give half of one value: 1/R = 1/4 + 1/4 = 1/2, so R = 2 ohms.',
      tip: 'Two equal resistors in parallel always equal half of one resistor.'
    },
    {
      q: 'What is the difference between AC and DC?',
      a: 'AC reverses direction; DC flows one way only.',
      choices: [
        'AC flows one way only; DC reverses direction.',
        'AC reverses direction; DC flows one way only.',
        'AC comes only from batteries; DC comes from wall outlets.',
        'AC is always low voltage; DC is always high voltage.'
      ],
      why: 'Alternating current changes direction many times per second. Direct current, such as from a battery, always flows the same way.',
      tip: 'Battery equals DC, which is Direct and Constant in one direction. A wall outlet is AC.'
    },
    {
      q: 'What does frequency measure, and what unit is used?',
      a: 'Cycles per second, measured in hertz (Hz).',
      choices: [
        'Seconds per cycle, measured in watts (W).',
        'Coulombs per second, measured in amps (A).',
        'Cycles per second, measured in hertz (Hz).',
        'Cycles per second, measured in farads (F).'
      ],
      why: 'Frequency counts how many complete AC cycles happen each second. Household power in the United States is 60 Hz.',
      tip: 'Hertz means cycles per second, so 60 Hz is 60 cycles each second.'
    },
    {
      q: 'Name a good conductor and a good insulator.',
      a: 'Copper conducts well; rubber insulates well.',
      choices: [
        'Copper conducts well; rubber insulates well.',
        'Copper insulates well; rubber conducts well.',
        'Glass conducts well; silver insulates well.',
        'Rubber conducts well; plastic conducts better.'
      ],
      why: 'Metals such as copper, silver and aluminum have free electrons that carry current. Rubber, glass and plastic hold their electrons tightly.',
      tip: 'Silver is the best conductor. Copper is used most often because it costs less.'
    },
    {
      q: 'What is the job of a resistor, and what do its color bands show?',
      a: 'It limits current; the bands give its resistance value.',
      choices: [
        'It stores charge; the bands give its capacitance value.',
        'It raises voltage; the bands give its wattage value.',
        'It blocks current fully; the bands show its polarity.',
        'It limits current; the bands give its resistance value.'
      ],
      why: 'Resistance opposes current flow, and the colored bands code the ohm value and the tolerance.',
      tip: 'Band colors in order: black, brown, red, orange, yellow, green, blue, violet, gray, white stand for 0 through 9.'
    },
    {
      q: 'What does a capacitor store, and in what unit is it rated?',
      a: 'Electric charge, rated in farads.',
      choices: [
        'Magnetic energy, rated in farads.',
        'Electric charge, rated in farads.',
        'Electric charge, rated in henries.',
        'Voltage, rated in ohms.'
      ],
      why: 'A capacitor stores charge in an electric field between two plates. It blocks steady DC and lets AC pass.',
      tip: 'The symbol is two parallel lines, like the two plates inside a capacitor.'
    },
    {
      q: 'What does an inductor store, and in what unit is it rated?',
      a: 'Energy in a magnetic field, rated in henries.',
      choices: [
        'Energy in an electric field, rated in farads.',
        'Heat, rated in watts.',
        'Energy in a magnetic field, rated in henries.',
        'Electric charge, rated in henries.'
      ],
      why: 'Current through a coil makes a magnetic field that stores energy. An inductor opposes any change in current.',
      tip: 'Inductor means coil. A coil resists a sudden change in current.'
    },
    {
      q: 'What does a diode do?',
      a: 'It lets current flow one way only.',
      choices: [
        'It lets current flow one way only.',
        'It lets current flow both ways.',
        'It stores current for later use.',
        'It changes AC into a higher voltage.'
      ],
      why: 'A diode conducts from anode to cathode and blocks the reverse direction. Diodes are used to change AC into DC.',
      tip: 'The symbol arrow points the way current can flow. A diode is a one way valve.'
    },
    {
      q: 'What is a transistor used for?',
      a: 'As a switch or an amplifier.',
      choices: [
        'As a fuse or a resistor.',
        'As a capacitor or a coil.',
        'As a rectifier or a transformer.',
        'As a switch or an amplifier.'
      ],
      why: 'A small signal at the base controls a larger current between the collector and the emitter, so the transistor can switch or amplify.',
      tip: 'Three legs: base, collector, emitter. A small input controls a large output.'
    },
    {
      q: 'What does a transformer do, and can it work on steady DC?',
      a: 'It raises or lowers AC voltage; it cannot work on steady DC.',
      choices: [
        'It raises or lowers steady DC voltage.',
        'It raises or lowers AC voltage; it cannot work on steady DC.',
        'It changes AC into DC.',
        'It stores voltage for later use.'
      ],
      why: 'A transformer needs a changing magnetic field, so it only works with AC. The ratio of turns sets the voltage change.',
      tip: 'More turns on the secondary side means higher voltage, which is called step up.'
    },
    {
      q: 'How is a fuse different from a circuit breaker?',
      a: 'A fuse melts and must be replaced; a breaker trips and can be reset.',
      choices: [
        'A fuse trips and can be reset; a breaker melts and must be replaced.',
        'A fuse limits voltage; a breaker limits current.',
        'A fuse melts and must be replaced; a breaker trips and can be reset.',
        'A fuse works only on AC; a breaker works only on DC.'
      ],
      why: 'Both protect a circuit from too much current. The fuse has a metal strip that burns out, while the breaker opens like a switch.',
      tip: 'Fuse means burned out, so replace it. Breaker means flipped off, so reset it.'
    },
    {
      q: 'What safety steps should you take before you work on an electrical circuit?',
      a: 'Switch off the power, test that it is dead, and work with one hand.',
      choices: [
        'Switch off the power, test that it is dead, and work with one hand.',
        'Leave the power on so you can see the fault, and use both hands.',
        'Switch off the power and start work at once, without testing.',
        'Wear rubber gloves and touch the wire with both hands.'
      ],
      why: 'De-energizing removes the shock hazard. Testing confirms the power is off, and using one hand keeps current from crossing your chest.',
      tip: 'Lock out, tag out, then test with a meter before you touch a wire.'
    }
  ]
};
