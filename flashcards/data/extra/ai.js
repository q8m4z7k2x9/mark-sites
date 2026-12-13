export default [
  {
    q: "What does the fuel pump do?",
    a: "It moves fuel from the tank to the engine at the pressure the fuel system needs.",
    choices: [
      "It moves fuel from the tank to the engine at the pressure the fuel system needs.",
      "It sprays fuel into the intake air and meters the mixture.",
      "It stores fuel under pressure for cold starts.",
      "It returns unused fuel from the engine to the tank."
    ],
    why: "The pump sits in or near the fuel tank and pushes gasoline along the fuel line. Without that pressure, the engine would starve as soon as the tank dropped below the pump inlet.",
    tip: "Pump pushes, line carries, injector sprays. Fuel moves in one direction only."
  },
  {
    q: "What does a fuel injector do, and why did it replace the carburetor?",
    a: "It sprays a fine mist of fuel that mixes with the incoming air; it meters fuel more exactly than a carburetor.",
    choices: [
      "It sprays a fine mist of fuel that mixes with the exhaust; it replaces the catalytic converter.",
      "It pumps fuel from the tank at low pressure; it is cheaper than a carburetor.",
      "It sprays a fine mist of fuel that mixes with the incoming air; it meters fuel more exactly than a carburetor.",
      "It mixes fuel and air in a single jet before the intake valve; it is less exact than a carburetor."
    ],
    why: "A fine spray burns more completely than the liquid stream a carburetor makes. An injector run by the computer also adjusts the amount of fuel for cold starts, hills and load.",
    tip: "Injector means spray. Small drops burn fast and clean."
  },
  {
    q: "What does the air filter do for the engine?",
    a: "It traps dust and grit before the air enters the engine.",
    choices: [
      "It traps dust and grit after the exhaust leaves the engine.",
      "It cools the air before it enters the intake manifold.",
      "It adds fuel to the air before it enters the engine.",
      "It traps dust and grit before the air enters the engine."
    ],
    why: "An engine pulls in thousands of liters of air a minute. Abrasive dust in that air would grind the cylinder walls like sandpaper, so the filter protects the moving parts.",
    tip: "Engines need clean air the same way you do. Dirty filter means less power and worse mileage."
  },
  {
    q: "What does the starter motor do?",
    a: "It turns the engine over at enough speed to start the four stroke cycle.",
    choices: [
      "It charges the battery while the engine turns over.",
      "It turns the engine over at enough speed to start the four stroke cycle.",
      "It turns the wheels when the driver presses the pedal.",
      "It turns the camshaft only, so the valves open."
    ],
    why: "The starter has a small gear, called the pinion, that moves out to mesh with the large flywheel on the engine. That turning motion pulls the pistons through the first strokes until the engine runs on its own.",
    tip: "Starter spins the engine, not the wheels. The flywheel is the big gear it grabs."
  },
  {
    q: "What does the ignition coil do?",
    a: "It raises the low battery voltage to the thousands of volts the spark plugs need.",
    choices: [
      "It raises the low battery voltage to the thousands of volts the spark plugs need.",
      "It lowers the battery voltage to the few volts the sensors need.",
      "It stores the electricity that the alternator makes.",
      "It opens the breaker points at the exact moment of the spark."
    ],
    why: "A spark must jump a gap under high pressure inside the cylinder, and 12 volts cannot do that. The coil steps the voltage up, and the spark plug fires when the coil releases it.",
    tip: "Coil boosts volts. Battery stores them. Spark plug uses them."
  },
  {
    q: "What keeps the crankshaft and the camshaft turning in step?",
    a: "The timing belt or timing chain.",
    choices: [
      "The fan belt or serpentine belt.",
      "The clutch disc or pressure plate.",
      "The timing belt or timing chain.",
      "The camshaft sensor or crank sensor."
    ],
    why: "The valves must open at the exact moment each piston reaches its stroke. A belt or chain links the two shafts so they never drift apart, and on most engines the camshaft turns at half the crankshaft speed.",
    tip: "Timing means the valve and the piston agree. A broken timing belt stops the engine at once."
  },
  {
    q: "How is a disc brake different from a drum brake?",
    a: "A disc brake squeezes pads against a spinning rotor; a drum brake pushes shoes outward against the inside of a drum. Disc brakes cool better.",
    choices: [
      "A disc brake pushes shoes outward against the inside of a drum; a drum brake squeezes pads against a spinning rotor. Drum brakes cool better.",
      "A disc brake squeezes pads against a spinning rotor; a drum brake pushes shoes outward against the inside of a drum. Disc brakes cool better.",
      "A disc brake squeezes pads against a spinning rotor; a drum brake presses a band on the outside of a drum. Drum brakes cool better.",
      "A disc brake uses brake fluid; a drum brake uses air pressure. Disc brakes cool better."
    ],
    why: "The rotor is out in the air, so heat leaves fast and the brake keeps working on long downhill runs. A closed drum holds heat in and can fade.",
    tip: "Disc brakes grip from both sides like a hand on a plate. Drum brakes push out from inside."
  },
  {
    q: "What does the ABS system do?",
    a: "It stops the wheels from locking during hard braking, so the driver keeps steering control.",
    choices: [
      "It stops the wheels from turning during hard braking, so the car stops in a shorter line.",
      "It adds extra brake pressure when the pedal is pushed, so the car stops sooner.",
      "It locks the rear wheels only, so the car cannot spin.",
      "It stops the wheels from locking during hard braking, so the driver keeps steering control."
    ],
    why: "A locked wheel slides and cannot steer. ABS senses a wheel that stops turning and releases and reapplies brake pressure many times a second, which keeps the tire rolling and gripping.",
    tip: "ABS means Anti lock Brake System. Rolling tires steer; locked tires slide."
  },
  {
    q: "What does the differential do?",
    a: "It sends power to the wheels and lets them turn at different speeds in a turn.",
    choices: [
      "It sends power to the wheels and lets them turn at different speeds in a turn.",
      "It sends power to the wheels and locks them so they turn at the same speed in a turn.",
      "It changes the engine speed and torque before the wheels, like a second gearbox.",
      "It measures how fast each wheel turns and sends that to the speedometer."
    ],
    why: "On a curve the outside wheel travels farther than the inside wheel. The gears in the differential allow that difference while both wheels still receive power.",
    tip: "Differential means different. Outside wheel turns faster, inside wheel slower."
  },
  {
    q: "What do the shock absorbers do?",
    a: "They control the bounce of the springs and keep the tires on the road.",
    choices: [
      "They hold the car up and carry its weight on the road.",
      "They control the bounce of the springs and keep the tires on the road.",
      "They set the angle of the wheels so the tread wears evenly.",
      "They stop the springs from moving at all, so the car rides flat."
    ],
    why: "Springs hold the car up but keep bouncing after a bump. The shock absorber turns that motion into heat in its oil, so the car settles after one or two moves instead of rocking down the road.",
    tip: "Springs carry the weight, shocks stop the bounce. A worn shock lets the car keep rocking."
  },
  {
    q: "What does the oxygen sensor do?",
    a: "It measures oxygen in the exhaust so the computer can adjust the fuel mixture.",
    choices: [
      "It measures oxygen in the intake air so the computer can set the spark timing.",
      "It measures the exhaust temperature so the computer can turn on the cooling fan.",
      "It adds oxygen to the exhaust so the catalytic converter can burn the gas.",
      "It measures oxygen in the exhaust so the computer can adjust the fuel mixture."
    ],
    why: "Too much oxygen means the mixture was lean, so the computer adds fuel; too little means it was rich, so it cuts back. This keeps the engine near the ideal air to fuel ratio and protects the catalytic converter.",
    tip: "Oxygen sensor is the engine's nose in the exhaust pipe. It tells the computer how the burn went."
  },
  {
    q: "What does the radiator cap do besides cover the opening?",
    a: "It holds pressure in the cooling system, which raises the boiling point of the coolant.",
    choices: [
      "It holds vacuum in the cooling system, which lowers the boiling point of the coolant.",
      "It seals the radiator so the coolant cannot expand at all when it heats.",
      "It holds pressure in the cooling system, which raises the boiling point of the coolant.",
      "It opens the cooling fan circuit when the coolant reaches a set temperature."
    ],
    why: "Coolant under pressure boils at a higher temperature, so the engine can run hotter without boiling over. The cap also has a spring valve that lets expanding coolant escape to the overflow tank, then draws it back as the engine cools.",
    tip: "Pressure raises the boiling point, like a pressure cooker. Never open a hot cap."
  },
  {
    q: "What does the battery warning light on the dash mean?",
    a: "The charging system is not charging, so the alternator or its belt needs a check.",
    choices: [
      "The charging system is not charging, so the alternator or its belt needs a check.",
      "The battery is flat and must be replaced before the engine will start again.",
      "The battery is overcharged, so the alternator must be switched off.",
      "The starter motor is drawing too much current, so the cables need a check."
    ],
    why: "The light comes on when the alternator output drops below the battery voltage. The car is then running on stored battery power and will stop once the battery is drained.",
    tip: "Battery light means charging trouble, not a dead battery. Check the alternator and the belt."
  },
  {
    q: "What should you do when the oil pressure warning light comes on?",
    a: "Stop the engine safely and check the oil level at once.",
    choices: [
      "Drive to the nearest shop and check the oil level there.",
      "Turn on the air conditioning and watch the temperature gauge.",
      "Add coolant and keep driving until the light goes out.",
      "Stop the engine safely and check the oil level at once."
    ],
    why: "Low oil pressure means metal is rubbing on metal, and damage can happen in seconds. Stopping the engine protects the bearings until the oil level or the pump is checked.",
    tip: "Oil light means stop now. Temperature light means stop soon."
  },
  {
    q: "How is wheel alignment different from wheel balancing?",
    a: "Alignment sets the angles of the wheels; balancing corrects the weight around the tire and wheel.",
    choices: [
      "Alignment corrects the weight around the tire and wheel; balancing sets the angles of the wheels.",
      "Alignment sets the tire pressure for even wear; balancing sets the tread depth.",
      "Alignment sets the angles of the wheels; balancing corrects the weight around the tire and wheel.",
      "Alignment checks the brake pads; balancing checks the shock absorbers."
    ],
    why: "Bad alignment wears one edge of the tread and pulls the car to one side. An unbalanced wheel shakes or vibrates at speed because its weight is uneven around the circle.",
    tip: "Alignment is angles, balancing is weight. Wear on one edge means alignment; a shake at speed means balance."
  },
  {
    q: "What are the safe steps for changing a flat tire?",
    a: "Stop on level ground away from traffic, set the parking brake, loosen the lug nuts, raise the car, then change the tire.",
    choices: [
      "Stop on level ground away from traffic, raise the car first, then loosen the lug nuts and change the tire.",
      "Stop on a slope near traffic, set the parking brake, raise the car, then loosen the lug nuts and change the tire.",
      "Stop on level ground away from traffic, loosen the lug nuts, change the tire, then raise the car.",
      "Stop on level ground away from traffic, set the parking brake, loosen the lug nuts, raise the car, then change the tire."
    ],
    why: "The lug nuts are tight and the wheel turns freely once the car is in the air, so they must come loose while the tire still grips the road. Level ground and the parking brake stop the car from rolling off the jack.",
    tip: "Loosen first, lift second, tighten last. Never put any part of your body under a car held only by a jack."
  }
];
