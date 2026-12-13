export default [
  {
    q: "What is 5 + 3 x (8 - 4)^2?",
    a: "53.",
    choices: ["17.", "24.", "53.", "1024."],
    why: "Do the parentheses first: 8 - 4 = 4. Then the exponent: 4^2 = 16. Then multiply: 3 x 16 = 48. Then add: 5 + 48 = 53.",
    tip: "Work the order PEMDAS, and treat exponents before multiplication. A number written as x times a squared bracket hides two steps, not one."
  },
  {
    q: "What is 0.6 divided by 0.15?",
    a: "4.",
    choices: ["4.", "0.4.", "40.", "2.5."],
    why: "Move both decimal points two places to the right to clear the decimals: 0.6 becomes 60 and 0.15 becomes 15. Then 60 divided by 15 equals 4.",
    tip: "When you divide by a decimal, slide both decimal points the same number of places. The answer does not change."
  },
  {
    q: "What is 2/3 divided by 4/9?",
    a: "3/2, which is 1 1/2.",
    choices: ["8/27, which is about 0.3.", "3/2, which is 1 1/2.", "2/3, which is about 0.67.", "27/8, which is 3 3/8."],
    why: "To divide by a fraction, multiply by its reciprocal: 2/3 x 9/4. That gives 18/12, which reduces to 3/2.",
    tip: "Dividing by a fraction is multiplying by the flipped fraction. Flip the second fraction, then multiply straight across."
  },
  {
    q: "What is 40 percent of 25 percent of 80?",
    a: "8.",
    choices: ["20.", "32.", "65.", "8."],
    why: "First find 25 percent of 80, which is one quarter, so 20. Then find 40 percent of 20, which is 8.",
    tip: "With two percents stacked, work from the inside out. 25 percent is a quarter, and 40 percent is four tenths, so both steps are easy by hand."
  },
  {
    q: "A price falls by 25 percent and then rises by 25 percent. What is the overall change?",
    a: "A net drop of 6.25 percent.",
    choices: ["No change.", "A net rise of 6.25 percent.", "A net drop of 6.25 percent.", "A net drop of 50 percent."],
    why: "Start with 100. A 25 percent drop leaves 75. A 25 percent rise adds one quarter of 75, which is 18.75, so the new price is 93.75. That is 6.25 below the start.",
    tip: "A drop and a rise of the same percent never cancel. Multiply the factors: 0.75 x 1.25 = 0.9375, a loss of 6.25 percent."
  },
  {
    q: "What is 2^5 divided by 2^2?",
    a: "8.",
    choices: ["8.", "2.", "4.", "10."],
    why: "2^5 is 32 and 2^2 is 4, so 32 divided by 4 equals 8. The short way uses the quotient rule: 2^5 divided by 2^2 equals 2^3, which is 8.",
    tip: "When you divide powers of the same base, subtract the exponents. Do not divide the bases."
  },
  {
    q: "What is the square root of 144 plus 3^2?",
    a: "21.",
    choices: ["15.", "18.", "9.", "21."],
    why: "The square root of 144 is 12, and 3^2 is 9. Then 12 + 9 = 21.",
    tip: "Take each part on its own before you add. A root and an exponent in the same expression are separate jobs."
  },
  {
    q: "What is (-3)^2 - (-2)^3?",
    a: "17.",
    choices: ["1.", "17.", "-17.", "5."],
    why: "(-3)^2 is 9 because a negative times a negative is positive. (-2)^3 is -8 because an odd power keeps the sign. Then 9 - (-8) = 9 + 8 = 17.",
    tip: "Even powers of a negative number give a positive result; odd powers keep the negative sign. Watch the cube."
  },
  {
    q: "What is -4 + 3 x (-2)?",
    a: "-10.",
    choices: ["2.", "-2.", "-10.", "10."],
    why: "Multiply first: 3 x (-2) = -6. Then -4 + (-6) = -10.",
    tip: "Multiplication comes before addition, even with negative numbers. Add the two negatives at the end."
  },
  {
    q: "Solve for x: 2(x - 3) = x + 5.",
    a: "x = 11.",
    choices: ["x = 1.", "x = 8.", "x = -11.", "x = 11."],
    why: "Distribute the 2 to get 2x - 6 = x + 5. Subtract x from both sides: x - 6 = 5. Add 6 to both sides: x = 11.",
    tip: "Clear the parentheses first, then collect the x terms on one side and the plain numbers on the other."
  },
  {
    q: "Solve for x: 4x + 7 = 2x - 1.",
    a: "x = -4.",
    choices: ["x = 4.", "x = -4.", "x = -1.", "x = -8."],
    why: "Subtract 2x from both sides: 2x + 7 = -1. Subtract 7: 2x = -8. Divide by 2: x = -4. Check: 4(-4) + 7 = -9 and 2(-4) - 1 = -9.",
    tip: "Move the smaller x term so the coefficient stays positive. It saves a sign mistake at the end."
  },
  {
    q: "What is 3/4 of 2/5?",
    a: "3/10.",
    choices: ["3/10.", "5/9.", "3/20.", "8/15."],
    why: "The word of means multiply: 3/4 x 2/5. The 2 and the 4 cancel to 1 and 2, so the answer is 3/10.",
    tip: "Cancel top with bottom before you multiply. It keeps the numbers small and the answer already reduced."
  },
  {
    q: "Factor x^2 + 7x + 12.",
    a: "(x + 3)(x + 4).",
    choices: ["(x + 2)(x + 6).", "(x - 3)(x - 4).", "(x + 3)(x + 4).", "(x + 1)(x + 12)."],
    why: "Find two numbers that multiply to 12 and add to 7. They are 3 and 4, so the factors are (x + 3) and (x + 4).",
    tip: "Multiply to the last term, add to the middle term. Both numbers are positive here because the middle term is positive."
  },
  {
    q: "What is the slope of the line through the points (1, 2) and (4, 11)?",
    a: "3.",
    choices: ["1/3.", "3.", "9.", "-3."],
    why: "Slope is the change in y divided by the change in x. The change in y is 11 - 2 = 9 and the change in x is 4 - 1 = 3, so the slope is 9/3 = 3.",
    tip: "Slope is rise over run. Subtract in the same order on top and bottom, or the sign flips."
  },
  {
    q: "A triangle has a base of 10 inches and a height of 6 inches. What is its area?",
    a: "30 square inches.",
    choices: ["30 square inches.", "60 square inches.", "16 square inches.", "15 square inches."],
    why: "The area of a triangle is one half times base times height: 0.5 x 10 x 6 = 30.",
    tip: "A triangle is half of a rectangle with the same base and height. Do not forget the one half."
  },
  {
    q: "A trapezoid has parallel sides of 6 and 10 with a height of 4. What is its area?",
    a: "32 square units.",
    choices: ["64 square units.", "40 square units.", "20 square units.", "32 square units."],
    why: "The area is the average of the parallel sides times the height: (6 + 10) divided by 2 equals 8, and 8 x 4 = 32.",
    tip: "Average the two parallel sides, then multiply by the height. The average of the sides is the width of the matching rectangle."
  },
  {
    q: "What is the volume of a cylinder with radius 3 and height 5?",
    a: "45pi cubic units, about 141.4.",
    choices: ["15pi cubic units, about 47.1.", "90pi cubic units, about 282.7.", "45pi cubic units, about 141.4.", "30pi cubic units, about 94.2."],
    why: "The volume of a cylinder is pi times the radius squared times the height: pi x 9 x 5 = 45pi.",
    tip: "Cylinder volume is the area of the circle on the end times the height. Square the radius first, not the diameter."
  },
  {
    q: "What is the median of 3, 8, 5, 12, 7 and 9?",
    a: "7.5.",
    choices: ["7.", "7.5.", "8.", "9."],
    why: "Sort the list: 3, 5, 7, 8, 9, 12. There are 6 values, so average the two middle ones: (7 + 8) divided by 2 = 7.5.",
    tip: "Median always starts with a sorted list. An even count means average the two middle values."
  },
  {
    q: "A bag holds 3 red, 5 blue and 2 green marbles. What is the probability of drawing a blue marble?",
    a: "1/2, or 50 percent.",
    choices: ["1/5, or 20 percent.", "5/7, or about 71 percent.", "3/10, or 30 percent.", "1/2, or 50 percent."],
    why: "There are 3 + 5 + 2 = 10 marbles in all, and 5 of them are blue. The probability is 5/10, which reduces to 1/2.",
    tip: "Probability is the number of wanted outcomes over the total. Always add every group to get the total."
  },
  {
    q: "A recipe uses 2 cups of flour for every 3 servings. How much flour do 12 servings need?",
    a: "8 cups.",
    choices: ["8 cups.", "6 cups.", "18 cups.", "4 cups."],
    why: "12 servings is 4 times 3 servings. Multiply the flour by the same factor: 2 x 4 = 8 cups.",
    tip: "Set up a proportion: 2/3 equals x/12. Cross multiply to get 3x = 24, so x = 8."
  }
];
