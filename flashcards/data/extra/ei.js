export default [
  {
    q: "A circuit has 24 volts across it and 3 amps of current. What is the resistance?",
    a: "8 ohms.",
    choices: ["72 ohms.", "8 ohms.", "0.125 ohms.", "27 ohms."],
    why: "Ohm's law gives R = V / I. Then 24 / 3 = 8 ohms.",
    tip: "Find the missing piece with VIR: cover R and you get V over I."
  },
  {
    q: "A 12 volt supply is connected across a 4 ohm resistor. How much power does the resistor use?",
    a: "36 watts.",
    choices: ["3 watts.", "48 watts.", "144 watts.", "36 watts."],
    why: "Use P = V squared / R. Then 12 x 12 = 144, and 144 / 4 = 36 watts.",
    tip: "With volts and ohms, square the volts and divide by the resistance."
  },
  {
    q: "In a series circuit with three lamps, how much current flows through the second lamp?",
    a: "The same current as the first lamp and the third lamp.",
    choices: [
      "The same current as the first lamp and the third lamp.",
      "Half the current of the first lamp.",
      "One third of the current of the first lamp.",
      "Three times the current of the first lamp."
    ],
    why: "A series circuit has only one path, so every part carries the same current. Only the voltage drops differ.",
    tip: "Series has one loop. One current, many voltage drops."
  },
  {
    q: "A 12 volt source feeds three resistors in series, and their voltage drops are 3 volts, 4 volts and 5 volts. Does the circuit add up?",
    a: "Yes. 3 + 4 + 5 = 12 volts, which matches the source.",
    choices: [
      "No. The drops must total less than 12 volts.",
      "No. Series voltage drops multiply, so the total is 60 volts.",
      "Yes. 3 + 4 + 5 = 12 volts, which matches the source.",
      "Yes, but only if all three resistors have the same value."
    ],
    why: "In a series circuit the voltage drops always add up to the source voltage, so the total can never be larger than the supply.",
    tip: "Series voltages add to the source. If they do not add up, the answer is wrong."
  },
  {
    q: "Two 120 volt lamps are connected in parallel to a 120 volt source. What voltage is across each lamp?",
    a: "120 volts across each lamp.",
    choices: [
      "60 volts across each lamp.",
      "120 volts across each lamp.",
      "240 volts across each lamp.",
      "0 volts, because the two lamps share the source."
    ],
    why: "Each parallel branch connects straight to the source, so every branch gets the full source voltage.",
    tip: "Parallel branches share voltage and split current. Series parts share current and split voltage."
  },
  {
    q: "One parallel branch draws 2 amps and another draws 3 amps. What current comes from the source?",
    a: "5 amps.",
    choices: ["1 amp.", "6 amps.", "2.5 amps.", "5 amps."],
    why: "The source supplies every branch, so the branch currents add: 2 + 3 = 5 amps.",
    tip: "Current adds in parallel, like water from two pipes joining one channel."
  },
  {
    q: "Three 6 ohm resistors are connected in parallel. What is the total resistance?",
    a: "2 ohms.",
    choices: ["2 ohms.", "18 ohms.", "3 ohms.", "6 ohms."],
    why: "Three equal resistors in parallel give one third of one value: 1/R = 1/6 + 1/6 + 1/6 = 3/6, so R = 2 ohms.",
    tip: "Equal resistors in parallel: divide one value by how many you have."
  },
  {
    q: "Which wire carries more current: a thick wire with a small gauge number or a thin wire with a large gauge number?",
    a: "The thick wire with the small gauge number.",
    choices: [
      "The thin wire with the large gauge number.",
      "Both carry the same current, because gauge does not matter.",
      "The thick wire with the small gauge number.",
      "The wire with the higher resistance."
    ],
    why: "Gauge numbers run backwards. A smaller number means a thicker wire, less resistance and a higher safe current.",
    tip: "Small number, big wire. House wiring uses 12 or 14 gauge, not 30."
  },
  {
    q: "Four 1.5 volt dry cells are connected in series. What is the total voltage?",
    a: "6 volts.",
    choices: ["1.5 volts.", "6 volts.", "4.5 volts.", "2.25 volts."],
    why: "Cells in series add their voltages: 1.5 x 4 = 6 volts. The current capacity stays the same as one cell.",
    tip: "Series cells add volts. Parallel cells add current capacity."
  },
  {
    q: "What does a relay do in a circuit?",
    a: "It uses a small current through a coil to switch a larger current on or off.",
    choices: [
      "It changes AC into DC.",
      "It stores charge for later use.",
      "It raises the voltage of a DC supply.",
      "It uses a small current through a coil to switch a larger current on or off."
    ],
    why: "The coil becomes an electromagnet and pulls a movable contact closed. The heavy load circuit stays separate from the control circuit.",
    tip: "A relay is a switch moved by a magnet, not by your finger."
  },
  {
    q: "What three things can a multimeter measure?",
    a: "Voltage, current and resistance.",
    choices: [
      "Voltage, current and resistance.",
      "Voltage, power and frequency.",
      "Current, capacitance and inductance.",
      "Resistance, frequency and temperature."
    ],
    why: "A multimeter has settings for volts, amps and ohms, so one meter tests most simple faults. Some models also test continuity and diodes.",
    tip: "Multimeter means many meters in one hand tool."
  },
  {
    q: "How do you connect a voltmeter and an ammeter to a circuit?",
    a: "The voltmeter goes across the part, in parallel; the ammeter goes in the circuit path, in series.",
    choices: [
      "Both meters go in series with the part.",
      "Both meters go in parallel with the part.",
      "The voltmeter goes across the part, in parallel; the ammeter goes in the circuit path, in series.",
      "The voltmeter goes in series; the ammeter goes in parallel."
    ],
    why: "A voltmeter compares the voltage on two points, so it sits beside the part. An ammeter must carry the current, so it sits in the line.",
    tip: "Volts beside, amps in line. An ammeter in parallel can blow its fuse."
  },
  {
    q: "What is a short circuit, and why is it dangerous?",
    a: "A low resistance path that bypasses the load, so the current becomes very high.",
    choices: [
      "A path with extra resistance, so the current drops to zero.",
      "A low resistance path that bypasses the load, so the current becomes very high.",
      "A break in the wire that stops all current.",
      "A path that sends current back to earth through the case."
    ],
    why: "With almost no resistance, Ohm's law gives a huge current. That current makes heat fast and can start a fire or damage the supply.",
    tip: "Short means the current took a shortcut past the work."
  },
  {
    q: "What is the job of a ground connection?",
    a: "It gives current a safe path back to earth instead of through a person.",
    choices: [
      "It raises the voltage of the circuit.",
      "It stores spare current for later use.",
      "It stops all current from flowing in the circuit.",
      "It gives current a safe path back to earth instead of through a person."
    ],
    why: "The green or bare ground wire connects metal cases and the earth. If a live wire touches the case, the current trips the breaker instead of shocking the user.",
    tip: "Ground is the safe road home for stray current. Green wire means ground."
  },
  {
    q: "What is a potentiometer, and what is one common use?",
    a: "A resistor with a sliding contact, so its resistance can be adjusted. It is used as a volume or brightness control.",
    choices: [
      "A resistor with a sliding contact, so its resistance can be adjusted. It is used as a volume or brightness control.",
      "A capacitor with two fixed plates, used to tune a radio.",
      "A diode that gives off light when current flows.",
      "A coil that stores energy in a magnetic field."
    ],
    why: "Moving the wiper changes how much of the resistor is in the circuit. That changes the current and the voltage in the rest of the circuit.",
    tip: "Potentiometer is a variable resistor you turn by hand."
  },
  {
    q: "What is an LED, and which way must it be connected?",
    a: "A light emitting diode. It must be connected forward biased, with current entering the anode side.",
    choices: [
      "A light emitting diode. It must be connected reverse biased, with current entering the cathode side.",
      "A light sensing diode. It must be connected in either direction.",
      "A light emitting diode. It must be connected forward biased, with current entering the anode side.",
      "A light emitting capacitor. It must be connected across the supply."
    ],
    why: "A diode conducts one way only. In the forward direction it gives off light; in the reverse direction it blocks current and stays dark.",
    tip: "LED: long leg is the anode, and the flat spot on the case marks the cathode."
  },
  {
    q: "What is the right way to solder two wires together?",
    a: "Heat the joint with the iron, then touch solder to the joint, not to the iron tip.",
    choices: [
      "Melt solder on the iron tip, then wipe it onto the cold wires.",
      "Heat the joint with the iron, then touch solder to the joint, not to the iron tip.",
      "Touch solder to the cold joint first, then heat the iron for a long time.",
      "Use a low heat iron and let the solder sit as a dull lump."
    ],
    why: "The solder must melt against the hot metal and flow into it. Solder melted on the tip makes a cold joint that conducts poorly and breaks easily.",
    tip: "Heat the work, not the solder. A shiny joint is good; a dull lump is cold."
  },
  {
    q: "A transformer has 200 turns on the primary and 400 turns on the secondary. What does it do to the voltage?",
    a: "It doubles the voltage, so it is a step up transformer.",
    choices: [
      "It halves the voltage, so it is a step down transformer.",
      "It leaves the voltage the same and doubles the current.",
      "It changes the AC into DC.",
      "It doubles the voltage, so it is a step up transformer."
    ],
    why: "The voltage ratio equals the turns ratio: 400 / 200 = 2. Twice the turns on the secondary gives twice the voltage and about half the current.",
    tip: "Divide secondary turns by primary turns to get the voltage change."
  }
];
