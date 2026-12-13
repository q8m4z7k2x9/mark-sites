export const ar = {
  id: "ar",
  title: "Arithmetic Reasoning rules",
  intro:
    "Every word problem is a plan, not a guess. Find what the question wants, write the steps in order, and let the units tell you which operation to use.",
  groups: [
    {t:"Easy Math — step by step",items:[
{t:"Addition: make 10",rule:"Round one number up, then add rest.",ex:[["47+38","47+3=50, +35=85"]],note:"Small pieces."},
{t:"Subtraction: count up",rule:"Jump from small to big.",ex:[["82-47","47 to 50 =3, 50 to 82=32, total35"]],note:"Easier than borrowing."},
{t:"Multiplication: break apart",rule:"Split tens and ones.",ex:[["23 x 6","20x6=120, 3x6=18, total138"]],note:"One piece at a time."},
{t:"Long division: 4 moves",rule:"Divide, multiply, subtract, bring down.",ex:[["864 / 6","8/6=1 rest2, 26/6=4 rest2, 24/6=4, answer144"]],note:"Repeat same 4 moves."},
{t:"Fractions",rule:"Same bottom first, then add tops.",ex:[["1/2+1/4","2/4+1/4=3/4"]],note:"Bottom stays."},
{t:"Percent: 10% trick",rule:"Find 10%, build answer.",ex:[["20% of 80","10%=8, double=16"]],note:"Fast."},
{t:"Algebra: undo opposite",rule:"Do opposite both sides.",ex:[["x+7=15","subtract7, x=8"]],note:"Keep balanced."}]},
    {
      t: "Set up the problem",
      items: [
        {
          t: "Find the question first",
          rule: "Read the last sentence before you look at the numbers. It tells you what to find, so you can see which numbers matter.",
          ex: [
            ["A unit has 60 soldiers. 15 are on leave. How many are on duty?", "On duty = 60 - 15 = 45"],
          ],
          note: "Half of a word problem is choosing the right operation. The last sentence names it.",
        },
        {
          t: "Write the units into the equation",
          rule: "Put the unit into the line of work. If the answer must be dollars per pound, divide dollars by pounds.",
          ex: [
            ["6 dollars for 5 pounds", "6 / 5 = 1.20 dollars per pound"],
            ["300 miles in 12 gallons", "300 / 12 = 25 miles per gallon"],
          ],
          note: "Per means divide. The unit shows the operation.",
        },
        {
          t: "Write one step per line",
          rule: "Write the steps on scratch paper in order, then do the arithmetic. Do not hold the whole problem in your head.",
          ex: [
            ["3 boxes at 4 dollars and 2 boxes at 5 dollars", "12 + 10 = 22 dollars"],
          ],
          note: "A written chain is easy to check. A number in your head is not.",
        },
      ],
    },
    {
      t: "Percents",
      items: [
        {
          t: "Percent of a number",
          rule: "Move the decimal point two places left to make a decimal, then multiply.",
          ex: [
            ["15% of 60", "0.15 x 60 = 9"],
            ["40% of 25", "0.4 x 25 = 10"],
          ],
          note: "10% is the easy base. Ten percent of 60 is 6, and 5% is 3, so 15% is 9.",
        },
        {
          t: "Percent change",
          rule: "Divide the change by the starting amount. Never divide by the new amount.",
          ex: [
            ["40 rises to 50", "change 10, 10 / 40 = 0.25 = 25%"],
            ["80 falls to 60", "change 20, 20 / 80 = 0.25 = 25% off"],
          ],
          note: "The starting value is the base. Dividing by the new value is always wrong.",
        },
        {
          t: "Discount, then tax",
          rule: "Take the discount first, then add tax to the new price.",
          ex: [
            ["120 dollars, 10% off, then 5% tax", "120 x 0.9 = 108, 108 x 1.05 = 113.40"],
          ],
          note: "Tax on the old price is the common trap.",
        },
        {
          t: "A rise then a fall",
          rule: "A rise and a fall of the same percent do not cancel. Multiply the factors.",
          ex: [
            ["100 rises 20% then falls 20%", "100 x 1.2 = 120, 120 x 0.8 = 96, a 4% loss"],
          ],
          note: "The second percent comes from the new, bigger number.",
        },
        {
          t: "Find the original price",
          rule: "After an increase, the new price is the old price times 1 plus the rate. Divide to go back.",
          ex: [
            ["After a 20% rise the price is 96", "96 / 1.2 = 80"],
            ["After 25% off the price is 45", "45 / 0.75 = 60"],
          ],
          note: "Divide by 1.2, not by 0.2. Then check by applying the percent change to your answer.",
        },
      ],
    },
    {
      t: "Ratios and proportions",
      items: [
        {
          t: "Ratio parts",
          rule: "Add the ratio numbers to get the parts, then divide the total by the parts.",
          ex: [
            ["Ratio 2 to 3, total 45", "5 parts, 45 / 5 = 9, red is 2 x 9 = 18"],
          ],
          note: "One part is the unit. Do not divide the total by just one ratio number.",
        },
        {
          t: "Set two ratios equal",
          rule: "Write the proportion, then cross multiply.",
          ex: [
            ["3/2 = 12/x", "3x = 24, x = 8"],
          ],
          note: "Cross multiply means top times the opposite bottom.",
        },
        {
          t: "Map and model scale",
          rule: "Multiply the map distance by the scale.",
          ex: [
            ["1 inch stands for 30 miles, 4.5 inches apart", "4.5 x 30 = 135 miles"],
          ],
          note: "Break 4.5 into 4 and 0.5: 120 plus 15 is 135.",
        },
      ],
    },
    {
      t: "Averages",
      items: [
        {
          t: "Average is a total in disguise",
          rule: "Average is total divided by the count. To go back, multiply the average by the count.",
          ex: [
            ["80, 85, 90, 95", "total 350, 350 / 4 = 87.5"],
            ["Average 80 on 4 tests", "total 80 x 4 = 320"],
          ],
          note: "Most average questions are faster with totals than with averages.",
        },
        {
          t: "Reach a higher average",
          rule: "Multiply each average by its count, subtract the totals you have, and the rest is the score you need.",
          ex: [
            ["Four scores average 80, want 84 after five", "84 x 5 = 420, 80 x 4 = 320, need 100"],
          ],
          note: "Never average averages. Turn each one into a total first.",
        },
        {
          t: "Weighted average",
          rule: "Multiply each group by its count, add, then divide by all the items.",
          ex: [
            ["10 workers at 90 and 30 workers at 70", "(900 + 2100) / 40 = 75"],
          ],
          note: "A bigger group pulls the average toward itself.",
        },
      ],
    },
    {
      t: "Rates: speed, work and fuel",
      items: [
        {
          t: "Speed triangle",
          rule: "Speed is distance divided by time. Time is distance divided by speed. Distance is speed times time.",
          ex: [
            ["150 miles in 2.5 hours", "150 / 2.5 = 60 miles per hour"],
            ["150 miles at 50 miles per hour", "150 / 50 = 3 hours"],
          ],
          note: "Double both numbers to clear a decimal: 300 / 5 is the same as 150 / 2.5.",
        },
        {
          t: "Two workers on one job",
          rule: "Add the rates, not the times.",
          ex: [
            ["One hose fills a tank in 6 hours, another in 3 hours", "1/6 + 1/3 = 1/2 tank each hour, so 2 hours"],
          ],
          note: "Adding 6 and 3 and halving gives 4.5 hours. That is wrong, because both work at the same time.",
        },
        {
          t: "Workers and days",
          rule: "Multiply workers by time to get the total work, then divide by the new number of workers.",
          ex: [
            ["3 workers need 8 days", "24 worker-days, 24 / 4 = 6 days for 4 workers"],
          ],
          note: "More workers means less time.",
        },
        {
          t: "Fuel and pay",
          rule: "Multiply the rate by the amount to get the total.",
          ex: [
            ["18 miles per gallon, 7.5 gallons", "18 x 7.5 = 135 miles"],
            ["12 dollars an hour, 6.5 hours", "12 x 6.5 = 78 dollars"],
          ],
          note: "Break the decimal: 18 x 7 is 126, plus half of 18 is 9, so 135.",
        },
      ],
    },
    {
      t: "Fractions, mixed numbers and units",
      items: [
        {
          t: "A fraction of a number",
          rule: "Divide by the bottom number, then multiply by the top number.",
          ex: [
            ["3/8 of 240", "240 / 8 = 30, 30 x 3 = 90"],
          ],
          note: "The word of means multiply.",
        },
        {
          t: "Mixed numbers",
          rule: "Change mixed numbers to single fractions before you add or subtract.",
          ex: [
            ["2 1/4 - 3/4", "9/4 - 3/4 = 6/4 = 1 1/2"],
          ],
          note: "Borrowing from the whole number is where most errors happen.",
        },
        {
          t: "Minutes and square units",
          rule: "Turn minutes into a fraction of an hour before you use a per hour rate. For area, square the conversion.",
          ex: [
            ["45 miles per hour for 20 minutes", "20 minutes is 1/3 hour, 45 x 1/3 = 15 miles"],
            ["12 feet by 15 feet, in square yards", "180 square feet / 9 = 20 square yards"],
          ],
          note: "Three feet in a yard means nine square feet in a square yard.",
        },
      ],
    },
    {
      t: "Interest and answer choices",
      items: [
        {
          t: "Simple interest",
          rule: "Interest is principal times rate times years. It never compounds.",
          ex: [
            ["800 dollars at 5% for 3 years", "800 x 0.05 x 3 = 120 dollars"],
          ],
          note: "Find one year first, then multiply by the years.",
        },
        {
          t: "Plug in the choices",
          rule: "Put an answer choice into the problem and see if it fits. Start near the middle.",
          ex: [
            ["Choices 5, 7 and 9 for 3x - 5 = 16", "3(7) - 5 = 16, so x = 7"],
          ],
          note: "One check is faster than a full solve.",
        },
        {
          t: "Estimate first",
          rule: "Round to easy numbers, then pick the choice near your estimate.",
          ex: [
            ["48 x 21", "50 x 20 = 1000, true answer 1008"],
          ],
          note: "Round one number up and one down so the errors partly offset each other.",
        },
      ],
    },
  ],
};

