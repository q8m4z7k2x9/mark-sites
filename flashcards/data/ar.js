export default {
  id: 'ar',
  name: 'Arithmetic Reasoning',
  abbr: 'AR',
  color: '#f5b942',
  blurb: 'Word problems with whole numbers, fractions, percentages, ratios and rates. You pick the method and do the arithmetic.',
  tips: [
    'Read the last sentence first. It tells you what the question wants.',
    'Convert minutes to a fraction of an hour before you multiply a rate.',
    'For percent change, divide by the starting value, never the new value.',
    'For averages, work with totals: total = average times the number of items.',
    'Estimate the answer first, then compute. A big gap means a mistake.',
    'Units show the operation: miles per hour means miles divided by hours.',
    'Watch for how many more and how many left. They need subtraction, not division.',
    'If answer choices are given, plug them into the problem instead of solving it.'
  ],
  cards: [
    {
      q: 'A jacket costs 80 dollars and is on sale at 25 percent off. What is the sale price?',
      a: '60 dollars.',
      choices: ['20 dollars.', '60 dollars.', '55 dollars.', '75 dollars.'],
      why: '25 percent of 80 is 20 dollars, so the sale price is 80 minus 20 equals 60 dollars.',
      tip: '25 percent off means you pay 75 percent. Multiply 80 by 0.75 and you get 60 in one step.'
    },
    {
      q: 'A stock rises from 40 dollars to 50 dollars. What is the percent increase?',
      a: '25 percent.',
      choices: ['10 percent.', '20 percent.', '25 percent.', '30 percent.'],
      why: 'The change is 10 dollars. Divide the change by the start: 10 divided by 40 is 0.25, or 25 percent.',
      tip: 'Percent change always divides by the starting amount. Split 10 over 50 and you get the wrong answer, 20 percent.'
    },
    {
      q: 'A recipe uses 3 cups of flour for every 2 cups of sugar. If you use 12 cups of flour, how much sugar do you need?',
      a: '8 cups of sugar.',
      choices: ['8 cups of sugar.', '4 cups of sugar.', '6 cups of sugar.', '9 cups of sugar.'],
      why: 'Flour grew from 3 to 12, which is 4 times bigger. Sugar must grow 4 times too: 2 times 4 equals 8.',
      tip: 'Set it up as a proportion: 3/2 equals 12/x. Cross multiply to get 3x equals 24, so x equals 8.'
    },
    {
      q: 'On a map, 1 inch represents 30 miles. Two towns are 4.5 inches apart on the map. How far apart are they in real life?',
      a: '135 miles.',
      choices: ['30 miles.', '45 miles.', '120 miles.', '135 miles.'],
      why: 'Multiply the map distance by the scale: 4.5 times 30 equals 135 miles.',
      tip: 'Break it into pieces: 4 inches is 120 miles, and half an inch is 15 miles. 120 plus 15 equals 135.'
    },
    {
      q: 'Five pounds of potatoes cost 6 dollars. What is the price per pound?',
      a: '1.20 dollars per pound, or 1 dollar 20 cents.',
      choices: [
        '1.20 dollars per pound, or 1 dollar 20 cents.',
        '0.83 dollars per pound, or 83 cents.',
        '1.50 dollars per pound, or 1 dollar 50 cents.',
        '5.00 dollars per pound, or 5 dollars.',
      ],
      why: 'Divide the cost by the pounds: 6 divided by 5 equals 1.20.',
      tip: 'One fifth of a dollar is 20 cents. Five pounds at 1.20 each gives 6 dollars, which checks the answer.'
    },
    {
      q: 'A soldier scores 80, 85, 90 and 95 on four tests. What is the average score?',
      a: '87.5.',
      choices: ['85.', '86.25.', '87.5.', '90.'],
      why: 'The sum is 350. Divide by 4 scores: 350 divided by 4 equals 87.5.',
      tip: 'When scores are evenly spaced, the average is the middle value: 85 and 90 average to 87.5. No long addition needed.'
    },
    {
      q: 'Sam has four test scores that average 80. What score does he need on a fifth test to raise his average to 84?',
      a: '100.',
      choices: ['84.', '100.', '96.', '104.'],
      why: 'He needs 84 times 5 equals 420 total points. He has 80 times 4 equals 320. The fifth score must be 420 minus 320, which is 100.',
      tip: 'Never average averages. Turn each average into a total first, then subtract the totals.'
    },
    {
      q: 'A car travels 150 miles in 2.5 hours. What is its average speed?',
      a: '60 miles per hour.',
      choices: ['37.5 miles per hour.', '50 miles per hour.', '75 miles per hour.', '60 miles per hour.'],
      why: 'Speed is distance divided by time: 150 divided by 2.5 equals 60.',
      tip: 'Drop the decimal: 150 divided by 2.5 is the same as 1500 divided by 25, which is easier by hand.'
    },
    {
      q: 'A train travels at 45 miles per hour for 20 minutes. How far does it go?',
      a: '15 miles.',
      choices: ['9 miles.', '12 miles.', '15 miles.', '45 miles.'],
      why: '20 minutes is one third of an hour. 45 times one third equals 15 miles.',
      tip: 'Minutes must become a fraction of an hour first: 20 minutes is 1/3 hour, 30 minutes is 1/2 hour, 15 minutes is 1/4 hour.'
    },
    {
      q: 'You deposit 800 dollars at 5 percent simple interest for 3 years. How much interest do you earn?',
      a: '120 dollars.',
      choices: ['120 dollars.', '40 dollars.', '180 dollars.', '240 dollars.'],
      why: 'Interest is principal times rate times time: 800 times 0.05 times 3 equals 120 dollars.',
      tip: 'Find the yearly interest first. 5 percent of 800 is 40 a year, and 40 times 3 is 120. Simple interest never compounds.'
    },
    {
      q: 'A unit has 240 soldiers. Three eighths of them are on leave. How many are on leave?',
      a: '90 soldiers.',
      choices: ['30 soldiers.', '80 soldiers.', '150 soldiers.', '90 soldiers.'],
      why: 'One eighth of 240 is 30. Three eighths is 3 times 30, which equals 90.',
      tip: 'With a fraction of a number, divide by the bottom and multiply by the top: 240 divided by 8, then times 3.'
    },
    {
      q: 'A board is 2 and 1/4 feet long. You cut off 3/4 of a foot. How much board is left?',
      a: '1 and 1/2 feet.',
      choices: ['1 and 1/4 feet.', '1 and 1/2 feet.', '1 and 3/4 feet.', '3 feet.'],
      why: 'Change 2 and 1/4 to 9/4. Then 9/4 minus 3/4 equals 6/4, which reduces to 1 and 1/2.',
      tip: 'Turn mixed numbers into single fractions before you add or subtract. Borrowing from the whole number is where most errors happen.'
    },
    {
      q: 'Three workers build a wall in 8 days. At the same rate, how long will 4 workers take?',
      a: '6 days.',
      choices: ['6 days.', '5 days.', '8 days.', '10 and 2/3 days.'],
      why: 'The job takes 3 times 8 equals 24 worker-days. With 4 workers: 24 divided by 4 equals 6 days.',
      tip: 'Multiply people by time to get the total work, then divide by the new number of people. More workers means less time.'
    },
    {
      q: 'A truck gets 18 miles per gallon and has 7.5 gallons in the tank. How far can it go?',
      a: '135 miles.',
      choices: ['125 miles.', '126 miles.', '135 miles.', '144 miles.'],
      why: 'Multiply the rate by the amount: 18 times 7.5 equals 135 miles.',
      tip: 'Do 18 times 7 equals 126, then add half of 18, which is 9. 126 plus 9 equals 135.'
    },
    {
      q: 'A radio costs 120 dollars. It is 10 percent off, and then 5 percent sales tax is added to the sale price. What is the total?',
      a: '113.40 dollars.',
      choices: ['108 dollars.', '110 dollars.', '126 dollars.', '113.40 dollars.'],
      why: 'The discount gives 120 times 0.9 equals 108 dollars. Tax on 108 is 5.40, so the total is 113.40 dollars.',
      tip: 'Take the discount first, then tax the new price. Taxing the original price gives the wrong answer.'
    },
    {
      q: 'A bag holds red and blue marbles in a ratio of 2 to 3. There are 45 marbles in all. How many are red?',
      a: '18 red marbles.',
      choices: ['15 red marbles.', '18 red marbles.', '27 red marbles.', '30 red marbles.'],
      why: 'The ratio has 2 plus 3 equals 5 parts. 45 divided by 5 is 9 marbles per part. Red is 2 parts, so 2 times 9 equals 18.',
      tip: 'Add the ratio numbers to find the parts, then divide the total by the parts. Do not divide the total by just one ratio number.'
    },
    {
      q: 'One hose fills a tank in 6 hours. A second hose fills the same tank in 3 hours. How long do they take together?',
      a: '2 hours.',
      choices: ['1.5 hours.', '3 hours.', '4.5 hours.', '2 hours.'],
      why: 'In one hour they fill 1/6 plus 1/3 of the tank, which is 1/6 plus 2/6 equals 3/6, or half the tank. Two hours fills it.',
      tip: 'Add rates, not times. Adding 6 and 3 and halving gives 4.5 hours, which is wrong because the hoses work at the same time.'
    },
    {
      q: 'You round 48 and 21 to estimate their product. Which estimate is closest to the true answer?',
      a: 'About 1000, from 50 times 20.',
      choices: [
        'About 800, from 40 times 20.',
        'About 1500, from 50 times 30.',
        'About 1000, from 50 times 20.',
        'About 2000, from 50 times 40.',
      ],
      why: 'The true product is 1008. Rounding 48 up to 50 and 21 down to 20 gives 1000, only 8 away.',
      tip: 'Round one number up and one number down, so the errors partly offset each other. Rounding both up overstates the answer.'
    },
    {
      q: 'A room is 12 feet by 15 feet. What is its area in square yards?',
      a: '20 square yards.',
      choices: ['9 square yards.', '15 square yards.', '60 square yards.', '20 square yards.'],
      why: 'The area is 12 times 15 equals 180 square feet. There are 9 square feet in a square yard, and 180 divided by 9 equals 20.',
      tip: 'For area, square the length conversion: 3 feet per yard becomes 9 square feet per square yard. Dividing by 3 is the common trap.'
    },
    {
      q: 'After a 20 percent increase, a price is 96 dollars. What was the price before the increase?',
      a: '80 dollars.',
      choices: ['80 dollars.', '76.80 dollars.', '96 dollars.', '115.20 dollars.'],
      why: 'The new price is 120 percent of the old price, so 96 equals 1.2 times the old price. 96 divided by 1.2 equals 80.',
      tip: 'For a percent increase, the new amount is 100 percent plus the increase. Divide by 1.2, not by 0.2, and check that 80 plus 16 gives 96.'
    }
  ]
};
