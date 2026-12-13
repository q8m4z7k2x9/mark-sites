export default {
  id: 'mk',
  name: 'Mathematics Knowledge',
  abbr: 'MK',
  color: '#ff8f6b',
  blurb: 'Formulas and short problems: fractions, percents, algebra, geometry, and basic statistics.',
  tips: [
    'Memorize the formulas for area, circumference, volume, the Pythagorean theorem, and the angles of a triangle before test day.',
    'No calculator is allowed. Memorize the squares up to 15^2 and the 3-4-5 and 5-12-13 triangles.',
    'Plug the answer choices into the equation when you solve for x, and start with the middle choice.',
    'When you add or subtract fractions, find a common denominator first and reduce the answer at the end.',
    'Percent change is the change divided by the original amount.',
    'Angles in a triangle add to 180 and angles on a straight line add to 180.',
    'For x^2 + bx + c, find two numbers that multiply to c and add to b.',
    'Estimate the answer first, then eliminate the answer choices that are too far from your estimate.'
  ],
  cards: [
    {
      q: 'What is 8 + 2 × 5 - 6?',
      a: '12',
      choices: ['44', '12', '18', '10'],
      why: 'Multiply before you add or subtract, so 2 × 5 = 10. Then 8 + 10 - 6 = 12.',
      tip: 'Use PEMDAS: Parentheses, Exponents, Multiply and Divide, Add and Subtract. Multiply and divide rank the same, so work from left to right.'
    },
    {
      q: 'What is 3/4 + 1/6?',
      a: '11/12',
      choices: ['4/10', '5/12', '11/12', '7/12'],
      why: 'The least common denominator is 12, so 3/4 becomes 9/12 and 1/6 becomes 2/12. Then 9/12 + 2/12 = 11/12.',
      tip: 'If the denominators have no small common multiple, multiply them together to get one, then reduce at the end.'
    },
    {
      q: 'Write 0.375 as a fraction in lowest terms.',
      a: '3/8',
      choices: ['3/8', '375/100', '7/8', '3/4'],
      why: '0.375 means 375/1000. Divide the top and the bottom by 125 to get 3/8.',
      tip: 'Memorize the eighths: 0.125 = 1/8, 0.25 = 2/8, 0.375 = 3/8, 0.5 = 4/8, 0.625 = 5/8, 0.75 = 6/8, 0.875 = 7/8.'
    },
    {
      q: 'What is 15% of 60?',
      a: '9',
      choices: ['6', '15', '90', '9'],
      why: 'Change the percent to a decimal and multiply: 0.15 × 60 = 9.',
      tip: 'Find 10% by moving the decimal point one place left, then build up. 10% of 60 is 6 and 5% is 3, so 15% is 9.'
    },
    {
      q: 'A jacket costs 40 dollars. The price rises to 50 dollars. What is the percent increase?',
      a: '25%',
      choices: ['10%', '25%', '20%', '125%'],
      why: 'The change is 50 - 40 = 10. Divide the change by the original amount: 10/40 = 0.25, which is 25%.',
      tip: 'Percent change is always the change divided by the original amount, never by the new amount.'
    },
    {
      q: 'What is (2^3)^2?',
      a: '64',
      choices: ['32', '12', '64', '512'],
      why: 'A power of a power multiplies the exponents, so 2^3 raised to the 2 becomes 2^6. Then 2^6 = 64.',
      tip: 'Power of a power: multiply the exponents. Product of powers: add them. Quotient of powers: subtract them.'
    },
    {
      q: 'What is sqrt(49) + sqrt(81)?',
      a: '16',
      choices: ['16', '130', '14', '32'],
      why: 'sqrt(49) = 7 and sqrt(81) = 9. Then 7 + 9 = 16.',
      tip: 'You cannot split a square root across a sum. sqrt(49) + sqrt(81) is not sqrt(130), so simplify each root first.'
    },
    {
      q: 'What is -7 - (-12)?',
      a: '5',
      choices: ['-19', '-5', '19', '5'],
      why: 'Subtracting a negative number is the same as adding: -7 + 12 = 5.',
      tip: 'Two minus signs in a row turn into a plus. On a number line, start at -7 and move 12 steps up to reach 5.'
    },
    {
      q: 'Solve for x: 3x - 5 = 16.',
      a: 'x = 7',
      choices: ['x = 21', 'x = 11', 'x = 7', 'x = 3'],
      why: 'Add 5 to both sides to get 3x = 21. Then divide both sides by 3 to get x = 7.',
      tip: 'Undo operations in reverse order. Undo the subtraction first, then undo the multiplication.'
    },
    {
      q: 'Multiply (x + 3)(x - 5).',
      a: 'x^2 - 2x - 15',
      choices: ['x^2 - 2x - 15', 'x^2 + 2x - 15', 'x^2 - 15', 'x^2 - 2x + 15'],
      why: 'Use FOIL. First: x × x = x^2. Outer: x × -5 = -5x. Inner: 3 × x = 3x. Last: 3 × -5 = -15. Combine -5x + 3x to get -2x.',
      tip: 'Check the middle term fast: add the two constants, 3 + (-5) = -2, so the middle term is -2x.'
    },
    {
      q: 'Factor x^2 - 16.',
      a: '(x + 4)(x - 4)',
      choices: ['(x - 4)(x - 4)', '(x + 4)(x - 4)', '(x + 4)(x + 4)', '(x + 8)(x - 2)'],
      why: 'This is a difference of two squares: a^2 - b^2 = (a + b)(a - b). Here a = x and b = 4.',
      tip: 'A squared term minus a perfect square, with no middle term, is always a difference of squares.'
    },
    {
      q: 'Solve x^2 - 5x + 6 = 0.',
      a: 'x = 2 or x = 3',
      choices: ['x = -2 or x = -3', 'x = 1 or x = 6', 'x = 5 or x = 6', 'x = 2 or x = 3'],
      why: 'Factor the left side: x^2 - 5x + 6 = (x - 2)(x - 3). Set each factor to zero, so x = 2 or x = 3.',
      tip: 'Find two numbers that multiply to the last term (6) and add to the middle term (-5). Here they are -2 and -3.'
    },
    {
      q: 'Two numbers are in the ratio 3 to 5, and their sum is 40. What are the numbers?',
      a: '15 and 25',
      choices: ['15 and 25', '12 and 28', '20 and 20', '24 and 16'],
      why: 'The ratio has 3 + 5 = 8 parts. Each part is 40 ÷ 8 = 5. So the numbers are 3 × 5 = 15 and 5 × 5 = 25.',
      tip: 'Add the ratio numbers to get the total parts, then divide the given total by the number of parts.'
    },
    {
      q: 'Two angles of a triangle measure 45 degrees and 65 degrees. What is the third angle?',
      a: '70 degrees',
      choices: ['110 degrees', '90 degrees', '70 degrees', '20 degrees'],
      why: 'The angles of a triangle add to 180 degrees. 180 - 45 - 65 = 70.',
      tip: 'The largest angle faces the longest side. If two angles are equal, the sides opposite them are equal too.'
    },
    {
      q: 'Two angles sit on a straight line. One angle is 115 degrees. What is the other angle?',
      a: '65 degrees',
      choices: ['25 degrees', '115 degrees', '295 degrees', '65 degrees'],
      why: 'Angles on a straight line add to 180 degrees, so 180 - 115 = 65.',
      tip: 'Supplementary angles add to 180 and complementary angles add to 90. C comes before S in the alphabet, and complementary is the smaller sum (90).'
    },
    {
      q: 'A right triangle has legs of 6 and 8. How long is the hypotenuse?',
      a: '10',
      choices: ['14', '10', '48', '100'],
      why: 'Use the Pythagorean theorem: 6^2 + 8^2 = 36 + 64 = 100. The square root of 100 is 10.',
      tip: 'This is a 3-4-5 triangle doubled. Learn 3-4-5, 5-12-13, and 8-15-17 so you can skip the work.'
    },
    {
      q: 'What is the area of a circle with radius 5?',
      a: '25pi',
      choices: ['25pi', '10pi', '5pi', '50pi'],
      why: 'Area = pi × r^2 = pi × 5^2 = 25pi, which is about 78.5.',
      tip: 'Area uses r^2 and circumference uses 2r, both times pi. If the question gives the diameter, cut it in half first.'
    },
    {
      q: 'A rectangle is 12 inches long and 5 inches wide. What is its perimeter, and what is its area?',
      a: 'Perimeter 34 inches, area 60 square inches',
      choices: ['Perimeter 17 inches, area 60 square inches', 'Perimeter 34 inches, area 17 square inches', 'Perimeter 34 inches, area 60 square inches', 'Perimeter 60 inches, area 34 square inches'],
      why: 'Perimeter = 2 × (length + width) = 2 × 17 = 34. Area = length × width = 12 × 5 = 60.',
      tip: 'Perimeter is a distance in inches and area is in square inches. Check the units in the answer choices before you pick.'
    },
    {
      q: 'What is the volume of a box that is 2 by 3 by 4 units?',
      a: '24 cubic units',
      choices: ['9 cubic units', '24 square units', '12 cubic units', '24 cubic units'],
      why: 'Volume of a rectangular box = length × width × height = 2 × 3 × 4 = 24.',
      tip: 'Volume answers carry cubic units. A cube with an edge of 4 has a volume of 4^3 = 64.'
    },
    {
      q: 'For the data 4, 7, 7, 9, 13, what are the mean, median and mode?',
      a: 'Mean 8, median 7, mode 7',
      choices: ['Mean 8, median 9, mode 13', 'Mean 8, median 7, mode 7', 'Mean 7, median 8, mode 9', 'Mean 40, median 7, mode 7'],
      why: 'The sum is 40 and there are 5 values, so the mean is 40 ÷ 5 = 8. The middle value of the ordered list is 7. The value that repeats most is 7.',
      tip: 'Median means the middle, so sort the list first. With an even number of values, average the two middle ones.'
    }
  ]
};