const longHand = {
  t: "Long multiplication and long division",
  items: [
    {
      t: "Long multiplication: one digit below",
      rule: "Start at the right column and work left. Write the ones digit of each step and carry the tens digit above the next column.",
      work: ["   432", "x    7", "------", "  3024"],
      ex: [
        ["2 x 7 = 14", "write 4, carry 1"],
        ["3 x 7 = 21, plus 1 = 22", "write 2, carry 2"],
        ["4 x 7 = 28, plus 2 = 30", "write 30, answer 3024"],
      ],
      note: "Say the carry out loud at first. A dropped carry is the most common mistake.",
    },
    {
      t: "Long multiplication: two digits below",
      rule: "Make one full row for each digit on the bottom. The row for the tens digit starts one place to the left.",
      work: ["    432", "x    27", "-------", "   3024", "   8640", "-------", "  11664"],
      ex: [
        ["432 x 7", "3024"],
        ["432 x 20", "8640"],
        ["3024 + 8640", "11664"],
      ],
      note: "The zero at the end of the second row is the shift. It makes the 2 worth twenty, not two.",
    },
    {
      t: "Where the decimal point goes",
      rule: "Multiply with the points ignored. Then count the digits after the point in both numbers and give the answer that many places.",
      ex: [
        ["1.2 x 0.3", "12 x 3 = 36, two places, answer 0.36"],
        ["0.25 x 40", "25 x 40 = 1000, two places, answer 10"],
        ["2.5 x 1.5", "25 x 15 = 375, two places, answer 3.75"],
      ],
      note: "Count the places, do not guess. One place plus one place makes two places.",
    },
    {
      t: "Long division: the four moves",
      rule: "Divide, multiply, subtract, bring down. Say those four words for each digit and the answer builds itself.",
      work: [
        "864 / 6",
        "8 / 6 = 1, rest 2",
        "bring down 6, 26 / 6 = 4, rest 2",
        "bring down 4, 24 / 6 = 4, rest 0",
        "answer 144",
      ],
      ex: [
        ["8 / 6", "1 x 6 = 6, subtract, rest 2"],
        ["26 / 6", "4 x 6 = 24, rest 2"],
        ["24 / 6", "4 x 6 = 24, rest 0"],
      ],
      note: "Each quotient digit sits above the last digit you used, not at the far left.",
    },
    {
      t: "Guess, multiply, subtract, bring down",
      rule: "Guess how many times the divisor fits, multiply the guess by the divisor, subtract, then bring down the next digit. The rest must stay smaller than the divisor.",
      work: [
        "4536 / 12",
        "45 / 12 = 3, rest 9",
        "bring down 3, 93 / 12 = 7, rest 9",
        "bring down 6, 96 / 12 = 8, rest 0",
        "answer 378",
      ],
      ex: [
        ["3 x 12 = 36 from 45", "rest 9"],
        ["7 x 12 = 84 from 93", "rest 9"],
        ["8 x 12 = 96 from 96", "rest 0"],
      ],
      note: "A rest as big as the divisor, or a rest below zero, means the guess was wrong. Change it by one and try again.",
    },
    {
      t: "Check a division answer",
      rule: "Quotient times divisor, plus the rest, gives the number you started with.",
      ex: [
        ["158 / 7 = 22 rest 4", "22 x 7 = 154, plus 4 = 158"],
        ["4536 / 12 = 378", "378 x 12 = 4536"],
      ],
      note: "This check takes five seconds. Do it after every long division on the test.",
    },
    {
      t: "A rest as a decimal",
      rule: "Put the rest over the divisor, then divide it out.",
      ex: [
        ["73 / 8 = 9 rest 1", "1 / 8 = 0.125, answer 9.125"],
        ["50 / 4 = 12 rest 2", "2 / 4 = 0.5, answer 12.5"],
      ],
      note: "Answer choices are often decimals, so learn both forms of the same answer.",
    },
    {
      t: "A decimal in the divisor",
      rule: "Move the point in the divisor right until it is a whole number. Move the point in the other number the same number of places.",
      ex: [
        ["12 / 0.4", "120 / 4 = 30"],
        ["4.5 / 0.15", "450 / 15 = 30"],
        ["0.9 / 0.03", "90 / 3 = 30"],
      ],
      note: "Both points move together. Only the look of the numbers changes, not the value of the answer.",
    },
  ],
};

