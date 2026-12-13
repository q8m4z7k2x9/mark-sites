export default [
  {
    q: "A jigsaw item shows one large plain piece and one small odd piece. Which piece should you track first?",
    a: "The small odd piece.",
    choices: [
      "The large plain piece.",
      "Both pieces at the same time.",
      "The small odd piece.",
      "Neither piece. Start from the answer choices.",
    ],
    why: "A plain piece can fit in many places, so it tells you little. A piece with a notch, a point or a hook has only a few possible homes, which removes wrong choices fast.",
    tip: "Chase the weird piece, not the big one. The odd shape is the key to the lock."
  },
  {
    q: "Two answer choices both seem to fit the pieces. What is the fastest way to decide between them?",
    a: "Check the part of the shape nearest the outer edge, not the middle.",
    choices: [
      "Check the part of the shape nearest the outer edge, not the middle.",
      "Check the middle of the shape, where the pieces meet.",
      "Count the pieces in each choice and take the lowest count.",
      "Pick whichever choice looks the tidiest.",
    ],
    why: "Test writers build one near miss. It usually hides at the edge of the outline, where a small piece can be turned or dropped without changing the general look.",
    tip: "When two choices tie, walk the border. The trap lives on the edge."
  },
  {
    q: "One choice looks exactly like the original drawing, with nothing turned. Should that make you pick it?",
    a: "No. Looking familiar is not proof. Check the pieces before you trust it.",
    choices: [
      "Yes. If it matches the drawing, it is the answer.",
      "No. Looking familiar is not proof. Check the pieces before you trust it.",
      "Yes, but only when the pieces are large.",
      "No. The correct answer is never in the same position as the original.",
    ],
    why: "A choice that copies the original is easy to draw as a decoy. The right answer is often the same set of pieces in a new position, so familiarity alone tells you nothing.",
    tip: "Familiar is not the same as correct. Test the pieces, not your memory of the picture."
  },
  {
    q: "What is the quickest way to compare a curved edge in the original with a curved edge in a choice?",
    a: "Ask which side the curve bulges toward, using a nearby straight edge or corner as a reference.",
    choices: [
      "Measure the curve with your finger and compare the lengths.",
      "Ignore the curve and check the straight edges only.",
      "Pick the curve that looks rounder.",
      "Ask which side the curve bulges toward, using a nearby straight edge or corner as a reference.",
    ],
    why: "A curve that bulges the other way is a mirror, which is never allowed. Comparing the bulge with a fixed nearby feature is faster than judging the curve by itself.",
    tip: "Bulge toward the corner, or away from it? Say the direction out loud, then compare."
  },
  {
    q: "You are sure a piece fits, but none of the four choices works. What is the most likely mistake?",
    a: "You turned one piece in your head but left the others alone, or you flipped a piece instead of turning it.",
    choices: [
      "The test item is faulty and has no correct answer.",
      "You turned one piece in your head but left the others alone, or you flipped a piece instead of turning it.",
      "You counted the pieces wrong at the start.",
      "You spent too long on the item and lost your place.",
    ],
    why: "Your picture of the answer has to be built from every piece in the same turn. A single flipped piece makes a shape that no correct answer can match.",
    tip: "Before you reject all four, recheck the piece you trusted most. That is where the flip hides."
  },
  {
    q: "Should you follow the outline with your finger or your cursor, and why?",
    a: "Yes. Trace one edge at a time, starting at a corner.",
    choices: [
      "Yes. Trace one edge at a time, starting at a corner.",
      "No. Tracing with a finger is too slow. Check the middle first.",
      "Yes, but trace the whole outline in one fast sweep.",
      "No. Look at the four choices before you look at the outline.",
    ],
    why: "A slow trace keeps your eye on one edge instead of jumping around. Most wrong choices differ by a single small bump, and a jumpy eye skips right over it.",
    tip: "One edge, one corner, one pass. The cursor is your ruler."
  },
  {
    q: "About how much time does one Assembling Objects item get on the computer test?",
    a: "About 72 seconds, because the subtest gives 15 items in 18 minutes.",
    choices: [
      "About 36 seconds, because the subtest gives 15 items in 9 minutes.",
      "About 2 minutes, because the subtest gives 15 items in 30 minutes.",
      "About 72 seconds, because the subtest gives 15 items in 18 minutes.",
      "About 45 seconds, because the subtest gives 20 items in 15 minutes.",
    ],
    why: "On the paper test you get 25 items in 15 minutes, which is about 36 seconds each. Either way the pace is fast, so an item cannot be solved by slow, careful drawing. Use a fast filter instead: the odd feature, the piece count, or one connection.",
    tip: "About one minute an item on the computer test, half a minute on paper. If an item stalls past that, mark your best choice and move on."
  },
  {
    q: "You have 30 seconds left and three items have no answer. What should you do?",
    a: "Click a best guess on every unanswered item before the clock runs out.",
    choices: [
      "Leave them blank. A blank item is not scored as wrong.",
      "Go back to the first unanswered item and work slowly.",
      "Close the test and ask for a later retest date.",
      "Click a best guess on every unanswered item before the clock runs out.",
    ],
    why: "On the computer test you cannot return to an item once you move on, so an empty item scores nothing. A fast guess from the shapes at least has a chance.",
    tip: "Never leave a blank. Guess, then move."
  },
  {
    q: "A choice has all the right pieces and the correct outline, but two edges leave a thin gap. Is it correct?",
    a: "No. The pieces must meet exactly, with no gap and no overlap.",
    choices: [
      "Yes. A thin gap is allowed if the outline is close.",
      "No. The pieces must meet exactly, with no gap and no overlap.",
      "Yes, but only if the gap is at the outer edge.",
      "No. The pieces must overlap slightly to prove the fit.",
    ],
    why: "A gap means a piece is too small, in the wrong place or the wrong shape. The finished figure must have a clean, unbroken outline.",
    tip: "Look for daylight between pieces. A gap is a wrong piece, not a drawing flaw."
  },
  {
    q: "What is the trap of picking the choice that looks the neatest or most symmetrical?",
    a: "Neatness does not matter. Only the pieces and the outline decide the answer.",
    choices: [
      "Neatness does not matter. Only the pieces and the outline decide the answer.",
      "Pick the neatest choice. A tidy shape is usually correct.",
      "Pick the most symmetrical choice. Balance proves the fit.",
      "Pick the choice with the fewest pieces, because it is simplest.",
    ],
    why: "Wrong choices are often drawn to look tidy or balanced, because a pleasing shape is easy to accept without checking. The correct answer can look awkward or lopsided.",
    tip: "Judge the fit, never the beauty. Awkward can be right."
  },
  {
    q: "In a line-connecting item, what is the fastest note you can make before you compare choices?",
    a: "A short list of the joined pairs, such as 1 to 3, 2 to 4, 3 to 5.",
    choices: [
      "A quick sketch of the finished drawing.",
      "The total number of lines in the item.",
      "A short list of the joined pairs, such as 1 to 3, 2 to 4, 3 to 5.",
      "The angle of each line, measured by eye.",
    ],
    why: "The drawing changes as the points move, but the list never does. A written list turns a shape puzzle into a simple matching task.",
    tip: "Turn the picture into a list. Match lists, not drawings."
  },
  {
    q: "Which practice habit builds the most speed for this subtest?",
    a: "Short daily drills with real cut-out shapes that you turn by hand, timed with a clock.",
    choices: [
      "One long study night before the test, with no clock.",
      "Reading the rules of rotation over and over.",
      "Watching videos of solved items at normal speed.",
      "Short daily drills with real cut-out shapes that you turn by hand, timed with a clock.",
    ],
    why: "Turning paper pieces teaches your hands and eyes what rotation does to a shape. A timer then trains you to decide inside the real 30 second pace.",
    tip: "Cut, turn, time. Three shapes a day beats one long study night."
  }
];
