export default {
  id: 'mc',
  name: 'Mechanical Comprehension',
  abbr: 'MC',
  color: '#c4d94c',
  blurb: 'Levers, pulleys, gears, fluids and structures. Many items ask which setup needs less force.',
  tips: [
    'Name the lever class by what sits in the middle: fulcrum, load or effort.',
    'Mechanical advantage is output force divided by input force. For a lever, divide the effort arm by the load arm.',
    'Anything that adds distance lowers the force: a longer effort arm, a longer ramp, a bigger wheel, more rope sections.',
    'More mechanical advantage always means more distance to move. You never get free work, and friction eats part of the gain.',
    'Use pressure equals force divided by area. A smaller area gives a bigger pressure.',
    'A fluid in a closed system passes pressure unchanged. Only the piston area changes the force.',
    'An object floats when its overall density is less than the density of the fluid around it.',
    'A low center of gravity and a wide base make an object stable. Triangles make a frame rigid.',
    'Skip the names and count instead: count teeth on gears, count the rope sections that hold the load.'
  ],
  cards: [
    {
      q: 'A lever has the fulcrum between the effort and the load. Which class of lever is it, and what is one example?',
      a: 'A first-class lever. A crowbar and a pair of scissors are examples.',
      choices: [
        'A second-class lever. A wheelbarrow and a nutcracker are examples.',
        'A third-class lever. Tweezers and a fishing rod are examples.',
        'A first-class lever. A crowbar and a pair of scissors are examples.',
        'A wheel and axle. A door handle and a screwdriver are examples.',
      ],
      why: 'In a first-class lever the pivot sits between the push and the load. The effort can be on either side of the pivot.',
      tip: 'Think of the middle part. First class has the Fulcrum in the middle, second class has the load in the middle, third class has the effort in the middle.'
    },
    {
      q: 'A wheelbarrow is which class of lever, and what does that class give you?',
      a: 'A second-class lever. It multiplies your lifting force.',
      choices: [
        'A first-class lever. It changes the direction of your push but adds no force.',
        'A second-class lever. It multiplies your lifting force.',
        'A third-class lever. It multiplies your reach but not your force.',
        'A wheel and axle. It turns a small push into a large lift.',
      ],
      why: 'The wheel is the fulcrum, the load sits between the wheel and the handles, and your hands give the effort. A load between the pivot and the push always gives a force gain.',
      tip: 'Second class always wins on force. Load in the middle means a wheelbarrow, a nutcracker or a bottle opener.'
    },
    {
      q: 'Tweezers are which class of lever? Do they multiply your force?',
      a: 'A third-class lever. They do not multiply force; they lose force but gain speed and reach.',
      choices: [
        'A first-class lever. They multiply force but lose speed and reach.',
        'A third-class lever. They do not multiply force; they lose force but gain speed and reach.',
        'A second-class lever. They multiply force and also gain speed.',
        'A wheel and axle. They multiply force and speed at the same time.',
      ],
      why: 'Your fingers give the effort between the joint and the tips, so the effort arm is shorter than the load arm. The mechanical advantage is less than one.',
      tip: 'Third class puts the effort in the middle, so you always push harder than the load. Picture tweezers, tongs and a fishing rod.'
    },
    {
      q: 'A lever has an effort arm of 3 feet and a load arm of 1 foot. What is its mechanical advantage?',
      a: '3.',
      choices: ['1/3.', '2.', '3.', '4.'],
      why: 'For a lever, mechanical advantage equals effort arm divided by load arm, so 3 divided by 1 is 3. One pound of push lifts three pounds of load.',
      tip: 'Put the pivot close to the load to get the big number. Divide the long arm by the short arm.'
    },
    {
      q: 'Why does a wrench with a longer handle loosen a tight bolt more easily?',
      a: 'The longer handle increases the effort arm, so the same push makes more torque on the bolt.',
      choices: [
        'The longer handle increases the load arm, so the bolt feels less pressure.',
        'The longer handle makes the wrench heavier, and the extra weight turns the bolt.',
        'The longer handle bends more, and the bending force loosens the bolt.',
        'The longer handle increases the effort arm, so the same push makes more torque on the bolt.',
      ],
      why: 'Torque equals force times distance from the pivot. Doubling the distance from the bolt doubles the turning effect of the same push.',
      tip: 'Torque loves distance. When a bolt will not move, add length to the handle, not force to your arm.'
    },
    {
      q: 'You lift a 100-pound load with a single fixed pulley. About how much force do you pull with, and what does the pulley do for you?',
      a: 'About 100 pounds. The pulley changes the direction of your pull, not the size of the force.',
      choices: [
        'About 100 pounds. The pulley changes the direction of your pull, not the size of the force.',
        'About 50 pounds. The pulley cuts the force you need in half.',
        'About 200 pounds. The pulley doubles the force you must pull with.',
        'About 100 pounds. The pulley makes the pull faster but no easier.',
      ],
      why: 'A fixed pulley has a mechanical advantage of 1. The load hangs from one rope section, so the tension in the rope equals the load.',
      tip: 'Fixed pulley: direction only. Movable pulley: half the force.'
    },
    {
      q: 'A movable pulley holds a load on two rope sections. What is its mechanical advantage?',
      a: '2.',
      choices: ['1.', '2.', '1/2.', '4.'],
      why: 'Two rope sections share the load, so each carries half the weight. You pull with half the force but pull twice as much rope.',
      tip: 'Count the rope sections that hold the load. That count is the mechanical advantage of the pulley system.'
    },
    {
      q: 'A block and tackle has four rope sections holding a 200-pound load. How much force do you need, ignoring friction?',
      a: '50 pounds.',
      choices: ['100 pounds.', '50 pounds.', '25 pounds.', '200 pounds.'],
      why: 'The load is shared by four rope sections, so each section carries 200 divided by 4, which is 50 pounds.',
      tip: 'Divide the load by the number of supporting rope sections. Real systems need a little more because of friction.'
    },
    {
      q: 'Gear A has 10 teeth and drives gear B, which has 30 teeth. How many turns does B make for every 3 turns of A?',
      a: '1 turn. B also turns slower and with three times the torque of A.',
      choices: [
        '3 turns. B also turns faster and with one third the torque of A.',
        '1/3 turn. B also turns slower and with one third the torque of A.',
        '1 turn. B also turns slower and with three times the torque of A.',
        '3 turns. B also turns slower and with three times the torque of A.',
      ],
      why: 'The gear ratio is 30 divided by 10, which is 3. A must turn three times for B to turn once, so B trades speed for turning force.',
      tip: 'Small gear driving a big gear gives slow and strong. Big gear driving a small gear gives fast and weak. Count teeth, not diameters.'
    },
    {
      q: 'A wheel has a 12-inch radius and its axle has a 2-inch radius. What is the mechanical advantage of the wheel and axle?',
      a: '6.',
      choices: ['2.', '3.', '24.', '6.'],
      why: 'The mechanical advantage of a wheel and axle is the wheel radius divided by the axle radius, so 12 divided by 2 is 6.',
      tip: 'Big wheel, small axle, big advantage. This is why a doorknob is wide and its shaft is thin.'
    },
    {
      q: 'Two ramps reach the same 2-foot height. Ramp A is 8 feet long and ramp B is 4 feet long. Which one needs less force to push a crate up?',
      a: 'Ramp A.',
      choices: ['Ramp B.', 'Ramp A.', 'Both ramps need the same force.', 'It depends on the weight of the crate.'],
      why: 'The mechanical advantage of an inclined plane is length divided by height. Ramp A gives 4 and ramp B gives 2, so ramp A needs half the force.',
      tip: 'Long and shallow beats short and steep. You trade a longer push for a smaller force.'
    },
    {
      q: 'An axe head is which simple machine, and why does a thin blade split wood more easily than a thick one?',
      a: 'A wedge, which is two inclined planes joined back to back. A thin blade has a sharper angle and a higher mechanical advantage.',
      choices: [
        'A wedge, which is two inclined planes joined back to back. A thin blade has a sharper angle and a higher mechanical advantage.',
        'A lever, which is a bar that turns on a pivot. A thin blade has a longer effort arm and a higher mechanical advantage.',
        'A screw, which is an inclined plane wrapped around a cylinder. A thin blade has a finer thread and a higher mechanical advantage.',
        'A pulley, which changes the direction of a force. A thin blade has a smaller wheel and a higher mechanical advantage.',
      ],
      why: 'A narrow wedge pushes the wood apart over a small distance, so the force at the edge is much larger than the force you apply at the back.',
      tip: 'A wedge is a moving inclined plane. Thin and sharp means more splitting force, which is why a knife, chisel and axe all taper.'
    },
    {
      q: 'Why does a screw with more threads per inch turn more easily than one with fewer threads?',
      a: 'Finer threads make a gentler incline, so the mechanical advantage is higher.',
      choices: [
        'Finer threads make a steeper incline, so the mechanical advantage is higher.',
        'Finer threads give less friction, so the screw needs less force to hold.',
        'Finer threads make a gentler incline, so the mechanical advantage is higher.',
        'Finer threads make the screw longer, so the turning force spreads over more threads.',
      ],
      why: 'A screw is an inclined plane wrapped around a cylinder. Small thread spacing means a small pitch, and mechanical advantage equals the circumference divided by the pitch.',
      tip: 'Fine threads turn easily but slowly. Coarse threads drive fast but need more force. Long thread, little force.'
    },
    {
      q: 'Why does a sharp knife cut better than a dull one when you press with the same force?',
      a: 'The sharp edge has a smaller area, so the same force makes a much higher pressure.',
      choices: [
        'The sharp edge has a smaller area, so the same force makes a much higher pressure.',
        'The sharp edge has a larger area, so the same force is spread out and cuts cleanly.',
        'The sharp edge adds force to the blade, so the knife pushes with more pounds.',
        'The sharp edge lowers friction, so the blade slides through the food.',
      ],
      why: 'Pressure equals force divided by area. Shrinking the area raises the pressure without any extra force.',
      tip: 'Same push, smaller area, bigger pressure. Think of a nail point, a knife edge and an ice skate blade.'
    },
    {
      q: 'A hydraulic jack pushes a small piston against a large piston. What stays the same, and what increases?',
      a: 'The pressure in the fluid stays the same. The force increases because the large piston has more area.',
      choices: [
        'The force in the fluid stays the same. The pressure increases because the large piston has more area.',
        'The pressure drops in the large piston, so the force stays the same.',
        'The volume of fluid stays the same, so the force and the pressure both double.',
        'The pressure in the fluid stays the same. The force increases because the large piston has more area.',
      ],
      why: 'A confined fluid passes pressure in all directions without loss. Force equals pressure times area, so a bigger area gives a bigger force.',
      tip: 'Fluids pass pressure, not force. Multiply the pressure by the area of each piston to compare the forces.'
    },
    {
      q: 'A steel ship floats, but a steel nail sinks. Why?',
      a: 'The hollow ship has a lower overall density than water. The solid nail is denser than water.',
      choices: [
        'The ship is lighter than the nail. The solid nail is heavier than water.',
        'The ship is longer than the nail, so the water holds it up.',
        'The hollow ship has a higher overall density than water. The solid nail is denser than water.',
        'The hollow ship has a lower overall density than water. The solid nail is denser than water.',
      ],
      why: 'Density is mass divided by volume. A hollow shape adds volume without much mass, so the whole ship weighs less than the water it pushes aside.',
      tip: 'Shape changes the density of the whole object. Hollow floats, solid sinks. Buoyancy equals the weight of the displaced fluid.'
    },
    {
      q: 'Which is more stable on a ship deck: a tall narrow crate or a short wide crate of the same weight?',
      a: 'The short wide crate.',
      choices: [
        'The tall narrow crate.',
        'Both crates are equally stable.',
        'The short wide crate.',
        'The lighter crate, whatever its shape.',
      ],
      why: 'A low center of gravity and a wide base mean the crate must be tipped much further before its weight line falls outside the base. Past that line, it topples.',
      tip: 'Low and wide wins. This is why heavy cargo goes near the floor and a loaded truck keeps its load low.'
    },
    {
      q: 'Why is a triangle the strongest shape for a frame, such as a bridge truss?',
      a: 'Its sides cannot change angle without changing length, so it stays rigid under load.',
      choices: [
        'Its sides cannot change angle without changing length, so it stays rigid under load.',
        'Its sides are longer than a square frame, so it spreads the load over more material.',
        'It has fewer joints than a square frame, so there is less chance of a weak corner.',
        'Its open center lets the wind pass through, so the frame carries less force.',
      ],
      why: 'A rectangle can lean into a parallelogram, but a triangle has no such freedom. A square frame needs a diagonal brace to become rigid.',
      tip: 'Triangles are rigid by shape. See a wobbling square gate? Add one diagonal and it locks.'
    }
  ]
};
