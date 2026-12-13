export default [
  {
    q: "You push a bolt with 20 pounds of force on a wrench handle 2 feet from the bolt. What torque do you apply?",
    a: "40 pound-feet.",
    choices: ["20 pound-feet.", "40 pound-feet.", "80 pound-feet.", "10 pound-feet."],
    why: "Torque equals force times the distance from the pivot: 20 pounds times 2 feet is 40 pound-feet.",
    tip: "Multiply pounds by feet to get pound-feet. Double either one and the torque doubles."
  },
  {
    q: "Two gears are meshed together. If gear A turns clockwise, which way does gear B turn?",
    a: "Counterclockwise.",
    choices: ["Clockwise.", "It does not turn at all.", "Counterclockwise.", "It turns clockwise, then counterclockwise."],
    why: "Where the teeth meet, one gear pushes the other in the opposite direction, so two meshed gears always turn opposite ways.",
    tip: "Neighbors turn opposite. Add one idler gear and the last gear turns the same way as the first."
  },
  {
    q: "A 40-tooth gear drives a 10-tooth gear. What happens to speed and torque at the small gear?",
    a: "Speed goes up 4 times and torque drops to one quarter.",
    choices: [
      "Speed goes up 4 times and torque drops to one quarter.",
      "Speed drops to one quarter and torque goes up 4 times.",
      "Speed and torque both go up 4 times.",
      "Speed stays the same and torque drops to one quarter.",
    ],
    why: "The ratio is 40 divided by 10, which is 4. The small gear turns four times for each turn of the big one, so it spins faster with less turning force.",
    tip: "Big driving small means fast and weak. Small driving big means slow and strong."
  },
  {
    q: "A block and tackle holds a 150-pound load on three rope sections. How much force must you pull with, ignoring friction?",
    a: "50 pounds.",
    choices: ["150 pounds.", "75 pounds.", "50 pounds.", "450 pounds."],
    why: "The load is shared by the three sections, so each one carries 150 divided by 3, which is 50 pounds.",
    tip: "Count the sections that hold the load and divide. Three sections, one third of the force."
  },
  {
    q: "A ramp is 12 feet long and 3 feet high. What is its mechanical advantage, and how much force pushes a 200-pound crate up it, ignoring friction?",
    a: "A mechanical advantage of 4, so 50 pounds of force.",
    choices: [
      "A mechanical advantage of 4, so 800 pounds of force.",
      "A mechanical advantage of 4, so 50 pounds of force.",
      "A mechanical advantage of 1/4, so 800 pounds of force.",
      "A mechanical advantage of 3, so 66 pounds of force.",
    ],
    why: "For an inclined plane, mechanical advantage is length divided by height: 12 divided by 3 is 4. The crate feels one quarter of its weight along the ramp: 200 divided by 4 is 50 pounds.",
    tip: "Divide the slope length by the height for the advantage, then divide the weight by the advantage."
  },
  {
    q: "Why do snowshoes keep a person from sinking into deep snow?",
    a: "They spread the same weight over a much larger area, so the pressure on the snow is smaller.",
    choices: [
      "They add buoyancy, so the person weighs less on the snow.",
      "They make the snow colder and harder, so it holds the weight.",
      "They increase the force of each step, so the snow packs down.",
      "They spread the same weight over a much larger area, so the pressure on the snow is smaller.",
    ],
    why: "Pressure is force divided by area. The weight does not change, but a bigger area lowers the pressure below what the snow can hold.",
    tip: "Big area, small pressure. Same idea as wide tires on soft ground and a wide base under a heavy machine."
  },
  {
    q: "A hydraulic press has a small piston of 2 square inches and a large piston of 8 square inches. You push the small piston with 100 pounds. What pressure is created and what force appears at the large piston?",
    a: "50 pounds per square inch, giving 400 pounds at the large piston.",
    choices: [
      "50 pounds per square inch, giving 100 pounds at the large piston.",
      "200 pounds per square inch, giving 1600 pounds at the large piston.",
      "50 pounds per square inch, giving 400 pounds at the large piston.",
      "12.5 pounds per square inch, giving 100 pounds at the large piston.",
    ],
    why: "Pressure is force divided by area: 100 divided by 2 is 50 psi. The fluid carries that pressure, and force is pressure times area: 50 times 8 is 400 pounds.",
    tip: "Find the pressure first, then multiply by the other piston area. Pressure stays the same in a closed fluid."
  },
  {
    q: "Why does ice float on water?",
    a: "Ice is less dense than liquid water, so it floats with part above water, displacing water equal to its own weight.",
    choices: [
      "Ice is denser than liquid water, so it floats on top of it.",
      "Ice is less dense than liquid water, so it floats with part above water, displacing water equal to its own weight.",
      "Ice floats because air is trapped inside it and pushes it up.",
      "Ice is colder than liquid water, and cold always rises.",
    ],
    why: "Water expands when it freezes, so the same mass takes up more space. The lower density makes the ice rise until it displaces water equal to its weight.",
    tip: "Density below the fluid means float. Ice floats on water, and a steel ship floats because of its hollow shape."
  },
  {
    q: "A block floats in water. How big is the buoyant force on it?",
    a: "Equal to the weight of the block.",
    choices: [
      "Equal to the weight of the block.",
      "Equal to the volume of the block.",
      "Greater than the weight of the block.",
      "Equal to the density of the water.",
    ],
    why: "A floating object is not speeding up or sinking, so the upward buoyant force balances the downward weight exactly.",
    tip: "Floating means balanced. Buoyant force equals weight when it floats, and is less than weight when it sinks."
  },
  {
    q: "Why do wheels and ball bearings make a load easier to move than dragging it?",
    a: "They replace sliding friction with rolling friction, which is much smaller.",
    choices: [
      "They replace rolling friction with sliding friction, which is much smaller.",
      "They make the load lighter, so less force is needed to move it.",
      "They add a lever action that multiplies the pushing force.",
      "They replace sliding friction with rolling friction, which is much smaller.",
    ],
    why: "Sliding two surfaces over each other grinds them together. Rolling lets the surfaces separate, and ball bearings keep the rolling parts from sliding against each other.",
    tip: "Rolling beats sliding. Any answer that lowers friction wins the force question."
  },
  {
    q: "Why does oil on a hinge make it easier to open?",
    a: "The oil forms a thin film that keeps the metal surfaces apart, so friction drops.",
    choices: [
      "The oil makes the hinge heavier, so it swings with more force.",
      "The oil forms a thin film that keeps the metal surfaces apart, so friction drops.",
      "The oil dissolves the rust, and rust is what holds the hinge tight.",
      "The oil cools the hinge, and a cool hinge turns more easily.",
    ],
    why: "Friction comes from surfaces touching and catching. A lubricant fills the small gaps and lets the parts slide over each other with less resistance.",
    tip: "Lubricant means less friction, not less weight. Oil, grease and graphite all do the same job."
  },
  {
    q: "A spring scale reads 10 pounds when stretched 1 inch. Within its limit, what does it read when stretched 2 inches?",
    a: "20 pounds.",
    choices: ["10 pounds.", "15 pounds.", "40 pounds.", "20 pounds."],
    why: "A spring stretches in direct proportion to the force on it, so twice the stretch means twice the force.",
    tip: "Double the stretch, double the force. This holds only up to the point where the spring is overloaded."
  },
  {
    q: "Why is a bicycle easier to pedal in a low gear?",
    a: "The low gear trades distance for force, so each pedal turn moves the bike a short way with less effort.",
    choices: [
      "The low gear trades distance for force, so each pedal turn moves the bike a short way with less effort.",
      "The low gear trades force for distance, so each pedal turn moves the bike a long way with less effort.",
      "The low gear adds power from the chain, so the rider needs less effort.",
      "The low gear has less friction, so the bike rolls faster with the same push.",
    ],
    why: "A small front sprocket and a large rear sprocket give a low gear. The rear wheel turns fewer times for each pedal turn, so the rider pushes less but pedals more.",
    tip: "Easy gear means slow and strong. Hard gear means fast and weak. The work you do stays about the same."
  },
  {
    q: "You push hard on a heavy crate, but it does not move. Have you done work in the science sense?",
    a: "No. Work needs movement, so no work is done.",
    choices: [
      "Yes. Work is force times time, so work is done.",
      "No. Work needs movement, so no work is done.",
      "Yes. Your muscles burn energy, and that energy is work.",
      "No. Work needs a machine, so a push by hand does no work.",
    ],
    why: "Work equals force times the distance the object moves along that force. A distance of zero gives zero work, even though your muscles feel tired.",
    tip: "No distance, no work. Work is force times distance, and the units are foot-pounds."
  },
  {
    q: "In a truss, what kind of force does a rope or cable carry, and what kind does a solid post carry?",
    a: "A rope can only pull, which is tension. A post can push, which is compression.",
    choices: [
      "A rope can only push, which is compression. A post can pull, which is tension.",
      "A rope carries tension and compression. A post carries only shear.",
      "A rope can only pull, which is tension. A post can push, which is compression.",
      "A rope carries compression. A post carries tension.",
    ],
    why: "A flexible rope goes slack if you push on it, so it works only in tension. A rigid post resists being squeezed, so it works in compression.",
    tip: "Rope pulls, post pushes. Tension stretches, compression squeezes."
  },
  {
    q: "Why is a tall, narrow stack of crates easier to tip over than a wide, short stack of the same weight?",
    a: "The tall stack has a high center of gravity and a narrow base, so its weight line leaves the base with a small tilt.",
    choices: [
      "The tall stack has a high center of gravity and a narrow base, so its weight line leaves the base with a small tilt.",
      "The tall stack has a low center of gravity and a narrow base, so its weight line leaves the base with a small tilt.",
      "The tall stack has more mass at the top, so the base is pushed sideways by the wind.",
      "The tall stack has more friction at the top, so it slides off the base.",
    ],
    why: "An object tips when a vertical line from its center of gravity falls outside the base. A high center and a narrow base make that happen after only a small tilt.",
    tip: "Low and wide is stable. High and narrow topples. Think of a loaded truck and a stacked pallet."
  },
  {
    q: "A screwdriver handle is which simple machine, and what does a wide handle do for you?",
    a: "A wheel and axle. A wide handle gives more turning force for the same grip.",
    choices: [
      "A lever. A wide handle gives a longer effort arm for the same grip.",
      "A wedge. A wide handle gives a sharper angle for the same grip.",
      "An inclined plane. A wide handle gives a gentler slope for the same grip.",
      "A wheel and axle. A wide handle gives more turning force for the same grip.",
    ],
    why: "The handle is the wheel and the shaft is the axle. Mechanical advantage equals the handle radius divided by the shaft radius, so a wider handle turns the screw with less effort.",
    tip: "Wide grip, narrow shaft, big advantage. The same reason a doorknob is wide."
  },
  {
    q: "A 4-inch pulley drives an 8-inch pulley with a belt. What happens to the speed and the torque of the larger pulley?",
    a: "It turns half as fast with twice the torque.",
    choices: [
      "It turns twice as fast with half the torque.",
      "It turns half as fast with twice the torque.",
      "It turns half as fast with half the torque.",
      "It turns at the same speed with twice the torque.",
    ],
    why: "The ratio is 8 divided by 4, which is 2. The large pulley turns once for every two turns of the small one, so it is slower but stronger.",
    tip: "Small pulley driving a large one means slow and strong, the same rule as gears. Count diameter when the belt drives it."
  }
];