export const mk = {
  id: "mk",
  title: "Mathematics Knowledge rules",
  intro:
    "No calculator, so speed comes from memory. Learn the order of operations, the golden rule for equations, and the formulas, then practice by hand.",
  groups: [
    {
      t: "Order of operations",
      items: [
        {
          t: "PEMDAS",
          rule: "Parentheses, exponents, multiply and divide, then add and subtract.",
          ex: [
            ["2 + 3 x 4", "3 x 4 = 12, then 2 + 12 = 14"],
            ["(2 + 3) x 4", "5 x 4 = 20"],
          ],
          note: "Left to right with no brackets gives 20 for the first one. Multiply first and you get 14.",
        },
        {
          t: "Multiply and divide are equal rank",
          rule: "When multiply and divide are both there, work from left to right.",
          ex: [
            ["12 / 3 x 2", "12 / 3 = 4, then 4 x 2 = 8"],
          ],
          note: "Division does not wait for multiplication. The order is simply left to right.",
        },
      ],
    },
    {
      t: "Signed numbers",
      items: [
        {
          t: "Minus times minus",
          rule: "Minus times minus is plus. Plus times minus is minus.",
          ex: [
            ["-3 x -4", "12"],
            ["-3 x 4", "-12"],
          ],
          note: "Count the minus signs. Two make a plus, one keeps the minus.",
        },
        {
          t: "Subtracting a negative",
          rule: "Subtracting a negative number is the same as adding.",
          ex: [
            ["-7 - (-12)", "-7 + 12 = 5"],
            ["5 - (-3)", "5 + 3 = 8"],
          ],
          note: "Two minus signs in a row turn into a plus.",
        },
      ],
    },
    {
      t: "Fractions",
      items: [
        {
          t: "Add and subtract",
          rule: "Get a common denominator, then add or subtract the top numbers only.",
          ex: [
            ["3/4 + 1/6", "9/12 + 2/12 = 11/12"],
            ["5/6 - 1/2", "5/6 - 3/6 = 2/6 = 1/3"],
          ],
          note: "Never add the bottom numbers. The size of the pieces stays the same.",
        },
        {
          t: "Multiply",
          rule: "Multiply top times top and bottom times bottom, then reduce.",
          ex: [
            ["2/3 x 9/4", "18/12 = 3/2 = 1 1/2"],
          ],
          note: "Cancel first to keep the numbers small: the 2 and the 4 become 1 and 2.",
        },
        {
          t: "Divide",
          rule: "Flip the second fraction and multiply.",
          ex: [
            ["2/3 / 4/9", "2/3 x 9/4 = 18/12 = 3/2"],
          ],
          note: "Only the second fraction flips. The first one stays as it is.",
        },
        {
          t: "Mixed numbers and whole numbers",
          rule: "Change mixed numbers to single fractions first. A whole number can sit over 1.",
          ex: [
            ["2 1/2 x 2/5", "5/2 x 2/5 = 10/10 = 1"],
            ["4 x 3/8", "4/1 x 3/8 = 12/8 = 3/2"],
          ],
          note: "Mixed numbers cannot be multiplied part by part.",
        },
      ],
    },
    {
      t: "Decimals and percents",
      items: [
        {
          t: "Decimal to fraction",
          rule: "Read the decimal by its place value, then reduce.",
          ex: [
            ["0.375", "375/1000 = 3/8"],
            ["0.6", "6/10 = 3/5"],
          ],
          note: "Learn the eighths: 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875.",
        },
        {
          t: "Percent to decimal",
          rule: "Move the point two places left. To go back to a percent, move it two places right.",
          ex: [
            ["35%", "0.35"],
            ["0.08", "8%"],
          ],
          note: "So 15% of 60 is 0.15 x 60 = 9.",
        },
        {
          t: "Percent change",
          rule: "Change divided by the original amount, then move the point two places right.",
          ex: [
            ["40 rises to 50", "10 / 40 = 0.25 = 25%"],
          ],
          note: "Divide by the original amount, never the new one.",
        },
      ],
    },
    {
      t: "Exponents and roots",
      items: [
        {
          t: "Multiplying powers",
          rule: "Same base: add the exponents.",
          ex: [
            ["x^2 x x^3", "x^5"],
            ["2^3 x 2^2", "2^5 = 32"],
          ],
          note: "The base does not change.",
        },
        {
          t: "Dividing powers",
          rule: "Same base: subtract the exponents.",
          ex: [
            ["x^5 / x^2", "x^3"],
            ["2^5 / 2^2", "2^3 = 8"],
          ],
          note: "Subtract the bottom exponent from the top exponent.",
        },
        {
          t: "Power of a power",
          rule: "Multiply the exponents.",
          ex: [
            ["(2^3)^2", "2^6 = 64"],
            ["(x^2)^4", "x^8"],
          ],
          note: "Do not add here. Adding is only for multiplying two powers.",
        },
        {
          t: "Zero, negative and roots",
          rule: "Any nonzero number to the zero power is 1. A negative exponent flips the base. A square root asks what number times itself gives the number.",
          ex: [
            ["5^0", "1"],
            ["2^-2", "1/4"],
            ["sqrt(144)", "12"],
          ],
          note: "sqrt(49) + sqrt(81) is 7 + 9 = 16. A root cannot be split across a plus sign.",
        },
      ],
    },
    {
      t: "Solving equations",
      items: [
        {
          t: "The golden rule",
          rule: "Whatever you do to one side, do to the other. Cross the equal sign and flip the operation.",
          ex: [
            ["x + 11 = 13", "x = 13 - 11 = 2"],
            ["x - 7 = 10", "x = 10 + 7 = 17"],
            ["4x = 20", "x = 20 / 4 = 5"],
            ["x / 3 = 6", "x = 6 x 3 = 18"],
          ],
          note: "Plus becomes minus, minus becomes plus, times becomes divide, divide becomes times.",
        },
        {
          t: "Two-step equations",
          rule: "Undo the addition or subtraction first, then the multiplication or division.",
          ex: [
            ["3x + 5 = 20", "3x = 15, x = 5"],
            ["2x - 7 = 9", "2x = 16, x = 8"],
          ],
          note: "Undo in the reverse order of the operations, like taking off shoes before socks.",
        },
        {
          t: "Variables on both sides",
          rule: "Move the x terms to one side and the plain numbers to the other, then solve.",
          ex: [
            ["2(x - 3) = x + 5", "2x - 6 = x + 5, x = 11"],
            ["4x + 7 = 2x - 1", "2x = -8, x = -4"],
          ],
          note: "Subtract the smaller x term, so the coefficient stays positive.",
        },
        {
          t: "Distribute",
          rule: "Multiply the outside number by every term inside the brackets.",
          ex: [
            ["3(x + 4)", "3x + 12"],
            ["-2(x - 5)", "-2x + 10"],
          ],
          note: "The minus sign belongs to the 2, so the last term turns positive.",
        },
        {
          t: "Combine like terms",
          rule: "Only terms with the same letter and the same power can merge.",
          ex: [
            ["5x + 3x", "8x"],
            ["5x + 3", "stays 5x + 3"],
            ["2x^2 + 3x^2", "5x^2"],
          ],
          note: "x and x^2 are not like terms, so they never add together.",
        },
      ],
    },
    {
      t: "Factoring",
      items: [
        {
          t: "Take out the common factor",
          rule: "Find the largest number or letter in every term and pull it out front.",
          ex: [
            ["6x + 9", "3(2x + 3)"],
            ["x^2 + x", "x(x + 1)"],
          ],
          note: "Always look for a common factor before anything else.",
        },
        {
          t: "Difference of squares",
          rule: "A squared term minus a perfect square, with no middle term, factors into a plus and a minus pair.",
          ex: [
            ["x^2 - 16", "(x + 4)(x - 4)"],
            ["x^2 - 49", "(x + 7)(x - 7)"],
          ],
          note: "This pattern comes up often, so learn it by sight.",
        },
        {
          t: "Trinomials",
          rule: "Find two numbers that multiply to the last term and add to the middle term.",
          ex: [
            ["x^2 + 7x + 12", "(x + 3)(x + 4), since 3 x 4 = 12 and 3 + 4 = 7"],
            ["x^2 - 5x + 6", "(x - 2)(x - 3), so x = 2 or x = 3"],
          ],
          note: "To solve, set each factor to zero.",
        },
      ],
    },
    {
      t: "Geometry",
      items: [
        {
          t: "Angles",
          rule: "Angles in a triangle add to 180. Angles on a straight line add to 180. A right angle is 90, and complementary angles add to 90.",
          ex: [
            ["Triangle with 45 and 65", "180 - 45 - 65 = 70 degrees"],
            ["115 degrees on a straight line", "180 - 115 = 65 degrees"],
          ],
          note: "Supplementary means 180. Complementary means 90. C comes before S, and complementary (90) is the smaller sum.",
        },
        {
          t: "Triangle area",
          rule: "Area of a triangle is one half times base times height.",
          ex: [
            ["Base 10, height 6", "0.5 x 10 x 6 = 30 square inches"],
          ],
          note: "The height must be measured straight up from the base, not along a slanted side.",
        },
        {
          t: "Pythagorean theorem",
          rule: "In a right triangle, a^2 + b^2 = c^2, where c is the side across from the right angle.",
          ex: [
            ["Legs 6 and 8", "36 + 64 = 100, c = 10"],
            ["Legs 3 and 4", "9 + 16 = 25, c = 5"],
          ],
          note: "Memorize the triples 3-4-5, 5-12-13 and 8-15-17.",
        },
        {
          t: "Circles",
          rule: "Area is pi times the radius squared. Circumference is 2 times pi times the radius.",
          ex: [
            ["Radius 5", "Area 25pi, circumference 10pi"],
            ["Diameter 8", "Radius 4, area 16pi"],
          ],
          note: "If the question gives the diameter, cut it in half first.",
        },
        {
          t: "Volume",
          rule: "Box volume is length times width times height. Cylinder volume is pi times radius squared times height. Trapezoid area is the average of the parallel sides times the height.",
          ex: [
            ["Box 2 by 3 by 4", "24 cubic units"],
            ["Cylinder, radius 3, height 5", "pi x 9 x 5 = 45pi"],
            ["Trapezoid sides 6 and 10, height 4", "(6 + 10) / 2 x 4 = 32"],
          ],
          note: "Volume answers wear cubic units, and area answers wear square units.",
        },
      ],
    },
    {
      t: "Statistics and probability",
      items: [
        {
          t: "Mean, median, mode",
          rule: "Mean is the total divided by the count. Median is the middle of the sorted list. Mode is the value that repeats most.",
          ex: [
            ["4, 7, 7, 9, 13", "mean 40 / 5 = 8, median 7, mode 7"],
            ["3, 5, 7, 8", "median (5 + 7) / 2 = 6"],
          ],
          note: "With an even number of values, average the two middle ones.",
        },
        {
          t: "Probability",
          rule: "Probability is the number of wanted outcomes over the total number of outcomes.",
          ex: [
            ["3 red, 5 blue, 2 green", "blue is 5/10 = 1/2"],
          ],
          note: "Add every group to get the total before you write the fraction.",
        },
      ],
    },
  ],
};

// Both math subtests need hand arithmetic, so the same group sits in each tab.
ar.groups.splice(1, 0, longHand);
mk.groups.splice(1, 0, longHand);
