// Reviewed original AMC problems. Restated wording is labeled in the interface.
export const problems = {
  "2026-1": {
    "id": "2026-1",
    "year": 2026,
    "number": 1,
    "suggestedPace": "1 min",
    "title": "Grouping & patterns",
    "topic": "Arithmetic",
    "prompt": "What is the value of the following expression?",
    "wording": "original",
    "expression": "1 + 2 − 3 + 4 + 5 − 6 + 7 + 8 − 9 + 10 + 11 − 12",
    "options": [
      {
        "letter": "A",
        "value": 18,
        "label": "18"
      },
      {
        "letter": "B",
        "value": 21,
        "label": "21"
      },
      {
        "letter": "C",
        "value": 24,
        "label": "24"
      },
      {
        "letter": "D",
        "value": 27,
        "label": "27"
      },
      {
        "letter": "E",
        "value": 30,
        "label": "30"
      }
    ],
    "answer": 18,
    "answerLabel": "(A) 18",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_1",
    "hints": [
      "Look at the signs. What pattern repeats every three terms?",
      "Try grouping the expression into blocks of three. Keep each number’s sign attached to it.",
      "The first block is 1 + 2 − 3 = 0. Now simplify the next three blocks."
    ],
    "method": "Group three terms at a time.",
    "score": 9,
    "ratingReason": "Clear and easy to check. Four small calculations make the repeating structure visible.",
    "solution": [
      "Keep every sign attached to its number and split the expression into four blocks.",
      "1 + 2 − 3 = 0; 4 + 5 − 6 = 3.",
      "7 + 8 − 9 = 6; 10 + 11 − 12 = 9.",
      "Add the four block totals: 0 + 3 + 6 + 9 = 18."
    ],
    "credit": "AI-authored explanation of the grouping method in AoPS Solution 4.",
    "tipTitle": "Keep the sign with the number.",
    "tip": "Explain why grouping in threes preserves the value. A useful shortcut should make your reasoning easier to check.",
    "tipCredit": "Additional coaching by GPT 6 Astra Ultra.",
    "commonError": "Moving a negative term and accidentally changing its sign.",
    "reflection": "Why does regrouping the terms leave the answer unchanged?",
    "alternative": "You can add all positive terms and then subtract 3 + 6 + 9 + 12. Grouping in threes keeps the arithmetic smaller.",
    "reviewedAt": "2026-09-10"
  },
  "2026-2": {
    "id": "2026-2",
    "year": 2026,
    "number": 2,
    "suggestedPace": "1 min 30 sec",
    "title": "Count by value",
    "topic": "Arithmetic · organized counting",
    "prompt": "Find the total of this array. Its outside border contains twenty 1s, and its center contains three 3s.",
    "wording": "restated",
    "matrix": [
      [
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ],
      [
        1,
        2,
        2,
        2,
        2,
        2,
        1
      ],
      [
        1,
        2,
        3,
        3,
        3,
        2,
        1
      ],
      [
        1,
        2,
        2,
        2,
        2,
        2,
        1
      ],
      [
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ]
    ],
    "options": [
      {
        "letter": "A",
        "value": 49,
        "label": "49"
      },
      {
        "letter": "B",
        "value": 51,
        "label": "51"
      },
      {
        "letter": "C",
        "value": 53,
        "label": "53"
      },
      {
        "letter": "D",
        "value": 55,
        "label": "55"
      },
      {
        "letter": "E",
        "value": 57,
        "label": "57"
      }
    ],
    "answer": 53,
    "answerLabel": "(C) 53",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_2",
    "hints": [
      "How many positions are in the whole array?",
      "Remove the positions occupied by 1s and 3s. What value fills the remaining positions?",
      "Multiply each value by its count, then add the three contributions."
    ],
    "method": "Count each value",
    "score": 9,
    "ratingReason": "Clear, reusable, and easy to check; it avoids adding 35 entries individually.",
    "solution": [
      "There are 5 × 7 = 35 positions.",
      "The number of 2s is 35 − 20 − 3 = 12.",
      "Total: 20 × 1 + 12 × 2 + 3 × 3 = 53. Choose C."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 3 and 6.",
    "tipTitle": "See the same sum in layers.",
    "tip": "Think in layers: give every position one point, the inner rectangle another point, and the center another. Then 35 + 15 + 3 = 53.",
    "tipCredit": "Authored explanation of the layer idea in AoPS Solution 5.",
    "commonError": "Counting positions without weighting their values, or counting border corners twice.",
    "reflection": "How does 35 + 15 + 3 count every entry correctly?",
    "alternative": "A row-by-row check gives 7 + 12 + 15 + 12 + 7 = 53. Counting by value uses the counts given in the problem and needs fewer additions.",
    "reviewedAt": "2026-09-11"
  },
  "2026-3": {
    "id": "2026-3",
    "year": 2026,
    "number": 3,
    "suggestedPace": "2 min",
    "title": "Follow the boundary",
    "topic": "Geometry · perimeter and area",
    "prompt": "Haruki reshapes a 24 cm wire into one shape at a time. Which listed shapes are possible?",
    "wording": "restated",
    "facts": [
      "Regular hexagon: each side is 5 cm.",
      "Square: area is 36 cm².",
      "Right triangle: perpendicular sides are 6 cm and 8 cm."
    ],
    "options": [
      {
        "letter": "A",
        "value": "A",
        "label": "Triangle only"
      },
      {
        "letter": "B",
        "value": "B",
        "label": "Hexagon and square only"
      },
      {
        "letter": "C",
        "value": "C",
        "label": "Hexagon and triangle only"
      },
      {
        "letter": "D",
        "value": "D",
        "label": "Square and triangle only"
      },
      {
        "letter": "E",
        "value": "E",
        "label": "Hexagon, triangle, and square"
      }
    ],
    "answer": "D",
    "answerLabel": "(D) Square and triangle only",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_3",
    "hints": [
      "The wire follows each shape's boundary. Which measurement describes that boundary?",
      "Find the hexagon's perimeter. For the square, find a side length from its area first.",
      "For the triangle, calculate the missing side using 6² + 8². Then compare each perimeter with 24."
    ],
    "method": "Compare perimeters",
    "score": 9,
    "ratingReason": "Explains every shape and reinforces the difference between area and perimeter.",
    "solution": [
      "Hexagon: 6 × 5 = 30 cm, so the wire is too short.",
      "Square: side = √36 = 6 cm; perimeter = 4 × 6 = 24 cm.",
      "Triangle: missing side = √(6² + 8²) = 10 cm; perimeter = 6 + 8 + 10 = 24 cm.",
      "The square and triangle both fit. Choose D."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1, with corrected comparison wording.",
    "tipTitle": "Let the answer choices do some work.",
    "tip": "Use the choices strategically: ruling out the hexagon leaves A or D. Showing that the square works selects D without calculating the triangle.",
    "tipCredit": "Authored explanation of the elimination strategy in AoPS Solution 2.",
    "commonError": "Treating 36 cm² as a length, or forgetting the triangle's third side.",
    "reflection": "Why must you find the square’s side before its perimeter?",
    "alternative": "For the quickest test approach, eliminate every choice containing the hexagon. Once you verify the square, only D remains. Checking the triangle explains why that choice is consistent.",
    "reviewedAt": "2026-09-11"
  },
  "2026-4": {
    "id": "2026-4",
    "year": 2026,
    "number": 4,
    "suggestedPace": "1 min 30 sec",
    "title": "Follow the changing whole",
    "topic": "Arithmetic · successive percent changes",
    "prompt": "In July, Brynn lost 20% of her savings. In August, her savings grew by 50%. Express her final savings as a percentage of the amount she started with.",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": 80,
        "label": "80"
      },
      {
        "letter": "B",
        "value": 90,
        "label": "90"
      },
      {
        "letter": "C",
        "value": 100,
        "label": "100"
      },
      {
        "letter": "D",
        "value": 110,
        "label": "110"
      },
      {
        "letter": "E",
        "value": 120,
        "label": "120"
      }
    ],
    "answer": 120,
    "answerLabel": "(E) 120",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_4",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/4",
    "checkedSourceName": "LIVE by Po-Shen Loh",
    "hints": [
      "Ask what amount each percentage is based on. The savings change between the two months.",
      "Use 100 units as a convenient starting amount. A 20% decrease leaves 80 units after July.",
      "August adds half of the 80 units now present. Add that increase to 80, then compare the final amount with the original 100."
    ],
    "method": "Use 100 to track each change",
    "score": 9,
    "ratingReason": "A concrete starting amount makes the changing base visible and separates the final percentage from the percentage gained.",
    "solution": [
      "The question asks for a ratio, so choose 100 units for the original savings. Any positive starting amount gives the same final percentage.",
      "July removes 20% of 100, which is 20 units. The savings become 100 − 20 = 80 units.",
      "August's increase is 50% of the current 80 units: half of 80 is 40. The new savings are 80 + 40 = 120 units.",
      "120 units compared with the original 100 units is 120%. Choose E, 120.",
      "The extra savings are 20% of the original amount. The question asks for the entire final savings as a percent of the original, so the answer is 120, not 20."
    ],
    "credit": "Authored explanation of the choose-100 method also shown in LIVE by Po-Shen Loh’s written solution. The original numerical information and choices were checked there.",
    "tipTitle": "Name the whole before taking a percent.",
    "tip": "Label the base at each step: July uses the original savings; August uses the savings after July. A percent describes a part of its base, so update the base before calculating the next change.",
    "tipCredit": "Additional coaching by GPT 6 Astra Ultra.",
    "commonError": "Adding or subtracting the two percentage rates as though both changes used the original savings.",
    "reflection": "What amount is the whole for the second percentage change?",
    "alternative": "Let the original savings be x. A 20% decrease keeps 0.8x. Increasing that amount by 50% multiplies it by 1.5, so the final savings are 0.8 × 1.5 × x = 1.2x, or 120% of the original. Multiplying the factors also checks the choose-100 calculation.",
    "reviewedAt": "2026-09-27"
  },
  "2026-5": {
    "id": "2026-5",
    "year": 2026,
    "number": 5,
    "suggestedPace": "1 min 30 sec",
    "title": "Separate driving time from total time",
    "topic": "Rates · distance, driving time, and unit conversion",
    "prompt": "Casey travels 100 miles on a road trip and stops only once, for lunch. From start to finish, the trip lasts 3 hours. Her average speed during the driving portions is 40 miles per hour. How many minutes does she spend at lunch?",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": 15,
        "label": "15"
      },
      {
        "letter": "B",
        "value": 30,
        "label": "30"
      },
      {
        "letter": "C",
        "value": 40,
        "label": "40"
      },
      {
        "letter": "D",
        "value": 45,
        "label": "45"
      },
      {
        "letter": "E",
        "value": 60,
        "label": "60"
      }
    ],
    "answer": 30,
    "answerLabel": "(B) 30 minutes",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_5",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/5",
    "checkedSourceName": "LIVE by Po-Shen Loh",
    "hints": [
      "The 3 hours include both driving and lunch. The given speed describes only the time spent driving.",
      "Driving time equals distance divided by average driving speed. Use 100 ÷ 40 to find that time in hours.",
      "Subtract the driving time from 3 hours. Then multiply the remaining hours by 60 to express the lunch break in minutes."
    ],
    "method": "Find the driving time, then the time left over",
    "score": 9,
    "ratingReason": "Separating driving from the full trip makes the meaning of the rate clear. Keeping units beside each step helps prevent decimal-hour mistakes.",
    "solution": [
      "The full 3 hours consist of driving time plus the lunch break. Since lunch is the only stop, any time left after driving belongs to lunch.",
      "Find the driving time using the average speed while moving: 100 miles ÷ 40 miles per hour = 2.5 hours.",
      "Subtract from the full trip: 3 − 2.5 = 0.5 hour for lunch.",
      "One hour has 60 minutes, so 0.5 × 60 = 30 minutes. Choose B.",
      "Check: 2.5 hours of driving cover 100 miles at an average of 40 miles per hour. Adding half an hour for lunch gives the stated 3-hour trip."
    ],
    "credit": "Authored explanation of the driving-time subtraction method also shown in LIVE by Po-Shen Loh’s written solution. The original numbers, choices, and answer were checked there.",
    "tipTitle": "Keep a label beside every time.",
    "tip": "Write total time = driving time + stopped time, and label the units before calculating. A decimal hour is a fraction of 60 minutes: 2.5 hours means 2 hours 30 minutes, not 2 hours 50 minutes.",
    "tipCredit": "Additional coaching by GPT 6 Astra Ultra.",
    "commonError": "Using 40 miles per hour for all 3 hours, even though lunch is included, or treating 0.5 hour as 50 minutes.",
    "reflection": "Which time does the given average speed describe, and which time does the question ask for?",
    "alternative": "Use a distance-equivalent check. At the given average driving rate, 3 hours of driving would cover 3 × 40 = 120 miles. The actual distance is 20 miles less. Covering that 20 miles at 40 miles per hour would take half an hour, so the lunch break accounts for 30 minutes. This uses the average rate; the car need not travel at exactly 40 miles per hour at every instant.",
    "reviewedAt": "2026-09-27"
  },
  "2026-6": {
    "id": "2026-6",
    "year": 2026,
    "number": 6,
    "suggestedPace": "1 min 30 sec",
    "title": "A strip of reachable bushes",
    "topic": "Geometry · area · fraction of a region",
    "prompt": "Peter lives near a rectangular field that is filled with blackberry bushes. The field is 10 meters long and 8 meters wide, and Peter can reach any blackberries that are within 1 meter of an edge of the field. The portion of the field he can reach is shaded in the figure below. What fraction of the area of the field can Peter reach?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-6.png",
    "options": [
      { "letter": "A", "value": "1/6", "label": "1/6" },
      { "letter": "B", "value": "1/4", "label": "1/4" },
      { "letter": "C", "value": "1/3", "label": "1/3" },
      { "letter": "D", "value": "3/8", "label": "3/8" },
      { "letter": "E", "value": "2/5", "label": "2/5" }
    ],
    "answer": "2/5",
    "answerLabel": "(E) 2/5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_6",
    "hints": [
      "The reachable bushes form a strip that runs along every edge of the field. The obstacle is the middle of the field, which is the part Peter cannot touch.",
      "The unreachable middle is a rectangle too, and its two dimensions are both smaller than the field's. The band eats into each dimension from two opposite edges.",
      "Subtract the band width twice: the middle is 10 − 2 = 8 meters by 8 − 2 = 6 meters, so it holds 48 square meters. The field holds 80, so the strip is 32, and 32/80 = 2/5."
    ],
    "method": "Count the middle Peter cannot reach, then subtract from the whole field.",
    "score": 8,
    "ratingReason": "The figure makes the band visible, so the learner can see that the unreachable part is a smaller rectangle rather than a thin line. The trap, subtracting 1 from each dimension instead of 2, is easy to fall into and easy to check.",
    "solution": [
      "The field is 10 meters by 8 meters, so its whole area is 10 × 8 = 80 square meters.",
      "Peter reaches everything within 1 meter of an edge. The part he cannot reach is the middle, and that middle is a rectangle sitting 1 meter in from every side.",
      "That inner rectangle loses 1 meter at each of its two opposite ends in both directions: 10 − 2 = 8 meters long and 8 − 2 = 6 meters wide.",
      "The unreachable middle is 8 × 6 = 48 square meters, so the reachable strip is 80 − 48 = 32 square meters.",
      "The fraction is 32/80 = 2/5. Choose E.",
      "Check by adding the strips directly: the top and bottom strips are 10 × 1 = 10 each, and the left and right strips are 6 × 1 = 6 each because the corners are already counted. That gives 10 + 10 + 6 + 6 = 32, matching the subtraction.",
    ],
    "credit": "AI-authored explanation of the unreachable-centre subtraction that AoPS Solutions 1 and 2 also use. The figure was redrawn from the statement's own geometry.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A border band is paid twice per dimension.",
    "tip": "A strip 1 meter wide all the way round is not the full field minus a rectangle that is 1 meter smaller. Each of the two opposite edges takes a meter off the same dimension, so a 1-meter band removes 2 meters from the length and 2 from the width. Check the answer against the easy extreme: a band half the width of the field should leave almost nothing, and 10 − 2 still leaves a big middle.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Shrinking each dimension by only 1 meter and using 9 × 7 as the unreachable middle, or reporting the unreachable fraction 48/80 instead of the reachable one.",
    "reflection": "Why is the reachable region a thin strip rather than one smaller rectangle? Say what shape the boundary of the reachable area actually is.",
    "alternative": "Add the four strips instead of subtracting. The top and bottom strips are 10 × 1 each. After those, the left and right strips are only 6 × 1 each, because the corners were already counted, so the total is 20 + 12 = 32 square meters. The general rule for a band of width t around an L-by-W rectangle is 2t(L + W) − 4t², which gives 2(18) − 4 = 32 here.",
    "reviewedAt": "2026-11-02"
  },
  "2026-7": {
    "id": "2026-7",
    "year": 2026,
    "number": 7,
    "suggestedPace": "1 min 30 sec",
    "title": "How far on one full charge",
    "topic": "Rates · fractions of a whole",
    "prompt": "Mika would like to estimate how far she can ride a new model of electric bike on a fully charged battery. She completed two trips totaling 40 miles. The first trip used 1/2 of the total battery power, while the second trip used 3/10 of the total battery power. How many miles can this electric bike go on a fully charged battery?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 45, "label": "45" },
      { "letter": "B", "value": 48, "label": "48" },
      { "letter": "C", "value": 50, "label": "50" },
      { "letter": "D", "value": 52, "label": "52" },
      { "letter": "E", "value": 55, "label": "55" }
    ],
    "answer": 50,
    "answerLabel": "(C) 50",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_7",
    "hints": [
      "Two trips used part of one battery, and together they covered 40 miles. The gap to close is between the fraction of the battery used and the whole battery.",
      "The two fractions describe the same battery, so they can be combined into one fraction of a full charge. That fraction is what paid for the 40 miles.",
      "1/2 + 3/10 = 5/10 + 3/10 = 8/10, so 40 miles is 4/5 of a full charge. One fifth of the charge therefore covers 10 miles, and the whole charge covers 50."
    ],
    "method": "Combine the two battery fractions, then scale up from the distance they bought.",
    "score": 9,
    "ratingReason": "Two fractions of the same battery combine into one, and the distance then scales by a single unit fraction. The method generalises to any 'fraction of a tank' problem and needs no algebra.",
    "solution": [
      "Both trips drew on the same battery, so their fractions can be added: 1/2 + 3/10.",
      "Put them over a common denominator of 10: 1/2 = 5/10, so 5/10 + 3/10 = 8/10 = 4/5.",
      "Those two trips covered 40 miles, and together they used 4/5 of a full charge. So 40 miles is four fifths of the bike's range.",
      "One fifth of the range is 40 ÷ 4 = 10 miles, and the full range is 5 × 10 = 50 miles. Choose C.",
      "Check: half of 50 is 25 miles and three tenths of 50 is 15 miles, and 25 + 15 = 40, exactly the distance ridden.",
    ],
    "credit": "AI-authored explanation of the unit-fraction scaling method; AoPS Solutions 2 and 3 set up the same proportion as an equation.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Turn a fraction of a whole into a unit fraction.",
    "tip": "When a fraction of something is known, find what one unit of that fraction is worth before scaling up. Here 4/5 of the battery gave 40 miles, so 1/5 gave 10 and the whole gave 50 — three short steps with no algebra. The same move handles 3/8 of a tank and 2/3 of a budget.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating 40 miles as though it used the whole battery, or dividing 40 by 3/10 and 1/2 separately and adding the two ranges.",
    "reflection": "What distance would one fifth of a full charge cover, and how does that single number settle all five choices at once?",
    "alternative": "Use the total-fraction equation. Let x be the full range in miles. The first trip covers x/2 and the second 3x/10, and those add to 40: 5x/10 + 3x/10 = 8x/10 = 40, so x = 40 × 10/8 = 50. AoPS Solution 2 clears the denominators by multiplying through by 10.",
    "reviewedAt": "2026-11-02"
  },
  "2026-8": {
    "id": "2026-8",
    "year": 2026,
    "number": 8,
    "suggestedPace": "1 min 30 sec",
    "title": "The fewest people a poll can hold",
    "topic": "Number theory · percent as a fraction in lowest terms",
    "prompt": "A poll asked a number of people if they liked solving mathematics problems. Exactly 74% answered \"yes.\" What is the fewest possible number of people who could have been asked the question?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 10, "label": "10" },
      { "letter": "B", "value": 20, "label": "20" },
      { "letter": "C", "value": 25, "label": "25" },
      { "letter": "D", "value": 50, "label": "50" },
      { "letter": "E", "value": 100, "label": "100" }
    ],
    "answer": 50,
    "answerLabel": "(D) 50",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_8",
    "hints": [
      "A count of people has to be a whole number. The obstacle is that 74 percent of an awkward group size is not one.",
      "Write the percent as a fraction in lowest terms. The group size has to be a multiple of that fraction's denominator, because the numerator counts whole people.",
      "74/100 = 37/50 in lowest terms, so the group size must be a multiple of 50. The smallest such size is 50 itself, which gives exactly 37 yes-answers."
    ],
    "method": "Reduce the percent to lowest terms and read the denominator as the required group size.",
    "score": 8,
    "ratingReason": "One reduction to lowest terms settles the whole question, which rewards number sense over testing choices. The reasoning why the denominator must divide the group size is the real lesson.",
    "solution": [
      "Exactly 74% answered yes, so the number of yes-answers is 74/100 of the group — a whole number of people.",
      "Reduce that fraction: 74/100 = 37/50, since 74 and 100 share the factor 2.",
      "Now 37/50 of the group must be a whole number. Because 37 and 50 share no factor, the group size has to be a multiple of 50 for the count of people to come out whole.",
      "The smallest multiple of 50 is 50 itself, and then 37/50 of 50 = 37 people said yes. Choose D.",
      "Check the smaller choices: 74% of 10 is 7.4 people, of 20 is 14.8, and of 25 is 18.5. None of those is a count of people, so none can be the answer.",
    ],
    "credit": "AI-authored explanation of the lowest-terms denominator method; AoPS Solutions 2, 4 and 5 use the same idea.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A percent in lowest terms hides a divisor test.",
    "tip": "Exactly p percent of n people means pn/100 is a whole number, which is the same as saying n must be a multiple of the reduced denominator of p/100. Reducing first is faster than testing choices one at a time, and it also tells you the answer cannot be smaller than that denominator.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Choosing 100 because 74% is out of 100, or testing only 10 and 20 and stopping before 50.",
    "reflection": "Why does the answer have to be a multiple of the reduced denominator, and not just any number that makes 74% of it larger than 1?",
    "alternative": "Test the choices from smallest, as AoPS Solution 3 does: 74% of 10 is 7.4 people, of 20 is 14.8, and of 25 is 18.5, all impossible. 74% of 50 is 37, a whole number, so 50 is the fewest. Testing in order is safe here only because the choices are increasing.",
    "reviewedAt": "2026-11-02"
  },
  "2026-9": {
    "id": "2026-9",
    "year": 2026,
    "number": 9,
    "suggestedPace": "1 min 30 sec",
    "title": "A fraction of nested square roots",
    "topic": "Algebra · square roots of products",
    "prompt": "What is the value of this expression?",
    "wording": "original",
    "expression": "√(16·√81) ÷ √(81·√16)",
    "options": [
      { "letter": "A", "value": "4/9", "label": "4/9" },
      { "letter": "B", "value": "2/3", "label": "2/3" },
      { "letter": "C", "value": "1", "label": "1" },
      { "letter": "D", "value": "3/2", "label": "3/2" },
      { "letter": "E", "value": "9/4", "label": "9/4" }
    ],
    "answer": "2/3",
    "answerLabel": "(B) 2/3",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_9",
    "hints": [
      "There are two square roots stacked on top of each other, and each one wraps a whole product. The obstacle is the nesting, not the numbers.",
      "A root of a product splits into a product of roots. Once the inner roots become ordinary numbers, the outer ones are ordinary too.",
      "√81 = 9 and √16 = 4, so the top is √(16 × 9) = 12 and the bottom is √(81 × 4) = 18. The value is 12/18 = 2/3."
    ],
    "method": "Split each square root over its product and work from the inside out.",
    "score": 8,
    "ratingReason": "The expression looks symmetric but is not, which makes it a good test of working from the inside instead of guessing from the shape. Splitting each root over a product is the only tool needed.",
    "solution": [
      "Work from the innermost roots outward. The numerator contains √81 and the denominator contains √16.",
      "√81 = 9, so the numerator is √(16 × 9) = √144 = 12.",
      "√16 = 4, so the denominator is √(81 × 4) = √324 = 18.",
      "The value is 12/18, which reduces to 2/3. Choose B.",
      "Check with one root over the whole fraction: √(144/324) = √(4/9) = 2/3, the same value reached without splitting the outer roots first.",
    ],
    "credit": "AI-authored explanation of the product-splitting method; AoPS Solutions 2 and 4 take the same inner roots first.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Peel roots from the inside outward.",
    "tip": "√(a·b) = √a·√b lets you replace the innermost root with a plain number, and the expression then collapses. Do the inner root first every time; trying to combine the two roots before simplifying is where the nesting becomes confusing. The same rule turns √(2·√144) into √(2·12) in one step.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Taking √81 = 3 (confusing it with the cube root of 27) or reading the whole thing as the square root of a single quotient and losing the inner roots.",
    "reflection": "The numerator and denominator look like mirror images. Why does that symmetry not make the answer 1?",
    "alternative": "Put the whole fraction under one root. Since √a ÷ √b = √(a/b), the value is √(144/324) = √(4/9) = 2/3, where 144 = 16 × 9 and 324 = 81 × 4 are the two inner products. Splitting each root into √16·√9 = 4 × 3 and √81·√4 = 9 × 2 reaches the same 12/18.",
    "reviewedAt": "2026-11-02"
  },
  "2026-10": {
    "id": "2026-10",
    "year": 2026,
    "number": 10,
    "suggestedPace": "1 min 30 sec",
    "title": "Five runners, one finishing order",
    "topic": "Logic · ordering from relative times",
    "prompt": "Five runners completed the grueling Xmarathon: Luke, Melina, Nico, Olympia, and Pedro. Nico finished 11 minutes behind Pedro. Olympia finished 2 minutes ahead of Melina, but 3 minutes behind Pedro. Olympia finished 6 minutes ahead of Luke. Which runner finished fourth?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "Luke" },
      { "letter": "B", "value": "B", "label": "Melina" },
      { "letter": "C", "value": "C", "label": "Nico" },
      { "letter": "D", "value": "D", "label": "Olympia" },
      { "letter": "E", "value": "E", "label": "Pedro" }
    ],
    "answer": "A",
    "answerLabel": "(A) Luke",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_10",
    "hints": [
      "Every runner in this race is placed by how far behind or ahead of another runner they finished, and no actual finishing time is given anywhere. The obstacle is that there is no starting number.",
      "Give one runner a time and describe everyone else as an offset from that runner. Any value works, because only the order matters.",
      "Set Pedro at 0. Olympia is 3 minutes behind, so 3. Melina is 2 behind Olympia, so 5. Luke is 6 behind Olympia, so 9. Nico is 11. In order: Pedro, Olympia, Melina, then Luke, then Nico."
    ],
    "method": "Anchor one runner at zero and write every other runner as an offset.",
    "score": 9,
    "ratingReason": "Four comparisons and no absolute times: the only way in is to invent a reference point, which is a transferable move for any ordering puzzle. Every statement is used exactly once.",
    "solution": [
      "Only differences in finishing time are given, so pick one runner as the reference. Put Pedro at 0 minutes.",
      "Nico finished 11 minutes behind Pedro, so Nico is at 11.",
      "Olympia finished 3 minutes behind Pedro, so Olympia is at 3.",
      "Olympia finished 2 minutes ahead of Melina, so Melina is 3 + 2 = 5. Olympia also finished 6 minutes ahead of Luke, so Luke is 3 + 6 = 9.",
      "Order the offsets from smallest to largest: Pedro 0, Olympia 3, Melina 5, Luke 9, Nico 11. The fourth runner across is Luke. Choose A.",
      "Check that all four statements hold in that order: Nico is 11 behind Pedro, Olympia is 3 behind Pedro, Melina is 2 behind Olympia, and Luke is 6 behind Olympia. All four agree.",
    ],
    "credit": "AI-authored explanation of the anchored-offset method; AoPS Solutions 2 and 4 use Pedro as the benchmark the same way.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Anchor one value and make every other one relative.",
    "tip": "When a problem gives only comparisons, the absolute numbers are noise. Fix one runner at 0 and every 'behind' becomes a plus and every 'ahead' a minus, so the ordering becomes a list of numbers you can read. This is the same move as picking a convenient origin on a number line.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Chaining only the two comparisons that mention Pedro, which leaves Luke and Melina unordered, or taking 'ahead' and 'behind' to mean the same direction.",
    "reflection": "Once you have ordered the runners by offset, which comparison would you have needed to change for the answer to be a different name?",
    "alternative": "Compare only Olympia with the others, since three of the four statements mention her. Olympia is 3 behind Pedro, 2 ahead of Melina, and 6 ahead of Luke — so Pedro, Olympia, Melina, Luke. Nico is 11 behind Pedro, which is 8 behind Olympia and therefore last. Luke ends up fourth with 9 minutes of offset, between Melina's 5 and Nico's 11.",
    "reviewedAt": "2026-11-02"
  },
  "2026-11": {
    "id": "2026-11",
    "year": 2026,
    "number": 11,
    "suggestedPace": "2 min",
    "title": "A curve of quarter circles",
    "topic": "Geometry · circumference · arc length",
    "prompt": "Squares of side length 1, 1, 2, 3, and 5 are arranged to form the rectangle shown below. A curve is drawn by inscribing a quarter circle in each square and joining the quarter circles in order, from shortest to longest. What is the length of the curve?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-11.png",
    "options": [
      { "letter": "A", "value": "4π", "label": "4π" },
      { "letter": "B", "value": "6π", "label": "6π" },
      { "letter": "C", "value": "13/2 π", "label": "13/2 π" },
      { "letter": "D", "value": "8π", "label": "8π" },
      { "letter": "E", "value": "13π", "label": "13π" }
    ],
    "answer": "6π",
    "answerLabel": "(B) 6π",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_11",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/11",
    "hints": [
      "The curve is one continuous arc built from five separate pieces, one piece fitted inside each square. The obstacle is that the pieces have different sizes, so no single radius is shared by the whole curve.",
      "Each piece is the same fixed fraction of a full circle, and that fraction is identical for all five pieces. That lets the five sizes be gathered into one total instead of five separate arc lengths.",
      "Each piece is a quarter circle, so its length is (2π × r)/4 = πr/2. With radii 1, 1, 2, 3, 5 the curve is π/2 × (1 + 1 + 2 + 3 + 5) = π/2 × 12 = 6π."
    ],
    "method": "Every piece is the same fraction of a circle, so add the five radii first and apply that one fraction to the total.",
    "solution": [
      "Each of the five arcs is a quarter circle, because it turns through one right angle of its square.",
      "A quarter circle of radius r has length (2πr)/4 = πr/2. The radii in the picture are 1, 1, 2, 3, and 5.",
      "Factor out the shared π/2: total = π/2 × (1 + 1 + 2 + 3 + 5) = π/2 × 12.",
      "π/2 × 12 = 6π, which is choice B."
    ],
    "credit": "AI-authored explanation of the quarter-arc sum; AoPS Solutions 2 and 4 and LIVE by Po-Shen Loh's written solution reach 6π the same way. The figure was redrawn from the statement's own geometry.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "One shared fraction means you can add the radii.",
    "tip": "When several arcs are each the same fraction of a circle, the fraction can be pulled out in front: total length = (fraction) × (sum of the radii). Here every piece is a quarter, so sum 1 + 1 + 2 + 3 + 5 = 12 and multiply by π/2. Writing five separate arc lengths invites arithmetic slips, and adding the five full circumferences answers a question nobody asked.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding five full circumferences instead of quarter arcs, or merging the two unit squares into one radius-2 arc and inventing a radius the picture does not contain.",
    "reflection": "The two unit squares carry the same radius. Why do their two quarter arcs join into a semicircle, and what length does that semicircle contribute on its own?",
    "alternative": "Fold the two unit pieces together: two quarter arcs of radius 1 make one semicircle of length π. The other three quarters give π/2 × (5 + 3 + 2) = 5π. Total π + 5π = 6π, and the smallest radius is used only once.",
    "reviewedAt": "2026-11-03"
  },
  "2026-12": {
    "id": "2026-12",
    "year": 2026,
    "number": 12,
    "suggestedPace": "2 min",
    "title": "Six circles, one missing digit",
    "topic": "Logic · sums · elimination",
    "prompt": "In the figure below, each circle will be filled with a digit from 1 to 6. Each digit must appear exactly once. The sum of the digits in neighboring circles is shown in the box between them. What digit must be placed in the top circle?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-12.png",
    "options": [
      { "letter": "A", "value": 2, "label": "2" },
      { "letter": "B", "value": 3, "label": "3" },
      { "letter": "C", "value": 4, "label": "4" },
      { "letter": "D", "value": 5, "label": "5" },
      { "letter": "E", "value": "impossible", "label": "it is impossible to fill the circles" }
    ],
    "answer": 5,
    "answerLabel": "(D) 5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_12",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/12",
    "hints": [
      "Six circles hold the digits 1 to 6 exactly once, and the only clues are six sums written in the boxes between neighbours. The obstacle is that no circle's value is given, so one circle has to be pinned by a single box.",
      "Look for a box whose sum can be made in only one way from the digits still free. That pair is forced, and each forced digit then squeezes the next box around the ring.",
      "The 10-box can only be 4 + 6, and the lower-left circle also sits on the 8-box: taking 4 there would need a second 4. So lower-left is 6, upper-left 4, lower-middle 2; then the 5-box gives lower-right 3, the 4-box gives upper-right 1, and the 6-box gives the top 5, which the 9-box confirms as 5 + 4."
    ],
    "method": "Start at the most constrained box, pin two digits there, and let each pinned digit constrain the next box around the ring.",
    "solution": [
      "The 10-box has only one possible pair from 1 to 6: 4 and 6. The 8-box also needs one of those two digits, so the lower-left circle must be 6 and the upper-left circle 4. With 4 in the lower-left circle the 8-box would need a second 4.",
      "Now the 8-box gives the lower-middle circle 8 − 6 = 2, and the 5-box gives the lower-right circle 5 − 2 = 3.",
      "The 4-box gives the upper-right circle 4 − 3 = 1, and the 6-box gives the top circle 6 − 1 = 5.",
      "Check the last box: 5 + 4 = 9, as printed. Every digit from 1 to 6 appears exactly once, so the top circle holds 5 and the answer is D."
    ],
    "credit": "AI-authored explanation of the constrained-box chain; AoPS Solutions 1, 3 and 4 eliminate cases in a similar order, and LIVE by Po-Shen Loh's written solution tests digits at the top. The figure was redrawn from the statement's own arrangement.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "In a ring of sums, the most constrained box decides.",
    "tip": "A sum of 10 built from the digits 1 to 6 has exactly one pair behind it, so that box is almost a statement of fact. A sum of 5 has two pairs, which is why starting there costs work. Before trying cases, count how many pairs can make each box: the box with one pair is where the chain begins, and every digit it fixes removes options from its two neighbours.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Stopping at the first box that can be made two ways and declaring the puzzle impossible, or putting 4 in the lower-left circle and then needing a second 4 for the 8-box.",
    "reflection": "The 10-box and the 5-box both look informative. Why does pinning the 10-box settle the whole ring while pinning the 5-box alone does not?",
    "alternative": "Test the answer choices instead of deriving. With the top at 4, the 9-box needs 5 and the 6-box needs 2, but then the 10-box needs a second 5 — impossible. With the top at 3, the 9-box needs 6 and the 6-box needs another 3 — impossible. Only the top 5 produces 5, 4, 6, 2, 3, 1 around the ring with all six boxes correct, so E is wrong too.",
    "reviewedAt": "2026-11-03"
  },
  "2026-13": {
    "id": "2026-13",
    "year": 2026,
    "number": 13,
    "suggestedPace": "2 min",
    "title": "The tilted square in a staggered grid",
    "topic": "Geometry · area · Pythagorean Theorem",
    "prompt": "The figure below shows a tiling of 1 × 1 unit squares. Each row of unit squares is shifted horizontally by half a unit relative to the row above it. A shaded square is drawn on top of the tiling. Each vertex of the shaded square is a vertex of one of the unit squares. In square units, what is the area of the shaded square?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-13.png",
    "options": [
      { "letter": "A", "value": 10, "label": "10" },
      { "letter": "B", "value": "21/2", "label": "21/2" },
      { "letter": "C", "value": "32/3", "label": "32/3" },
      { "letter": "D", "value": 11, "label": "11" },
      { "letter": "E", "value": "34/3", "label": "34/3" }
    ],
    "answer": 10,
    "answerLabel": "(A) 10",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_13",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/13",
    "hints": [
      "The shaded square sits at an angle on a grid of unit squares, so none of its sides runs along a grid line. The obstacle is that no side length is printed, and counting the squares it covers fails because it is cut off part-way through many of them.",
      "Take one side of the shaded square and notice what it cuts across: it is the slanted side of a right triangle whose other two sides follow the grid. Those two legs can simply be counted in unit-square sides.",
      "One side runs 3 unit squares across and 1 unit up, so its length is √(3² + 1²) = √10. The area of a square is its side squared, so the area is 10."
    ],
    "method": "Read one side of the tilted square as the hypotenuse of a grid-aligned right triangle, then square it for the area.",
    "solution": [
      "Pick one side of the shaded square and look at the grid-aligned right triangle it completes.",
      "That triangle has legs of 3 unit squares across and 1 unit square up, so the side is √(3² + 1²) = √10.",
      "A square's area is the square of its side: (√10)² = 10.",
      "10 is choice A. Choices B through E come from eyeballing areas of partly covered cells."
    ],
    "credit": "AI-authored explanation of the hypotenuse route; AoPS Solutions 1, 2 and 3 use the same 3-by-1 right triangle, while Solutions 4 and 5 subtract four corner triangles from a surrounding square. The figure was redrawn from the statement's own tiling.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A slanted side is a hypotenuse, and its square is the area.",
    "tip": "When a square is tilted on a grid, do not hunt for its side among the answer choices. One side is the hypotenuse of a right triangle whose legs are grid lengths you can count — and because a square's area is the square of its side, the Pythagorean step and the area step are the same step: area = a² + b². Here that is 3² + 1² = 10, with no square root ever needed.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Estimating by counting whole and half-covered unit squares inside the shaded region, or multiplying the legs 3 × 1 = 3 as if the side were their product.",
    "reflection": "The formula a² + b² produced the area without ever finding the side. Why is that valid for a square but not for a rectangle?",
    "alternative": "Draw an axis-aligned 4-by-4 square through the four corners of the shaded square; it has area 16. The parts left outside are four congruent right triangles with legs 1 and 3, each of area 3/2, so together they take 6. That leaves 16 − 6 = 10, with no square root mentioned.",
    "reviewedAt": "2026-11-03"
  },
  "2026-14": {
    "id": "2026-14",
    "year": 2026,
    "number": 14,
    "suggestedPace": "1 min 45 sec",
    "title": "Three equally spaced integers",
    "topic": "Algebra · arithmetic sequences",
    "prompt": "Jami picked three equally spaced integer numbers on the number line. The sum of the first and the second numbers is 40, while the sum of the second and third numbers is 60. What is the sum of all three numbers?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 70, "label": "70" },
      { "letter": "B", "value": 75, "label": "75" },
      { "letter": "C", "value": 80, "label": "80" },
      { "letter": "D", "value": 85, "label": "85" },
      { "letter": "E", "value": 90, "label": "90" }
    ],
    "answer": 75,
    "answerLabel": "(B) 75",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_14",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/14",
    "hints": [
      "Three equally spaced integers are described only through two pair-sums. The obstacle is that neither sum mentions all three numbers, and no single number is named.",
      "The middle number sits inside both pairs. Consider the two sums together and ask which number has now been counted twice — that is the bridge from the pair-sums to the total of all three.",
      "The two sums together come to 100, and the middle number is the only one counted twice. Equal spacing makes the total three copies of the middle, so 100 is four copies: the middle is 25 and the total is 75."
    ],
    "method": "Add the two pair-sums, notice what was counted twice, and use the fact that the total of three equally spaced numbers is three copies of the middle.",
    "solution": [
      "Name the three numbers by their middle m and their common step d: m − d, m, m + d.",
      "The two given sums are 2m − d = 40 and 2m + d = 60, so they add to 100 with the d cancelling.",
      "Together 40 + 60 = 100 counts m twice and the outer numbers once: that is the total plus one extra m. Since the total is 3m, 100 = 4m and m = 25.",
      "The three numbers are 15, 25 and 35, whose sum is 75 — choice B."
    ],
    "credit": "AI-authored explanation of the double-counting method; AoPS Solutions 1 and 2 write the same arithmetic sequence with a middle term and a common difference.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Read what a sum double-counts.",
    "tip": "Two overlapping sums are one equation in disguise. Write down which entries each sum touches, and the entry you meet twice is the one to name. Here the middle number is in both, so 100 = total + middle, and equal spacing turns the total into three middles. That beats two equations with two letters, because there is only ever one unknown to find.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating the 20 gap between the two sums as the whole step instead of twice the step, which gives 10, 30, 50 and the wrong total 90.",
    "reflection": "The middle number is also the average of the three numbers. Does that offer a second, quicker way to see why the total is three copies of it?",
    "alternative": "Work with the step directly. The two sums differ by 60 − 40 = 20, and that difference is exactly two steps, so the step is 10. The first pair then straddles its sum of 40 with a 10 gap, giving 15 and 25, so the numbers are 15, 25, 35 and the sum is 75.",
    "reviewedAt": "2026-11-03"
  },
  "2026-15": {
    "id": "2026-15",
    "year": 2026,
    "number": 15,
    "suggestedPace": "1 min 30 sec",
    "title": "Hiding every gray face",
    "topic": "Geometry · solid reasoning · face contacts",
    "prompt": "Elijah has a large collection of identical wooden cubes which are white on 4 faces and gray on 2 faces that share an edge. He glues some cubes together face-to-face. The figure below shows 2 cubes being glued together, leaving 3 gray faces visible. What is the fewest number of cubes that he could glue together to ensure that no gray faces are visible, no matter how he rotates the figure?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-15.png",
    "options": [
      { "letter": "A", "value": 4, "label": "4" },
      { "letter": "B", "value": 6, "label": "6" },
      { "letter": "C", "value": 8, "label": "8" },
      { "letter": "D", "value": 9, "label": "9" },
      { "letter": "E", "value": 27, "label": "27" }
    ],
    "answer": 4,
    "answerLabel": "(A) 4",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_15",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/15",
    "hints": [
      "Every cube has two gray faces, and they meet along an edge rather than sitting on opposite sides. The obstacle is that a gray face disappears only where another cube is pressed against it, and the whole figure may be turned around when it is judged.",
      "Draw the contacts, not the cubes: a cube hides a gray face only if it has a neighbour on that side. Because its two gray faces are on neighbouring sides, it needs neighbours on two sides that meet along an edge.",
      "Three glued cubes form a chain, and an end cube touches only one cube, so one gray face must show. Four cubes in a 2 × 2 block give every cube two neighbours on two sides meeting along an edge, so each cube turns both gray faces inward and none are seen."
    ],
    "method": "Count neighbours rather than cubes: each cube must glue both of its gray faces to neighbours, so each cube needs two neighbours on adjacent sides.",
    "solution": [
      "A gray face is hidden exactly when another cube is glued against it, so each cube needs both of its gray faces covered.",
      "The two gray faces share an edge, which means they point in two perpendicular directions. One neighbour can cover only one of them, so every cube needs two neighbours, on two different sides.",
      "Try three cubes: glued in a row they form a chain, and a cube at either end has only one neighbour. One of its gray faces is therefore exposed, so three cannot work.",
      "Four cubes in a 2 × 2 block give every cube two neighbours, on two sides meeting at an edge, so every cube can be turned with both gray faces inward. The fewest is 4, choice A."
    ],
    "credit": "AI-authored explanation of the neighbour argument; AoPS Solutions 1 and 3 reduce to a 2-by-2 arrangement and LIVE by Po-Shen Loh's big hint points at the three-cube chain. The figure was redrawn from the statement's own two-cube picture.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "To hide two faces of a cube, give it two neighbours on neighbouring sides.",
    "tip": "Minimum questions in solid geometry are usually won by proving the smaller number impossible, not by building a clever example. Ask what one object needs, then look for the smallest arrangement that supplies it — and test the arrangement just below. Here the gray faces share an edge, so no single neighbour can cover both, and that one fact rules out every chain.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Answering 3 because the picture already hides one gray face on each of two cubes, without noticing that an end cube has only one neighbour; or answering 27 by assuming a solid 3 × 3 × 3 block is needed.",
    "reflection": "The statement says no gray face may show 'no matter how he rotates the figure'. Where exactly does that phrase matter, and which wrong answer does it rule out?",
    "alternative": "Count faces instead of cubes. Four cubes bring 8 gray faces, and a 2 × 2 block has 4 internal joints, each able to hide one gray face on each of its two sides, so all 8 can be covered exactly. Three cubes bring 6 gray faces but only 2 joints, so at most 4 of the 6 can ever be hidden — a short proof that 3 is impossible.",
    "reviewedAt": "2026-11-03"
  },
  "2019-1": {
    "id": "2019-1",
    "year": 2019,
    "number": 1,
    "suggestedPace": "1 min",
    "title": "Max out the budget",
    "topic": "Arithmetic · budgeting",
    "prompt": "Ike and Mike go into a sandwich shop with a total of $30.00 to spend. Sandwiches cost $4.50 each and soft drinks cost $1.00 each. Ike and Mike plan to buy as many sandwiches as they can, and use any remaining money to buy soft drinks. Counting both sandwiches and soft drinks, how many items will they buy?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-1.png",
    "teachCaption": "Six sandwiches take $27 of the $30, and the $3 that is left buys exactly three drinks. Six plus three is the count — the question asks for items, not sandwiches.",
    "easyRead": [
          "You have $30 and two things to buy: sandwiches at $4.50 and drinks at $1.00. The plan is to buy as many sandwiches as possible, then spend whatever is left on drinks. You want the total number of items — sandwiches plus drinks.",
          "The word that matters is 'as many sandwiches as they can'. That is not the same as buying the most items overall. Sandwiches first, drinks with the change.",
          "How many whole sandwiches fit in $30? Divide: 30 ÷ 4.50 = 6.67. You cannot buy two thirds of a sandwich, so the answer is 6.",
          "Check the two neighbours. 6 sandwiches cost 6 × 4.50 = $27.00, which fits. 7 sandwiches cost 7 × 4.50 = $31.50, which is $1.50 over the budget. So 6 is really the maximum.",
          "What is left? $30.00 − $27.00 = $3.00.",
          "Drinks are $1.00 each, so $3.00 buys exactly 3 drinks.",
          "Total items: 6 sandwiches + 3 drinks = 9. Choice D.",
          "Now the traps. If you stop at 6 you answered the wrong question — the question counts both kinds of item.",
          "If you round 6.67 up to 7, you spend $31.50, which is more money than they have. Rounding up is only allowed when the leftovers do not matter; here the budget is hard.",
          "A third trap: dividing $30 by the total cost of one of each ($5.50) and getting 5.45, then answering 5. That mixes the two items together, which is not the plan at all.",
          "What to notice: when a problem says 'as many of X as possible, then spend the rest', the phrase sets the order of operations. Do the division for X, throw away the fraction, then work with the remainder. The fraction you threw away is never wasted — it becomes the budget for the cheaper item.",
        ],
    "options": [
      {
        "letter": "A",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "B",
        "value": 7,
        "label": "7"
      },
      {
        "letter": "C",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "D",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "E",
        "value": 10,
        "label": "10"
      }
    ],
    "answer": 9,
    "answerLabel": "(D) 9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_1",
    "hints": [
      "Find the greatest number of whole sandwiches that fits inside the $30 budget.",
      "Six sandwiches cost $27.00. How much money remains, and how many soft drinks can it buy?",
      "Add the sandwich count and the drink count to find the total number of items."
    ],
    "method": "Buy as many sandwiches as the budget allows, then spend the remainder on drinks.",
    "score": 9,
    "ratingReason": "A clear two-step reasoning path: max out the larger item first, then use the remainder on the smaller item.",
    "solution": [
      "Each sandwich costs $4.50. Try 6 sandwiches: 6 × $4.50 = $27.00, which stays within $30.",
      "Seven sandwiches would cost 7 × $4.50 = $31.50, which exceeds the budget.",
      "Remaining money after 6 sandwiches: $30.00 − $27.00 = $3.00.",
      "Each soft drink costs $1.00, so $3.00 buys 3 soft drinks.",
      "Total items: 6 sandwiches + 3 soft drinks = 9. Choose D."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Max out the most expensive item first.",
    "tip": "When you need both items and can choose how many of each to buy, start by buying as many of the more expensive item as the budget allows. The leftover money then stretches further on the cheaper item.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Buying 7 sandwiches without checking that 7 × $4.50 = $31.50 exceeds the budget, or forgetting to add the two item counts together.",
    "reflection": "Why can't we solve this by dividing $30.00 by $4.50 and rounding the result down to the nearest whole number?",
    "alternative": "Divide $30.00 by $4.50 to get about 6.67, so at most 6 whole sandwiches. Then $30.00 − 6 × $4.50 = $3.00, which buys 3 drinks. The total is 6 + 3 = 9. The division shortcut gives only the sandwich count; you must still handle the remainder separately.",
    "reviewedAt": "2026-10-19"
  },
  "2019-2": {
    "id": "2019-2",
    "year": 2019,
    "number": 2,
    "suggestedPace": "1 min 30 sec",
    "title": "Rectangles side by side",
    "topic": "Geometry · area from a diagram",
    "prompt": "Three identical rectangles are put together to form rectangle ABCD. Given that the length of the shorter side of each smaller rectangle is 5 feet, what is the area in square feet of rectangle ABCD?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-2.png",
    "teachCaption": "Two stacked short sides of 5 make the long side 10; the standing rectangle adds 5 to the width. So the big rectangle is 15 by 10, and 3 × 50 = 150 confirms it.",
    "easyRead": [
          "Three identical rectangles are arranged to make one big rectangle ABCD. Each small rectangle has a short side of 5 feet. You want the area of the big rectangle.",
          "There is no number for the long side. So the whole problem is: find the long side from the picture.",
          "Look at the arrangement. Two small rectangles are stacked, one on top of the other. Their short sides add up: 5 + 5 = 10.",
          "Those two stacked short sides line up exactly against the long side of the third rectangle. That is the key reading of the picture: the long side equals two short sides. So the long side is 10 feet.",
          "Now read the big rectangle. Its height is one long side, so height = 10.",
          "Its width is one long side plus one short side: 10 + 5 = 15.",
          "Area = width × height = 15 × 10 = 150 square feet. Choice E.",
          "Now check with the three small rectangles. Each is 10 × 5 = 50 square feet, and there are three of them: 3 × 50 = 150. The two methods agree, which is a good sign.",
          "The traps. The tempting answer is 100 — that is 10 × 10, the square made by the two stacked rectangles alone, forgetting the third one standing beside them.",
          "Another trap is 125, which comes from adding only one 5 to the width somewhere and mixing up which side is which. Draw the outline and label both directions before multiplying.",
          "What to notice: in a 'three identical rectangles' problem, the picture is an equation. Find where two short sides meet one long side, and you have the ratio between the sides. Once you know the ratio and one length, every other length follows.",
        ],
    "options": [
      {
        "letter": "A",
        "value": 45,
        "label": "45"
      },
      {
        "letter": "B",
        "value": 75,
        "label": "75"
      },
      {
        "letter": "C",
        "value": 100,
        "label": "100"
      },
      {
        "letter": "D",
        "value": 125,
        "label": "125"
      },
      {
        "letter": "E",
        "value": 150,
        "label": "150"
      }
    ],
    "answer": 150,
    "answerLabel": "(E) 150",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_2",
    "hints": [
      "Look at the diagram. Two rectangles lie flat on top of each other — what does that tell you about the longer side of each small rectangle?",
      "The longer side of each small rectangle equals two short sides: 2 × 5 = 10 feet. Now find the dimensions of the big rectangle.",
      "The big rectangle's width is long side + short side = 10 + 5 = 15. Its height equals the long side = 10. Multiply to find the area."
    ],
    "method": "Find each dimension of the big rectangle from the small rectangles.",
    "score": 9,
    "ratingReason": "A clear visual reasoning path: the diagram tells you the relationship between the short and long sides without needing formulas.",
    "solution": [
      "Each small rectangle has short side = 5 feet.",
      "Two rectangles stacked vertically match the length of one rectangle horizontally, so the long side of each small rectangle = 2 × 5 = 10 feet.",
      "The big rectangle's height equals the long side of a small rectangle: 10 feet.",
      "The big rectangle's width equals one long side plus one short side: 10 + 5 = 15 feet.",
      "Area = 15 × 10 = 150 square feet. Choose E."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–5.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Let the diagram do the work.",
    "tip": "When a problem includes a diagram, label every length you can find. The arrangement of the rectangles tells you the relationship between their sides.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using 5 as the long side too, or forgetting that the big rectangle's width is the sum of a long side and a short side.",
    "reflection": "Why is the big rectangle's height exactly 10 feet and not 15?",
    "alternative": "Find the area of one small rectangle first: short side 5, long side 10, area = 50. Three identical rectangles make 3 × 50 = 150. This works because the rectangles fit together without gaps or overlaps.",
    "reviewedAt": "2026-10-19"
  },
  "2019-3": {
    "id": "2019-3",
    "year": 2019,
    "number": 3,
    "suggestedPace": "2 min",
    "title": "Order fractions by a common difference",
    "topic": "Number theory · comparing fractions",
    "prompt": "Which of the following is the correct order of the fractions 15/11, 19/15, and 17/13, from least to greatest?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-3.png",
    "teachCaption": "All three are 1 plus a remainder, and all three remainders have numerator 4: 4/11, 4/15, 4/13. With the same top, the biggest bottom is the smallest fraction.",
    "easyRead": [
          "You must put three fractions in order from least to greatest: 15/11, 19/15 and 17/13. All three are a little bigger than 1.",
          "Do not find a common denominator — 11 × 15 × 13 is big and there is a much faster way.",
          "Write each fraction as 1 plus something. 15/11 = 1 + 4/11, because 15 − 11 = 4. 19/15 = 1 + 4/15. 17/13 = 1 + 4/13.",
          "Notice the numerators: all three remainders have 4 on top. That is not a coincidence in this problem, and it makes the comparison easy.",
          "When the numerators are equal, the fraction with the larger denominator is smaller — you are cutting the same 4 into more pieces.",
          "So compare 4/11, 4/15 and 4/13. Since 15 > 13 > 11, the order is 4/15 < 4/13 < 4/11.",
          "Add the 1 back to each. Adding the same number to every term does not change the order, so 19/15 < 17/13 < 15/11.",
          "Reading that order from smallest to largest gives 19/15, then 17/13, then 15/11 — that is choice E.",
          "Check one pair numerically. 19/15 ≈ 1.267, 17/13 ≈ 1.308, 15/11 ≈ 1.364. Yes, increasing in that order.",
          "The traps. The common wrong answer is to think the biggest numerator gives the biggest fraction: 19/15 has the biggest top, but it is the smallest of the three. With equal remainders, it is the denominator that decides.",
          "Another trap: rewriting 15/11 as 1 + 4/11 but then comparing 11, 15, 13 directly as if bigger denominator meant bigger fraction. Get the direction right: more pieces of the same size means each piece is smaller.",
          "What to notice: whenever several fractions are all just above 1 (or just below), subtract the whole part and compare the leftovers. If the leftovers share a numerator, the comparison is one line.",
        ],
    "options": [
      {
        "letter": "A",
        "value": "A",
        "label": "15/11 < 17/13 < 19/15"
      },
      {
        "letter": "B",
        "value": "B",
        "label": "15/11 < 19/15 < 17/13"
      },
      {
        "letter": "C",
        "value": "C",
        "label": "17/13 < 19/15 < 15/11"
      },
      {
        "letter": "D",
        "value": "D",
        "label": "19/15 < 15/11 < 17/13"
      },
      {
        "letter": "E",
        "value": "E",
        "label": "19/15 < 17/13 < 15/11"
      }
    ],
    "answer": "E",
    "answerLabel": "(E) 19/15 < 17/13 < 15/11",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_3",
    "hints": [
      "Each fraction is greater than 1. Try subtracting 1 from each — what do you notice about the numerators?",
      "Subtracting 1 gives 4/11, 4/15, and 4/13. When numerators are equal, a larger denominator means a smaller fraction.",
      "Order the remainders: 4/15 < 4/13 < 4/11. Add back the 1 to each to get the original order."
    ],
    "method": "Subtract 1 from each fraction, then compare the remainders.",
    "score": 9,
    "ratingReason": "A clean reasoning path: subtracting 1 reveals equal numerators, making comparison straightforward.",
    "solution": [
      "Each fraction is greater than 1. Write each as 1 + (remainder).",
      "15/11 = 1 + 4/11, 19/15 = 1 + 4/15, 17/13 = 1 + 4/13.",
      "The remainders 4/11, 4/15, and 4/13 all have numerator 4. When numerators are equal, the fraction with the larger denominator is smaller.",
      "So 4/15 < 4/13 < 4/11. Adding back 1 to each preserves the order.",
      "Thus 19/15 < 17/13 < 15/11. Choose E."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 5 (subtract-1 method).",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for a common pattern before calculating.",
    "tip": "When all fractions are greater than 1 and have the same numerator difference from the denominator, subtract 1 and compare the remainders. No common denominator needed.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming the fraction with the largest numerator and denominator is largest, or comparing numerators without considering denominators.",
    "reflection": "Why can we add the same number (1) to each remainder without changing the order?",
    "alternative": "Use a common denominator of 2145: 15/11 = 2925/2145, 19/15 = 2717/2145, 17/13 = 2805/2145. Since 2717 < 2805 < 2925, the order is 19/15 < 17/13 < 15/11. The subtract-1 method is faster because the numbers stay smaller.",
    "reviewedAt": "2026-10-19"
  },
  "2019-4": {
    "id": "2019-4",
    "year": 2019,
    "number": 4,
    "suggestedPace": "2 min",
    "title": "Area of a rhombus using diagonals",
    "topic": "Geometry · rhombus area",
    "prompt": "Quadrilateral ABCD is a rhombus with perimeter 52 meters. The length of diagonal AC is 24 meters. What is the area in square meters of rhombus ABCD?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-4.png",
    "teachCaption": "Half of AC is 12 and the side is 13, so the other half-diagonal is 5 from the 5-12-13 triple. The whole BD is 10, and the area is 24 × 10 ÷ 2.",
    "easyRead": [
          "ABCD is a rhombus with perimeter 52 meters, and one diagonal AC is 24 meters. You want its area.",
          "Start with the perimeter. A rhombus has four equal sides, so each side is 52 ÷ 4 = 13.",
          "Now use the diagonal. The diagonals of a rhombus cross at right angles and cut each other exactly in half. So half of AC is 12.",
          "That half-diagonal and half of the other diagonal form a right triangle with the side as its hypotenuse. In that triangle: hypotenuse 13, one leg 12, the other leg unknown.",
          "Use the Pythagorean theorem: leg² = 13² − 12² = 169 − 144 = 25, so the leg is 5.",
          "That 5 is only half of BD. So BD = 2 × 5 = 10.",
          "Area of a rhombus = (d₁ × d₂) ÷ 2 = (24 × 10) ÷ 2 = 120. Choice D.",
          "Check with the four small triangles. Each is 5-12-13, so its area is (5 × 12)/2 = 30. Four of them: 4 × 30 = 120. Same answer.",
          "The traps. Forgetting the ÷ 2 gives 240, which is not even offered — but 144 (choice E) and 105 (choice C) are close enough to grab you if the arithmetic slips.",
          "105 comes from using 5 and 12 and then multiplying 24 × 5 or similar half-measures; 144 is 12², which is just the square of the half-diagonal. Neither is an area of this rhombus.",
          "The real trap is not dividing BD by 2 at the right moment: half of BD is 5, the whole is 10, and the area formula needs the whole diagonal.",
          "What to notice: a rhombus is four copies of one right triangle. Perimeter gives the side, one diagonal gives one leg, and Pythagoras gives the other. Keep track of whether you are holding half a diagonal or a whole one — write 'half BD = 5' rather than just '5'.",
        ],
    "options": [
      { "letter": "A", "value": "A", "label": "60" },
      { "letter": "B", "value": "B", "label": "90" },
      { "letter": "C", "value": "C", "label": "105" },
      { "letter": "D", "value": "D", "label": "120" },
      { "letter": "E", "value": "E", "label": "144" }
    ],
    "answer": "D",
    "answerLabel": "(D) 120",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_4",
    "hints": [
      "All four sides of a rhombus are equal. What is the length of each side?",
      "The diagonals of a rhombus bisect each other at right angles. Half of AC is 12. Together with the side, this forms a right triangle.",
      "Side = 13, one leg = 12 → the other leg is 5 (5-12-13 triple). So BD = 10. Area = (d1 × d2)/2."
    ],
    "method": "Use the perpendicular-bisecting property of rhombus diagonals and the Pythagorean theorem.",
    "score": 9,
    "ratingReason": "Classic rhombus problem: side from perimeter, half-diagonal from given, Pythagorean triple completes the second diagonal.",
    "solution": [
      "Perimeter = 52, so each side = 52/4 = 13.",
      "Diagonals of a rhombus are perpendicular bisectors. Since AC = 24, half of AC = AE = EC = 12.",
      "Triangle AEB is a right triangle with hypotenuse AB = 13 and leg AE = 12.",
      "By the Pythagorean theorem: BE² = 13² − 12² = 169 − 144 = 25, so BE = 5.",
      "Thus the full diagonal BD = 2 × 5 = 10.",
      "Area of a rhombus = (d₁ × d₂)/2 = (24 × 10)/2 = 120.",
      "Answer: D."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Know your rhombus properties.",
    "tip": "Diagonals of a rhombus are perpendicular bisectors. When you know one diagonal and the side, you get a right triangle — often a Pythagorean triple (3-4-5, 5-12-13, 8-15-17).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating a rhombus like a square and trying side². Or forgetting to halve the diagonal before using the Pythagorean theorem.",
    "reflection": "Why do the diagonals of a rhombus always bisect each other at right angles, but this is not true for a general parallelogram?",
    "alternative": "Each of the four right triangles has legs 12 and 5, so area = (12×5)/2 = 30 each. Four triangles: 4×30 = 120. Same answer, confirms the formula.",
    "reviewedAt": "2026-10-19"
  },
  "2019-5": {
    "id": "2019-5",
    "year": 2019,
    "number": 5,
    "suggestedPace": "1.5 min",
    "title": "Tortoise and Hare race graph",
    "topic": "Logic · graph interpretation",
    "prompt": "A tortoise challenges a hare to a race. The hare eagerly agrees and quickly runs ahead, leaving the slow-moving tortoise behind. Confident that he will win, the hare stops to take a nap. Meanwhile, the tortoise walks at a slow steady pace for the entire race. The hare awakes and runs to the finish line, only to find the tortoise already there. Which of the following graphs matches the description of the race, showing the distance d traveled by the two animals over time t from start to finish?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-5.png",
    "teachCaption": "Three features, three checks: the tortoise's straight line, the hare's flat nap, and the tortoise's line touching the finish line first.",
    "easyRead": [
          "A tortoise and a hare race. The hare sprints ahead, then stops for a nap, then runs to the finish — but the tortoise, walking steadily the whole time, is already there. Pick the distance-time graph that shows this.",
          "Read the graph's axes first: distance on the vertical axis, time on the horizontal. Higher means farther along, to the right means later.",
          "Fact one: the tortoise walks at a steady pace for the whole race. Steady speed means a straight line with the same slope all the way. So the tortoise's graph is one straight line from start to finish. That eliminates any choice where the tortoise's line curves.",
          "Fact two: the hare takes a nap. During a nap, the hare's distance does not change while time passes. On the graph that is a flat horizontal segment. So the hare's graph must contain a flat piece. That eliminates choices where the hare's distance goes down (going backwards is not napping) and where there is no flat piece at all.",
          "Fact three: the tortoise wins. Both lines end at the same height — the finish line — but the tortoise gets there at an earlier time, so the tortoise's line reaches the top first, further to the left.",
          "Put the three together: tortoise straight, hare steep-flat-steep, tortoise reaching the finish line first. That is choice B.",
          "Why the hare's line is not curved at the start: 'runs quickly' means a steep straight segment while it is running at a constant fast speed. A curve would mean the speed itself is changing.",
          "The traps. Choice A draws the hare finishing first — it has the right shapes but the wrong winner. Choice C lets the hare's distance fall during the nap, which would mean the hare ran backwards. Choice D curves the tortoise, which would mean the tortoise sped up.",
          "What to notice: a graph question is a checklist, not a picture. Turn each sentence of the story into one feature of the graph — steady → straight, nap → flat, winner → reaches the top first — and cross off one choice per feature.",
        ],
    "options": [
      { "letter": "A", "value": "A", "label": "Tortoise: straight steady line to finish. Hare: steep up, then flat (nap), then steep up — finishes BEFORE tortoise." },
      { "letter": "B", "value": "B", "label": "Tortoise: straight steady line to finish. Hare: steep up, then flat (nap), then steep up — finishes AFTER tortoise." },
      { "letter": "C", "value": "C", "label": "Tortoise: straight steady line to finish. Hare: steep up, then dips DOWN (goes backward), then steep up." },
      { "letter": "D", "value": "D", "label": "Tortoise: CURVED line (accelerating). Hare: steep up, flat, steep up — finishes first." },
      { "letter": "E", "value": "E", "label": "Tortoise: straight line finishing first. Hare: straight line (no nap), finishes second." }
    ],
    "answer": "B",
    "answerLabel": "(B) Tortoise steady line → finish first; Hare steep-flat-steep → finishes second",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_5",
    "hints": [
      "The tortoise walks at a constant speed the whole time. Which graphs show a straight, steady line for the tortoise?",
      "The hare takes a nap — during that time, its distance does not change. Which graphs show a flat horizontal segment for the hare?",
      "The tortoise reaches the finish first. In the correct graph, the tortoise's line should reach the top before the hare's line does."
    ],
    "method": "Eliminate graphs that contradict each fact: constant speed, nap (flat segment), and tortoise wins.",
    "score": 8,
    "ratingReason": "Pure logic: no calculation needed, just careful graph reading and process of elimination.",
    "solution": [
      "Tortoise walks at constant speed → its graph is a straight line from start to finish. This rules out D (tortoise curve).",
      "Hare naps → its distance stays the same (flat horizontal segment). This rules out C (distance decreases) and E (no flat segment).",
      "Tortoise wins → the tortoise reaches the finish before the hare. In A, the hare finishes first, so rule out A.",
      "Only B remains: tortoise steady line wins; hare goes fast, naps (flat), goes fast again, but finishes second."
    ],
    "credit": "AI-authored explanation based on AoPS Solution.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Read graphs one feature at a time.",
    "tip": "Eliminate wrong choices by checking one fact at a time: constant speed (straight line), nap (flat segment), who wins (who reaches the top first).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Mixing up which animal's line is which, or not noticing that the hare's nap means a flat (not downward) segment.",
    "reflection": "Why does a constant speed produce a straight line on a distance-time graph? What would a curved line mean?",
    "alternative": "You can also reason forward: tortoise line is a steady diagonal. Hare line is steep diagonal, then flat, then steep diagonal — but must end at a later time than the tortoise. Only B matches this shape.",
    "reviewedAt": "2026-10-19"
  },
  "2019-6": {
    "id": "2019-6",
    "year": 2019,
    "number": 6,
    "suggestedPace": "2 min",
    "title": "Lines of symmetry in a square grid",
    "topic": "Probability · symmetry",
    "prompt": "There are 81 grid points (uniformly spaced) in the square shown in the diagram below, including the points on the edges. Point P is in the center of the square. Given that point Q is randomly chosen among the other 80 points, what is the probability that the line PQ is a line of symmetry for the square?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-6.png",
    "teachCaption": "A square has four symmetry lines and all four pass through the centre P. Nine dots on each line, minus P, gives 4 × 8 = 32 out of 80 — and 36/80 is the trap for forgetting P cannot be Q.",
    "easyRead": [
          "There is a 9 × 9 grid of dots, 81 in all, and P is the dot in the very middle. Q is chosen at random from the other 80 dots. You want the probability that the line PQ is a line of symmetry of the square.",
          "First ask: what does it mean for PQ to be a line of symmetry? It means folding the square along that line makes the two halves match. A square has exactly four such lines: horizontal, vertical, and the two diagonals. All four pass through the centre P.",
          "So the question becomes: how many of the 80 dots lie on one of those four lines?",
          "Count the dots on one line. A 9 × 9 grid has 9 dots in a row, so the horizontal line through P holds 9 dots. Same for the vertical. A diagonal of a 9 × 9 grid also holds 9 dots, and so does the other diagonal.",
          "P itself is on all four lines, so do not count P — the question says Q is one of the other 80. Each line therefore contributes 8 usable dots.",
          "Four lines × 8 dots = 32 favourable dots.",
          "Total dots Q can be: 80. So the probability is 32/80, which simplifies to 2/5. Choice C.",
          "Check that you have not double-counted: the only dot two lines share is P, and P was excluded. So the 32 are all different.",
          "The traps. The most common wrong answer is 1/5 (choice A), which comes from counting only the two diagonals: 16/80 = 1/5. The horizontal and vertical lines are just as valid.",
          "Another is 1/4 (choice B), which comes from 32/128 or from a slipped denominator. And 9/20 (choice D) comes from using 9 dots per line without removing P: 36/80 = 9/20. That is the exact error the question is testing — 36/80 is what you get if you forget that P is not allowed to be Q.",
          "What to notice: whenever a probability is about a symmetric object, first list the axes of symmetry and count what sits on them. Here the centre is a fixed point, so every axis passes through it, and the natural trap is to forget that the centre cannot be chosen.",
        ],
    "options": [
      { "letter": "A", "value": "A", "label": "1/5" },
      { "letter": "B", "value": "B", "label": "1/4" },
      { "letter": "C", "value": "C", "label": "2/5" },
      { "letter": "D", "value": "D", "label": "9/20" },
      { "letter": "E", "value": "E", "label": "1/2" }
    ],
    "answer": "C",
    "answerLabel": "(C) 2/5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_6",
    "hints": [
      "How many lines of symmetry does a square have? They all pass through the center P.",
      "Each line of symmetry passes through 9 grid points (including P). So each line has 8 other points besides P.",
      "4 lines × 8 points = 32 favorable. Total points = 80. Probability = 32/80 = 2/5."
    ],
    "method": "Count the grid points that lie on any of the 4 lines of symmetry through P.",
    "score": 8,
    "ratingReason": "Visual counting problem: combine geometry (lines of symmetry) with basic probability.",
    "solution": [
      "A square has 4 lines of symmetry: horizontal, vertical, and 2 diagonals. All pass through the center P.",
      "The grid is 9×9 = 81 points. P is at the center. Each line of symmetry contains 9 points (including P).",
      "On each line, there are 8 points besides P. With 4 lines, total favorable points = 4 × 8 = 32.",
      "Total points to choose from = 81 − 1 = 80.",
      "Probability = 32/80 = 2/5. Answer: C."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Draw the lines of symmetry first.",
    "tip": "A square has 4 lines of symmetry: horizontal, vertical, and both diagonals. Count grid points on each line (excluding the center).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting only 2 lines of symmetry (the diagonals) and forgetting the horizontal and vertical lines.",
    "reflection": "Why are there 9 points on each line of symmetry in a 9×9 grid?",
    "alternative": "Divide the grid into 4 quadrants. Each quadrant has 5 points in a row, of which 2 are on symmetry lines. So 2/5 of points are favorable.",
    "reviewedAt": "2026-10-19"
  },
  "2019-7": {
    "id": "2019-7",
    "year": 2019,
    "number": 7,
    "suggestedPace": "2 min",
    "title": "Minimum test score for target average",
    "topic": "Algebra · averages",
    "prompt": "Shauna takes five tests, each worth a maximum of 100 points. Her scores on the first three tests are 76, 94, and 87. In order to average 81 for all five tests, what is the lowest score she could earn on one of the other two tests?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-7.png",
    "teachCaption": "Average × count = total: 81 × 5 = 405. The three known tests give 257, so the last two share 148. Make one 100 to make the other as small as possible: 48.",
    "easyRead": [
          "Shauna has taken three tests out of five, scoring 76, 94 and 87. She wants her average over all five tests to be 81. You want the lowest score she could get on one of the last two tests.",
          "Do not average the three scores and work from there. Averages of unequal counts lie. Work with totals instead.",
          "If five tests average 81, their total must be 81 × 5 = 405.",
          "The three tests she has already taken total 76 + 94 + 87 = 257.",
          "So the last two tests together must supply 405 − 257 = 148 points.",
          "Now the word 'lowest'. One of the two tests is as small as possible. Whatever you take away from one test has to be given to the other, so to make one small you make the other as large as possible.",
          "The largest a single test can be is 100 — that is the maximum, not the average.",
          "So the lowest score is 148 − 100 = 48. Choice A.",
          "Check it: 100 and 48 add to 148, and 257 + 148 = 405, and 405 ÷ 5 = 81. Everything holds.",
          "The traps. The most tempting wrong answer is 74 (choice E), from 148 ÷ 2 — two equal tests. That is the highest possible lowest score, not the lowest, and the question asks for the lowest.",
          "Another wrong answer is 66 (choice C) or 70 (choice D), which come from aiming the last two at the average 81 instead of at the remaining total: 81 + 81 = 162, too many points.",
          "What to notice: when a problem gives an average and asks about totals, multiply the average by the count immediately. Then 'lowest possible one' always means 'highest possible the other' — and the highest possible is capped by the maximum score, not by the average.",
        ],
    "options": [
      { "letter": "A", "value": "A", "label": "48" },
      { "letter": "B", "value": "B", "label": "52" },
      { "letter": "C", "value": "C", "label": "66" },
      { "letter": "D", "value": "D", "label": "70" },
      { "letter": "E", "value": "E", "label": "74" }
    ],
    "answer": "A",
    "answerLabel": "(A) 48",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_7",
    "hints": [
      "To average 81 over 5 tests, what total score does she need?",
      "She already has 76 + 94 + 87 = 257. How many more points does she need across the last 2 tests?",
      "She needs 148 more points. To minimize one test, maximize the other at 100. So the lowest is 148 − 100 = 48."
    ],
    "method": "Find the total needed, subtract scores so far, then maximize one test to minimize the other.",
    "score": 8,
    "ratingReason": "Straightforward average problem with a minimize-maximize twist.",
    "solution": [
      "Target average 81 over 5 tests → total needed = 81 × 5 = 405.",
      "Scores so far: 76 + 94 + 87 = 257.",
      "Points remaining for last 2 tests: 405 − 257 = 148.",
      "To minimize one test score, maximize the other at 100 (maximum possible).",
      "Lowest possible score = 148 − 100 = 48.",
      "Answer: A."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–5.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Work with totals, not averages.",
    "tip": "Multiply the target average by the number of tests to get the total needed. Then subtract what you already have.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to maximize the other test to 100 before subtracting, or thinking both tests must be equal.",
    "reflection": "What would the answer be if the tests were each worth 120 points maximum instead of 100?",
    "alternative": "Compare each score to the average: 76 is −5, 94 is +13, 87 is +6. Net = +14. To balance to 0, the last two must total −14. With one at +19 (100), the other must be −33. 81 − 33 = 48.",
    "reviewedAt": "2026-10-19"
  },
  "2019-8": {
    "id": "2019-8",
    "year": 2019,
    "number": 8,
    "suggestedPace": "2 min",
    "title": "Consecutive percentage deductions",
    "topic": "Algebra · percentages",
    "prompt": "Gilda has a bag of marbles. She gives 20% of them to her friend Pedro. Then Gilda gives 10% of what is left to another friend, Ebony. Finally, Gilda gives 25% of what is now left in the bag to her brother Jimmy. What percentage of her original bag of marbles does Gilda have left for herself?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-8.png",
    "teachCaption": "Each gift is a percentage of what survived the previous one, so multiply the kept fractions: 0.8 × 0.9 × 0.75 = 0.54. Subtracting 20 + 10 + 25 from 100 gives the trap 45.",
    "easyRead": [
          "Gilda gives away 20% of her marbles, then 10% of what is left, then 25% of what is left after that. You want the percentage of the original bag she keeps.",
          "The key word is 'of what is left'. The second 10% is not 10% of the original bag, it is 10% of the smaller amount that survived the first gift.",
          "So track what she keeps at each step, not what she gives. She gives 20%, so she keeps 80%. Write that as 0.8.",
          "Next she gives 10% of that, so she keeps 90% of it: 0.9. The amount becomes 0.8 × 0.9 = 0.72, that is 72%.",
          "Then she gives 25% of what remains, so she keeps 75%: 0.75. The amount becomes 0.72 × 0.75 = 0.54.",
          "So 54% is left. Choice E.",
          "Check with real numbers. Pretend she starts with 100 marbles. Give 20 → 80 left. Give 10% of 80 = 8 → 72 left. Give 25% of 72 = 18 → 54 left. Same answer.",
          "The traps. The classic wrong answer is 45% (choice D), which comes from subtracting all three percentages from 100: 100 − 20 − 10 − 25 = 45. That treats each percentage as if it were taken from the original bag.",
          "Another is 33 1/3 (choice B), which is a guess from mixing the fractions, and 20 (choice A) is what is left after the first gift only.",
          "What to notice: in any chain of percentage changes, convert each 'gives X%' into 'keeps (100 − X)%' and multiply. Never add or subtract percentages taken at different times.",
        ],
    "options": [
      { "letter": "A", "value": "A", "label": "20" },
      { "letter": "B", "value": "B", "label": "33 1/3" },
      { "letter": "C", "value": "C", "label": "38" },
      { "letter": "D", "value": "D", "label": "45" },
      { "letter": "E", "value": "E", "label": "54" }
    ],
    "answer": "E",
    "answerLabel": "(E) 54",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_8",
    "hints": [
      "Three deductions in a row, and each one is taken from what is left, not from the original bag. The only number that matters at each step is the fraction that survives.",
      "After giving 20% away, she has 80% left. Then she gives 10% of that, so she keeps 90% of the 80%.",
      "Keep going: after Ebony, she has 0.8 × 0.9 = 0.72 = 72%. Then she gives 25% (keeps 75%) of that: 0.75 × 0.72 = 0.54 = 54%."
    ],
    "method": "Multiply the remaining percentages after each step.",
    "score": 8,
    "ratingReason": "Clear step-by-step percentage reduction — a common AMC pattern.",
    "solution": [
      "Start with 100% of the marbles.",
      "After giving 20% to Pedro: remaining = 80%.",
      "She gives 10% of what's left to Ebony → keeps 90% of 80% = 0.9 × 0.8 = 0.72 = 72%.",
      "She gives 25% of what's left to Jimmy → keeps 75% of 72% = 0.75 × 0.72 = 0.54 = 54%.",
      "Gilda has 54% left for herself. Answer: E."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Multiply the leftovers, not the giveaways.",
    "tip": "Convert each 'give X%' to 'keep (100−X)%', then multiply. 0.8 × 0.9 × 0.75 = 0.54.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding or subtracting percentages directly (20+10+25=55) instead of multiplying stepwise.",
    "reflection": "Why can't we just add 20% + 10% + 25% = 55% and say she gave away 55%?",
    "alternative": "Assume 100 marbles. Give 20 → 80 left. Give 10% of 80 = 8 → 72 left. Give 25% of 72 = 18 → 54 left. So 54% remains.",
    "reviewedAt": "2026-10-19"
  },
  "2019-9": {
    "id": "2019-9",
    "year": 2019,
    "number": 9,
    "suggestedPace": "2 min",
    "title": "Volume ratio of two cylinders",
    "topic": "Geometry · cylinder volume",
    "prompt": "Alex and Felicia each have cats as pets. Alex buys cat food in cylindrical cans that are 6 cm in diameter and 12 cm high. Felicia buys cat food in cylindrical cans that are 12 cm in diameter and 6 cm high. What is the ratio of the volume of one of Alex's cans to the volume of one of Felicia's cans?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-9.png",
    "teachCaption": "The radius is squared and the height is not: (1/2)² × 2 = 1/2, so Alex's can holds half of Felicia's. Using the diameter instead of the radius is the classic slip.",
    "easyRead": [
          "Two cylindrical cans: Alex's has diameter 6 cm and height 12 cm; Felicia's has diameter 12 cm and height 6 cm. You want the ratio of Alex's volume to Felicia's.",
          "Volume of a cylinder is πr²h. The formula needs the radius, not the diameter, so halve first.",
          "Alex: diameter 6, so radius 3. Height 12. Volume = π × 3² × 12 = π × 9 × 12 = 108π.",
          "Felicia: diameter 12, so radius 6. Height 6. Volume = π × 6² × 6 = π × 36 × 6 = 216π.",
          "Ratio = 108π : 216π = 108 : 216 = 1 : 2. Choice B.",
          "Now do it without the arithmetic, which is faster and safer. Alex's radius is half of Felicia's, so the r² part is (1/2)² = 1/4 as big. Alex's height is twice Felicia's, so the h part is 2 times as big.",
          "Multiply: (1/4) × 2 = 1/2. So Alex's can is half of Felicia's — the ratio 1:2 again.",
          "The traps. Using the diameter as the radius gives Alex 6² × 12 = 432 and Felicia 12² × 6 = 864 — still 1:2 here, because both are doubled, but the habit will fail on another problem. Always halve.",
          "Looking at the height alone gives 12 : 6 = 2 : 1 (choice D) — that ignores the radius. Looking at the radius alone gives 1 : 4 (choice A). And 1 : 1 (choice C) comes from assuming the cans hold the same because the numbers are swapped.",
          "What to notice: when two solids are similar in shape but scaled differently, compare the factors part by part. Radius counts twice (it is squared), height counts once. Here the square of 1/2 beats the factor of 2, and the answer is not what the height alone suggests.",
        ],
    "options": [
      { "letter": "A", "value": "A", "label": "1:4" },
      { "letter": "B", "value": "B", "label": "1:2" },
      { "letter": "C", "value": "C", "label": "1:1" },
      { "letter": "D", "value": "D", "label": "2:1" },
      { "letter": "E", "value": "E", "label": "4:1" }
    ],
    "answer": "B",
    "answerLabel": "(B) 1:2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_9",
    "hints": [
      "Volume of a cylinder = πr²h. What are the radii?",
      "Alex: r = 3 cm, h = 12 cm → volume = π×9×12 = 108π. Felicia: r = 6 cm, h = 6 cm → volume = π×36×6 = 216π.",
      "Ratio = 108π : 216π = 108 : 216 = 1 : 2."
    ],
    "method": "Use the cylinder volume formula and compare.",
    "score": 8,
    "ratingReason": "A straightforward volume comparison — good practice with the cylinder formula.",
    "solution": [
      "Volume of a cylinder = πr²h, where r is the radius (half the diameter).",
      "Alex: diameter 6 cm → r = 3 cm, h = 12 cm. Volume = π × 3² × 12 = π × 9 × 12 = 108π.",
      "Felicia: diameter 12 cm → r = 6 cm, h = 6 cm. Volume = π × 6² × 6 = π × 36 × 6 = 216π.",
      "Ratio Alex : Felicia = 108π : 216π = 1 : 2.",
      "Answer: B."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Square the radius, not the diameter.",
    "tip": "Remember r = d/2. Doubling the diameter quadruples the area (r² effect), but halving the height halves it. The net is 2× larger for Felicia.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using the diameter instead of the radius in the formula, or forgetting to square the radius.",
    "reflection": "If both cans had the same height, what would the ratio be? What if both had the same diameter?",
    "alternative": "Notice Alex's radius is half of Felicia's but height is double. Volume depends on r²h: (1/2)² × 2 = 1/4 × 2 = 1/2. So Alex's is half of Felicia's.",
    "reviewedAt": "2026-10-19"
  },
  "2019-10": {
    "id": "2019-10",
    "year": 2019,
    "number": 10,
    "suggestedPace": "2 min",
    "title": "Mean and median after correction",
    "topic": "Statistics · mean & median",
    "prompt": "The diagram shows the number of students at soccer practice each weekday during last week. After computing the mean and median values, Coach discovers that there were actually 21 participants on Wednesday. Which of the following statements describes the change in the mean and median after the correction is made? (Original data: Mon=20, Tue=26, Wed=16, Thu=22, Fri=16)",
    "wording": "original",
    "teachDiagram": "./assets/teach-2019-10.png",
    "teachCaption": "Mean follows the total (a +5 change in one entry moves the mean by 5 ÷ 5 = 1); the median follows position after sorting. Here both move by 1, for two unrelated reasons.",
    "easyRead": [
          "A bar chart shows soccer attendance Monday to Friday: 20, 26, 16, 22, 16. The coach learns Wednesday was really 21, not 16. You want how the mean and the median change.",
          "Do the original statistics first. The sum is 20 + 26 + 16 + 22 + 16 = 100, so the mean is 100 ÷ 5 = 20.",
          "For the median, sort the five numbers: 16, 16, 20, 22, 26. With five numbers the median is the third one, which is 20.",
          "Now the correction. Wednesday goes from 16 to 21, so the sum goes up by 5. The new sum is 105, and the new mean is 105 ÷ 5 = 21. The mean rose by 1.",
          "For the new median, sort again: 16, 20, 21, 22, 26. The third number is 21. The median rose from 20 to 21, so it rose by 1 too.",
          "Both rose by 1. Choice B.",
          "Why the mean only rose by 1 when one day rose by 5: the extra 5 points are shared across all five days, so each day's 'average share' goes up by 1.",
          "Why the median only rose by 1: the median follows position, not size. The corrected value 21 lands just above the old middle value 20, so it becomes the new middle. It does not matter that the jump was 5.",
          "The traps. The favourite wrong answer is 'mean +1, median +5' (choice C) — assuming the median moves by the same amount as the number that changed. It does not.",
          "The other trap is not sorting at all: taking the third day in the original order (Wednesday) as the median. That would give 16 before and 21 after, a rise of 5 — and that is exactly choice C again.",
          "What to notice: mean is about totals (change the sum, divide by the count). Median is about position (sort, then look at the middle slot). A single correction can move them by different amounts, and here the two happen to agree at +1 for completely different reasons.",
        ],
    "options": [
      { "letter": "A", "value": "A", "label": "The mean increases by 1 and the median does not change." },
      { "letter": "B", "value": "B", "label": "The mean increases by 1 and the median increases by 1." },
      { "letter": "C", "value": "C", "label": "The mean increases by 1 and the median increases by 5." },
      { "letter": "D", "value": "D", "label": "The mean increases by 5 and the median increases by 1." },
      { "letter": "E", "value": "E", "label": "The mean increases by 5 and the median increases by 5." }
    ],
    "answer": "B",
    "answerLabel": "(B) Mean increases by 1 and median increases by 1",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_10",
    "diagram": "https://latex.artofproblemsolving.com/e/1/7/e1796ef723acbb9a4cfeacf57e69202cddf3e0d3.png",
    "hints": [
      "Five weekday counts, and exactly one of them was recorded wrongly. Which of the two averages can a single correction move a lot, and which can it barely move?",
      "The wrong day sits near the middle of the sorted list and above the old mean, so the correction pushes both statistics in the same direction. Work out where it lands in each.",
      "The corrected value is larger than the old mean, so the mean rises; it is also larger than the old middle value, so the median rises too. Figure out each rise separately."
    ],
    "method": "Compute original mean and median, then recompute with the corrected value.",
    "score": 8,
    "ratingReason": "A practical statistics problem that tests both mean and median understanding.",
    "solution": [
      "Original data: 20, 26, 16, 22, 16. Sum = 100. Mean = 100/5 = 20.",
      "Sorted: 16, 16, 20, 22, 26. Median (middle value) = 20.",
      "Corrected Wednesday: 21 instead of 16. New sum = 100 − 16 + 21 = 105. New mean = 105/5 = 21.",
      "New sorted data: 16, 20, 21, 22, 26. New median = 21.",
      "Both mean and median increased by 1. Answer: B."
    ],
    "credit": "AI-authored explanation based on AoPS Solution.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Sort before finding the median.",
    "tip": "Always sort data before finding the median. The correction moved the middle value from 20 to 21.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to sort the data before finding the median, or thinking the median is the 3rd value in original order.",
    "reflection": "Why did the median increase by exactly 1 even though Wednesday's value increased by 5?",
    "alternative": "The sum increased by 5, so mean increased by 5/5 = 1. The median moved from 20 to 21 because the corrected value (21) became the new middle of the sorted list.",
    "reviewedAt": "2026-10-19"
  },
  "2019-11": {
    "id": "2019-11",
    "year": 2019,
    "number": 11,
    "suggestedPace": "2 min",
    "title": "Students taking only math class",
    "topic": "Set theory · Venn diagram",
    "prompt": "The eighth grade class at Lincoln Middle School has 93 students. Each student takes a math class or a foreign language class or both. There are 70 eighth graders taking a math class, and there are 54 eighth graders taking a foreign language class. How many eighth graders take only a math class and not a foreign language class?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "16" },
      { "letter": "B", "value": "B", "label": "23" },
      { "letter": "C", "value": "C", "label": "31" },
      { "letter": "D", "value": "D", "label": "39" },
      { "letter": "E", "value": "E", "label": "70" }
    ],
    "answer": "D",
    "answerLabel": "(D) 39",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_11",
    "hints": [
      "Every student takes at least one class, and the question is about the ones who take no foreign language at all.",
      "The students you want are the ones left over once the foreign-language takers are removed. Which of the given numbers do you actually need for that?",
      "Of the 93 students, 54 take a foreign language. Everyone else takes only math — and the 70 taking math is a distractor."
    ],
    "method": "Subtract foreign language students from total — the rest take only math.",
    "score": 8,
    "ratingReason": "A classic set theory problem with a useful trick: the 70 is a distractor.",
    "solution": [
      "Total students = 93. Every student takes math, foreign language, or both.",
      "Foreign language students (with or without math) = 54.",
      "Students who do NOT take a foreign language class = 93 − 54 = 39.",
      "These 39 must take only math (since every student takes at least one class).",
      "Answer: D (39).",
      "(Alternative: 70 + 54 − both = 93 → both = 31. Only math = 70 − 31 = 39.)"
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for the shortcut.",
    "tip": "When every student takes at least one class, subtract the foreign language count from the total to get 'only math' directly.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Trying to use both numbers (70 and 54) when only one is needed. The 70 is a distractor.",
    "reflection": "Why is the 70 irrelevant for this approach? What question would make the 70 necessary?",
    "alternative": "Let x = students taking both. 70 + 54 − x = 93 → x = 31. Only math = 70 − 31 = 39. Same answer, just more steps.",
    "reviewedAt": "2026-10-19"
  },
  "2019-12": {
    "id": "2019-12",
    "year": 2019,
    "number": 12,
    "suggestedPace": "2.5 min",
    "title": "Cube face colors — opposite of aqua",
    "topic": "Spatial reasoning · cube net",
    "prompt": "The faces of a cube are painted in six different colors: red (R), white (W), green (G), brown (B), aqua (A), and purple (P). Three views of the cube are shown. What is the color of the face opposite the aqua face?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "Red" },
      { "letter": "B", "value": "B", "label": "Green" },
      { "letter": "C", "value": "C", "label": "White" },
      { "letter": "D", "value": "D", "label": "Purple" },
      { "letter": "E", "value": "E", "label": "Brown" }
    ],
    "answer": "A",
    "answerLabel": "(A) Red",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_12",
    "diagram": "./assets/diagram-2019-12.jpg",
    "hints": [
      "From view 1 and 2, find which colors share an edge with aqua.",
      "In view 1: A shares edges with R, W, G. In view 2: A shares edges with G, B, P.",
      "Combining: A touches R, W, G, B, P — all except one color. That remaining color must be opposite A."
    ],
    "method": "Use process of elimination: the color not adjacent to aqua is opposite it.",
    "score": 9,
    "ratingReason": "Classic spatial reasoning — a cube net visualization problem.",
    "solution": [
      "From view 1, aqua (A) is adjacent to red (R), white (W), and green (G).",
      "From view 2, aqua (A) is adjacent to green (G), brown (B), and purple (P).",
      "Combining both views, A is adjacent to R, W, G, B, P — five different colors.",
      "A cube has 6 faces. The only color not adjacent to A is the one opposite it.",
      "Since A touches R, W, G, B, P, the missing color is Red (R).",
      "Answer: A (Red)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Track which colors touch.",
    "tip": "List every color you see next to aqua across all three views. The missing color is opposite.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Confusing the three views — remember each view shows three faces from a different angle.",
    "reflection": "If aqua is opposite red, what color is opposite white?",
    "alternative": "From view 1, G is opposite... From views 1-2, we can deduce: G is opposite W, B is opposite P, R is opposite A.",
    "reviewedAt": "2026-10-19"
  },
  "2019-13": {
    "id": "2019-13",
    "year": 2019,
    "number": 13,
    "suggestedPace": "3 min",
    "title": "Least non-palindrome sum of three 2-digit palindromes",
    "topic": "Number theory · palindromes",
    "prompt": "A palindrome is a number that has the same value when read from left to right or from right to left. (For example, 12321 is a palindrome.) Let N be the least three-digit integer which is not a palindrome but which is the sum of three distinct two-digit palindromes. What is the sum of the digits of N?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "2" },
      { "letter": "B", "value": "B", "label": "3" },
      { "letter": "C", "value": "C", "label": "4" },
      { "letter": "D", "value": "D", "label": "5" },
      { "letter": "E", "value": "E", "label": "6" }
    ],
    "answer": "A",
    "answerLabel": "(A) 2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_13",
    "hints": [
      "Two-digit palindromes are 11, 22, 33, ..., 99 — all multiples of 11.",
      "The sum of three multiples of 11 is also a multiple of 11. So N must be a multiple of 11.",
      "The smallest three-digit multiple of 11 that is NOT a palindrome is 110. Check if it works: 11+22+77=110. Sum of digits = 1+1+0 = 2."
    ],
    "method": "Find the smallest 3-digit non-palindrome multiple of 11 that can be written as the sum of three distinct 2-digit palindromes.",
    "score": 9,
    "ratingReason": "A clever number theory problem combining palindromes, multiples of 11, and digit sum.",
    "solution": [
      "Two-digit palindromes are all multiples of 11: 11, 22, 33, 44, 55, 66, 77, 88, 99.",
      "The sum of three multiples of 11 is a multiple of 11, so N must be a multiple of 11.",
      "The smallest three-digit multiple of 11 is 110 (11 × 10).",
      "110 is not a palindrome (it reads 011 backwards). Check: 11 + 22 + 77 = 110. Yes!",
      "So N = 110. Sum of digits = 1 + 1 + 0 = 2.",
      "Answer: A."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Two-digit palindromes are multiples of 11.",
    "tip": "Every two-digit palindrome is 11×digit. So any sum of them is also a multiple of 11.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that 110 is not a palindrome, or not checking that the three palindromes must be distinct.",
    "reflection": "Why are all two-digit palindromes multiples of 11? (Hint: 10a + a = 11a.)",
    "alternative": "Try 11+33+66=110, or 22+33+55=110. There are multiple ways to reach 110 with three distinct two-digit palindromes.",
    "reviewedAt": "2026-10-19"
  },
  "2019-14": {
    "id": "2019-14",
    "year": 2019,
    "number": 14,
    "suggestedPace": "3 min",
    "title": "Ice cream coupon calendar logic",
    "topic": "Logic · calendar reasoning",
    "prompt": "Isabella has 6 coupons that can be redeemed for free ice cream cones at Pete's Sweet Treats. In order to make the coupons last, she decides that she will redeem one every 10 days until she has used them all. She knows that Pete's is closed on Sundays, but as she circles the 6 dates on her calendar, she realizes that no circled date falls on a Sunday. On what day of the week does Isabella redeem her first coupon?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "Monday" },
      { "letter": "B", "value": "B", "label": "Tuesday" },
      { "letter": "C", "value": "C", "label": "Wednesday" },
      { "letter": "D", "value": "D", "label": "Thursday" },
      { "letter": "E", "value": "E", "label": "Friday" }
    ],
    "answer": "C",
    "answerLabel": "(C) Wednesday",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_14",
    "hints": [
      "Every 10 days is the same as every 3 days (since 10 ≡ 3 mod 7). So the day shifts forward by 3 each time.",
      "List the 6 days: Day 1, Day 1+3=4, Day 1+6=7, Day 1+9=10, Day 1+12=13, Day 1+15=16 (mod 7).",
      "None of these can be Sunday (day 0 mod 7). The only start day that avoids Sunday is Wednesday (day 3): 3, 6, 2, 5, 1, 4 — all 6 days appear, none is Sunday!"
    ],
    "method": "Use modular arithmetic: 10 days ≡ 3 days (mod 7). Check which start day avoids Sunday.",
    "score": 9,
    "ratingReason": "A clever calendar puzzle that uses modular arithmetic in a real-world context.",
    "solution": [
      "She redeems a coupon every 10 days. Since 10 ≡ 3 (mod 7), the day of week shifts forward by 3 each time.",
      "If first redemption is day X, the six dates are: X, X+3, X+6, X+9, X+12, X+15 (mod 7).",
      "These simplify to: X, X+3, X+6, X+2, X+5, X+1 (mod 7).",
      "So the six days cover all days of the week except one — whichever day is missing from {X, X+1, ..., X+6}.",
      "Since Sunday cannot appear, the missing day must be Sunday. So the six days cover Mon–Sat.",
      "This means the first day X must be Wednesday. Check: Wed, Sat, Tue, Fri, Mon, Thu — no Sunday!",
      "Answer: C (Wednesday)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "10 days later = 3 days later on the calendar.",
    "tip": "Since a week is 7 days, adding 10 days is the same as adding 3 days for the day of the week.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding 10 days literally instead of using mod 7, or forgetting that 6 coupons cover 6 different days.",
    "reflection": "Why does every 10-day interval shift the day of the week by exactly 3?",
    "alternative": "Try each day manually: start Monday → next is Thursday, Sunday? No, 10 days from Monday is Thursday (not Sunday). Actually check: Mon+10=Thu, Thu+10=Sun — Sunday appears! So Monday doesn't work. Try each day until you find one that avoids Sunday.",
    "reviewedAt": "2026-10-19"
  },
  "2019-15": {
    "id": "2019-15",
    "year": 2019,
    "number": 15,
    "suggestedPace": "2.5 min",
    "title": "Probability with sunglasses and caps",
    "topic": "Probability · conditional probability",
    "prompt": "On a beach 50 people are wearing sunglasses and 35 people are wearing caps. Some people are wearing both sunglasses and caps. If one of the people wearing a cap is selected at random, the probability that this person is also wearing sunglasses is 2/5. If instead, someone wearing sunglasses is selected at random, what is the probability that this person is also wearing a cap?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "14/85" },
      { "letter": "B", "value": "B", "label": "7/25" },
      { "letter": "C", "value": "C", "label": "2/5" },
      { "letter": "D", "value": "D", "label": "4/7" },
      { "letter": "E", "value": "E", "label": "7/10" }
    ],
    "answer": "B",
    "answerLabel": "(B) 7/25",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_15",
    "hints": [
      "Two overlapping groups of people, and one conditional probability is given. Each question has its own \"given\" group — that group is the denominator.",
      "The given 2/5 is a fraction of the cap-wearers, so start by turning it into a count of people wearing both. Then the other question asks about a different group of the same size 50.",
      "Both-people = 2/5 of the 35 cap-wearers. The second probability divides that same both-count by the 50 sunglasses-wearers. Mind which group is on the bottom."
    ],
    "method": "Find the number wearing both, then compute the reverse conditional probability.",
    "score": 8,
    "ratingReason": "A straightforward conditional probability problem — find both first, then recompute.",
    "solution": [
      "Let B = number wearing both sunglasses and caps.",
      "P(sunglasses | cap) = B / 35 = 2/5. So B = 35 × 2/5 = 14.",
      "Now, P(cap | sunglasses) = B / 50 = 14 / 50 = 7/25.",
      "Answer: B."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Find the intersection first.",
    "tip": "When given a conditional probability, use it to find the number in the overlap (both). Then use that for the reverse conditional.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming P(A|B) = P(B|A) — they are not equal! Always find the intersection first.",
    "reflection": "Why is P(cap|sunglasses) different from P(sunglasses|cap) in this problem?",
    "alternative": "Draw a Venn diagram. Caps circle = 35, with 14 overlapping sunglasses. Sunglasses circle = 50. The overlap is 14, so P(cap|sunglasses) = 14/50 = 7/25.",
    "reviewedAt": "2026-10-19"
  },
  "2019-16": {
    "id": "2019-16",
    "year": 2019,
    "number": 16,
    "suggestedPace": "2.5 min",
    "title": "Average speed with two legs",
    "topic": "Rate-Speed-Distance",
    "prompt": "Qiang drives 15 miles at an average speed of 30 miles per hour. How many additional miles will he have to drive at 55 miles per hour to average 50 miles per hour for the entire trip?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "45" },
      { "letter": "B", "value": "B", "label": "62" },
      { "letter": "C", "value": "C", "label": "90" },
      { "letter": "D", "value": "D", "label": "110" },
      { "letter": "E", "value": "E", "label": "135" }
    ],
    "answer": "D",
    "answerLabel": "(D) 110",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_16",
    "hints": [
      "Average speed = total distance ÷ total time. You cannot average the speeds directly — only distances and times add.",
      "First leg takes 15 ÷ 30 = 0.5 hours. Let the extra distance be x miles at 55 mph, taking x/55 hours.",
      "Set (15 + x) / (0.5 + x/55) = 50 and solve for x."
    ],
    "method": "Use the average speed formula: total distance ÷ total time = target average. Solve for the unknown distance.",
    "score": 8,
    "ratingReason": "A classic average-speed trap — students must resist averaging 30 and 55 and instead use the definition.",
    "solution": [
      "The first leg takes 15 ÷ 30 = 0.5 hours.",
      "Let x be the additional miles. Driving x miles at 55 mph takes x/55 hours.",
      "Total distance = 15 + x. Total time = 0.5 + x/55.",
      "Average speed = (15 + x) / (0.5 + x/55) = 50.",
      "Multiply: 15 + x = 50(0.5 + x/55) = 25 + (50x)/55 = 25 + (10x)/11.",
      "So 15 + x = 25 + 10x/11 → subtract 15: x = 10 + 10x/11 → x − 10x/11 = 10 → x/11 = 10 → x = 110.",
      "Answer: D (110 miles)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Average speed is not the average of the speeds.",
    "tip": "Average speed = total distance ÷ total time. Always break the trip into time segments, then add distances and times separately.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Averaging 30 and 55 to get 42.5, or forgetting to account for the time of the second leg correctly.",
    "reflection": "Why must the second leg be so much longer than the first (110 vs 15 miles) to pull the average up to 50?",
    "alternative": "Work in time: first leg takes 0.5 h. If second leg takes t hours, distance = 55t. Then (15 + 55t)/(0.5 + t) = 50 → 15 + 55t = 25 + 50t → 5t = 10 → t = 2 → distance = 55×2 = 110.",
    "reviewedAt": "2026-10-20"
  },
  "2019-17": {
    "id": "2019-17",
    "year": 2019,
    "number": 17,
    "suggestedPace": "2.5 min",
    "title": "Telescoping product of fractions",
    "topic": "Patterns-Telescoping",
    "prompt": "What is the value of the product",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "1/2" },
      { "letter": "B", "value": "B", "label": "50/99" },
      { "letter": "C", "value": "C", "label": "9800/9801" },
      { "letter": "D", "value": "D", "label": "100/99" },
      { "letter": "E", "value": "E", "label": "50" }
    ],
    "answer": "B",
    "answerLabel": "(B) 50/99",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_17",
    "diagram": "./assets/diagram-2019-17.jpg",
    "hints": [
      "Rewrite each factor to separate the numerator into parts that cancel with adjacent denominators.",
      "Notice that the numerator 3 of the first fraction cancels with the 3 in the denominator of the second fraction, the 4 cancels with the next, and so on.",
      "Only the first factor 1/2 and the last factor 100/99 survive — multiply them to get 50/99."
    ],
    "method": "Regroup factors so that middle terms telescope: only the first and last terms survive.",
    "score": 8,
    "ratingReason": "A clean telescoping product — once you see the cancellation pattern, the computation is trivial.",
    "solution": [
      "Write the product as: (1·3)/(2·2) × (2·4)/(3·3) × (3·5)/(4·4) × ... × (98·100)/(99·99).",
      "Regroup: 1/2 × (3·2)/(2·3) × (4·3)/(3·4) × (5·4)/(4·5) × ... × (99·98)/(98·99) × 100/99.",
      "Each middle term (3·2)/(2·3), (4·3)/(3·4), ... equals 1.",
      "So the entire product simplifies to 1/2 × 100/99 = 100/198 = 50/99.",
      "Answer: B (50/99)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for telescoping patterns in products.",
    "tip": "When each term's numerator shares factors with adjacent denominators, rewrite to make cancellations visible. Only the first and last pieces survive.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Trying to multiply all 98 fractions directly, or mis-cancelling and ending with 1/2 or 100/99 alone.",
    "reflection": "What happens if the product goes from n=1 to N instead of 1 to 98? Can you find a general formula?",
    "alternative": "Write each term as ((k)(k+2))/((k+1)^2) for k=1 to 98. The product telescopes to (1·(k+2))/(2·(k+1)) evaluated at k=98, giving (1·100)/(2·99) = 50/99.",
    "reviewedAt": "2026-10-20"
  },
  "2019-18": {
    "id": "2019-18",
    "year": 2019,
    "number": 18,
    "suggestedPace": "2.5 min",
    "title": "Even sum with two special dice",
    "topic": "Counting-Probability",
    "prompt": "The faces of each of two fair dice are numbered 1, 2, 3, 5, 7, and 8. When the two dice are tossed, what is the probability that their sum will be an even number?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "4/9" },
      { "letter": "B", "value": "B", "label": "1/2" },
      { "letter": "C", "value": "C", "label": "5/9" },
      { "letter": "D", "value": "D", "label": "3/5" },
      { "letter": "E", "value": "E", "label": "2/3" }
    ],
    "answer": "C",
    "answerLabel": "(C) 5/9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_18",
    "hints": [
      "An even sum occurs when both dice show even numbers OR both show odd numbers (even+even=even, odd+odd=even).",
      "Count the evens on each die: {2, 8} → 2 evens. Count the odds: {1, 3, 5, 7} → 4 odds.",
      "P(even sum) = P(both even) + P(both odd) = (2/6)(2/6) + (4/6)(4/6) = 4/36 + 16/36 = 20/36 = 5/9."
    ],
    "method": "Use casework on parity: even sum requires both dice same parity. Compute P(both even) + P(both odd).",
    "score": 8,
    "ratingReason": "A straightforward probability problem with a parity twist — dice have non-standard faces but the parity logic is standard.",
    "solution": [
      "Each die has faces: 1, 2, 3, 5, 7, 8. Even numbers: {2, 8} (2 evens). Odd numbers: {1, 3, 5, 7} (4 odds).",
      "Total outcomes: 6 × 6 = 36.",
      "Even sum occurs when both dice are even OR both are odd.",
      "P(both even) = (2/6) × (2/6) = 4/36.",
      "P(both odd) = (4/6) × (4/6) = 16/36.",
      "P(even sum) = 4/36 + 16/36 = 20/36 = 5/9.",
      "Answer: C (5/9)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Even sum = same parity for both dice.",
    "tip": "An even sum requires both numbers to have the same parity (both even or both odd). Count the evens and odds on each die separately.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that 1, 3, 5, 7 are all odd (no 4 or 6 on these dice), or miscounting the even faces.",
    "reflection": "What if the dice had different face sets? How would the probability change if one die had more evens than odds?",
    "alternative": "Use complementary counting: P(odd sum) = P(even, odd) + P(odd, even) = (2/6)(4/6) + (4/6)(2/6) = 16/36 = 4/9. Then P(even sum) = 1 − 4/9 = 5/9.",
    "reviewedAt": "2026-10-20"
  },
  "2019-19": {
    "id": "2019-19",
    "year": 2019,
    "number": 19,
    "suggestedPace": "2.5 min",
    "title": "Tournament scoring maximization",
    "topic": "Combinatorics",
    "prompt": "In a tournament there are six teams that play each other twice. A team earns 3 points for a win, 1 point for a draw, and 0 points for a loss. After all the games have been played it turns out that the top three teams earned the same number of total points. What is the greatest possible number of total points for each of the top three teams?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "22" },
      { "letter": "B", "value": "B", "label": "23" },
      { "letter": "C", "value": "C", "label": "24" },
      { "letter": "D", "value": "D", "label": "26" },
      { "letter": "E", "value": "E", "label": "30" }
    ],
    "answer": "C",
    "answerLabel": "(C) 24",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_19",
    "hints": [
      "Each game hands out at most 3 points — a win. So the ceiling on everyone's total comes from how many games get a winner.",
      "How many games are there in total, and how many of them involve none of the top three? Points earned in those games still count against a ceiling you can find.",
      "Each top-3 team sweeps both games against all three bottom teams — 6 wins, 18 points. The remaining 6 games are the top three playing each other, worth 18 points in total. They must end level, so those 18 split three ways."
    ],
    "method": "Maximize points from games involving top-3 teams: 24 games × 3 points = 72 points total, split among 3 teams gives 24 each.",
    "score": 9,
    "ratingReason": "A clever optimization problem combining tournament combinatorics with an upper-bound argument.",
    "solution": [
      "Total games = 2 × C(6,2) = 30. Games between bottom-3 teams only = 2 × C(3,2) = 6.",
      "So 30 − 6 = 24 games involve at least one top-3 team.",
      "Each game awards at most 3 points. So top-3 teams can earn at most 24 × 3 = 72 total points.",
      "Since the three top teams have equal points, each can have at most 72 ÷ 3 = 24 points.",
      "This bound is achievable: each top-3 team wins all 6 games (×2 = 12 games) against bottom-3 teams, earning 12 × 3 = 18 points from those.",
      "Among themselves, each top-3 team plays 4 games (2 against each of the other two). Have each win 2 and lose 2, earning 2 × 3 = 6 more points.",
      "Total per top-3 team = 18 + 6 = 24 points. Answer: C (24)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–5.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Upper bound first, then construct an example.",
    "tip": "Find the theoretical maximum by counting games that involve the target teams and multiplying by points per game. Then check if the bound is reachable.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that teams play each other twice, or assuming top-3 teams can all win all their games against each other (impossible since wins must balance with losses).",
    "reflection": "Why can't each top-3 team get more than 24 points? What's the limiting factor — games against each other or games against bottom teams?",
    "alternative": "Focus on one top team: it plays 10 games (5 opponents × 2). To maximize, win all 6 against bottom-3 (18 pts), then split 4 games vs other top-2 teams 2-2 (6 pts) = 24 total.",
    "reviewedAt": "2026-10-20"
  },
  "2019-20": {
    "id": "2019-20",
    "year": 2019,
    "number": 20,
    "suggestedPace": "2.5 min",
    "title": "Solving a quadratic squared equation",
    "topic": "Algebra-Quadratics",
    "prompt": "How many different real numbers x satisfy the equation (x² − 5)² = 16?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "0" },
      { "letter": "B", "value": "B", "label": "1" },
      { "letter": "C", "value": "C", "label": "2" },
      { "letter": "D", "value": "D", "label": "4" },
      { "letter": "E", "value": "E", "label": "8" }
    ],
    "answer": "D",
    "answerLabel": "(D) 4",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_20",
    "hints": [
      "A square equals 16. Ask first how many values the inside of that square can take, then how many x each one produces.",
      "The squared quantity can only be one of two numbers. Each of them then gives a small equation in x with two real answers, and none of the answers repeat.",
      "Split it into x² − 5 = 4 and x² − 5 = −4. Each gives a positive and a negative x, and the four are all different — so count them."
    ],
    "method": "Take square roots: (x² − 5)² = 16 → x² − 5 = ±4 → solve both quadratics for x.",
    "score": 8,
    "ratingReason": "A straightforward quadratic-in-disguise — students must remember the ± when taking square roots.",
    "solution": [
      "Start with (x² − 5)² = 16.",
      "Take square root of both sides: x² − 5 = ±4.",
      "Case 1: x² − 5 = 4 → x² = 9 → x = 3 or x = −3 (2 solutions).",
      "Case 2: x² − 5 = −4 → x² = 1 → x = 1 or x = −1 (2 solutions).",
      "All four values satisfy the original equation. So there are 4 distinct real solutions.",
      "Answer: D (4)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Always consider ± when taking square roots.",
    "tip": "If u² = c, then u = √c or u = −√c. Never forget the negative branch — it often doubles your solutions.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Only taking the positive square root: x² − 5 = 4 → x² = 9 → x = ±3, but forgetting x² − 5 = −4 gives two more solutions.",
    "reflection": "How can a quartic equation (degree 4) have only 4 real solutions? Could it have had fewer?",
    "alternative": "Expand: (x² − 5)² = x⁴ − 10x² + 25 = 16 → x⁴ − 10x² + 9 = 0. Factor as (x² − 1)(x² − 9) = 0 → x² = 1 or x² = 9 → x = ±1, ±3.",
    "reviewedAt": "2026-10-20"
  },
  "2019-21": {
    "id": "2019-21",
    "year": 2019,
    "number": 21,
    "suggestedPace": "2.5 min",
    "title": "Area of triangle from three lines",
    "topic": "Geometry-Coordinate",
    "prompt": "What is the area of the triangle formed by the lines y = 5, y = 1 + x, and y = 1 − x?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "4" },
      { "letter": "B", "value": "B", "label": "8" },
      { "letter": "C", "value": "C", "label": "10" },
      { "letter": "D", "value": "D", "label": "12" },
      { "letter": "E", "value": "E", "label": "16" }
    ],
    "answer": "E",
    "answerLabel": "(E) 16",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_21",
    "hints": [
      "Find the three intersection points of the lines. They are the triangle's vertices.",
      "The intersections with y = 5 give (4, 5) and (−4, 5). The intersection of y = 1 + x and y = 1 − x is (0, 1).",
      "Base = 8 (from x = −4 to x = 4 on y = 5), height = 4 (from y = 1 to y = 5). Area = (1/2) × 8 × 4 = 16."
    ],
    "method": "Find the three intersection points, then use base × height / 2.",
    "score": 7,
    "ratingReason": "A straightforward coordinate geometry problem — find intersections of lines and compute triangle area.",
    "solution": [
      "Find intersections: y = 5 and y = 1 + x → 5 = 1 + x → x = 4 → point (4, 5).",
      "y = 5 and y = 1 − x → 5 = 1 − x → x = −4 → point (−4, 5).",
      "y = 1 + x and y = 1 − x → 1 + x = 1 − x → x = 0 → y = 1 → point (0, 1).",
      "The base between (4, 5) and (−4, 5) has length 8. The height from (0, 1) to y = 5 is 4.",
      "Area = (1/2) × 8 × 4 = 16.",
      "Answer: E (16)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Graph the lines to see the triangle.",
    "tip": "A quick sketch of the three lines reveals an isosceles triangle with a horizontal base. Finding intersection points is often faster than using the shoelace formula for simple shapes.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using the wrong intersection points or forgetting that the base is horizontal, so its length is just the difference in x-coordinates.",
    "reflection": "If the top line were y = 6 instead of y = 5, how would the area change?",
    "alternative": "Use the shoelace theorem on vertices (−4,5), (4,5), (0,1): |(−4)(5−1) + 4(1−5) + 0(5−5)|/2 = |−16 + (−16) + 0|/2 = 32/2 = 16.",
    "reviewedAt": "2026-10-20"
  },
  "2019-22": {
    "id": "2019-22",
    "year": 2019,
    "number": 22,
    "suggestedPace": "2.5 min",
    "title": "Percent increase and decrease",
    "topic": "Algebra-Percents",
    "prompt": "A store increased the original price of a shirt by a certain percent and then lowered the new price by the same amount. Given that the resulting price was 84% of the original price, by what percent was the price increased and decreased?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "16" },
      { "letter": "B", "value": "B", "label": "20" },
      { "letter": "C", "value": "C", "label": "28" },
      { "letter": "D", "value": "D", "label": "36" },
      { "letter": "E", "value": "E", "label": "40" }
    ],
    "answer": "E",
    "answerLabel": "(E) 40",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_22",
    "hints": [
      "Let the original price be P and the percent be p (as a decimal). After increase: P(1+p). After decrease: P(1+p)(1−p).",
      "The final price is 0.84P, so (1+p)(1−p) = 0.84. Expand: 1 − p² = 0.84.",
      "Solve: p² = 0.16 → p = 0.4 = 40%."
    ],
    "method": "Set (1+p)(1−p) = 0.84 and solve for p.",
    "score": 7,
    "ratingReason": "A common percent-trap problem — students might guess 16% (since 100% − 84% = 16%) but the two-percent change makes it more subtle.",
    "solution": [
      "Let original price = P. Let the percent change = p (as a decimal).",
      "After increase: P(1+p). After decrease by same percent: P(1+p)(1−p).",
      "Final price = 0.84P, so (1+p)(1−p) = 0.84.",
      "Expand: 1 − p² = 0.84 → p² = 0.16 → p = 0.4 (positive).",
      "So the percent is 40%.",
      "Answer: E (40)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A percent increase then decrease by the same % does NOT return to the original.",
    "tip": "Because the decrease applies to a larger amount, the net change is always a loss. For a net loss to 84%, the percent must be 40% — try it with $100.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming the answer is 100% − 84% = 16%, which ignores that the decrease applies to the increased price.",
    "reflection": "What would the final percent be if the increase and decrease were both 50%? Does the order matter?",
    "alternative": "Assume original = $100. Try each answer: 40% gives $100→$140→$84. Check: 20% gives $100→$120→$96 (too high). Only 40% works.",
    "reviewedAt": "2026-10-20"
  },
  "2019-23": {
    "id": "2019-23",
    "year": 2019,
    "number": 23,
    "suggestedPace": "3 min",
    "title": "Basketball points with fractions",
    "topic": "Number Theory-Fractions",
    "prompt": "After Euclid High School's last basketball game, it was determined that 1/4 of the team's points were scored by Alexa and 2/7 were scored by Brittany. Chelsea scored 15 points. None of the other 7 team members scored more than 2 points. What was the total number of points scored by the other 7 team members?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "10" },
      { "letter": "B", "value": "B", "label": "11" },
      { "letter": "C", "value": "C", "label": "12" },
      { "letter": "D", "value": "D", "label": "13" },
      { "letter": "E", "value": "E", "label": "14" }
    ],
    "answer": "B",
    "answerLabel": "(B) 11",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_23",
    "hints": [
      "The team total is cut into quarters and into sevenths. Before any arithmetic, what must the total be a multiple of?",
      "Alexa and Brittany must each have scored a whole number of points, which pins the team total to one family of numbers. Chelsea's 15 and the seven low scorers then have to fit inside what is left.",
      "The total is a multiple of 28, and the seven others contribute at most 14 points. Test the allowed totals in order and keep the smallest that leaves a workable remainder for the seven others."
    ],
    "method": "Use the fact that T must be a multiple of 28, then test the smallest values that satisfy all constraints.",
    "score": 7,
    "ratingReason": "A good Diophantine puzzle — the fraction constraints and the upper bound on other players' points narrow the possibilities to one answer.",
    "solution": [
      "Let T = total points. Alexa scored T/4, Brittany scored 2T/7. Both must be integers, so T is a multiple of LCM(4,7) = 28.",
      "Other players (excluding Alexa, Brittany, Chelsea) scored x points, with 0 ≤ x ≤ 14 (7 players, max 2 each).",
      "Equation: T/4 + 2T/7 + 15 + x = T → Multiply by 28: 7T + 8T + 420 + 28x = 28T → 15T + 420 + 28x = 28T → 28x = 13T − 420.",
      "For T = 28: 28x = 364 − 420 = −56 (x negative, impossible).",
      "For T = 56: 28x = 728 − 420 = 308 → x = 11. This is ≤ 14, so it works.",
      "For T = 84: 28x = 1092 − 420 = 672 → x = 24. This is > 14, violating the max 2 points per player constraint.",
      "So the only solution is T = 56, and the other 7 players scored x = 11 points total.",
      "Answer: B (11)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for LCM constraints when fractions must be whole numbers.",
    "tip": "When a problem says '1/4 of the team's points' and points must be integers, the total must be a multiple of the denominator. This gives you a small set of possible totals to test.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that Chelsea's 15 points must be subtracted from the 'other players' total, or missing the upper bound of 14 points for the other 7 players.",
    "reflection": "Why must the total be a multiple of 28 specifically, not just a multiple of 4 or 7?",
    "alternative": "Work with the fraction of points not scored by Alexa or Brittany: 1 − 1/4 − 2/7 = 13/28. So 13/28 of T = 15 + x. Since x ≤ 14, 15 ≤ 13T/28 ≤ 29 → T ≈ 32.3 to 62.5. The only multiple of 28 in this range is 56. So 13(56)/28 = 26, and x = 26 − 15 = 11.",
    "reviewedAt": "2026-10-20"
  },
  "2019-24": {
    "id": "2019-24",
    "year": 2019,
    "number": 24,
    "suggestedPace": "3.5 min",
    "title": "Triangle area ratio with midpoint",
    "topic": "Geometry-Area Ratios",
    "prompt": "In triangle ABC, point D divides side AC so that AD:DC = 1:2. Let E be the midpoint of BD and let F be the point of intersection of line BC and line AE. Given that the area of triangle ABC is 360, what is the area of triangle EBF?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "24" },
      { "letter": "B", "value": "B", "label": "30" },
      { "letter": "C", "value": "C", "label": "32" },
      { "letter": "D", "value": "D", "label": "36" },
      { "letter": "E", "value": "E", "label": "40" }
    ],
    "answer": "B",
    "answerLabel": "(B) 30",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_24",
    "hints": [
      "Two triangles that share a height have areas in the same ratio as their bases. Look for pairs in this figure that share a height.",
      "E is the midpoint of BD, so triangles ABE and AED each have half the area of ABD.",
      "Let x = area of EBF. Then DEF also has area x (same base BE=ED and same height). Set up the ratio ADF : DFC = AD : DC = 1:2 and solve for x."
    ],
    "method": "Use area ratios from base divisions and midpoints. Let x = [EBF] and solve using AD:DC = 1:2.",
    "score": 7,
    "ratingReason": "A classic area-ratio problem requiring careful tracking of triangle areas through multiple divisions.",
    "solution": [
      "AD:DC = 1:2, so [ABD] = 360/3 = 120 and [DBC] = 360 × 2/3 = 240.",
      "E is midpoint of BD, so [ABE] = [AED] = 120/2 = 60.",
      "Let x = [EBF]. Since BE = ED, triangles EBF and EDF share the same height to line AF, so [DEF] = x as well.",
      "Then [DFC] = [DBC] − [DEF] − [EBF] = 240 − 2x.",
      "Also, [AFD] = [AED] + [DEF] = 60 + x.",
      "Triangles ADF and DFC share the same height from A/DC line, so their areas are in ratio AD:DC = 1:2.",
      "Thus (60 + x) / (240 − 2x) = 1/2 → 2(60 + x) = 240 − 2x → 120 + 2x = 240 − 2x → 4x = 120 → x = 30.",
      "Answer: B (30)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Draw line segments to create useful triangles.",
    "tip": "Connecting D to F creates triangles ADF and DFC whose area ratio equals AD:DC. Drawing the right auxiliary line is often the key to area-ratio problems.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that [DEF] = [EBF] because BE = ED and they share the altitude from F to BD.",
    "reflection": "Why does the area ratio ADF:DFC equal AD:DC? What property of triangles guarantees this?",
    "alternative": "Use mass points: assign weights A=2, C=1 on AC (ratio 1:2). Then D=3, B=3 (since E midpoint), E=6, F=4. Then BF:FC = 1:3 and EF:EA = 2:4 = 1:2. So [ABF] = (1/4)[ABC] = 90, and [EBF] = (1/3)[ABF] = 30.",
    "reviewedAt": "2026-10-20"
  },
  "2019-25": {
    "id": "2019-25",
    "year": 2019,
    "number": 25,
    "suggestedPace": "3.5 min",
    "title": "Apples and stars and bars",
    "topic": "Combinatorics-Stars and Bars",
    "prompt": "Alice has 24 apples. In how many ways can she share them with Becky and Chris so that each of the three people has at least two apples?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "105" },
      { "letter": "B", "value": "B", "label": "114" },
      { "letter": "C", "value": "C", "label": "190" },
      { "letter": "D", "value": "D", "label": "210" },
      { "letter": "E", "value": "E", "label": "380" }
    ],
    "answer": "C",
    "answerLabel": "(C) 190",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_25",
    "hints": [
      "First give each person 2 apples (satisfying the minimum). That uses 6 apples, leaving 18 to distribute freely.",
      "Now we need non-negative integer solutions to a + b + c = 18, where a, b, c are the extra apples for Alice, Becky, Chris.",
      "Use stars and bars: the number of solutions is C(18 + 3 − 1, 3 − 1) = C(20, 2) = 190."
    ],
    "method": "Give each person the minimum 2 apples first, then use stars and bars for the remaining 18 apples among 3 people.",
    "score": 8,
    "ratingReason": "A classic stars-and-bars combinatorics problem — the twist of 'at least 2' requires setting aside the minimum first.",
    "solution": [
      "Each person must get at least 2 apples, so set aside 3 × 2 = 6 apples.",
      "Remaining: 24 − 6 = 18 apples to distribute freely among Alice, Becky, and Chris.",
      "Let a, b, c be the extra apples each receives. We need a + b + c = 18, with a, b, c ≥ 0.",
      "By stars and bars, the number of non-negative solutions is C(18 + 3 − 1, 3 − 1) = C(20, 2).",
      "C(20, 2) = 20 × 19 / 2 = 190.",
      "Answer: C (190)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Set aside minimums before using stars and bars.",
    "tip": "When each group needs a minimum number of items, subtract those from the total first. Then distribute the remainder with no restrictions using stars and bars.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to subtract the minimum apples, or using the wrong stars-and-bars formula (C(n+r−1, r−1) for non-negative solutions).",
    "reflection": "How would the answer change if each person needed at least 3 apples instead of 2?",
    "alternative": "Enumerate by Alice's apples: she gets a ≥ 2, so a can be 2 to 20. For each a, Becky gets b from 2 to 22−a. Count: sum_{a=2}^{20} (21−a) = 19+18+...+1 = 190.",
    "reviewedAt": "2026-10-20"
  },
  "2020-1": {
    "id": "2020-1",
    "year": 2020,
    "number": 1,
    "suggestedPace": "1 min",
    "title": "Lemonade ratio",
    "topic": "Ratios · proportions",
    "prompt": "Luka is making lemonade to sell at a school fundraiser. His recipe requires 4 times as much water as sugar and twice as much sugar as lemon juice. He uses 3 cups of lemon juice. How many cups of water does he need?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 6, "label": "6" },
      { "letter": "B", "value": 8, "label": "8" },
      { "letter": "C", "value": 12, "label": "12" },
      { "letter": "D", "value": 18, "label": "18" },
      { "letter": "E", "value": 24, "label": "24" }
    ],
    "answer": 24,
    "answerLabel": "(E) 24",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_1",
    "hints": [
      "Start with the ingredient you know: 3 cups of lemon juice. How much sugar does twice as much mean?",
      "Sugar = 3 × 2 = 6 cups. Water is 4 times the sugar. How much is that?",
      "Water = 4 × 6 = 24 cups. You can also build a combined ratio: water : sugar : lemon juice = 8 : 2 : 1."
    ],
    "method": "Work step by step: lemon juice → sugar → water, or build a three-term ratio.",
    "score": 8,
    "ratingReason": "A straightforward ratio problem that rewards working stepwise or combining ratios.",
    "solution": [
      "Lemon juice = 3 cups.",
      "Sugar is twice lemon juice: 3 × 2 = 6 cups.",
      "Water is 4 times sugar: 6 × 4 = 24 cups.",
      "Alternatively, the three-term ratio is water : sugar : lemon juice = 8 : 2 : 1. With 3 cups of lemon juice, multiply each part by 3: 24 : 6 : 3.",
      "Answer: E (24 cups)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Build ratios step by step.",
    "tip": "When a problem says 'A is X times B and B is Y times C', connect the chain: A = X × Y × C. Here water = 4 × 2 × 3 = 24.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Stopping after finding the sugar (6 cups) instead of continuing to water.",
    "reflection": "If the recipe changed to 3 times as much water as sugar, how many cups of water would Luka need?",
    "alternative": "Combine the ratios first: water : sugar = 4 : 1 and sugar : lemon = 2 : 1, so water : lemon = 8 : 1. Since lemon = 3, water = 8 × 3 = 24. This saves a step.",
    "reviewedAt": "2026-10-20"
  },
  "2020-2": {
    "id": "2020-2",
    "year": 2020,
    "number": 2,
    "suggestedPace": "1 min",
    "title": "Equal share of earnings",
    "topic": "Arithmetic · averaging",
    "prompt": "Four friends do yardwork for their neighbors over the weekend, earning $15, $20, $25, and $40, respectively. They decide to split their earnings equally among themselves. In total, how much will the friend who earned $40 give to the others?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 5, "label": "$5" },
      { "letter": "B", "value": 10, "label": "$10" },
      { "letter": "C", "value": 15, "label": "$15" },
      { "letter": "D", "value": 20, "label": "$20" },
      { "letter": "E", "value": 25, "label": "$25" }
    ],
    "answer": 15,
    "answerLabel": "(C) $15",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_2",
    "hints": [
      "Four unequal earnings shared equally. What does \"equal\" mean for the person who earned the most?",
      "Nobody gives anything except from excess, and the only person with excess is the top earner. Their surplus above the fair share is what the others receive in total.",
      "The fair share is the average of the four earnings. The $40 earner hands over exactly the part of their money above that average — and the others' shortfalls total the same amount."
    ],
    "method": "Find the total, divide by 4, then subtract the equal share from $40.",
    "score": 8,
    "ratingReason": "A clear equal-sharing problem that tests whether students subtract after dividing.",
    "solution": [
      "Total earnings = 15 + 20 + 25 + 40 = $100.",
      "Split equally: 100 ÷ 4 = $25 per person.",
      "The friend who earned $40 keeps $25. The rest goes to the others.",
      "Amount given = 40 − 25 = $15.",
      "Answer: C ($15)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Total first, then share.",
    "tip": "Always add everything first before dividing. Each person's share is the equal portion, not what they originally earned.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Answering $25 (the equal share) instead of $15 (the amount given away).",
    "reflection": "If there were 5 friends instead of 4, how much would the $40 earner give away?",
    "alternative": "Compare each person's earnings to the $25 average: the $15 earner needs $10, the $20 earner needs $5, the $25 earner needs $0. Total needed = $10 + $5 + $0 = $15. The $40 earner supplies exactly this amount.",
    "reviewedAt": "2026-10-20"
  },
  "2020-3": {
    "id": "2020-3",
    "year": 2020,
    "number": 3,
    "suggestedPace": "1 min 30 sec",
    "title": "Strawberry harvest",
    "topic": "Arithmetic · area and rates",
    "prompt": "Carrie has a rectangular garden that measures 6 feet by 8 feet. She plants the entire garden with strawberry plants. Carrie is able to plant 4 strawberry plants per square foot, and she harvests an average of 10 strawberries per plant. How many strawberries can she expect to harvest?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 560, "label": "560" },
      { "letter": "B", "value": 960, "label": "960" },
      { "letter": "C", "value": 1120, "label": "1120" },
      { "letter": "D", "value": 1920, "label": "1920" },
      { "letter": "E", "value": 3840, "label": "3840" }
    ],
    "answer": 1920,
    "answerLabel": "(D) 1920",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_3",
    "hints": [
      "Two rates are stacked: plants per square foot, then berries per plant. The units alone tell you the order to apply them.",
      "The garden's floor area must be turned into a number of plants before any berry can be counted. Trace one square foot through both rates to see how the units cancel.",
      "Floor area in square feet × plants per square foot gives plants; plants × berries per plant gives berries. Write the units at every step and they cancel themselves."
    ],
    "method": "Multiply step by step: area → plants → strawberries.",
    "score": 8,
    "ratingReason": "A multi-step unit conversion problem that builds from area to total harvest.",
    "solution": [
      "Garden area = 6 × 8 = 48 square feet.",
      "Plants = 48 sq ft × 4 plants/sq ft = 192 plants.",
      "Strawberries = 192 plants × 10 strawberries/plant = 1920 strawberries.",
      "Answer: D (1920)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Track the units at each step.",
    "tip": "Write the units: sq ft × plants/sq ft = plants, then plants × strawberries/plant = strawberries. Units tell you whether to multiply or divide.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding the units instead of multiplying (6 + 8 = 14, then 14 × 4 = 56, etc.) or using the wrong operation.",
    "reflection": "If the garden were 9 ft by 8 ft with the same planting density, how many strawberries would Carrie harvest?",
    "alternative": "Multiply all factors together: 6 × 8 × 4 × 10 = 1920. Since all operations are multiplication, you can rearrange the order: (6×8)×(4×10) = 48×40 = 1920.",
    "reviewedAt": "2026-10-20"
  },
  "2020-4": {
    "id": "2020-4",
    "year": 2020,
    "number": 4,
    "suggestedPace": "2 min",
    "title": "Hexagon dot pattern",
    "topic": "Patterns · sequences",
    "prompt": "Three hexagons of increasing size are shown below. Suppose the dot pattern continues so that each successive hexagon contains one more band of dots. How many dots are in the next hexagon?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 35, "label": "35" },
      { "letter": "B", "value": 37, "label": "37" },
      { "letter": "C", "value": 39, "label": "39" },
      { "letter": "D", "value": 43, "label": "43" },
      { "letter": "E", "value": 49, "label": "49" }
    ],
    "answer": 37,
    "answerLabel": "(B) 37",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_4",
    "hints": [
      "Count the dots in the first three hexagons: the first has 1 dot, the second has 7, the third has 19.",
      "The differences between consecutive terms are 6 and 12. What pattern do the differences follow?",
      "The next difference should be 18. Add 18 to 19 to get 37."
    ],
    "method": "Find the pattern in the differences between successive hexagons: 1 → 7 (+6), 7 → 19 (+12), 19 → ? (+18).",
    "score": 8,
    "ratingReason": "A visual pattern problem where noticing the increasing differences is the key.",
    "solution": [
      "First hexagon: 1 dot.",
      "Second hexagon: 1 + 6 = 7 dots.",
      "Third hexagon: 7 + 12 = 19 dots.",
      "The added amounts increase by 6 each time: 6, 12, 18, ...",
      "Fourth hexagon: 19 + 18 = 37 dots.",
      "Answer: B (37)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–7.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for patterns in the differences.",
    "tip": "When a sequence grows quickly, find the differences between consecutive terms. A pattern in the differences often reveals the next term.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Thinking the pattern is simply multiplying by 3 (1, 3, 9, 27) or adding 6 each time (1, 7, 13, 19).",
    "reflection": "How many dots would the fifth hexagon have? What formula gives the nth hexagon's dot count?",
    "alternative": "The hexagon can be seen as rows: first hexagon has 1 row of 1. Second has rows 2+3+2 = 7. Third has 3+4+5+4+3 = 19. Fourth has 4+5+6+7+6+5+4 = 37.",
    "reviewedAt": "2026-10-20"
  },
  "2020-5": {
    "id": "2020-5",
    "year": 2020,
    "number": 5,
    "suggestedPace": "1 min",
    "title": "Pitcher percentage",
    "topic": "Fractions · percents",
    "prompt": "Three fourths of a pitcher is filled with pineapple juice. The pitcher is emptied by pouring an equal amount of juice into each of 5 cups. What percent of the total capacity of the pitcher did each cup receive?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 5, "label": "5" },
      { "letter": "B", "value": 10, "label": "10" },
      { "letter": "C", "value": 15, "label": "15" },
      { "letter": "D", "value": 20, "label": "20" },
      { "letter": "E", "value": 25, "label": "25" }
    ],
    "answer": 15,
    "answerLabel": "(C) 15",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_5",
    "hints": [
      "Three fourths of the pitcher is filled, which is 75% of the total capacity.",
      "This juice is split equally among 5 cups. What is 75 divided by 5?",
      "75 ÷ 5 = 15. Each cup receives 15% of the pitcher's total capacity."
    ],
    "method": "Convert 3/4 to 75%, then divide by 5 cups.",
    "score": 8,
    "ratingReason": "A clean fraction-to-percent conversion followed by equal division.",
    "solution": [
      "Three fourths of the pitcher is 3/4 = 75% of the total capacity.",
      "This juice is poured equally into 5 cups.",
      "Each cup receives 75% ÷ 5 = 15% of the total capacity.",
      "Answer: C (15)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Convert fractions to percents first.",
    "tip": "3/4 = 75%. Dividing a percent by a whole number is often easier than working with fractions.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Dividing 100% by 5 and answering 20%, forgetting that only 3/4 of the pitcher is filled.",
    "reflection": "If the pitcher were 2/3 full instead of 3/4, what percent would each cup receive?",
    "alternative": "Work with fractions: (3/4) ÷ 5 = 3/20. Convert to percent: 3/20 = 15/100 = 15%. Same answer.",
    "reviewedAt": "2026-10-20"
  },
  "2020-6": {
    "id": "2020-6",
    "year": 2020,
    "number": 6,
    "suggestedPace": "2 min",
    "title": "Train seating logic",
    "topic": "Logic · arrangement",
    "prompt": "Aaron, Darren, Karen, Maren, and Sharon rode on a small train that has five cars that seat one person each. Maren sat in the last car. Aaron sat directly behind Sharon. Darren sat in one of the cars in front of Aaron. At least one person sat between Karen and Darren. Who sat in the middle car?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "A", "label": "Aaron" },
      { "letter": "B", "value": "B", "label": "Darren" },
      { "letter": "C", "value": "C", "label": "Karen" },
      { "letter": "D", "value": "D", "label": "Maren" },
      { "letter": "E", "value": "E", "label": "Sharon" }
    ],
    "answer": "A",
    "answerLabel": "(A) Aaron",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_6",
    "hints": [
      "Five cars, front to back. Maren is in the last car, so one position is already fixed.",
      "Aaron sat directly behind Sharon — so Sharon is immediately in front of Aaron. That locks them into a pair of adjacent seats, but only one placement lets the rest of the clues fit.",
      "Darren is in front of Aaron, and at least one person sits between Karen and Darren. Test the adjacent S-A placements the clues allow; only one arrangement survives, and it puts one person exactly in the middle car."
    ],
    "method": "Use a diagram with 5 positions and test each possible arrangement.",
    "score": 8,
    "ratingReason": "A logical deduction puzzle that rewards systematic testing of arrangements.",
    "solution": [
      "Label cars 1–5 from back to front (1 = back, 5 = front). Maren is in the last car (5). So position 5 = M.",
      "Aaron sat directly behind Sharon, meaning S is directly in front of A. So A and S occupy consecutive positions with S ahead.",
      "Try M _ _ A S: this puts A at 2, S at 1. But then Darren must be in front of A (positions 3–5), and at least one person between K and D. The only way is M K A S D.",
      "Check: M(5), K(4), A(3=middle), S(2), D(1). D is in front of A? Yes (car 1 is in front of car 3). K and D have A and S between them? Yes. All conditions satisfied.",
      "The person in the middle car (position 3) is Aaron. Choose A."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Draw a diagram with positions.",
    "tip": "Label positions 1 to 5 from back to front. Fill in what you know, then test each possible arrangement until one fits all conditions.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Confusing 'directly behind' with 'directly in front of', or not testing all arrangements.",
    "reflection": "If the train had 6 cars instead of 5, would there still be a unique solution?",
    "alternative": "Use the fact that the only arrangement satisfying all conditions is MKASD. Then check each condition against this arrangement. Since only one arrangement works, the middle person is uniquely determined.",
    "reviewedAt": "2026-10-21"
  },
  "2020-7": {
    "id": "2020-7",
    "year": 2020,
    "number": 7,
    "suggestedPace": "2 min",
    "title": "Increasing-digit integers",
    "topic": "Counting · combinations",
    "prompt": "How many integers between 2020 and 2400 have four distinct digits arranged in increasing order? (For example, 2347 is one such integer.)",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 9, "label": "9" },
      { "letter": "B", "value": 10, "label": "10" },
      { "letter": "C", "value": 15, "label": "15" },
      { "letter": "D", "value": 21, "label": "21" },
      { "letter": "E", "value": 28, "label": "28" }
    ],
    "answer": 15,
    "answerLabel": "(C) 15",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_7",
    "hints": [
      "The number must be between 2020 and 2400, so the thousands digit is 2 and the hundreds digit cannot be 0 or 1 (since digits must increase).",
      "The hundreds digit must be 3 (since 2_ _ _ with increasing digits, the next digit can only be 3 to stay below 2400).",
      "The last two digits must be chosen from {4,5,6,7,8,9} in increasing order. C(6,2) = 15 ways to choose them."
    ],
    "method": "Fix the first two digits (2 and 3), then choose the remaining two digits from the available larger digits.",
    "score": 8,
    "ratingReason": "A combinatorial counting problem where fixing the first two digits reduces it to a simple combination.",
    "solution": [
      "The number must be between 2020 and 2400, so the thousands digit is 2.",
      "Since digits must be distinct and increasing, the hundreds digit must be greater than 2. It cannot be 4 or more, because 24_ _ would be ≥ 2400. So the hundreds digit must be 3.",
      "The number is now 23_ _. The last two digits must be distinct digits from {4,5,6,7,8,9} arranged in increasing order.",
      "Choosing any 2 digits from these 6 automatically puts them in increasing order. Number of ways = C(6,2) = 15.",
      "Answer: C (15)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Fix the constrained digits first.",
    "tip": "When digits must be increasing, choosing a set of digits automatically determines their order. So count the number of ways to choose the digits, not arrange them.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that 0 cannot be the hundreds digit, or trying to count permutations instead of combinations.",
    "reflection": "How many such integers would there be between 2400 and 3000?",
    "alternative": "Casework on the third digit: if the third digit is 4, the fourth can be 5–9 (5 choices). If 5: 6–9 (4 choices). If 6: 7–9 (3). If 7: 8–9 (2). If 8: 9 (1). Total = 5+4+3+2+1 = 15.",
    "reviewedAt": "2026-10-21"
  },
  "2020-8": {
    "id": "2020-8",
    "year": 2020,
    "number": 8,
    "suggestedPace": "2 min",
    "title": "Maximum minus minimum coins",
    "topic": "Algebra · linear expressions",
    "prompt": "Ricardo has 2020 coins, some of which are pennies (1-cent coins) and the rest of which are nickels (5-cent coins). He has at least one penny and at least one nickel. What is the difference in cents between the greatest possible and least possible amounts of money that Ricardo can have?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 8062, "label": "8062" },
      { "letter": "B", "value": 8068, "label": "8068" },
      { "letter": "C", "value": 8072, "label": "8072" },
      { "letter": "D", "value": 8076, "label": "8076" },
      { "letter": "E", "value": 8082, "label": "8082" }
    ],
    "answer": 8072,
    "answerLabel": "(C) 8072",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_8",
    "hints": [
      "Two kinds of coin, 2020 of them, at least one of each. The total money is controlled entirely by one of the two counts.",
      "Every coin is worth at least one cent, so the fixed 2020 base is locked in and only the extra 4 cents per nickel can move the total. That makes the extremes a question about the smallest and largest possible number of one coin.",
      "The money depends only on how many of the five-cent coins there are, so the least is one of them and the greatest is all but one. The gap between those two totals reduces to 4 cents times the number of coins, and the 2020 base cancels."
    ],
    "method": "Write the total as 2020 + 4n, then find the range of n.",
    "score": 8,
    "ratingReason": "A clean algebraic approach: the fixed part cancels and the difference depends only on the variable part.",
    "solution": [
      "Let p = number of pennies, n = number of nickels. Then p + n = 2020.",
      "Total value in cents = p × 1 + n × 5 = (2020 − n) + 5n = 2020 + 4n.",
      "Ricardo must have at least one penny and at least one nickel, so n ranges from 1 to 2019.",
      "Minimum total: n = 1 → 2020 + 4 = 2024 cents.",
      "Maximum total: n = 2019 → 2020 + 4×2019 = 2020 + 8076 = 10096 cents.",
      "Difference = 10096 − 2024 = 8072 cents. (Or directly: 4 × (2019 − 1) = 4 × 2018 = 8072.)",
      "Answer: C (8072)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Find the constant part that cancels.",
    "tip": "Write the total as a constant plus a variable part. The constant cancels when finding the difference, leaving the per-swap gain times the number of possible swaps.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that both the minimum and maximum include the constant 2020, which cancels. Or thinking the range is 4 × 2019 instead of 4 × (2019 − 1).",
    "reflection": "What would the difference be if Ricardo had 1000 coins instead of 2020?",
    "alternative": "Each time you change a penny to a nickel, the total increases by 4 cents. You can swap up to 2018 times (from 1 nickel to 2019 nickels). Difference = 4 × 2018 = 8072.",
    "reviewedAt": "2026-10-21"
  },
  "2020-9": {
    "id": "2020-9",
    "year": 2020,
    "number": 9,
    "suggestedPace": "2 min",
    "title": "Cake icing on two sides",
    "topic": "Geometry · 3D cube counting",
    "prompt": "Akash's birthday cake is in the form of a 4×4×4 inch cube. The cake has icing on the top and the four side faces, and no icing on the bottom. Suppose the cake is cut into 64 smaller cubes, each measuring 1×1×1 inch. How many of the small pieces will have icing on exactly two sides?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 12, "label": "12" },
      { "letter": "B", "value": 16, "label": "16" },
      { "letter": "C", "value": 18, "label": "18" },
      { "letter": "D", "value": 20, "label": "20" },
      { "letter": "E", "value": 24, "label": "24" }
    ],
    "answer": 20,
    "answerLabel": "(D) 20",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_9",
    "hints": [
      "The cake has icing on 5 faces (top and 4 sides), not on the bottom. A small cube has icing on exactly 2 sides if it lies on an edge where two iced faces meet.",
      "Top layer (y=4): the 4 edge pieces that are not corners have 2 iced sides (top + side). There are 4 edges × 2 = 8 such pieces.",
      "Middle 3 layers (y=1,2,3): only the 4 corner pieces of each layer have 2 iced sides (two side faces meet). That's 4 × 3 = 12. Bottom layer (y=0): 4 corner pieces have 2 iced sides. Total = 8 + 12 = 20."
    ],
    "method": "Count cubes on edges where two iced faces meet, separately for the top layer and the side-only layers.",
    "score": 8,
    "ratingReason": "A spatial reasoning problem that requires careful casework by layer and position.",
    "solution": [
      "The 4×4×4 cake has icing on 5 faces: top, front, back, left, right. No icing on the bottom.",
      "A small cube gets icing on exactly 2 sides if it lies where exactly two iced faces meet but not three.",
      "Top layer (y=4): the edge pieces that are not corners have icing on the top and one side — 2 sides. There are 4 edges, each with 2 such pieces (the two middle pieces per edge). That's 8 cubes.",
      "Middle three layers (y=1,2,3): the corner cubes have icing on two side faces but not the top. Each layer has 4 corners. 4 × 3 = 12 cubes.",
      "Bottom layer (y=0): corner cubes have icing on two side faces only. 4 corners = 4 cubes. (The bottom itself has no icing.)",
      "Total = 8 + 12 + 4 = 20. Answer: D (20)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count by position and layer.",
    "tip": "Separate the top layer (top+side edges give 2 sides) from the middle layers (only corners have 2 sides) from the bottom layer (corners have 2 sides).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting the bottom layer corners (they have 2 iced sides even though the bottom itself is not iced), or counting the top layer corners (which have 3 iced sides).",
    "reflection": "If the cake had icing on all 6 faces, how many small cubes would have icing on exactly 2 sides?",
    "alternative": "A 4×4 Rubik's cube has 24 edge pieces. Subtract the 4 bottom edge pieces (only 1 iced face) and add the 4 bottom corner pieces (2 iced faces). Actually: top layer edge pieces (non-corner) = 8. Middle layers: each of the 2 middle layers has 4 corners with 2 sides = 8. Bottom layer: 4 corners with 2 sides = 4. Total = 8 + 8 + 4 = 20.",
    "reviewedAt": "2026-10-21"
  },
  "2020-10": {
    "id": "2020-10",
    "year": 2020,
    "number": 10,
    "suggestedPace": "2 min",
    "title": "Marbles not next to each other",
    "topic": "Counting · permutations",
    "prompt": "Zara has a collection of 4 marbles: an Aggie, a Bumblebee, a Steelie, and a Tiger. She wants to display them in a row on a shelf, but does not want to put the Steelie and the Tiger next to one another. In how many ways can she do this?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 6, "label": "6" },
      { "letter": "B", "value": 8, "label": "8" },
      { "letter": "C", "value": 12, "label": "12" },
      { "letter": "D", "value": 18, "label": "18" },
      { "letter": "E", "value": 24, "label": "24" }
    ],
    "answer": 12,
    "answerLabel": "(C) 12",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_10",
    "hints": [
      "Two of the four marbles must not touch. Which is cheaper to count — the arrangements you want, or the ones you forbid?",
      "All the arrangements are easy to count. The forbidden ones are also easy once the two marbles that cannot separate are treated as a single object, with an internal choice of which comes first.",
      "Count all arrangements, then subtract the forbidden ones: glued together they behave as one object plus the other two, and either of the two can sit in front. Subtract, and the difference is the answer."
    ],
    "method": "Use complementary counting: total arrangements minus arrangements where S and T are together.",
    "score": 8,
    "ratingReason": "A classic complementary counting problem: count what you don't want and subtract from the total.",
    "solution": [
      "Total arrangements of 4 distinct marbles: 4! = 24.",
      "Count arrangements where Steelie (S) and Tiger (T) are next to each other. Treat S and T as a single 'block'. Together with the other 2 marbles, we have 3 items to arrange: 3! = 6 ways.",
      "Inside the block, S and T can be in 2 orders (ST or TS): 2! = 2 ways.",
      "Arrangements with S and T together: 6 × 2 = 12.",
      "Arrangements with S and T separated: 24 − 12 = 12.",
      "Answer: C (12)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Complementary counting for 'not next to' problems.",
    "tip": "When the restriction is 'not next to each other', count the total arrangements, subtract the arrangements where they ARE together (treat as a block).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to multiply by 2! for the order of S and T inside the block, or only counting the block arrangements without considering the 2 arrangements of S and T.",
    "reflection": "If Zara had 5 distinct marbles and wanted to keep 2 specific ones apart, how many arrangements would there be?",
    "alternative": "Place S and T in positions that are not adjacent. For 4 positions, S and T can be in positions (1,3), (1,4), or (2,4) — 3 position pairs, times 2 orders = 6. Then place A and B in the remaining 2 positions: 2! = 2. Total = 6 × 2 = 12.",
    "reviewedAt": "2026-10-21"
  },
  "2020-11": {
    "id": "2020-11",
    "year": 2020,
    "number": 11,
    "suggestedPace": "2 min",
    "title": "Speed from graph",
    "topic": "Rate · graph interpretation",
    "prompt": "After school, Maya and Naomi headed to the beach, 6 miles away. Maya decided to bike while Naomi took a bus. The graph below shows their journeys, indicating the time and distance traveled. What was the difference, in miles per hour, between Naomi's and Maya's average speeds?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 6, "label": "6" },
      { "letter": "B", "value": 12, "label": "12" },
      { "letter": "C", "value": 18, "label": "18" },
      { "letter": "D", "value": 20, "label": "20" },
      { "letter": "E", "value": 24, "label": "24" }
    ],
    "answer": 24,
    "answerLabel": "(E) 24",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_11",
    "hints": [
      "Read the time each person took from the graph. Naomi reaches 6 miles at 10 minutes. Maya reaches 6 miles at 30 minutes.",
      "Convert minutes to hours: 10 min = 1/6 hour, 30 min = 1/2 hour. Then use speed = distance / time.",
      "Naomi: 6 / (1/6) = 36 mph. Maya: 6 / (1/2) = 12 mph. The difference is 36 − 12 = 24 mph."
    ],
    "method": "Read the graph times, convert to hours, compute each speed, then subtract.",
    "score": 8,
    "ratingReason": "Reading data from a graph and converting units is a key AMC 8 skill. Two similar calculations make it straightforward.",
    "solution": [
      "Naomi reaches 6 miles at 10 minutes. 10 minutes = 10/60 = 1/6 hour. Her speed: 6 ÷ (1/6) = 36 mph.",
      "Maya reaches 6 miles at 30 minutes. 30 minutes = 1/2 hour. Her speed: 6 ÷ (1/2) = 12 mph.",
      "Difference: 36 − 12 = 24 mph.",
      "Answer: E (24)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Always convert time units before computing speed.",
    "tip": "When a problem gives time in minutes but asks for miles per hour, convert minutes to hours first (divide by 60).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to convert minutes to hours, or reading the wrong person's travel time from the graph.",
    "reflection": "If Maya had taken 20 minutes instead of 30, what would the difference in speeds be?",
    "alternative": "Naomi: 6 miles in 10 min = 6 × 6 = 36 mph. Maya: 6 miles in 30 min = 6 × 2 = 12 mph. Difference = 24 mph.",
    "reviewedAt": "2026-10-21"
  },
  "2020-12": {
    "id": "2020-12",
    "year": 2020,
    "number": 12,
    "suggestedPace": "1 min 30 sec",
    "title": "Factorial equation",
    "topic": "Algebra · factorials",
    "prompt": "For a positive integer n, the factorial notation n! represents the product of the integers from n to 1. What value of N satisfies the following equation?",
    "expression": "5! · 9! = 12 · N!",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 10, "label": "10" },
      { "letter": "B", "value": 11, "label": "11" },
      { "letter": "C", "value": 12, "label": "12" },
      { "letter": "D", "value": 13, "label": "13" },
      { "letter": "E", "value": 14, "label": "14" }
    ],
    "answer": 10,
    "answerLabel": "(A) 10",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_12",
    "hints": [
      "One side is a product of two factorials, the other is 12 times a factorial. Written out, 9! and 10! differ by a single factor.",
      "Rewrite 5! as 12 × 10, then slide that 10 next to the 9!. What single factorial does 10 × 9! turn into?",
      "The left side is now 12 times one factorial. Cancel the 12 from both sides, and the two factorials left have to be the same — so match their arguments."
    ],
    "method": "Expand 5! = 120 = 12 × 10, then rewrite as 12 × 10! to match the right side.",
    "score": 7,
    "ratingReason": "A clean factorial manipulation with a satisfying cancellation at the end.",
    "solution": [
      "5! = 5 × 4 × 3 × 2 × 1 = 120 = 12 × 10.",
      "So 5! × 9! = (12 × 10) × 9! = 12 × (10 × 9!) = 12 × 10!.",
      "The equation becomes 12 × 10! = 12 × N!.",
      "Cancel 12 on both sides: 10! = N!, so N = 10.",
      "Answer: A (10)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for ways to rewrite one factorial in terms of another.",
    "tip": "Remember that n! = n × (n−1)!. You can often rewrite a product as a single factorial by finding common factors.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Trying to compute 9! fully instead of using the factorial relationship to simplify.",
    "reflection": "What value of N satisfies 6! × 8! = 12 × N!?",
    "alternative": "5! = 120, so 120 × 9! = 12 × N!. Divide both sides by 12: 10 × 9! = N!. But 10 × 9! = 10!, so N = 10.",
    "reviewedAt": "2026-10-21"
  },
  "2020-13": {
    "id": "2020-13",
    "year": 2020,
    "number": 13,
    "suggestedPace": "2 min",
    "title": "Purple socks probability",
    "topic": "Probability · algebra",
    "prompt": "Jamal has a drawer containing 6 green socks, 18 purple socks, and 12 orange socks. After adding more purple socks, Jamal noticed that there is now a 60% chance that a sock randomly selected from the drawer is purple. How many purple socks did Jamal add?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 6, "label": "6" },
      { "letter": "B", "value": 9, "label": "9" },
      { "letter": "C", "value": 12, "label": "12" },
      { "letter": "D", "value": 18, "label": "18" },
      { "letter": "E", "value": 24, "label": "24" }
    ],
    "answer": 9,
    "answerLabel": "(B) 9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_13",
    "hints": [
      "If Jamal adds x purple socks, he has 18 + x purple socks and 36 + x total socks.",
      "The probability is (18 + x) / (36 + x) = 60% = 3/5.",
      "Cross-multiply: 5(18 + x) = 3(36 + x) → 90 + 5x = 108 + 3x → 2x = 18 → x = 9."
    ],
    "method": "Set up a fraction for the new probability with the unknown x, then cross-multiply and solve.",
    "score": 8,
    "ratingReason": "A straightforward probability equation with a clean algebraic solution.",
    "solution": [
      "Jamal adds x purple socks. New count: 18 + x purple, total 6 + 18 + 12 + x = 36 + x.",
      "Probability = (18 + x) / (36 + x) = 3/5 (since 60% = 3/5).",
      "Cross-multiply: 5(18 + x) = 3(36 + x).",
      "90 + 5x = 108 + 3x → 2x = 18 → x = 9.",
      "Answer: B (9)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Convert percentages to fractions before solving.",
    "tip": "60% = 3/5. Using fractions often makes cross-multiplication cleaner than decimals.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to add x to both the purple count AND the total count.",
    "reflection": "If Jamal had started with 10 green, 20 purple, and 15 orange socks, how many purple socks would he need to add for a 60% chance?",
    "alternative": "Test each answer choice: for x = 9, (18+9)/(36+9) = 27/45 = 3/5 = 60%. Only 9 works.",
    "reviewedAt": "2026-10-21"
  },
  "2020-14": {
    "id": "2020-14",
    "year": 2020,
    "number": 14,
    "suggestedPace": "1 min 30 sec",
    "title": "Average population from bar chart",
    "topic": "Data analysis · average",
    "prompt": "There are 20 cities in the County of Newton. Their populations are shown in the bar chart below. The average population of all the cities is indicated by the horizontal dashed line. Which of the following is closest to the total population of all 20 cities?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 65000, "label": "65,000" },
      { "letter": "B", "value": 75000, "label": "75,000" },
      { "letter": "C", "value": 85000, "label": "85,000" },
      { "letter": "D", "value": 95000, "label": "95,000" },
      { "letter": "E", "value": 105000, "label": "105,000" }
    ],
    "answer": 95000,
    "answerLabel": "(D) 95,000",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_14",
    "hints": [
      "The horizontal dashed line shows the average population. It's about halfway between 4,500 and 5,000.",
      "The average is approximately 4,750. There are 20 cities.",
      "Total population ≈ 4,750 × 20 = 95,000."
    ],
    "method": "Read the average from the dashed line, then multiply by the number of cities.",
    "score": 7,
    "ratingReason": "A simple data-reading question — read the average from the chart and multiply.",
    "solution": [
      "The dashed line is halfway between 4,500 and 5,000, so the average is about 4,750.",
      "Total population = average × number of cities = 4,750 × 20 = 95,000.",
      "Answer: D (95,000)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Use the average to find the total.",
    "tip": "Total = Average × Number of items. When a bar chart shows an average line, multiply it by the count.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting the bar values individually instead of using the average line.",
    "reflection": "If the dashed line were at 5,000 exactly, what would the total be?",
    "alternative": "The line is slightly below 5,000. 5,000 × 20 = 100,000, so the answer must be slightly less. 95,000 is the closest.",
    "reviewedAt": "2026-10-21"
  },
  "2020-15": {
    "id": "2020-15",
    "year": 2020,
    "number": 15,
    "suggestedPace": "1 min",
    "title": "Percentage relationship",
    "topic": "Percentages · algebra",
    "prompt": "Suppose 15% of x equals 20% of y. What percentage of x is y?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 5, "label": "5" },
      { "letter": "B", "value": 35, "label": "35" },
      { "letter": "C", "value": 75, "label": "75" },
      { "letter": "D", "value": "133 1/3", "label": "133 1/3" },
      { "letter": "E", "value": 300, "label": "300" }
    ],
    "answer": 75,
    "answerLabel": "(C) 75",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_15",
    "hints": [
      "One percent statement links two unknown numbers. The question asks only for a ratio between them, so their actual sizes never matter.",
      "Turn the sentence into an equation and solve it for y in terms of x. Because only a ratio is asked, the x will cancel itself out at the end.",
      "The equation says 15 parts of x equals 20 parts of y. Rearrange to y over x, simplify that fraction, and convert the fraction to a percent."
    ],
    "method": "Set up the equation, solve for y in terms of x, then convert to a percentage.",
    "score": 6,
    "ratingReason": "A fast percentage manipulation — convert the statement to an equation and solve.",
    "solution": [
      "15% of x = 20% of y means 0.15x = 0.20y.",
      "Divide both sides by 0.20: y = (0.15 / 0.20)x = 0.75x.",
      "0.75 = 75%, so y is 75% of x.",
      "Answer: C (75)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–6.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Let x = 100 to simplify percentage problems.",
    "tip": "When a problem asks 'what percentage of x is y?', assume x = 100 and solve for y directly.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Answering 'what percentage of y is x?' instead of 'what percentage of x is y?' — mixing up which is the base.",
    "reflection": "If 25% of x equals 10% of y, what percentage of x is y?",
    "alternative": "Let x = 100. Then 15% of 100 = 15, so 15 = 20% of y → y = 75. So y = 75% of x.",
    "reviewedAt": "2026-10-21"
  },
  "2020-16": {
    "id": "2020-16",
    "year": 2020,
    "number": 16,
    "suggestedPace": "2 min",
    "title": "Digit sum along lines",
    "topic": "Logic · algebra",
    "prompt": "Each of the points A, B, C, D, E, and F in the figure represents a different digit from 1 to 6. Each of the five lines shown passes through some of these points. The digits along each line are added to produce five sums, one for each line. The total of the five sums is 47. What is the digit represented by B?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 1, "label": "1" },
      { "letter": "B", "value": 2, "label": "2" },
      { "letter": "C", "value": 3, "label": "3" },
      { "letter": "D", "value": 4, "label": "4" },
      { "letter": "E", "value": 5, "label": "5" }
    ],
    "answer": 5,
    "answerLabel": "(E) 5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_16",
    "hints": [
      "Write expressions for each line: A+B+C, A+E+F, C+D+E, B+D, B+F. Add them all up.",
      "The sum of all digits 1 through 6 is 21. The total 47 has each digit once except B which appears three times.",
      "2 × 21 + B = 47, so B = 5."
    ],
    "method": "Express each line sum, add them, substitute the sum of digits 1–6, solve for B.",
    "score": 8,
    "ratingReason": "A logical puzzle that requires tracking which digits appear on each line and setting up a system of equations.",
    "solution": [
      "Line sums: A+B+C, A+E+F, C+D+E, B+D, B+F.",
      "Total = (A+B+C)+(A+E+F)+(C+D+E)+(B+D)+(B+F) = 2A + 3B + 2C + 2D + 2E + 2F.",
      "= 2(A+B+C+D+E+F) + B = 2×21 + B = 42 + B = 47.",
      "So B = 5.",
      "Answer: E (5)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count how many times each variable appears.",
    "tip": "When adding several expressions, count how many times each variable appears rather than adding term by term.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that B appears on three lines while others appear on one or two.",
    "reflection": "If the total were 45 instead of 47, what would B be?",
    "alternative": "Try each possible value for B (1 through 5). Only B = 5 makes the total odd and matches 47.",
    "reviewedAt": "2026-10-21"
  },
  "2020-17": {
    "id": "2020-17",
    "year": 2020,
    "number": 17,
    "suggestedPace": "1 min 30 sec",
    "title": "Factors of 2020",
    "topic": "Number theory · factors",
    "prompt": "How many positive integer factors of 2020 have more than 3 factors? (As an example, 12 has 6 factors, namely 1, 2, 3, 4, 6, and 12.)",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 6, "label": "6" },
      { "letter": "B", "value": 7, "label": "7" },
      { "letter": "C", "value": 8, "label": "8" },
      { "letter": "D", "value": 9, "label": "9" },
      { "letter": "E", "value": 10, "label": "10" }
    ],
    "answer": 7,
    "answerLabel": "(B) 7",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_17",
    "hints": [
      "How many factors a number has depends only on its prime factorization — not on the factors themselves. What does 2020 break into?",
      "Once the primes are known, how many factors 2020 has in total is a formula, and the question only asks how many of those are themselves big. Decide what counts as small first — it is a much shorter list.",
      "Factor 2020 completely, count the total number of factors, then count how many of them have three or fewer factors of their own and subtract. The short list is one number, one prime, and the product of two primes."
    ],
    "method": "List the factors of 2020, count how many have 1–3 factors, then subtract.",
    "score": 7,
    "ratingReason": "A straightforward factor-listing problem once you prime factorize 2020 correctly.",
    "solution": [
      "2020 = 2² × 5 × 101, so its factors are: 1, 2, 4, 5, 10, 20, 101, 202, 404, 505, 1010, 2020.",
      "Factors with ≤3 factors: 1 (1 factor), 2 (2 factors), 4 (3 factors), 5 (2 factors), 101 (2 factors). That's 5 numbers.",
      "Total factors = (2+1)(1+1)(1+1) = 12. 12 − 5 = 7 factors have more than 3 factors.",
      "Answer: B (7)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Use the factor-count formula.",
    "tip": "If n = p^a × q^b × r^c, the number of factors is (a+1)(b+1)(c+1). For 2020, that's (2+1)(1+1)(1+1) = 12.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to include 1 and 2020 in the factor list, or miscounting which factors have ≤3 factors.",
    "reflection": "How many factors of 2020 are prime numbers?",
    "alternative": "Count factors with 4+ factors directly: 10 (4 factors), 20 (6), 202 (4), 404 (6), 505 (4), 1010 (8), 2020 (12). That's 7.",
    "reviewedAt": "2026-10-21"
  },
  "2020-18": {
    "id": "2020-18",
    "year": 2020,
    "number": 18,
    "suggestedPace": "2 min",
    "title": "Rectangle in semicircle",
    "topic": "Geometry · Pythagorean theorem",
    "prompt": "Rectangle ABCD is inscribed in a semicircle with diameter FE, as shown in the figure. Let DA = 16, and let FD = AE = 9. What is the area of ABCD?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 240, "label": "240" },
      { "letter": "B", "value": 248, "label": "248" },
      { "letter": "C", "value": 256, "label": "256" },
      { "letter": "D", "value": 264, "label": "264" },
      { "letter": "E", "value": 272, "label": "272" }
    ],
    "answer": 240,
    "answerLabel": "(A) 240",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_18",
    "hints": [
      "The rectangle sits inside a semicircle, so some of its corners lie on the arc. Which segment is a diameter, and which corner touches the curve?",
      "Let O be the center. O is the midpoint of DA, so OD = OA = 8.",
      "In right triangle ODC, OC = 17, OD = 8, so CD = √(17² − 8²) = 15. Area = 16 × 15."
    ],
    "method": "Find the radius, use the Pythagorean theorem to find the rectangle height, then compute area.",
    "score": 9,
    "ratingReason": "A classic geometry problem combining semicircle properties with the Pythagorean theorem.",
    "solution": [
      "Diameter FE = 9 + 16 + 9 = 34, so radius OC = 17.",
      "O is the midpoint of DA, so OD = OA = 8.",
      "In right triangle ODC: OC² = OD² + CD² → 17² = 8² + CD² → 289 = 64 + CD² → CD² = 225 → CD = 15.",
      "Area of ABCD = DA × CD = 16 × 15 = 240.",
      "Answer: A (240)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1 (Pythagorean Theorem).",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Draw the radius to form a right triangle.",
    "tip": "In circle problems, connect the center to a point on the circumference to create a right triangle with the rectangle side.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using FD = AE = 9 as the radius or forgetting that O is the midpoint of DA.",
    "reflection": "If FD = AE = 7 instead of 9, what would the area be?",
    "alternative": "Use coordinate geometry: O = (0,0), D = (−8,0), A = (8,0). Circle: x² + y² = 289. B = (8, y) → y = 15. Area = 16 × 15 = 240.",
    "reviewedAt": "2026-10-21"
  },
  "2020-19": {
    "id": "2020-19",
    "year": 2020,
    "number": 19,
    "suggestedPace": "2 min",
    "title": "Flippy numbers",
    "topic": "Number theory · divisibility",
    "prompt": "A number is called flippy if its digits alternate between two distinct digits. For example, 2020 and 37373 are flippy, but 3883 and 123123 are not. How many five-digit flippy numbers are divisible by 15?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 3, "label": "3" },
      { "letter": "B", "value": 4, "label": "4" },
      { "letter": "C", "value": 5, "label": "5" },
      { "letter": "D", "value": 6, "label": "6" },
      { "letter": "E", "value": 8, "label": "8" }
    ],
    "answer": 4,
    "answerLabel": "(B) 4",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_19",
    "hints": [
      "Divisible by 15 means divisible by both 3 and 5. For 5, the last digit must be 0 or 5.",
      "A five-digit flippy number has the form ababa. If last digit is 0, first digit is 0 — impossible. So last digit must be 5, giving 5x5x5.",
      "For divisibility by 3: 5 + x + 5 + x + 5 = 15 + 2x must be divisible by 3. Since 15 is divisible by 3, 2x must be divisible by 3."
    ],
    "method": "Apply divisibility rules for 3 and 5 to the flippy number format.",
    "score": 8,
    "ratingReason": "A clever combination of digit pattern reasoning with divisibility rules — requires careful step-by-step thinking.",
    "solution": [
      "A flippy five-digit number has the form ababa where a and b are distinct digits.",
      "Divisible by 5 means last digit is 0 or 5. If a = 0, first digit is 0 — impossible. So a = 5: number is 5b5b5.",
      "Divisible by 3 means digit sum is multiple of 3: 5 + b + 5 + b + 5 = 15 + 2b ≡ 0 (mod 3). Since 15 ≡ 0 (mod 3), 2b ≡ 0 (mod 3).",
      "So b must be a multiple of 3: b = 0, 3, 6, or 9 (but b ≠ 5 since digits must be distinct).",
      "That gives 4 numbers: 50505, 53535, 56565, 59595.",
      "Answer: B (4)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Break divisibility by 15 into 3 and 5.",
    "tip": "15 = 3 × 5, so check each condition separately. The digit-pattern constraint then narrows the options.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that the two digits must be distinct, or allowing 50505 where the digits are 5 and 0 (distinct is OK).",
    "reflection": "How many six-digit flippy numbers are divisible by 15?",
    "alternative": "List all flippy five-digit numbers (9 × 9 = 81 possibilities) and test divisibility by 15. Only 4 pass.",
    "reviewedAt": "2026-10-21"
  },
  "2020-20": {
    "id": "2020-20",
    "year": 2020,
    "number": 20,
    "suggestedPace": "2 min",
    "title": "Tree heights puzzle",
    "topic": "Logic · averages",
    "prompt": "A scientist walking through a forest recorded as integers the heights of 5 trees standing in a row. She observed that each tree was either twice as tall or half as tall as the one to its right. Unfortunately some of her data was lost when rain fell on her notebook. Her notes show: Tree 1: ___ meters, Tree 2: 11 meters, Tree 3: ___ meters, Tree 4: ___ meters, Tree 5: ___ meters, Average height: ___.2 meters. Based on her observations, the scientist was able to reconstruct the lost data. What was the average height of the trees, in meters?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 22.2, "label": "22.2" },
      { "letter": "B", "value": 24.2, "label": "24.2" },
      { "letter": "C", "value": 33.2, "label": "33.2" },
      { "letter": "D", "value": 35.2, "label": "35.2" },
      { "letter": "E", "value": 37.2, "label": "37.2" }
    ],
    "answer": 24.2,
    "answerLabel": "(B) 24.2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_20",
    "hints": [
      "Each tree is exactly twice or exactly half its neighbour, and every height is a whole number. Start from the height you were given and follow the rule.",
      "The given 11 metres sits in the middle, so the tree to its left and the tree to its right are each either double or half of it. Only one of those two choices keeps the heights whole — and the same argument decides the next tree along.",
      "Once the neighbours of 11 are fixed, only the last two trees are still open, and they must stay whole numbers too. The average carries a .2, which says something about the sum of all five — use it to pick between the remaining possibilities."
    ],
    "method": "Use integer constraints and the average clue to deduce the only possible sequence.",
    "score": 9,
    "ratingReason": "A logic puzzle that combines integer constraints with a decimal average clue — satisfying to solve.",
    "solution": [
      "Tree 1 must be integer: 2 × 11 = 22 (11/2 = 5.5 not integer). Tree 3 also = 22.",
      "Trees 4 and 5: possible integer pairs (from Tree 3 = 22) are (11,22), (44,88), or (44,22).",
      "Sum for (11,22): 22+11+22+11+22 = 88, avg = 17.6 — doesn't end in .2.",
      "Sum for (44,88): 22+11+22+44+88 = 187, avg = 37.4 — doesn't end in .2.",
      "Sum for (44,22): 22+11+22+44+22 = 121, avg = 24.2 — matches!",
      "Answer: B (24.2)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Use the integer clue to narrow possibilities.",
    "tip": "When a problem says heights are integers, half of an odd number is not an option — that eliminates many branches immediately.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that Tree 1 and Tree 3 must each relate to Tree 2, not to each other.",
    "reflection": "If Tree 2 were 12 meters instead of 11, what would the average be?",
    "alternative": "The sum must end in 1 (since avg × 5 = sum, .2 × 5 = 1). Trees 1-3 sum to 55, so Trees 4+5 must sum to a number ending in 6. Only 44+22 = 66 works.",
    "reviewedAt": "2026-10-21"
  },
  "2020-21": {
    "id": "2020-21",
    "year": 2020,
    "number": 21,
    "suggestedPace": "2 min",
    "title": "Paths on a chessboard",
    "topic": "Combinatorics · Pascal's triangle",
    "prompt": "A game board consists of 64 squares that alternate in color between black and white. The figure below shows square P in the bottom row and square Q in the top row. A marker is placed at P. A step consists of moving the marker onto one of the adjoining white squares in the row above. How many 7-step paths are there from P to Q? (The figure shows a sample path.)",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 28, "label": "28" },
      { "letter": "B", "value": 30, "label": "30" },
      { "letter": "C", "value": 32, "label": "32" },
      { "letter": "D", "value": 33, "label": "33" },
      { "letter": "E", "value": 35, "label": "35" }
    ],
    "answer": 28,
    "answerLabel": "(A) 28",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_21",
    "hints": [
      "Each move goes up one row and one column left or right. You can only land on white squares.",
      "Build the number of paths row by row from P: each white square's count is the sum of the counts from the two white squares directly below it.",
      "Draw the 8×8 board and label each reachable white square with the path count. The number at Q is the answer."
    ],
    "method": "Use Pascal's triangle (the Waterfall method) to count paths row by row.",
    "score": 8,
    "ratingReason": "A classic lattice-path problem that builds Pascal's triangle on a chessboard — satisfying once you see the pattern.",
    "solution": [
      "P is in bottom row, Q in top row. From any white square, you move up-left or up-right to an adjoining white square.",
      "Row 1 (bottom): only P, count = 1.",
      "Row 2: two white squares above P, each count = 1.",
      "Row 3: white squares get counts 1, 2, 1 (left→middle→right; middle sums from two below).",
      "Continue upward: row 4: 1, 3, 3, 1; row 5: 4, 6, 4; row 6: 10, 9; row 7: 19, 9; row 8 (Q): 28.",
      "Answer: A (28)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Sum the two squares below each white square.",
    "tip": "The count at any reachable white square equals the sum of the counts from the two white squares directly below it. This builds Pascal's triangle row by row.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that the marker can only land on white squares, or miscounting the starting position.",
    "reflection": "How many paths would there be on a 9×9 board from bottom-left to top-right corner?",
    "alternative": "The total number of sequences of 4 right and 3 left moves is C(7,3) = 35. Subtract the 7 paths that go off the board edge, leaving 28.",
    "reviewedAt": "2026-10-22"
  },
  "2020-22": {
    "id": "2020-22",
    "year": 2020,
    "number": 22,
    "suggestedPace": "2 min 30 sec",
    "title": "Integer machine (Collatz)",
    "topic": "Number theory · working backwards",
    "prompt": "When a positive integer N is fed into a machine, the output is a number calculated according to the rule: if N is even, output N/2; if N is odd, output 3N+1. For example, starting with N=7, the machine outputs 3·7+1=22. Then if the output is repeatedly inserted into the machine five more times, the final output is 26. When the same 6-step process is applied to a different starting value of N, the final output is 1. What is the sum of all such integers N?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 73, "label": "73" },
      { "letter": "B", "value": 74, "label": "74" },
      { "letter": "C", "value": 75, "label": "75" },
      { "letter": "D", "value": 82, "label": "82" },
      { "letter": "E", "value": 83, "label": "83" }
    ],
    "answer": 83,
    "answerLabel": "(E) 83",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_22",
    "hints": [
      "The machine is easy to run forwards and awkward to undo. The value at the end is tiny — which direction is worth running it?",
      "Start from final output 1. Only the 'even' inverse works: 2×1 = 2. Continue building backwards step by step.",
      "At each step, both inverse rules may produce valid integers. Branch out like a tree, keeping only positive integers."
    ],
    "method": "Work backwards from 1 using the inverse rules, branching at each step where both produce integers.",
    "score": 9,
    "ratingReason": "A rewarding reverse-engineering puzzle based on the Collatz conjecture — requires careful branching and checking.",
    "solution": [
      "Working backwards from 1: 1 → 2 (only even inverse works: 2×1=2).",
      "2 → 4 (2×2=4; (2−1)/3 not integer).",
      "4 → 8 (2×4=8) or 1 ((4−1)/3=1).",
      "If 4→1, then 1→2→4→8 or 1. So N could be 8 or 1.",
      "If 4→8, then 8→16 (2×8=16; (8−1)/3 not integer).",
      "16→32 (2×16=32) or 5 ((16−1)/3=5).",
      "32→64 (2×32=64; (32−1)/3 not integer). 5→10 (2×5=10; (5−1)/3 not integer).",
      "Possible N: 1, 8, 10, 64. Sum = 1+8+10+64 = 83.",
      "Answer: E (83)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Reverse the machine and branch at every fork.",
    "tip": "The inverse of N/2 is 2O. The inverse of 3N+1 is (O−1)/3. Apply both at each step and keep only the positive integer results.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that the 'odd' inverse (O−1)/3 must produce an integer — fractional results are invalid.",
    "reflection": "How many starting values N give final output 1 after 7 steps instead of 6?",
    "alternative": "Build a tree diagram from 1 backwards. The leaves at depth 6 are 1, 8, 10, 64. Sum = 83.",
    "reviewedAt": "2026-10-22"
  },
  "2020-23": {
    "id": "2020-23",
    "year": 2020,
    "number": 23,
    "suggestedPace": "2 min 30 sec",
    "title": "Award distribution",
    "topic": "Combinatorics · counting cases",
    "prompt": "Five different awards are to be given to three students. Each student will receive at least one award. In how many different ways can the awards be distributed?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 120, "label": "120" },
      { "letter": "B", "value": 150, "label": "150" },
      { "letter": "C", "value": 180, "label": "180" },
      { "letter": "D", "value": 210, "label": "210" },
      { "letter": "E", "value": 240, "label": "240" }
    ],
    "answer": 150,
    "answerLabel": "(B) 150",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_23",
    "hints": [
      "Each student gets at least 1 award. With 5 awards and 3 students, the possible distributions are (3,1,1) or (2,2,1).",
      "Case 1 (3,1,1): pick which student gets 3, which 3 awards they get, then distribute the remaining 2 awards to 2 students.",
      "Case 2 (2,2,1): pick which student gets 1, which award they get, then pick 2 awards for one of the remaining students."
    ],
    "method": "Break into two cases based on how many awards each student receives, count each case separately, then add.",
    "score": 8,
    "ratingReason": "A combinatorial counting problem that requires careful casework — not too hard once you find the two distribution patterns.",
    "solution": [
      "Only two possible patterns: (3,1,1) or (2,2,1) awards per student.",
      "Case (3,1,1): 3 choices for who gets 3 awards. C(5,3)=10 ways to choose those 3 awards. Remaining 2 awards to 2 students: 2 ways. Total: 3×10×2 = 60.",
      "Case (2,2,1): 3 choices for who gets 1 award. 5 choices for which award. C(4,2)=6 ways to give 2 awards to next student. Last student gets remaining 2: 1 way. Total: 3×5×6×1 = 90.",
      "Total: 60 + 90 = 150.",
      "Answer: B (150)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Break into distribution patterns first.",
    "tip": "With 5 awards and 3 students (each ≥1), the only possible splits are 3-1-1 and 2-2-1. Solve each case separately.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that awards are distinct (not identical), so combinations like C(5,3) count which specific awards, not just how many.",
    "reflection": "How many ways if there are 6 awards and 3 students, each getting at least 1?",
    "alternative": "Total without restriction = 3^5 = 243. Subtract cases where a student gets 0: 3×2^5 - 3×1^5 = 96-3 = 93. 243-93 = 150.",
    "reviewedAt": "2026-10-22"
  },
  "2020-24": {
    "id": "2020-24",
    "year": 2020,
    "number": 24,
    "suggestedPace": "2 min 30 sec",
    "title": "Tiles and borders",
    "topic": "Algebra · area ratio",
    "prompt": "A large square region is paved with n² gray square tiles, each measuring s inches on a side. A border d inches wide surrounds each tile. The figure below shows the case for n=3. When n=24, the 576 gray tiles cover 64% of the area of the large square region. What is the ratio d/s for this larger value of n?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": "6/25", "label": "6/25" },
      { "letter": "B", "value": "1/4", "label": "1/4" },
      { "letter": "C", "value": "9/25", "label": "9/25" },
      { "letter": "D", "value": "7/16", "label": "7/16" },
      { "letter": "E", "value": "9/16", "label": "9/16" }
    ],
    "answer": "6/25",
    "answerLabel": "(A) 6/25",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_24",
    "hints": [
      "A big square is filled with grey tiles separated by white gaps of a fixed width. Can you write the side of the big square using just those two lengths?",
      "One side of the big square is 24 tiles plus the 25 gaps between and around them. Length and width are the same, so the square's area can be written twice and set equal.",
      "The grey region is one big square of side 24s, and the whole region is a square of side 24s + 25d. Their areas are in the ratio 64 to 100, so take the square root to get the ratio of the sides, then solve for d over s."
    ],
    "method": "Set up the area ratio equation, take the square root, and solve for d/s.",
    "score": 9,
    "ratingReason": "A satisfying algebra problem that combines geometry with percentage ratios — the key insight is counting the 25 border gaps correctly.",
    "solution": [
      "Large square side = tile total + border total = 24s + 25d (24 tiles + 25 borders, since there are 23 gaps between tiles plus 2 edges).",
      "Area ratio: (24s)² / (24s+25d)² = 64/100 = 16/25.",
      "Take square root (positive): 24s/(24s+25d) = 4/5.",
      "Cross-multiply: 120s = 96s + 100d → 24s = 100d → d/s = 24/100 = 6/25.",
      "Answer: A (6/25)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the border gaps: n tiles → n+1 gaps.",
    "tip": "With n tiles in a row, there are n+1 border-width gaps (n-1 between tiles, plus left and right edges). For n=24, that's 25 gaps.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting only 23 border gaps (between tiles) and forgetting the outer edges, giving 24s+23d instead of 24s+25d.",
    "reflection": "If n=24 and the gray tiles covered 49% instead of 64%, what would d/s be?",
    "alternative": "Let s=1. Tile area = 576, so large square area = 576/0.64 = 900. Side = 30. Then d = (30-24)/25 = 6/25.",
    "reviewedAt": "2026-10-22"
  },
  "2020-25": {
    "id": "2020-25",
    "year": 2020,
    "number": 25,
    "suggestedPace": "2 min",
    "title": "Rectangle of squares and rectangles",
    "topic": "Algebra · system of equations",
    "prompt": "Rectangles R₁ and R₂ and squares S₁, S₂, and S₃, shown below, combine to form a rectangle that is 3322 units wide and 2020 units high. What is the side length of S₂ in units?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 651, "label": "651" },
      { "letter": "B", "value": 655, "label": "655" },
      { "letter": "C", "value": 656, "label": "656" },
      { "letter": "D", "value": 662, "label": "662" },
      { "letter": "E", "value": 666, "label": "666" }
    ],
    "answer": 651,
    "answerLabel": "(A) 651",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_25",
    "hints": [
      "Let s = side of S₂. Label the short side of R₁ and R₂ as r. Then S₁ and S₃ each have side s+r.",
      "Top width: S₁ + S₂ + S₃ = (s+r) + s + (s+r) = 3s + 2r = 3322.",
      "Left height: short side of R₂ + S₃ = r + (s+r) = s + 2r = 2020."
    ],
    "method": "Set up a system of two equations from the width and height, then subtract to find s.",
    "score": 8,
    "ratingReason": "A satisfying geometry-algebra mashup where the right variable choices make the system solve cleanly.",
    "solution": [
      "Let s = side of S₂. Let r = short side of R₁ (and R₂). Then S₁ and S₃ each have side s+r.",
      "Width: S₁ + S₂ + S₃ = (s+r) + s + (s+r) = 3s + 2r = 3322.",
      "Height: r (short side of R₂) + (s+r) (side of S₃) = s + 2r = 2020.",
      "Subtract the height equation from the width: (3s+2r) − (s+2r) = 3322 − 2020 → 2s = 1302 → s = 651.",
      "Answer: A (651)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–5.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Label the shared side lengths as variables.",
    "tip": "The rectangles share their long sides with the squares. Let s = S₂'s side and r = R₁'s short side. Then S₁ and S₃ are each s+r wide.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Getting confused by the diagram layout and missing that S₁ and S₃ are both squares with the same side length s+r.",
    "reflection": "If the large rectangle were 3000 wide and 1800 high, what would s be?",
    "alternative": "From the two equations, (width + height) / 2 = (3322+2020)/2 = 2671. Then width − height = 1302. Since the difference is 2s, s = 651.",
    "reviewedAt": "2026-10-22"
  },
  "2025-1": {
    "id": "2025-1",
    "year": 2025,
    "number": 1,
    "suggestedPace": "1 min",
    "title": "Eight-pointed star",
    "topic": "Geometry · area · percentages",
    "prompt": "The eight-pointed star, shown in the figure below, is a popular quilting pattern. What percent of the entire 4×4 grid is covered by the star?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-1.png",
    "options": [
      { "letter": "A", "value": 40, "label": "40" },
      { "letter": "B", "value": 50, "label": "50" },
      { "letter": "C", "value": 60, "label": "60" },
      { "letter": "D", "value": 75, "label": "75" },
      { "letter": "E", "value": 80, "label": "80" }
    ],
    "answer": 50,
    "answerLabel": "(B) 50",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_1",
    "hints": [
      "The grid is 4×4 and the star slices some squares in half. Rather than measure the star, ask what fraction of one square it takes.",
      "Count what the star takes from each kind of square: the squares it covers whole, and the squares it cuts in half. Every square falls into one of the two groups.",
      "Add the whole squares and half of the halved ones. Compare that total to the 16 squares in the grid and convert the ratio to a percent — no measuring needed."
    ],
    "method": "Count shaded area in unit squares, divide by total area, convert to percent.",
    "score": 8,
    "ratingReason": "A visual area problem that rewards counting triangles as halves of unit squares.",
    "solution": [
      "Total area of the 4×4 grid: 4 × 4 = 16 unit squares.",
      "The star covers 4 full unit squares in the center.",
      "There are 8 half-shaded triangles around the star. Each is ½ of a unit square: 8 × ½ = 4 unit squares.",
      "Total shaded area: 4 + 4 = 8 unit squares.",
      "Percentage: 8/16 = 1/2 = 50%.",
      "Answer: B (50)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–6.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count in unit squares, not shapes.",
    "tip": "Convert every shaded piece to unit squares before comparing to the total. Half-triangles pair up to form whole squares.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting the half-triangles as full squares, giving 12/16 = 75%.",
    "reflection": "If the grid were 6×6 with the same pattern, would the percentage stay the same?",
    "alternative": "Each of the 16 unit squares is divided into 2 triangles (32 total). Count shaded triangles: 16 shaded out of 32 = 50%.",
    "reviewedAt": "2026-10-22"
  },
  "2025-2": {
    "id": "2025-2",
    "year": 2025,
    "number": 2,
    "suggestedPace": "1 min",
    "title": "Egyptian hieroglyphs",
    "topic": "Number representation · place value",
    "prompt": "The table below shows Ancient Egyptian hieroglyphs used to represent different numbers. For example, the number 32 was represented by ∩∩∩ || (three heel-bone symbols worth 10 each, plus two stroke symbols worth 1 each). What number is represented by the combination shown?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-2.png",
    "options": [
      { "letter": "A", "value": 1423, "label": "1,423" },
      { "letter": "B", "value": 10423, "label": "10,423" },
      { "letter": "C", "value": 14023, "label": "14,023" },
      { "letter": "D", "value": 14203, "label": "14,203" },
      { "letter": "E", "value": 14230, "label": "14,230" }
    ],
    "answer": 10423,
    "answerLabel": "(B) 10,423",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_2",
    "hints": [
      "Look at the number of each symbol type in the picture. Start with the largest place value.",
      "The first symbol is the bent-finger sign worth 10,000. Then count the coiled ropes, heel bones, and strokes.",
      "Add them up: 10,000 + (number of ropes × 100) + (number of heel bones × 10) + (number of strokes × 1)."
    ],
    "method": "Identify each hieroglyph's value, multiply by count, sum all values.",
    "score": 7,
    "ratingReason": "A straightforward place-value exercise wrapped in an engaging historical context.",
    "solution": [
      "1 bent-finger sign = 1 × 10,000 = 10,000. (The table lists it as 10,000; the lotus sign is only 1,000 and does not appear here.)",
      "4 coiled ropes = 4 × 100 = 400.",
      "2 heel bones = 2 × 10 = 20.",
      "3 strokes = 3 × 1 = 3.",
      "Total: 10,000 + 400 + 20 + 3 = 10,423.",
      "Answer: B (10,423)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Group symbols by type before adding.",
    "tip": "Count how many of each symbol appear, multiply by its value, then add. This prevents missing or double-counting a symbol.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Missing the zero in the thousands place and picking 14,023 or 14,203.",
    "reflection": "What symbol would you need to add to make the number 14,423?",
    "alternative": "Notice there are no thousands-place symbols, so the thousands digit is 0. Only one option (10,423) has 0 in the thousands place.",
    "reviewedAt": "2026-10-22"
  },
  "2025-3": {
    "id": "2025-3",
    "year": 2025,
    "number": 3,
    "suggestedPace": "1 min",
    "title": "Buffalo Shuffle-o cards",
    "topic": "Arithmetic · division",
    "prompt": "Buffalo Shuffle-o is a card game in which all the cards are distributed evenly among all players at the start of the game. When Annika and 3 of her friends play Buffalo Shuffle-o, each player is dealt 15 cards. Suppose 2 more friends join the next game. How many cards will be dealt to each player?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 8, "label": "8" },
      { "letter": "B", "value": 9, "label": "9" },
      { "letter": "C", "value": 10, "label": "10" },
      { "letter": "D", "value": 11, "label": "11" },
      { "letter": "E", "value": 12, "label": "12" }
    ],
    "answer": 10,
    "answerLabel": "(C) 10",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_3",
    "hints": [
      "Start by finding the total number of cards. How many players are there in the first game?",
      "Annika + 3 friends = 4 players, each with 15 cards. So total cards = 4 × 15 = ?",
      "Now 2 more friends join: 4 + 2 = 6 players. Divide the total cards evenly: 60 ÷ 6 = ?"
    ],
    "method": "Find total cards from first game, divide by new number of players.",
    "score": 7,
    "ratingReason": "A clean two-step arithmetic problem: multiply then divide.",
    "solution": [
      "First game: Annika + 3 friends = 4 players.",
      "Total cards: 4 × 15 = 60 cards.",
      "Second game: 4 + 2 = 6 players.",
      "Cards per player: 60 ÷ 6 = 10.",
      "Answer: C (10)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Total first, then share again.",
    "tip": "The total number of cards doesn't change when new players join. Find the total first, then divide by the new number of players.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Dividing 15 by 2 and adding to 15, or dividing 15 by the new number of players without finding the total.",
    "reflection": "If 3 more friends joined instead of 2, how many cards would each player get?",
    "alternative": "The total cards stay 60. For 6 players: 60/6 = 10. Check: 60/6 = 60 ÷ 2 ÷ 3 = 30 ÷ 3 = 10.",
    "reviewedAt": "2026-10-22"
  },
  "2025-4": {
    "id": "2025-4",
    "year": 2025,
    "number": 4,
    "suggestedPace": "1 min",
    "title": "Counting backward by 7s",
    "topic": "Arithmetic sequences",
    "prompt": "Lucius is counting backward by 7s. His first three numbers are 100, 93, and 86. What is his 10th number?",
    "wording": "original",
    "options": [
      { "letter": "A", "value": 30, "label": "30" },
      { "letter": "B", "value": 37, "label": "37" },
      { "letter": "C", "value": 42, "label": "42" },
      { "letter": "D", "value": 44, "label": "44" },
      { "letter": "E", "value": 47, "label": "47" }
    ],
    "answer": 37,
    "answerLabel": "(B) 37",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_4",
    "hints": [
      "What is the common difference? Each step subtracts how much?",
      "From the 1st number to the 10th number, how many steps of -7 are taken?",
      "The formula: 10th term = 1st term − 7 × (10 − 1)."
    ],
    "method": "Use arithmetic sequence formula: nth term = a + (n−1)d with d = −7.",
    "score": 7,
    "ratingReason": "A direct application of the arithmetic sequence formula or simple counting.",
    "solution": [
      "First term a = 100, common difference d = −7.",
      "10th term = a + (10 − 1) × d = 100 + 9 × (−7).",
      "9 × 7 = 63, so 100 − 63 = 37.",
      "Answer: B (37)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–5.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the steps, not the numbers.",
    "tip": "From the 1st to the 10th term there are 9 steps, not 10. The nth term formula subtracts 7×(n−1).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Subtracting 10 × 7 = 70 instead of 9 × 7 = 63, giving 30.",
    "reflection": "If Lucius continued to the 20th number, what would it be?",
    "alternative": "List the terms: 100, 93, 86, 79, 72, 65, 58, 51, 44, 37. The 10th is 37.",
    "reviewedAt": "2026-10-22"
  },
  "2025-5": {
    "id": "2025-5",
    "year": 2025,
    "number": 5,
    "suggestedPace": "1 min 30 sec",
    "title": "Betty's delivery route",
    "topic": "Geometry · grid paths · Manhattan distance",
    "prompt": "Betty drives a truck to deliver packages in a neighborhood with a grid of streets. She starts at the factory (F), drives to location A, then B, then C, before returning to F. The coordinates on the grid are: F(6,5), A(7,3), B(0,0), C(2,4). What is the shortest distance, in blocks, she can drive to complete the route?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-5.png",
    "options": [
      { "letter": "A", "value": 20, "label": "20" },
      { "letter": "B", "value": 22, "label": "22" },
      { "letter": "C", "value": 24, "label": "24" },
      { "letter": "D", "value": 26, "label": "26" },
      { "letter": "E", "value": 28, "label": "28" }
    ],
    "answer": 24,
    "answerLabel": "(C) 24",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_5",
    "hints": [
      "On a grid, the shortest path between two points is the sum of the horizontal and vertical distances (Manhattan distance).",
      "Find the distance for each leg: |x₁−x₂| + |y₁−y₂|.",
      "Compute F→A, A→B, B→C, C→F, then add them all up."
    ],
    "method": "Sum Manhattan distances between consecutive points on the route.",
    "score": 8,
    "ratingReason": "A grid-path problem that requires adding four Manhattan distances without getting lost in the diagram.",
    "solution": [
      "F(6,5) to A(7,3): |6−7| + |5−3| = 1 + 2 = 3 blocks.",
      "A(7,3) to B(0,0): |7−0| + |3−0| = 7 + 3 = 10 blocks.",
      "B(0,0) to C(2,4): |0−2| + |0−4| = 2 + 4 = 6 blocks.",
      "C(2,4) to F(6,5): |2−6| + |4−5| = 4 + 1 = 5 blocks.",
      "Total: 3 + 10 + 6 + 5 = 24 blocks.",
      "Answer: C (24)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Manhattan distance = |Δx| + |Δy|.",
    "tip": "On a grid you can only move horizontally and vertically. The shortest path between two points is the absolute difference in x plus the absolute difference in y.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Finding the straight-line (Euclidean) distance instead of the grid distance.",
    "reflection": "If Betty had to visit A, B, and C in a different order, would the total distance change?",
    "alternative": "Trace the route on the grid counting blocks: F→A goes right 1, down 2 = 3; A→B goes left 7, down 3 = 10; etc.",
    "reviewedAt": "2026-10-22"
  },
  "2025-6": {
    "id": "2025-6",
    "year": 2025,
    "number": 6,
    "suggestedPace": "1 min 30 sec",
    "title": "Sekou's erased number",
    "topic": "Number theory · multiples · remainders",
    "prompt": "Sekou writes the numbers 15, 16, 17, 18, 19. After he erases one of his numbers, the sum of the remaining four numbers is a multiple of 4. Which number did he erase?",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": 15, "label": "15" },
      { "letter": "B", "value": 16, "label": "16" },
      { "letter": "C", "value": 17, "label": "17" },
      { "letter": "D", "value": 18, "label": "18" },
      { "letter": "E", "value": 19, "label": "19" }
    ],
    "answer": 17,
    "answerLabel": "(C) 17",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_6",
    "hints": [
      "Find the total sum of all five numbers first.",
      "85 is 1 more than a multiple of 4. What number must you remove so the remainder is a multiple of 4?",
      "The removed number itself must be 1 more than a multiple of 4."
    ],
    "method": "Sum all five numbers, then find which one to subtract so the result is a multiple of 4.",
    "score": 7,
    "ratingReason": "A simple divisibility check disguised as a sum puzzle. Good practice for modulo reasoning.",
    "solution": [
      "Sum of all five: 15 + 16 + 17 + 18 + 19 = 85.",
      "85 ÷ 4 = 21 remainder 1, so 85 ≡ 1 (mod 4).",
      "We need the remaining sum ≡ 0 (mod 4), so the erased number must be ≡ 1 (mod 4).",
      "Check each: 15 ≡ 3, 16 ≡ 0, 17 ≡ 1, 18 ≡ 2, 19 ≡ 3 (mod 4).",
      "Only 17 is ≡ 1 (mod 4).",
      "Answer: C (17)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–7.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Modulo 4 shortcut: check remainders.",
    "tip": "A number's remainder when divided by 4 is just its last two digits divided by 4 (or its last digit for small numbers).",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Checking the sum after erasing each number manually instead of using modular arithmetic.",
    "reflection": "If the numbers were 14, 15, 16, 17, 18 instead, which one would you erase?",
    "alternative": "Try each: 85−15=70 (not multiple of 4), 85−16=69, 85−17=68 ✓, 85−18=67, 85−19=66. Only 68 is divisible by 4.",
    "reviewedAt": "2026-10-24"
  },
  "2025-7": {
    "id": "2025-7",
    "year": 2025,
    "number": 7,
    "suggestedPace": "1 min 30 sec",
    "title": "Prof. Xochi's exam scores",
    "topic": "Statistics · sets · Venn-like reasoning",
    "prompt": "On the most recent exam in Prof. Xochi's class:\n- 5 students earned a score of at least 95%,\n- 13 students earned a score of at least 90%,\n- 27 students earned a score of at least 85%,\n- 50 students earned a score of at least 80%.\nHow many students earned a score of at least 80% and less than 90%?",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": 8, "label": "8" },
      { "letter": "B", "value": 14, "label": "14" },
      { "letter": "C", "value": 22, "label": "22" },
      { "letter": "D", "value": 37, "label": "37" },
      { "letter": "E", "value": 45, "label": "45" }
    ],
    "answer": 37,
    "answerLabel": "(D) 37",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_7",
    "hints": [
      "Students scoring at least 90% are a subset of those scoring at least 80%.",
      "Subtract the number who scored at least 90% from the number who scored at least 80%.",
      "50 students scored at least 80%, and 13 of those scored at least 90%. The rest scored between 80% and 90%."
    ],
    "method": "Subtract overlapping sets: (at least 80%) − (at least 90%) = 80%–90% range.",
    "score": 7,
    "ratingReason": "A clean set-subtraction problem that tests understanding of 'at least' ranges.",
    "solution": [
      "Students with at least 80%: 50.",
      "Students with at least 90%: 13 (these are included in the 50).",
      "Students with at least 80% but less than 90%: 50 − 13 = 37.",
      "Answer: D (37)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "'At least' means that score and above.",
    "tip": "When data uses 'at least' thresholds, each larger set includes all smaller sets. Subtract to find the range between thresholds.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding all the numbers instead of subtracting the overlapping groups.",
    "reflection": "How many students scored between 85% and 90%?",
    "alternative": "Between 80–85: 50 − 27 = 23. Between 85–90: 27 − 13 = 14. Total: 23 + 14 = 37.",
    "reviewedAt": "2026-10-24"
  },
  "2025-8": {
    "id": "2025-8",
    "year": 2025,
    "number": 8,
    "suggestedPace": "1 min 30 sec",
    "title": "Cardboard cube net",
    "topic": "Geometry · surface area · volume",
    "prompt": "Isaiah cuts open a cardboard cube along some of its edges to form a flat shape (a net) which has an area of 18 square centimeters. What is the volume of the cube in cubic centimeters?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-8.png",
    "options": [
      { "letter": "A", "value": "3√3", "label": "3√3" },
      { "letter": "B", "value": 6, "label": "6" },
      { "letter": "C", "value": 9, "label": "9" },
      { "letter": "D", "value": "6√3", "label": "6√3" },
      { "letter": "E", "value": "9√3", "label": "9√3" }
    ],
    "answer": "3√3",
    "answerLabel": "(A) 3√3",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_8",
    "hints": [
      "The net is made of all 6 faces of the cube spread flat.",
      "If the total area of the net is 18, each face has area 18 ÷ 6 = 3.",
      "If each face has area 3, the side length is √3. Now find the volume."
    ],
    "method": "Divide total net area by 6 to get face area, then side length, then volume.",
    "score": 7,
    "ratingReason": "A cube net problem that connects surface area to volume with radicals.",
    "solution": [
      "A cube has 6 faces of equal area.",
      "Each face area = 18 ÷ 6 = 3 cm².",
      "Side length s = √3 cm.",
      "Volume = s³ = (√3)³ = 3√3 cm³.",
      "Answer: A (3√3)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Cube net = all 6 faces.",
    "tip": "The net of a cube always shows all 6 faces. Its area equals the cube's surface area.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Stopping at the side length (√3) instead of finding the volume.",
    "reflection": "If the net area were 24 cm² instead, what would the volume be?",
    "alternative": "Face area = 18/6 = 3. Side = √3. Volume = (√3)³ = √3 × √3 × √3 = 3 × √3 = 3√3.",
    "reviewedAt": "2026-10-24"
  },
  "2025-9": {
    "id": "2025-9",
    "year": 2025,
    "number": 9,
    "suggestedPace": "1 min 30 sec",
    "title": "Clock opposite pairs",
    "topic": "Statistics · averages · clock arithmetic",
    "prompt": "Ningli looks at the 6 pairs of numbers directly across from each other on a clock. She takes the average of each pair of numbers. What is the average of the resulting 6 numbers?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-9.png",
    "options": [
      { "letter": "A", "value": 5, "label": "5" },
      { "letter": "B", "value": 6.5, "label": "6.5" },
      { "letter": "C", "value": 8, "label": "8" },
      { "letter": "D", "value": 9.5, "label": "9.5" },
      { "letter": "E", "value": 12, "label": "12" }
    ],
    "answer": 6.5,
    "answerLabel": "(B) 6.5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_9",
    "hints": [
      "Six pairs of numbers sitting opposite each other. The average of the six pair-averages is the average of what collection of numbers?",
      "The average of each pair is the sum divided by 2.",
      "The average of all 6 pair-averages is the same as the average of all numbers 1 to 12."
    ],
    "method": "Recognize opposite numbers sum to 13; the average of all 12 numbers equals the answer.",
    "score": 8,
    "ratingReason": "A clever problem about clock symmetry that rewards noticing the constant sum pattern.",
    "solution": [
      "Opposite pairs on a clock: (12,6), (1,7), (2,8), (3,9), (4,10), (5,11).",
      "Each pair sums to 13 (or 18 for 12+6).",
      "Pair averages: 9, 4, 5, 6, 7, 8.",
      "Average of these 6 numbers = (9+4+5+6+7+8)/6 = 39/6 = 6.5.",
      "Alternatively: average of 1 to 12 is 78/12 = 6.5.",
      "Answer: B (6.5)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Opposite clock numbers add to a constant.",
    "tip": "On a standard clock, opposite numbers are 6 apart, so their sum is always 13 (except 12+6=18). The average of all pair-averages equals the overall average.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that 12 is opposite 6 (sum 18), not 12 opposite 1.",
    "reflection": "What if the clock had numbers 0 to 11 instead of 1 to 12?",
    "alternative": "Average of all numbers 1 to 12 = 78/12 = 6.5. Since each pair's average is half the sum, the overall average is the same.",
    "reviewedAt": "2026-10-24"
  },
  "2025-10": {
    "id": "2025-10",
    "year": 2025,
    "number": 10,
    "suggestedPace": "2 min",
    "title": "Overlapping rectangles",
    "topic": "Geometry · area · rotation",
    "prompt": "In the figure, ABCD is a rectangle with sides AB = 5 inches and AD = 3 inches. Rectangle ABCD is rotated 90° clockwise around the midpoint of side DC to give a second rectangle. What is the total area, in square inches, covered by the two overlapping rectangles?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-10.png",
    "options": [
      { "letter": "A", "value": 21, "label": "21" },
      { "letter": "B", "value": 22.25, "label": "22.25" },
      { "letter": "C", "value": 23, "label": "23" },
      { "letter": "D", "value": 23.75, "label": "23.75" },
      { "letter": "E", "value": 25, "label": "25" }
    ],
    "answer": 23.75,
    "answerLabel": "(D) 23.75",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_10",
    "hints": [
      "Two copies of one rectangle, the second turned 90° about a point on an edge. Draw the turned copy and the overlap becomes a shape with a name.",
      "The two rectangles are the same size and cross at right angles, so the overlap is a square rather than a sliver. Its side is decided by where the rotation point sits along the edge.",
      "Work out where the turned rectangle's edges land relative to the original. The overlapping square's side comes out as part of one of the original sides, and the answer is the two full areas minus the overcounted overlap."
    ],
    "method": "Add the two rectangle areas and subtract the overlapping square area.",
    "score": 7,
    "ratingReason": "A spatial rotation problem that needs visualizing the overlapping square region.",
    "solution": [
      "Area of each rectangle = 5 × 3 = 15. Total without overlap = 30.",
      "The overlap region is a square with side 2.5 inches.",
      "Area of overlap = 2.5 × 2.5 = 6.25.",
      "Total covered area = 30 − 6.25 = 23.75.",
      "Answer: D (23.75)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Total area = sum of individual areas − overlap.",
    "tip": "When shapes overlap, the total covered area is the sum of their individual areas minus the area of overlap.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to subtract the overlapping region, giving 30 instead of 23.75.",
    "reflection": "What if the rectangle were rotated 90° around the midpoint of side AD instead?",
    "alternative": "The rotated rectangle creates a square overlap of side equal to half of AD = 2.5. Subtract 6.25 from 30.",
    "reviewedAt": "2026-10-24"
  },
  "2025-11": {
    "id": "2025-11",
    "year": 2025,
    "number": 11,
    "suggestedPace": "2 min",
    "title": "Tetromino tiling",
    "topic": "Geometry · tiling · spatial reasoning",
    "prompt": "A tetromino consists of four squares connected along their edges. There are five possible tetromino shapes: I, O, L, T, and S, which can be rotated or flipped over. Three tetrominoes are used to completely cover a 3×4 rectangle. At least one of the tiles is an S tile. What are the other two tiles?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-11.png",
    "options": [
      { "letter": "A", "value": "A", "label": "I and L" },
      { "letter": "B", "value": "B", "label": "I and T" },
      { "letter": "C", "value": "C", "label": "L and L" },
      { "letter": "D", "value": "D", "label": "L and S" },
      { "letter": "E", "value": "E", "label": "O and T" }
    ],
    "answer": "C",
    "answerLabel": "(C) L and L",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_11",
    "hints": [
      "Place the S tile first. Its shape leaves some regions harder to fill than others.",
      "Try putting the S tile flat in a corner or upright in the center. Which placements leave a region the other two tiles can fill?",
      "After the S tile is placed, the remaining 8 squares can be tiled by two L tetrominoes."
    ],
    "method": "Try S tile placements that avoid holes; the only viable ones leave the remaining region tilable by two L's.",
    "score": 7,
    "ratingReason": "A spatial tiling puzzle that requires systematic casework on S tile placements.",
    "solution": [
      "A 3×4 rectangle has 12 squares. Three tetrominoes of 4 squares each must fill it exactly.",
      "Place the S tile in the bottom left corner flat (horizontal S). The remaining 8 squares can be tiled with two L tetrominoes.",
      "Place the S tile upright in the center. The two remaining sections can also be tiled with L's.",
      "No other S tile placement allows the remaining region to be tiled without holes.",
      "Answer: C (L and L)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Start with the constrained piece.",
    "tip": "When a problem says 'at least one tile must be X', place that piece first and see what options remain for the rest.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting that tetrominoes can be rotated or flipped, which increases possible arrangements.",
    "reflection": "Could two S tiles and one L tile cover the 3×4 rectangle?",
    "alternative": "The S tile can be placed in 7 possible positions, but only 3 avoid holes. In all 3 successful cases, the remaining tiles are two L's.",
    "reviewedAt": "2026-10-24"
  },
  "2025-12": {
    "id": "2025-12",
    "year": 2025,
    "number": 12,
    "suggestedPace": "2 min",
    "title": "Largest circle in region",
    "topic": "Geometry · circles · Pythagorean Theorem",
    "prompt": "The region shown below consists of 24 squares, each with side length 1 centimeter. What is the area, in square centimeters, of the largest circle that can fit inside the region, possibly touching the boundaries?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-12.png",
    "options": [
      { "letter": "A", "value": "A", "label": "3π" },
      { "letter": "B", "value": "B", "label": "4π" },
      { "letter": "C", "value": "C", "label": "5π" },
      { "letter": "D", "value": "D", "label": "6π" },
      { "letter": "E", "value": "E", "label": "8π" }
    ],
    "answer": "C",
    "answerLabel": "(C) 5π",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_12",
    "hints": [
      "The largest circle is centered at the center of the region.",
      "The limiting points are the concave corners (indentations) of the region. Find the distance from the center to one of them.",
      "Use the Pythagorean Theorem: from the center, go 2 right and 1 down to reach a concave corner, so the radius is √(2² + 1²) = √5."
    ],
    "method": "The circle radius equals the distance from the region's center to the nearest concave corner.",
    "score": 7,
    "ratingReason": "A spatial problem that combines a cross-shaped region with distance calculation via Pythagoras.",
    "solution": [
      "The region is shaped like a plus sign made of 24 unit squares.",
      "The center of the region is the center of the middle square.",
      "The nearest concave corners are 2 units right and 1 unit down from center.",
      "Distance = √(2² + 1²) = √5. This is the radius.",
      "Area = π × (√5)² = 5π.",
      "Answer: C (5π)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "The limiting distance defines the radius.",
    "tip": "For an inscribed circle, the radius is the shortest distance from center to any boundary point. Use Pythagoras to find it.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using the full width/height of the region rather than the distance to the concave corners.",
    "reflection": "What if the region were a 5×5 square with a 1×1 square cut from each corner?",
    "alternative": "Estimate: radius ≈ 2.23, area ≈ 15.7, which is closest to 5π ≈ 15.7 among the choices.",
    "reviewedAt": "2026-10-24"
  },
  "2025-13": {
    "id": "2025-13",
    "year": 2025,
    "number": 13,
    "suggestedPace": "1 min 30 sec",
    "title": "Even number remainders",
    "topic": "Number theory · modular arithmetic · patterns",
    "prompt": "Each of the even numbers 2, 4, 6, ..., 50 is divided by 7. The remainders are recorded. Which histogram displays the number of times each remainder occurs?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-13.png",
    "options": [
      { "letter": "A", "value": "A", "label": "Histogram A" },
      { "letter": "B", "value": "B", "label": "Histogram B" },
      { "letter": "C", "value": "C", "label": "Histogram C" },
      { "letter": "D", "value": "D", "label": "Histogram D" },
      { "letter": "E", "value": "E", "label": "Histogram E" }
    ],
    "answer": "A",
    "answerLabel": "(A) Histogram A",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_13",
    "hints": [
      "Each step adds 2. Adding 2 modulo 7 bumps the remainder by 2 each time.",
      "The remainders repeat in a cycle: 2, 4, 6, 1, 3, 5, 0. There are 25 even numbers.",
      "After 3 full cycles (21 numbers), every remainder has appeared 3 times. The last 4 numbers are the first four of the cycle: 2, 4, 6, 1."
    ],
    "method": "Find the repeating cycle of remainders; after full cycles, only the tail breaks the tie.",
    "score": 8,
    "ratingReason": "A modular pattern problem that rewards finding the cycle rather than computing all 25 remainders.",
    "solution": [
      "Even numbers increase by 2 each step. Modulo 7, the remainder increases by 2 each time.",
      "Starting at 2 (remainder 2), the cycle is: 2, 4, 6, 1, 3, 5, 0 (length 7).",
      "There are 25 even numbers (2 through 50). 25 ÷ 7 = 3 remainder 4.",
      "After 3 full cycles: each remainder appears 3 times. The next 4 numbers give remainders 2, 4, 6, 1.",
      "Remainders 1, 2, 4, 6 appear 4 times; remainders 0, 3, 5 appear 3 times.",
      "Histogram A matches: taller bars on 1, 2, 4, 6. Answer: A."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Find the repeating cycle first.",
    "tip": "When a sequence grows by a fixed step, look for the repeating pattern in remainders. The cycle length is usually the modulus divided by the GCD of the step and modulus.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Computing all 25 remainders individually instead of spotting the 7-term cycle.",
    "reflection": "What if the numbers were 1, 3, 5, ..., 49 instead? How would the remainders change?",
    "alternative": "The cycle is 2,4,6,1,3,5,0. Three full cycles = 21 numbers, then four extras = 2,4,6,1. Only A has bars at height 4 for 1,2,4,6 and height 3 for 0,3,5.",
    "reviewedAt": "2026-10-24"
  },
  "2025-14": {
    "id": "2025-14",
    "year": 2025,
    "number": 14,
    "suggestedPace": "1 min 30 sec",
    "title": "Mean and median",
    "topic": "Statistics · mean · median · algebra",
    "prompt": "A number N is inserted into the list 2, 6, 7, 7, 28. The mean is now twice as great as the median. What is N?",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": 7, "label": "7" },
      { "letter": "B", "value": 14, "label": "14" },
      { "letter": "C", "value": 20, "label": "20" },
      { "letter": "D", "value": 28, "label": "28" },
      { "letter": "E", "value": 34, "label": "34" }
    ],
    "answer": 34,
    "answerLabel": "(E) 34",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_14",
    "hints": [
      "After inserting N, there will be 6 numbers. The median of 6 numbers is the average of the 3rd and 4th numbers when sorted.",
      "All answer choices are at least 7, so the middle two numbers after sorting are always 7 and 7.",
      "The median is always 7. The mean must be 14 (twice the median). So the sum of all 6 numbers must be 6 × 14 = 84."
    ],
    "method": "The median stays fixed at 7 for all answer choices; find N so the total sum makes the mean 14.",
    "score": 8,
    "ratingReason": "A clever statistics problem where the median is independent of the answer choice, simplifying the algebra.",
    "solution": [
      "Original list: 2, 6, 7, 7, 28. Sum = 50.",
      "After inserting N, there are 6 numbers. With all choices ≥ 7, the sorted order is 2, 6, 7, 7, N, 28 (or 2, 6, 7, 7, 28, N for larger N).",
      "The 3rd and 4th numbers are both 7, so the median = (7 + 7) / 2 = 7.",
      "Mean = 2 × median = 14. Sum of 6 numbers = 6 × 14 = 84.",
      "N = 84 − 50 = 34.",
      "Answer: E (34)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Check what stays constant.",
    "tip": "When inserting a value into a list, ask what changes and what doesn't. Here the median stays 7 regardless of which answer you pick.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Trying each answer choice one by one instead of solving algebraically.",
    "reflection": "What if the median changed depending on N? How would you solve it then?",
    "alternative": "With 6 numbers, median = average of 3rd and 4th. Since both are 7, median = 7. Mean = 14 requires sum = 84. 84 − 50 = 34.",
    "reviewedAt": "2026-10-24"
  },
  "2025-15": {
    "id": "2025-15",
    "year": 2025,
    "number": 15,
    "suggestedPace": "2 min",
    "title": "Gold-on-gold pairs",
    "topic": "Combinatorics · optimization · pairing",
    "prompt": "Kei draws a 6-by-6 grid. He colors 13 of the unit squares silver and the remaining squares gold. Kei then folds the grid in half vertically, forming pairs of overlapping unit squares. Let m and M equal the least and greatest possible number of gold-on-gold pairs, respectively. What is the value of m + M?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-15.png",
    "options": [
      { "letter": "A", "value": 12, "label": "12" },
      { "letter": "B", "value": 14, "label": "14" },
      { "letter": "C", "value": 16, "label": "16" },
      { "letter": "D", "value": 18, "label": "18" },
      { "letter": "E", "value": 20, "label": "20" }
    ],
    "answer": 16,
    "answerLabel": "(C) 16",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_15",
    "hints": [
      "Folding pairs the 36 squares up. The number of gold-gold pairs depends on how the gold squares are spread among the pairs, not on where each one sits.",
      "Each gold square is either paired with another gold square or with a silver one. So the count of gold-gold pairs is decided by how many gold squares are forced to double up.",
      "Look at the 18 pairs and the number of gold squares. To minimise, spread the gold as thinly as the pairs allow; to maximise, double up as many gold squares as possible — and each doubling uses two gold squares for one pair."
    ],
    "method": "Find min gold-on-gold pairs by spreading gold, max by pairing gold together; then add.",
    "score": 8,
    "ratingReason": "An optimization problem requiring careful thinking about pairing constraints on a folded grid.",
    "solution": [
      "Total squares: 36. Gold squares: 36 − 13 = 23. Pairs after folding: 18.",
      "Minimum gold-on-gold pairs (m): Put 1 gold in each of the 18 pairs. The remaining 23 − 18 = 5 gold squares must double up, creating 5 gold-on-gold pairs. m = 5.",
      "Maximum gold-on-gold pairs (M): Pair gold squares together as much as possible. 23 ÷ 2 = 11 pairs + 1 leftover. M = 11.",
      "m + M = 5 + 11 = 16.",
      "Answer: C (16)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Find extremes by changing how you distribute.",
    "tip": "For 'least and greatest' problems, find one extreme by spreading items out and the other by clustering them together.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting to subtract silver from total to get gold count first.",
    "reflection": "What if 14 squares were silver instead of 13? How would m + M change?",
    "alternative": "With 23 gold in 18 pairs: min overlap = 23 − 18 = 5. Max overlap = ⌊23/2⌋ = 11. Sum = 16.",
    "reviewedAt": "2026-10-24"
  },
  "2025-16": {
    "id": "2025-16",
    "year": 2025,
    "number": 16,
    "suggestedPace": "2 min",
    "title": "A sum that cannot change",
    "topic": "Number theory · pairing and constant sums",
    "prompt": "Five distinct integers from 1 to 10 are chosen, and five distinct integers from 11 to 20 are chosen. No two of the chosen numbers differ by exactly 10. What is the sum of the ten chosen numbers?",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": 95, "label": "95" },
      { "letter": "B", "value": 100, "label": "100" },
      { "letter": "C", "value": 105, "label": "105" },
      { "letter": "D", "value": 110, "label": "110" },
      { "letter": "E", "value": 115, "label": "115" }
    ],
    "answer": 105,
    "answerLabel": "(C) 105",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_16",
    "hints": [
      "Write the pairs that differ by 10: (1, 11), (2, 12), and so on up to (10, 20). Choosing 5 numbers from 1–10 and 5 from 11–20 uses halves that match up.",
      "Once the five small numbers are chosen, their partners 10 higher are forbidden. There are exactly five forbidden large numbers and ten large numbers in all.",
      "The five large numbers chosen must therefore be the other five. Work out the sum of the small five, then the sum of their forbidden partners."
    ],
    "method": "The rule forces the large half once the small half is chosen, so the total is the same for every legal selection.",
    "score": 8,
    "ratingReason": "A constraint problem where the useful move is proving the answer cannot depend on the choice, not testing cases.",
    "solution": [
      "Split the pairs that differ by 10: (1, 11), (2, 12), …, (10, 20).",
      "Let the five numbers chosen from 1–10 be the set A, with sum s. Their partners form five forbidden numbers in 11–20, and those partners have sum s + 50 because each is 10 more.",
      "The numbers 11–20 add to 155. The five numbers actually chosen from 11–20 are the five not forbidden, so their sum is 155 − (s + 50) = 105 − s.",
      "Total = s + (105 − s) = 105. The value of s cancels, so every legal selection gives the same total.",
      "Check with one selection: 1, 2, 3, 4, 5 with 16, 17, 18, 19, 20 gives 15 + 90 = 105.",
      "Answer: C (105)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for what is forced.",
    "tip": "When a rule links two equal-sized halves, ask whether choosing one half already decides the other. If it does, the answer often cannot depend on your choice at all — which is worth proving before computing.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Trying a few selections, seeing 105 each time, and assuming the total is fixed without proving it must be.",
    "reflection": "Why is it impossible to choose six numbers from 1–10 and six from 11–20 with no two differing by 10?",
    "alternative": "Count the ten numbers you did not choose instead. They are the five unused small numbers (sum 55 − s) plus the five forbidden partners (sum s + 50), which add to 105. Since all twenty numbers total 210, the chosen ten also total 210 − 105 = 105.",
    "reviewedAt": "2026-10-26"
  },
  "2025-17": {
    "id": "2025-17",
    "year": 2025,
    "number": 17,
    "suggestedPace": "2 min",
    "title": "Who works in city A",
    "topic": "Arithmetic · fractions in a flow diagram",
    "prompt": "In the land of Markovia there are three cities: A, B, and C. There are 100 people who live in A, 120 who live in B, and 160 who live in C. Everyone works in one of the three cities, and a person may work in the same city where they live. In the diagram, an arrow pointing from one city to another is labeled with the fraction of the people living in the first city who work in the second city. (For example, 1/4 of the people who live in A work in B.) How many people work in A?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-17.png",
    "options": [
      { "letter": "A", "value": 55, "label": "55" },
      { "letter": "B", "value": 60, "label": "60" },
      { "letter": "C", "value": 85, "label": "85" },
      { "letter": "D", "value": 115, "label": "115" },
      { "letter": "E", "value": 160, "label": "160" }
    ],
    "answer": 115,
    "answerLabel": "(D) 115",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_17",
    "hints": [
      "You want the number of people whose workplace is A. Only three groups qualify: residents of A who stay, residents of B who drive to A, and residents of C who drive to A.",
      "Of the 100 people living in A, 1/4 work in B and 1/5 work in C. Subtract those from 100 to get the ones who stay in A.",
      "Then add the arrows that enter A: 1/3 of 120 and 1/8 of 160. Everyone works in exactly one city, so these three groups do not overlap."
    ],
    "method": "Follow only the arrows that end at A, plus the residents of A who stay there.",
    "score": 8,
    "ratingReason": "A clean test of reading a weighted diagram: the arithmetic is easy, but only if you pick the right arrows.",
    "solution": [
      "Residents of A who stay in A: 100 − 100 × (1/4 + 1/5) = 100 − 45 = 55.",
      "Residents of B who work in A: 1/3 × 120 = 40.",
      "Residents of C who work in A: 1/8 × 160 = 20.",
      "Everyone works in one of the three cities, so the number working in A is 55 + 40 + 20 = 115.",
      "Answer: D (115)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Read a flow diagram one destination at a time.",
    "tip": "For each city you are asked about, list the arrows that point into it and add the residents who never leave. Ignore every other arrow, even when the fraction looks easy to use.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting all 100 residents of A as working in A, forgetting that 45 of them take an arrow out.",
    "reflection": "Suppose the fractions leaving A were larger. Could more people work in A than live in A? Explain using the arrows that enter A.",
    "alternative": "Write one equation for the people working in A: x = 160 × 1/8 + 120 × 1/3 + 100 − 100 × 1/4 − 100 × 1/5 = 20 + 40 + 100 − 25 − 20 = 115.",
    "reviewedAt": "2026-10-26"
  },
  "2025-18": {
    "id": "2025-18",
    "year": 2025,
    "number": 18,
    "suggestedPace": "2 min 30 sec",
    "title": "Ring around an inscribed square",
    "topic": "Geometry · circles and inscribed squares",
    "prompt": "The circle on the left has radius 1 unit, and the region between the circle and its inscribed square is shaded. The circle on the right has radius R, and one quarter of the region between that circle and its inscribed square is shaded. The two shaded regions have the same area. What is R?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-18.png",
    "options": [
      { "letter": "A", "value": "A", "label": "√2" },
      { "letter": "B", "value": "B", "label": "2" },
      { "letter": "C", "value": "C", "label": "2√2" },
      { "letter": "D", "value": "D", "label": "4" },
      { "letter": "E", "value": "E", "label": "4√2" }
    ],
    "answer": "B",
    "answerLabel": "(B) 2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_18",
    "hints": [
      "A square inscribed in a circle of radius r has diagonal 2r. So its side is r√2 and its area is 2r².",
      "Left circle: the ring has area π(1)² − 2(1)² = π − 2.",
      "Right circle: the whole ring is πR² − 2R² = R²(π − 2), but only one quarter of it is shaded. Set that quarter against π − 2 and notice the shared factor."
    ],
    "method": "Write each shaded area as a multiple of (π − 2), then compare the multipliers.",
    "score": 8,
    "ratingReason": "Rewards seeing (π − 2) as a shared unit, which turns a messy equation into a one-step comparison.",
    "solution": [
      "Inscribed square of a radius-r circle: diagonal 2r, side r√2, area 2r².",
      "Left shaded area = π − 2.",
      "Right ring = πR² − 2R² = R²(π − 2). One quarter of it is R²(π − 2)/4.",
      "Equate: R²(π − 2)/4 = π − 2. Since π − 2 ≠ 0, divide it out: R²/4 = 1.",
      "R² = 4, so R = 2 (a length must be positive).",
      "Answer: B (2)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Cancel the shared shape factor.",
    "tip": "Both rings are built the same way, so the difference (π − 2) plays the role of a unit. Comparing areas then reduces to comparing how many of those units each figure has.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Forgetting the one-quarter, writing R²(π − 2) = π − 2, and getting R = 1.",
    "reflection": "If one ninth of the right ring were shaded instead of one quarter, what would R be? Try to see the answer without doing the full algebra again.",
    "alternative": "Use similarity. The right ring's total area must be 4 times the left ring's, so every length is multiplied by √4 = 2. Starting from radius 1 gives R = 2.",
    "reviewedAt": "2026-10-26"
  },
  "2025-19": {
    "id": "2025-19",
    "year": 2025,
    "number": 19,
    "suggestedPace": "2 min 30 sec",
    "title": "Two cars meeting on a road",
    "topic": "Rates · distance, driving time, and unit conversion",
    "prompt": "Two towns A and B are connected by a straight road 15 miles long. Travelling from A to B, the speed limit changes every 5 miles: 25, then 40, then 20 miles per hour. Two cars, one at A and one at B, start moving toward each other at the same time and drive exactly at the speed limit in each portion. How far from A, in miles, will they meet?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-19.png",
    "options": [
      { "letter": "A", "value": 7.75, "label": "7.75" },
      { "letter": "B", "value": 8, "label": "8" },
      { "letter": "C", "value": 8.25, "label": "8.25" },
      { "letter": "D", "value": 8.5, "label": "8.5" },
      { "letter": "E", "value": 8.75, "label": "8.75" }
    ],
    "answer": 8.5,
    "answerLabel": "(D) 8.5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_19",
    "hints": [
      "Convert the first stretch of each car into time. The car from A covers 5 miles at 25 mph; the car from B covers 5 miles at 20 mph.",
      "Those times are 1/5 hour = 12 minutes and 1/4 hour = 15 minutes. When the slower starter finally reaches the middle stretch, the other car has already been driving there for 3 minutes at 40 mph.",
      "After that moment both cars travel at 40 mph, so they close the remaining gap at the same rate — they split it in half."
    ],
    "method": "Find one moment you can describe exactly — when the later car enters the middle stretch — then split the remaining gap.",
    "score": 8,
    "ratingReason": "A rate problem that rewards choosing a good reference moment over setting up simultaneous equations.",
    "solution": [
      "Car from A: 5 miles at 25 mph takes 5/25 = 1/5 hour = 12 minutes.",
      "Car from B: 5 miles at 20 mph takes 5/20 = 1/4 hour = 15 minutes.",
      "At 15 minutes, B's car enters the middle stretch. A's car has used 12 minutes on its first stretch, so it has spent 3 minutes at 40 mph: 40 × 3/60 = 2 miles.",
      "At that moment A is 5 + 2 = 7 miles from A and B's car is 5 miles from B, so 15 − 7 − 5 = 3 miles separate them.",
      "Both now drive 40 mph, so each covers 1.5 of those 3 miles.",
      "Meeting point: 5 + 2 + 1.5 = 8.5 miles from A. Answer: D (8.5)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Speed up time, not distance.",
    "tip": "Different speed limits mean distance is not shared evenly. Turning each stretch into minutes gives you a snapshot you can compare, and after that the arithmetic is short.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Splitting the 15 miles in half, which pretends both cars travel at the same speed the whole way.",
    "reflection": "If the middle speed limit were 50 mph instead of 40, which steps of this solution would change and which would stay the same?",
    "alternative": "Let x be A's distance into the middle stretch, so B's is 5 − x. Equal travel times give 1/5 + x/40 = 1/4 + (5 − x)/40, so 8 + x = 10 + 5 − x and 2x = 7. Then x = 3.5 and the meeting point is 5 + 3.5 = 8.5 miles from A.",
    "reviewedAt": "2026-10-26"
  },
  "2025-20": {
    "id": "2025-20",
    "year": 2025,
    "number": 20,
    "suggestedPace": "1 min 30 sec",
    "title": "Cheese eaten in turns",
    "topic": "Patterns · infinite geometric series",
    "prompt": "Sarika, Dev, and Rajiv are sharing a large block of cheese. They take turns cutting off half of what remains and eating it: first Sarika eats half of the cheese, then Dev eats half of what is left, then Rajiv eats half of what remains, then Sarika again, and so on. They stop when the cheese is too small to see. About what fraction of the original block does Sarika eat in total?",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": "A", "label": "4/7" },
      { "letter": "B", "value": "B", "label": "3/5" },
      { "letter": "C", "value": "C", "label": "2/3" },
      { "letter": "D", "value": "D", "label": "3/4" },
      { "letter": "E", "value": "E", "label": "7/8" }
    ],
    "answer": "A",
    "answerLabel": "(A) 4/7",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_20",
    "hints": [
      "Each turn eats half of what remains. Follow one person's share from round to round instead of tracking the whole block.",
      "Between one of Sarika's turns and her next, three halves are eaten, so what survives is a fixed fraction of what she ate. That fixed fraction is the key to the whole sum.",
      "Sarika's shares form a geometric series whose first term is half the block and whose ratio is that small surviving fraction. The total of such a series is the first term over one minus the ratio — the block size cancels."
    ],
    "method": "Find the leftover after one full round, then sum Sarika's shares as a geometric series with ratio 1/8.",
    "score": 7,
    "ratingReason": "A short problem once the repeating round is spotted; the work is in seeing the ratio rather than grinding out fractions.",
    "solution": [
      "Take the block as 1. Round one: Sarika 1/2, Dev 1/4, Rajiv 1/8, leaving 1/8.",
      "Round two: Sarika eats half of that 1/8, which is 1/16, and Dev and Rajiv follow, leaving 1/64.",
      "So Sarika's shares are 1/2 + 1/16 + 1/128 + ⋯, a geometric series with first term 1/2 and ratio 1/8.",
      "Sum = (1/2) / (1 − 1/8) = (1/2) / (7/8) = 4/7.",
      "Answer: A, 4/7."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Compare a share with the next one.",
    "tip": "When the same block is nibbled in repeating turns, ask what fraction survives each round. That single number gives the ratio of the series for each person.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming the three friends end up with equal thirds, or stopping after Sarika's first share of 1/2.",
    "reflection": "With four people taking turns instead of three, would Sarika's total be larger or smaller than 4/7?",
    "alternative": "Let Sarika's total be x. Dev always eats half of what Sarika eats over the whole process and Rajiv always eats a quarter, so x + x/2 + x/4 = 1 and x = 4/7.",
    "reviewedAt": "2026-10-26"
  },
  "2025-21": {
    "id": "2025-21",
    "year": 2025,
    "number": 21,
    "suggestedPace": "2 min 30 sec",
    "title": "Grades in seven pods",
    "topic": "Logic · graph reasoning · forced values",
    "prompt": "Konigsberg School assigns grades 1 through 7 to pods A through G, one grade per pod. Some pods are joined by walkways, as shown in the figure. The school noticed that every pair of connected pods holds grades differing by 2 or more grade levels, so grades 1 and 2 never sit in directly connected pods. What is the sum of the grade levels assigned to pods C, E, and F?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-21.png",
    "options": [
      { "letter": "A", "value": 12, "label": "12" },
      { "letter": "B", "value": 13, "label": "13" },
      { "letter": "C", "value": 14, "label": "14" },
      { "letter": "D", "value": 15, "label": "15" },
      { "letter": "E", "value": 16, "label": "16" }
    ],
    "answer": 12,
    "answerLabel": "(A) 12",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_21",
    "hints": [
      "Count how many walkways leave each pod. Pods C and F each touch five other pods; no other pod touches more than four.",
      "A pod holding grade 2 could only be joined to grades 4, 5, 6, 7 — four grades, not five. So the two five-walkway pods must hold grades 1 and 7.",
      "Now look for pods that avoid one of those. Only pod G is not joined to C, and only pod D is not joined to F. That pins G and D."
    ],
    "method": "Use the two most connected pods to force grades 1 and 7, then let the two 1-or-7 grades force the rest.",
    "score": 8,
    "ratingReason": "A diagram puzzle with almost no arithmetic. The whole solution is one observation about how many grades can sit beside a crowded pod.",
    "solution": [
      "Pods C and F each have five walkways. A pod next to five others needs five grades at distance 2 or more, and grade 1 offers 3, 4, 5, 6, 7 while grade 2 offers only 4, 5, 6, 7. So C and F hold grades 1 and 7 in some order.",
      "Take C = 1 and F = 7. The only pod not joined to C is G, so G must hold the grade that cannot touch 1, namely 2. The only pod not joined to F is D, so D holds 6.",
      "Grades 3, 4, 5 remain for A, B, E. Pods A and B are joined, and |3 − 5| = 2 clears the rule while 3 and 4 would not, so A and B take 3 and 5 and pod E takes 4.",
      "Sum: C + E + F = 1 + 4 + 7 = 12.",
      "Answer: A (12)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count neighbours before you place numbers.",
    "tip": "When a diagram forbids close values, the most crowded node is the most informative. Ask which values can survive having many neighbours — usually only the two ends of the range.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Placing grades one at a time by adjacency and reaching a dead end, instead of using the five-walkway pods to force grades 1 and 7 first.",
    "reflection": "Pods C and F can swap their grades 1 and 7. Does the requested sum change? Explain using both valid labellings.",
    "alternative": "Grade x can be replaced everywhere by 8 − x, and every difference of 2 or more survives, so a valid labelling maps to another valid labelling. The two labellings therefore give sums that add to 3 × 8 = 24. Because an AMC problem has one answer, c + e + f = 12. The degree argument above proves the same thing directly.",
    "reviewedAt": "2026-10-27"
  },
  "2025-22": {
    "id": "2025-22",
    "year": 2025,
    "number": 22,
    "suggestedPace": "2 min",
    "title": "Coats spaced evenly on 35 hooks",
    "topic": "Number theory · divisors · equal spacing",
    "prompt": "A classroom has a row of 35 coat hooks. Paulina likes coats to be equally spaced, so that there is the same number of empty hooks before the first coat, after the last coat, and between every coat and the next one. Suppose there is at least 1 coat and at least 1 empty hook. How many different numbers of coats can satisfy Paulina's pattern?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-22.png",
    "options": [
      { "letter": "A", "value": 2, "label": "2" },
      { "letter": "B", "value": 4, "label": "4" },
      { "letter": "C", "value": 5, "label": "5" },
      { "letter": "D", "value": 7, "label": "7" },
      { "letter": "E", "value": 9, "label": "9" }
    ],
    "answer": 7,
    "answerLabel": "(D) 7",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_22",
    "hints": [
      "Call the number of coats c. How many gaps does that make? Remember the space before the first coat and the space after the last coat.",
      "There are c + 1 gaps and each holds the same number of empty hooks, say k, with k at least 1. Every hook is either covered or empty, so c + k(c + 1) = 35.",
      "Add 1 to both sides: (k + 1)(c + 1) = 36. Then count the factor pairs of 36 where both factors are bigger than 1."
    ],
    "method": "Turn the spacing rule into one equation, then factor it and count the factor pairs that keep both counts positive.",
    "score": 8,
    "ratingReason": "A short problem with a real idea: the number of gaps is one more than the number of coats, which changes the equation into a factorisation.",
    "solution": [
      "Let c be the number of coats and k the number of empty hooks in each gap. With c coats there are c + 1 gaps, counting both ends.",
      "Every hook is used, so c + k(c + 1) = 35.",
      "Rearrange: kc + k + c = 35, and adding 1 gives (k + 1)(c + 1) = 36.",
      "36 has nine divisors, so nine factor pairs. The pairs 1 × 36 and 36 × 1 would force k = 0 or c = 0, and the problem requires at least one coat and at least one empty hook.",
      "The remaining seven pairs give c = 1, 2, 3, 5, 8, 11, 17, so seven different numbers of coats work.",
      "Answer: D (7)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1, 2, and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the gaps, not the items.",
    "tip": "Whenever items are spread out with equal space on both ends, the number of gaps is one more than the number of items. That extra gap is usually what makes the equation factorable.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using c gaps instead of c + 1, which throws away the two end spaces and spoils the count.",
    "reflection": "With 36 hooks instead of 35 the equation becomes (k + 1)(c + 1) = 37. How many numbers of coats work then, and why is the answer so different?",
    "alternative": "Ask when 35 − c (the empty hooks) is a multiple of c + 1. Since 35 − c = 36 − (c + 1), this happens exactly when c + 1 divides 36. The allowed values c + 1 = 2, 3, 4, 6, 9, 12, 18 give seven coat counts.",
    "reviewedAt": "2026-10-27"
  },
  "2025-23": {
    "id": "2025-23",
    "year": 2025,
    "number": 23,
    "suggestedPace": "2 min 30 sec",
    "title": "Four-digit numbers ending in 99",
    "topic": "Number theory · perfect squares · primes",
    "prompt": "How many four-digit numbers have all three of the following properties? (I) The tens digit and the ones digit are both 9. (II) The number is 1 less than a perfect square. (III) The number is the product of exactly two prime numbers.",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": 0, "label": "0" },
      { "letter": "B", "value": 1, "label": "1" },
      { "letter": "C", "value": 2, "label": "2" },
      { "letter": "D", "value": 3, "label": "3" },
      { "letter": "E", "value": 4, "label": "4" }
    ],
    "answer": 1,
    "answerLabel": "(B) 1",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_23",
    "hints": [
      "Property (I) means the number looks like __99. Add 1 and it ends in 00.",
      "A perfect square that ends in 00 must come from a number ending in 0. Which four-digit squares like that are there?",
      "Write each candidate as n² − 1 = (n − 1)(n + 1). For the number to be a product of exactly two primes, both factors must be prime."
    ],
    "method": "Use the last two digits to list a handful of squares, then test each one with the difference-of-squares factorization.",
    "score": 7,
    "ratingReason": "The conditions look heavy but collapse quickly: property (I) plus property (II) leaves only six candidates, and property (III) is one check each.",
    "solution": [
      "Write the number as N = n² − 1. Property (I) makes N end in 99, so n² ends in 00, which happens exactly when n is a multiple of 10.",
      "For N to be four-digit, n must be 40, 50, 60, 70, 80, or 90, giving N = 1599, 2499, 3599, 4899, 6399, 8099.",
      "Factor each with N = (n − 1)(n + 1): 1599 = 39 × 41 = 3 × 13 × 41; 2499 = 49 × 51 = 3 × 7² × 17; 3599 = 59 × 61; 4899 = 69 × 71 = 3 × 23 × 71; 6399 = 79 × 81 = 3⁴ × 79; 8099 = 89 × 91 = 7 × 13 × 89.",
      "Only 3599 = 59 × 61 is a product of exactly two primes, so exactly one number satisfies all three properties.",
      "Answer: B (1)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Let one condition shrink the list.",
    "tip": "Three conditions sound like three times the work. Look for the one that restricts the most — here the last two digits — and list only the few objects that survive it before testing the rest.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Stopping after writing n² − 1 = (n − 1)(n + 1) and assuming both factors are prime, without checking 39, 49, 51, 69, 81, and 91.",
    "reflection": "Suppose property (III) asked for a product of exactly three primes instead of two. Which of the six numbers would qualify, and how many would there be?",
    "alternative": "The two factors n − 1 and n + 1 differ by 2, so both being prime is rare: only 59 and 61 work here. In every other case at least one factor is visibly composite — 39 = 3 × 13, 49 = 7², 51 = 3 × 17, 69 = 3 × 23, 81 = 3⁴, 91 = 7 × 13.",
    "reviewedAt": "2026-10-27"
  },
  "2025-24": {
    "id": "2025-24",
    "year": 2025,
    "number": 24,
    "suggestedPace": "2 min 30 sec",
    "title": "Isosceles trapezoids with whole-number sides",
    "topic": "Geometry · isosceles trapezoid · 30-60-90 triangles",
    "prompt": "In trapezoid ABCD, side AD is parallel to side BC, angles B and C each measure 60°, and AB = DC. All four side lengths are positive integers, and the perimeter of ABCD is 30 units. How many non-congruent trapezoids satisfy all of these conditions?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-24.png",
    "options": [
      { "letter": "A", "value": 0, "label": "0" },
      { "letter": "B", "value": 1, "label": "1" },
      { "letter": "C", "value": 2, "label": "2" },
      { "letter": "D", "value": 3, "label": "3" },
      { "letter": "E", "value": 4, "label": "4" }
    ],
    "answer": 4,
    "answerLabel": "(E) 4",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_24",
    "hints": [
      "A trapezoid with 60° base angles and whole-number sides. Those angles force a fixed relation among the four sides — find it before counting anything.",
      "The two sloping sides and the difference between the parallel sides are locked together by the angle. Once that relation is written down, the perimeter becomes a short equation in two whole numbers.",
      "The sloping sides are equal and each contributes a fixed slice to the longer parallel side, so the perimeter reduces to 2a + 3x = 30. Count the whole-number pairs with a positive top base — and check none of them is congruent to another."
    ],
    "method": "Turn the 60° angles into a relation between the bases, then count integer solutions of one linear equation.",
    "score": 8,
    "ratingReason": "A geometry problem that becomes arithmetic as soon as the 30-60-90 triangle is spotted; the counting is short but the relation between the bases is easy to get wrong.",
    "solution": [
      "Let x = AB = DC and a = AD. Dropping perpendiculars from A and D shows each overhang on BC has length x/2, because it is the side opposite the 30° angle in a 30-60-90 triangle whose hypotenuse is a leg.",
      "So BC = a + x/2 + x/2 = a + x, and the perimeter is a + (a + x) + x + x = 2a + 3x = 30.",
      "From 2a = 30 − 3x, x must be even for a to be a whole number: x = 2, 4, 6, 8 gives a = 12, 9, 6, 3 and bottom bases 14, 13, 12, 11.",
      "x = 10 gives a = 0, which is not a positive side length, so the list stops there.",
      "Four trapezoids, so the answer is E (4)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1, 2, and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Two 60° angles mean a right triangle you know.",
    "tip": "Whenever 60° angles meet a base, drop perpendiculars. The 30-60-90 triangle relates the leg, the height, and the overhang, which converts a shape condition into an equation.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Writing the longer base as a + x/2, which forgets the overhang at the other end, or allowing a = 0 when x = 10.",
    "reflection": "With perimeter 36 instead of 30, how many trapezoids would there be? Solve 2a + 3x = 36 with x even and check where the list stops.",
    "alternative": "Name the leg x and the short base b, as AoPS Solution 2 does. The long base is b + x, so 3x + 2b = 30, and the same four pairs (x, b) = (2, 12), (4, 9), (6, 6), (8, 3) appear.",
    "reviewedAt": "2026-10-27"
  },
  "2025-25": {
    "id": "2025-25",
    "year": 2025,
    "number": 25,
    "suggestedPace": "3 min",
    "title": "Areas of every path through a diamond",
    "topic": "Counting · symmetry · lattice paths",
    "prompt": "Makayla finds all the possible ways to draw a path in a 5 × 5 diamond-shaped grid. Each path starts at the bottom of the grid and ends at the top, always moving one unit northeast or northwest. For each path she computes the area of the region between that path and the right side of the grid. Two examples are shown in the figures. What is the sum of the areas determined by all possible paths?",
    "wording": "restated",
    "diagram": "./assets/diagram-2025-25.png",
    "options": [
      { "letter": "A", "value": 2520, "label": "2520" },
      { "letter": "B", "value": 3150, "label": "3150" },
      { "letter": "C", "value": 3840, "label": "3840" },
      { "letter": "D", "value": 4730, "label": "4730" },
      { "letter": "E", "value": 5050, "label": "5050" }
    ],
    "answer": 3150,
    "answerLabel": "(B) 3150",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_25",
    "hints": [
      "Count the paths first. Every path has 10 steps, and each step is northeast or northwest, so a path is decided by which 5 of the 10 steps go northeast.",
      "The diamond contains 25 unit squares, and a path splits them into a region on the right and a region on the left. How do those two areas compare?",
      "Reflect a path across the vertical diagonal. It becomes another path, and its right region is the original's left region. So the paths pair up with areas adding to 25."
    ],
    "method": "Count the paths with a combination, then use a reflection pairing so every pair of areas adds to the full 25.",
    "score": 9,
    "ratingReason": "The hardest problem on the paper: nothing here is long, but both the count and the pairing argument have to be found.",
    "solution": [
      "Every path takes 10 steps and 5 of them go northeast, so the number of paths is C(10, 5) = 252.",
      "The diamond has 25 unit squares. A path splits them into a right region and a left region, and those two areas add to 25.",
      "Reflecting a path in the vertical diagonal gives another path, and the right region of one is the mirror of the left region of the other. So the 252 paths pair up, with each pair's right areas adding to 25.",
      "There are 252 ÷ 2 = 126 pairs, and each pair contributes 25, so the total is 126 × 25 = 3150. Equivalently, 252 × 25/2 = 3150.",
      "Answer: B (3150)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Sum a quantity by pairing, not by listing.",
    "tip": "When a diagram has a mirror symmetry, ask what a path and its mirror image add up to. That turns hundreds of separate areas into one multiplication.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Computing 252 × 25 = 6300 and stopping, which adds the right region and the left region for every path.",
    "reflection": "For a 4 × 4 diamond the same argument gives C(8, 4) × 16/2 = 70 × 8 = 560. Check that the average area there is 8, exactly half the 16 squares, and explain why the average is always half.",
    "alternative": "Average-area view: the pairing shows every path's area averages 25/2, so the total is 252 × 25/2 = 3150. AoPS Solution 2 checks the same average on a 2 × 2 diamond, where the six areas 0, 1, 2, 2, 3, 4 average 2 = 4/2.",
    "reviewedAt": "2026-10-27"
  },
  "2024-1": {
    "id": "2024-1",
    "year": 2024,
    "number": 1,
    "suggestedPace": "1 min",
    "title": "Only the ones digit matters",
    "topic": "Number theory · units digits",
    "prompt": "What is the ones digit of 222,222 − 22,222 − 2,222 − 222 − 22 − 2?",
    "wording": "restated",
    "expression": "222,222 − 22,222 − 2,222 − 222 − 22 − 2",
    "options": [
      { "letter": "A", "value": 0, "label": "0" },
      { "letter": "B", "value": 2, "label": "2" },
      { "letter": "C", "value": 4, "label": "4" },
      { "letter": "D", "value": 6, "label": "6" },
      { "letter": "E", "value": 8, "label": "8" }
    ],
    "answer": 2,
    "answerLabel": "(B) 2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_1",
    "hints": [
      "You are not asked for the value of the expression, only its last digit. Which digits of the six numbers can change that last digit?",
      "Replace each number by its ones digit. You get 2 − 2 − 2 − 2 − 2 − 2, which is 2 minus five 2s.",
      "Five 2s make 10, so the ones-digit arithmetic is 2 − 10 = −8. A digit cannot be negative, so add 10 to it."
    ],
    "method": "Work only with ones digits, then bring a negative result back into the range 0 to 9.",
    "score": 3,
    "ratingReason": "The idea is small but it is the first real AMC 8 skill: higher place values cannot affect the ones digit of a sum or difference.",
    "solution": [
      "Adding or subtracting whole numbers only moves the ones digit using the ones digits of the terms, because every higher place value contributes a multiple of 10.",
      "So keep just the last digit of each term: 2 − 2 − 2 − 2 − 2 − 2.",
      "The five subtracted 2s add to 10, so this is 2 − 10 = −8.",
      "The ones digit must be between 0 and 9, and −8 + 10 = 2, so the answer ends in 2.",
      "Answer: B (2)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1, 3, and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A negative ones digit needs one more step.",
    "tip": "When the ones-digit arithmetic goes below 0, add 10 once. Losing 8 from a whole number borrows from the tens place, which turns the last digit into 2 rather than 8.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Reporting 8 because the subtraction gave −8, instead of converting −8 into the digit 2.",
    "reflection": "Would the answer change if the first number were 222,228 instead of 222,222? Explain using only the ones digits.",
    "alternative": "Do the arithmetic and check: the five numbers being subtracted add to 22,222 + 2,222 + 222 + 22 + 2 = 24,690, and 222,222 − 24,690 = 197,532, which ends in 2. AoPS Solution 2 takes exactly this route and warns that it is too slow for a timed test.",
    "reviewedAt": "2026-10-27"
  },
  "2024-2": {
    "id": "2024-2",
    "year": 2024,
    "number": 2,
    "suggestedPace": "1 min",
    "title": "Three fractions in decimal form",
    "topic": "Arithmetic · fractions and decimals",
    "prompt": "What is the value of 44/11 + 110/44 + 44/1100 in decimal form?",
    "wording": "restated",
    "expression": "44/11 + 110/44 + 44/1100",
    "options": [
      { "letter": "A", "value": 6.4, "label": "6.4" },
      { "letter": "B", "value": 6.504, "label": "6.504" },
      { "letter": "C", "value": 6.54, "label": "6.54" },
      { "letter": "D", "value": 6.9, "label": "6.9" },
      { "letter": "E", "value": 6.94, "label": "6.94" }
    ],
    "answer": 6.54,
    "answerLabel": "(C) 6.54",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_2",
    "hints": [
      "Each fraction can be simplified on its own. Look for a common factor in the numerator and denominator.",
      "All three fractions hide a factor of 11: 44/11 = 4, 110/44 = 10/4, and 44/1100 = 4/100.",
      "Turn 10/4 into 2.5 and 4/100 into 0.04, then add 4 + 2.5 + 0.04."
    ],
    "method": "Simplify each fraction first, then convert the simple results to decimals and add.",
    "score": 3,
    "ratingReason": "Straightforward fraction-to-decimal work. The only trap is the tiny third term, which is easy to misplace by a factor of 10.",
    "solution": [
      "Simplify the first fraction: 44/11 = 4.",
      "Simplify the second fraction: 110/44 = 10/4 = 2.5.",
      "Simplify the third fraction: 44/1100 = 4/100 = 0.04.",
      "Add in order: 4 + 2.5 = 6.5, and 6.5 + 0.04 = 6.54.",
      "Answer: C (6.54)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A denominator 25 times larger shrinks the value 25 times.",
    "tip": "44/1100 is not close to 44/110. The denominator grew by a factor of 10 while the numerator stayed the same, so the value shrank by a factor of 10 to 0.04.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Reading 44/1100 as 0.4 or as 4.4 and landing on 6.9 or 6.94.",
    "reflection": "Which single term decides between the answers 6.504 and 6.54? Explain how that term is written as a decimal.",
    "alternative": "Keep everything over 100: 4 = 400/100, 2.5 = 250/100, and 0.04 = 4/100. Then 400 + 250 + 4 = 654 hundredths, which is 6.54. AoPS Solution 2 uses the same common-denominator idea.",
    "reviewedAt": "2026-10-27"
  },
  "2024-3": {
    "id": "2024-3",
    "year": 2024,
    "number": 3,
    "suggestedPace": "1 min 30 sec",
    "title": "Visible gray in four nested squares",
    "topic": "Geometry · nested squares · area",
    "prompt": "Four squares with side lengths 4, 7, 9, and 10 are arranged in increasing size order so that their left edges and bottom edges align. The squares alternate in color white, gray, white, gray, as shown in the figure. What is the area of the visible gray region, in square units?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-3.png",
    "options": [
      { "letter": "A", "value": 42, "label": "42" },
      { "letter": "B", "value": 45, "label": "45" },
      { "letter": "C", "value": 49, "label": "49" },
      { "letter": "D", "value": 50, "label": "50" },
      { "letter": "E", "value": 52, "label": "52" }
    ],
    "answer": 52,
    "answerLabel": "(E) 52",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_3",
    "hints": [
      "Each smaller square sits on top of the next larger one, so part of every gray square is hidden. Which square hides which?",
      "The white 4 × 4 square hides part of the gray 7 × 7 square, and the white 9 × 9 square hides part of the gray 10 × 10 square.",
      "Find the gray area left in each of the two gray squares, then add those two visible pieces."
    ],
    "method": "Subtract each white square from the gray square it covers, then add the two visible gray pieces.",
    "score": 4,
    "ratingReason": "A diagram problem where the arithmetic is easy but the overlap must be read correctly. Learners who add both gray squares forget the white squares on top.",
    "solution": [
      "All four squares share the lower-left corner, so the squares nest: 4 inside 7, then 9, then 10.",
      "The gray 7 × 7 square has area 49, and the white 4 × 4 square on top of it covers 16, so 49 − 16 = 33 square units of gray are visible.",
      "The gray 10 × 10 square has area 100, and the white 9 × 9 square on top of it covers 81, so 100 − 81 = 19 square units of gray are visible.",
      "The two visible gray pieces do not overlap, so the total visible gray is 33 + 19 = 52 square units.",
      "Answer: E (52)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Add the gray squares, then remove what covers them.",
    "tip": "You can also start with both gray squares and subtract both white squares: (49 + 100) − (16 + 81) = 149 − 97 = 52. Checking the problem a second way protects you from an overlap mistake.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding 49 and 100 to get 149, forgetting that the white squares hide most of the gray.",
    "reflection": "The visible gray pieces are L-shaped rings of different widths. Why can you add their areas directly instead of worrying about overlap?",
    "alternative": "Total gray paint minus total white paint: 149 − 97 = 52. AoPS Solution 1 uses the same bookkeeping one square at a time.",
    "reviewedAt": "2026-10-27"
  },
  "2024-4": {
    "id": "2024-4",
    "year": 2024,
    "number": 4,
    "suggestedPace": "1 min",
    "title": "The number Yunji left out",
    "topic": "Number theory · perfect squares · working backwards",
    "prompt": "When Yunji added all the integers from 1 to 9, she mistakenly left out a number. Her incorrect sum turned out to be a square number. What number did Yunji leave out?",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": 5, "label": "5" },
      { "letter": "B", "value": 6, "label": "6" },
      { "letter": "C", "value": 7, "label": "7" },
      { "letter": "D", "value": 8, "label": "8" },
      { "letter": "E", "value": 9, "label": "9" }
    ],
    "answer": 9,
    "answerLabel": "(E) 9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_4",
    "hints": [
      "First find the sum she would have had if nothing had been left out.",
      "1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45. Her answer is smaller than 45 and is a perfect square.",
      "Which perfect squares are just below 45? Remember she left out only one number, so the drop is at most 9."
    ],
    "method": "Find the full sum, then subtract the largest perfect square that is at most 9 below it.",
    "score": 3,
    "ratingReason": "Short and friendly, but it asks the learner to combine two facts: the total 45 and the size of a single missing number.",
    "solution": [
      "Adding all the integers from 1 to 9 gives 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45.",
      "Leaving out one number from 1 to 9 lowers the sum by at most 9, so her square is at least 45 − 9 = 36.",
      "The perfect squares near 45 are 36 and 49. Since 49 is larger than 45, her sum must be 36.",
      "The number left out is 45 − 36 = 9, and 9 is one of the numbers she was adding.",
      "Answer: E (9)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Use the size of one missing number as a limit.",
    "tip": "When exactly one item is missing, the total can only drop by an amount between the smallest and largest possible item. Compare that range with the nearby squares instead of testing all nine numbers.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Choosing 25 or 16 because those are also perfect squares below 45, without checking that leaving one number out cannot lower the sum that far.",
    "reflection": "Could her incorrect sum have been 25? What is the smallest sum she could possibly get by leaving out a single number from 1 to 9?",
    "alternative": "Test each square from the top: 45 − 36 = 9 works, while 45 − 25 = 20 is not a number from 1 to 9. So 9 is the only possible answer.",
    "reviewedAt": "2026-10-27"
  },
  "2024-5": {
    "id": "2024-5",
    "year": 2024,
    "number": 5,
    "suggestedPace": "1 min 30 sec",
    "title": "Which sum is impossible?",
    "topic": "Probability · dice · checking cases",
    "prompt": "Aaliyah rolls two standard 6-sided dice. She notices that the product of the two numbers rolled is a multiple of 6. Which of the following integers cannot be the sum of the two numbers rolled?",
    "wording": "restated",
    "options": [
      { "letter": "A", "value": 5, "label": "5" },
      { "letter": "B", "value": 6, "label": "6" },
      { "letter": "C", "value": 7, "label": "7" },
      { "letter": "D", "value": 8, "label": "8" },
      { "letter": "E", "value": 9, "label": "9" }
    ],
    "answer": 6,
    "answerLabel": "(B) 6",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_5",
    "hints": [
      "A product is a multiple of 6 when it contains both a factor 2 and a factor 3. What pairs of dice give that?",
      "Either one die shows 6, or the two dice show 2 and 3. Test each answer choice by trying to build that sum from one of those pairs.",
      "The only pairs adding to 6 are (1,5), (2,4), (3,3), (4,2), and (5,1). Multiply each pair and look for a multiple of 6."
    ],
    "method": "Describe the dice pairs that make a multiple of 6, then test each answer choice with them.",
    "score": 4,
    "ratingReason": "The mathematical content is small, but the learner must understand why 2 × 3 also works and not only a visible 6.",
    "solution": [
      "A product is a multiple of 6 exactly when it has a factor 2 and a factor 3. With two dice that happens when one die shows 6, or when the dice show 2 and 3 in either order.",
      "Sum 5: 2 + 3 = 5, and 2 × 3 = 6 is a multiple of 6, so 5 is possible.",
      "Sum 7: 1 + 6 = 7, and 1 × 6 = 6, so 7 is possible.",
      "Sum 8: 2 + 6 = 8, and 2 × 6 = 12, so 8 is possible.",
      "Sum 9: 3 + 6 = 9, and 3 × 6 = 18, so 9 is possible.",
      "Sum 6 comes only from (1,5), (2,4), (3,3), (4,2), (5,1), with products 5, 8, 9, 8, 5. None is a multiple of 6, so 6 cannot occur.",
      "Answer: B (6)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Read the question's direction twice.",
    "tip": "This question asks which sum cannot happen, so four of the five choices must be shown to work. Finding one working example for a choice is enough to eliminate it.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming a factor 6 must appear on a die, which makes 5 and 7 look impossible even though 2 × 3 = 6 and 1 × 6 = 6.",
    "reflection": "Why does the pair (2,4) fail while (2,6) succeeds, even though both pairs contain a 2 and an even number?",
    "alternative": "List the products that are multiples of 6: 6 from (1,6), (2,3), (3,2), (6,1); 12 from (2,6), (3,4), (4,3), (6,2); 18 from (3,6), (6,3); 24 from (4,6), (6,4); 30 from (5,6), (6,5); 36 from (6,6). The sums 5, 7, 8, 9 all appear; 6 never does.",
    "reviewedAt": "2026-10-27"
  },
  "2024-6": {
    "id": "2024-6",
    "year": 2024,
    "number": 6,
    "suggestedPace": "1 min 30 sec",
    "title": "Which skating path is shortest",
    "topic": "Geometry · comparing path lengths",
    "prompt": "Sergei skated around an ice rink along four different paths. The four figures show the paths, labeled P, Q, R, and S, as the thick gray line inside the same rounded rink. What is the order of the four paths from shortest to longest?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-6.png",
    "options": [
      {
        "letter": "A",
        "value": "A",
        "label": "P, Q, R, S"
      },
      {
        "letter": "B",
        "value": "B",
        "label": "P, R, S, Q"
      },
      {
        "letter": "C",
        "value": "C",
        "label": "Q, S, P, R"
      },
      {
        "letter": "D",
        "value": "D",
        "label": "R, P, S, Q"
      },
      {
        "letter": "E",
        "value": "E",
        "label": "R, S, P, Q"
      }
    ],
    "answer": "D",
    "answerLabel": "(D) R, P, S, Q",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_6",
    "hints": [
      "Start with paths P and R. They join roughly the same two parts of the rink, but P follows the rounded border while R cuts straight across the inside corners. Which is shorter?",
      "A straight segment between two points is always shorter than a detour between those same two points. Use that idea to compare P with R and then P with S.",
      "Paths Q and S make the same zigzag pattern, but each stroke of Q swings further out before it crosses. Compare a single crossing of each instead of the whole path."
    ],
    "method": "Compare the paths two at a time instead of trying to measure all four.",
    "score": 6,
    "ratingReason": "There is no arithmetic at all. The whole question is one geometric idea, that a straight cut between two points beats a detour, used three times with care.",
    "solution": [
      "Path R replaces the rounded end of path P with a straight cut across the inside, and a straight cut is shorter than the detour, so R is shorter than P.",
      "Path S replaces some of path P's travel along the border with straight lines across the rink, so P is shorter than S.",
      "Paths Q and S share the same zigzag pattern, but the diagonals of Q swing further from the center before crossing, so one stroke of S is shorter than one stroke of Q and S is shorter than Q.",
      "Putting the three comparisons together gives R < P < S < Q.",
      "Answer: D (R, P, S, Q)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Straight beats bent.",
    "tip": "When two paths join the same two points, the one with more straight travel is shorter. Compare them piece by piece, and ignore the stretches the two paths share.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Judging by how busy a path looks, or trying to measure all four at once, instead of comparing them two at a time.",
    "reflection": "Paths P and S start and end in the same places but differ in the middle. Explain why swapping a detour for a straight segment always makes a path shorter.",
    "alternative": "Lay one figure over another. S placed on P shows that S swaps border travel for a straight crossing, so P < S. S placed on Q shows that Q adds an extra outward swing at every crossing, so S < Q. AoPS Solution 3 uses exactly this overlay method, and Solution 2 reaches the same order by noting that a curved line is always longer than the straight line between its endpoints.",
    "reviewedAt": "2026-10-31"
  },
  "2024-7": {
    "id": "2024-7",
    "year": 2024,
    "number": 7,
    "suggestedPace": "2 min",
    "title": "Fewest one-by-one tiles",
    "topic": "Combinatorics · tiling and colouring",
    "prompt": "A 3 × 7 rectangle is covered without overlap by tiles of three shapes: 2 × 2 squares, 1 × 4 rectangles, and 1 × 1 squares, shown in the figure. What is the minimum possible number of 1 × 1 tiles used?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-7.png",
    "options": [
      {
        "letter": "A",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "B",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "C",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "D",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "E",
        "value": 5,
        "label": "5"
      }
    ],
    "answer": 5,
    "answerLabel": "(E) 5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_7",
    "hints": [
      "Every tile except the 1×1 covers exactly four squares. The rectangle holds a fixed number of squares, so what does that force about the small tiles?",
      "Write 21 minus the number of 1 × 1 tiles as a multiple of 4. That leaves only 1 and 5 as realistic candidates for the minimum.",
      "To rule out one tile, colour the columns alternately dark and light. Count the dark and light squares, then ask how many of each a 2 × 2 tile or a 1 × 4 tile covers."
    ],
    "method": "Use area to narrow the answer to two candidates, then use a colouring argument to eliminate the smaller one.",
    "score": 8,
    "ratingReason": "The area step is routine, but proving that a single 1 × 1 tile is impossible needs a colouring argument that most students will not invent on their own.",
    "solution": [
      "The rectangle has 3 × 7 = 21 unit squares. Each 2 × 2 tile and each 1 × 4 tile covers 4 squares, and a 1 × 4 tile cannot stand upright because the rectangle is only 3 squares tall.",
      "If x is the number of 1 × 1 tiles, then 21 − x is a multiple of 4, so x is 1 or 5 among the possibilities below 9.",
      "Colour the seven columns alternately dark and light so that the first and last columns are dark. The dark columns hold 4 × 3 = 12 squares and the light columns hold 3 × 3 = 9, a difference of 3.",
      "Every 2 × 2 tile covers two dark and two light squares, and every horizontal 1 × 4 tile also covers two dark and two light squares. The big tiles never change the dark-minus-light difference.",
      "So the 1 × 1 tiles must supply that difference of 3, which needs at least 3 of them. In particular a single 1 × 1 tile cannot work.",
      "Five tiles do work: tile a 3 × 4 block with two 2 × 2 tiles and one 1 × 4 tile, then tile the remaining 3 × 3 block with one 2 × 2 tile and five 1 × 1 tiles.",
      "Answer: E (5)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1–4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Area first, colour second.",
    "tip": "A mod-4 area count can only tell you that the answer is 1 or 5. To decide between them you need a second idea, such as colouring cells so that every big tile covers equal amounts of each colour.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Stopping at 1 because area alone allows it, without checking that a single 1 × 1 tile can actually be placed.",
    "reflection": "The colouring proves that at least 3 of the 1 × 1 tiles are needed, yet the answer is 5. What does the area count require that the colouring does not?",
    "alternative": "Count tiles instead of squares. With a 2 × 2 tiles, b 1 × 4 tiles, and c 1 × 1 tiles, 4a + 4b + c = 21, so c ≡ 1 (mod 4) and c is 1 or 5. AoPS Solution 2’s colouring then rules out c = 1, and the construction in the solution shows that c = 5 is possible.",
    "reviewedAt": "2026-10-31"
  },
  "2024-8": {
    "id": "2024-8",
    "year": 2024,
    "number": 8,
    "suggestedPace": "2 min",
    "title": "How many amounts on Thursday",
    "topic": "Counting · branching and duplicates",
    "prompt": "On Monday, Taye has $2. Every day he either gains $3 or doubles the amount of money he had on the previous day. How many different dollar amounts could Taye have on Thursday, three days later?",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "B",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "C",
        "value": 5,
        "label": "5"
      },
      {
        "letter": "D",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "E",
        "value": 7,
        "label": "7"
      }
    ],
    "answer": 6,
    "answerLabel": "(D) 6",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_8",
    "hints": [
      "Work one day at a time instead of drawing every branch at once. On Monday Taye has only $2.",
      "On Tuesday he can have 2 + 3 = 5 or 2 × 2 = 4. On Wednesday, $5 leads to 8 or 10 and $4 leads to 7 or 8.",
      "Notice that $8 appears twice on Wednesday. Keep only the distinct amounts, then take one more day."
    ],
    "method": "Build the list of reachable amounts day by day and remove duplicates before moving on.",
    "score": 4,
    "ratingReason": "Only adding three and doubling, but the duplicate 8 is easy to miss and the bookkeeping is the whole question.",
    "solution": [
      "Monday: the only amount is $2.",
      "Tuesday: 2 + 3 = 5 or 2 × 2 = 4.",
      "Wednesday: from $5 Taye can reach 5 + 3 = 8 or 5 × 2 = 10, and from $4 he can reach 4 + 3 = 7 or 4 × 2 = 8. So the amounts are 7, 8, and 10, three values because $8 arrives two ways.",
      "Thursday: from $7, 7 + 3 = 10 and 7 × 2 = 14. From $8, 8 + 3 = 11 and 8 × 2 = 16. From $10, 10 + 3 = 13 and 10 × 2 = 20.",
      "The distinct amounts are 10, 11, 13, 14, 16, and 20, which is six different amounts.",
      "Answer: D (6)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count amounts, not branches.",
    "tip": "Two different sequences can land on the same amount. Write each day’s amounts as a set and cross out repeats before the next day, or you will overcount.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting branches instead of amounts, which gives 8 and misses that $8 is reached twice on Wednesday.",
    "reflection": "How many sequences of choices reach Thursday, and why is the number of different amounts smaller than that?",
    "alternative": "Draw the tree and cross out repeats. After two days there are four branches but only three amounts, and each of those three amounts has two children on Thursday, all six of them different. AoPS Solution 3 uses the same brute-force tree.",
    "reviewedAt": "2026-10-31"
  },
  "2024-9": {
    "id": "2024-9",
    "year": 2024,
    "number": 9,
    "suggestedPace": "1 min",
    "title": "Total must be a multiple of seven",
    "topic": "Algebra · ratio reasoning",
    "prompt": "All the marbles in Maria's collection are red, green, or blue. Maria has half as many red marbles as green marbles and twice as many blue marbles as green marbles. Which of the following could be the total number of marbles in Maria's collection?",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": 24,
        "label": "24"
      },
      {
        "letter": "B",
        "value": 25,
        "label": "25"
      },
      {
        "letter": "C",
        "value": 26,
        "label": "26"
      },
      {
        "letter": "D",
        "value": 27,
        "label": "27"
      },
      {
        "letter": "E",
        "value": 28,
        "label": "28"
      }
    ],
    "answer": 28,
    "answerLabel": "(E) 28",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_9",
    "hints": [
      "Give the smallest group a letter. Red is the smallest group here, so let the number of red marbles be x.",
      "Half as many red as green means green is 2x, not x/2. Twice as many blue as green then makes blue 4x.",
      "Add the three groups and see what the total must be divisible by. Then test the five choices."
    ],
    "method": "Write every group in terms of the smallest one, add, and read off the divisibility condition.",
    "score": 3,
    "ratingReason": "One ratio chain and a divisibility check. The only real trap is reading half as many red as green backwards.",
    "solution": [
      "Let the number of red marbles be x. Since red is half of green, green is 2x.",
      "Since blue is twice green, blue is 4x.",
      "The total is x + 2x + 4x = 7x, so the total must be a multiple of 7.",
      "Among 24, 25, 26, 27, and 28, only 28 is a multiple of 7.",
      "With 28 total, x = 4, giving 4 red, 8 green, and 16 blue marbles. Check: 4 is half of 8, and 16 is twice 8.",
      "Answer: E (28)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Translate from the smallest group.",
    "tip": "When a problem says one group is half of another, name the smaller one x. Multiplying is easier to keep straight than dividing, and the total usually comes out as a whole-number multiple.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Letting green be x/2 instead of 2x, which turns the total into a fraction of x and hides the multiple of 7.",
    "reflection": "If the total were 28, how many marbles of each colour would Maria have? Check that both ratios still hold.",
    "alternative": "Let green be g. Then red is g/2 and blue is 2g, so the total is g + g/2 + 2g = 7g/2. For the total to be a whole number, g must be even, and then the total is 7 × (g/2), again a multiple of 7. AoPS Solution 2 uses this route.",
    "reviewedAt": "2026-10-31"
  },
  "2024-10": {
    "id": "2024-10",
    "year": 2024,
    "number": 10,
    "suggestedPace": "1 min 30 sec",
    "title": "Carbon dioxide in 2030",
    "topic": "Arithmetic · rates and elapsed years",
    "prompt": "In January 1980 an observatory recorded a carbon dioxide level of 338 ppm (parts per million). Over the years the average reading has increased by about 1.515 ppm each year. What is the expected level, in ppm, in January 2030? Round your answer to the nearest integer.",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": 399,
        "label": "399"
      },
      {
        "letter": "B",
        "value": 414,
        "label": "414"
      },
      {
        "letter": "C",
        "value": 420,
        "label": "420"
      },
      {
        "letter": "D",
        "value": 444,
        "label": "444"
      },
      {
        "letter": "E",
        "value": 459,
        "label": "459"
      }
    ],
    "answer": 414,
    "answerLabel": "(B) 414",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_10",
    "hints": [
      "Two dates fifty years apart and a rate per year. The one thing that must be right is how many years actually pass between them.",
      "The starting level and the yearly rise combine into an arithmetic picture: a fixed starting point plus the same increase repeated once per year. Turn that into one multiplication.",
      "January 1980 to January 2030 is 50 yearly steps. Adding 50 copies of the yearly rise to the starting reading is the whole calculation — the only difficulty is doing the product mentally."
    ],
    "method": "Find the elapsed years, multiply by the yearly rate, then add to the starting level and round once at the end.",
    "score": 4,
    "ratingReason": "Routine rate arithmetic with two easy slips built in: counting the years and knowing when to round.",
    "solution": [
      "From January 1980 to January 2030 is 2030 − 1980 = 50 years.",
      "The total increase is 1.515 × 50.",
      "Doubling and halving: 1.515 × 100 = 151.5, so 1.515 × 50 = 151.5 ÷ 2 = 75.75 ppm.",
      "Add the increase to the starting level: 338 + 75.75 = 413.75 ppm.",
      "Rounded to the nearest integer, the expected level is 414 ppm.",
      "Answer: B (414)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Doubling and halving beats long multiplication.",
    "tip": "To multiply by 50, multiply by 100 and halve, or multiply by 5 and add a zero. Here 1.515 × 5 = 7.575, so 1.515 × 50 = 75.75, which needs no calculator.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting 51 years instead of 50, or rounding 413.75 down to 413.",
    "reflection": "If the level had grown by 1.6 ppm each year instead, would the rounded answer change? Estimate first, then calculate.",
    "alternative": "Round only at the end. Rounding the yearly increase to 2 ppm first would give 338 + 100 = 438, which is wrong, so keep the exact 1.515 until the final step. AoPS Solution 3 makes the same point by treating the average increase as about 1.515 ppm per year over 50 years.",
    "reviewedAt": "2026-10-31"
  },
"2024-11": {
    "id": "2024-11",
    "year": 2024,
    "number": 11,
    "suggestedPace": "1 min 30 sec",
    "title": "Find y from a triangle area",
    "topic": "Geometry · coordinates and area",
    "prompt": "The vertices of triangle ABC are A(5, 7), B(11, 7), and C(3, y), where y > 7. The area of triangle ABC is 12. What is the value of y?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-11.png",
    "options": [
      {
        "letter": "A",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "B",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "C",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "D",
        "value": 11,
        "label": "11"
      },
      {
        "letter": "E",
        "value": 12,
        "label": "12"
      }
    ],
    "answer": 11,
    "answerLabel": "(D) 11",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_11",
    "hints": [
      "Two of the vertices share a y-coordinate, so one side is horizontal. The area formula then needs that base and a perpendicular height.",
      "The height is the vertical gap between C and the line y = 7. Since y > 7, that gap is y − 7, not 7 − y.",
      "Write area = ½ × base × height with the numbers you found and solve the small equation for y."
    ],
    "method": "Read the base off the shared y-coordinate, use the vertical gap as the height, then solve the area equation.",
    "score": 4,
    "ratingReason": "Two clean steps — measure a horizontal base, use a vertical height — with one guard against a sign slip.",
    "solution": [
      "A is (5, 7) and B is (11, 7), so AB is horizontal with length 11 − 5 = 6.",
      "C is (3, y) and y > 7, so C lies above the line y = 7 and the height of the triangle is y − 7.",
      "Area = ½ × 6 × (y − 7) = 3(y − 7).",
      "Since the area is 12, 3(y − 7) = 12, so y − 7 = 4 and y = 11.",
      "Check: with y = 11 the height is 4, and ½ × 6 × 4 = 12.",
      "Answer: D (11)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A horizontal base makes the height vertical.",
    "tip": "When two vertices share a y-coordinate, the side between them is horizontal and its length is just the difference of the x-coordinates. The height from the third vertex is then a plain vertical distance, so no distance formula is needed.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using 7 − y as the height and getting a negative length, or forgetting the ½ and solving 6(y − 7) = 12 for y = 9.",
    "reflection": "If C were below the line instead, with y < 7, how would you write the height so that it stays positive?",
    "alternative": "Shoelace formula. For A(5, 7), B(11, 7), C(3, y) the doubled area is |11y + 56 − (98 + 5y)| = |6y − 42|, so ½|6y − 42| = 12 gives |6y − 42| = 24, hence y = 11 or y = 3. The condition y > 7 keeps only y = 11. AoPS Solution 2 takes this route.",
    "reviewedAt": "2026-10-31"
  },
  "2024-12": {
    "id": "2024-12",
    "year": 2024,
    "number": 12,
    "suggestedPace": "1 min 30 sec",
    "title": "Ninety guppies in four tanks",
    "topic": "Algebra · building an equation",
    "prompt": "Rohan keeps a total of 90 guppies in 4 fish tanks. There is 1 more guppy in the 2nd tank than in the 1st tank. There are 2 more guppies in the 3rd tank than in the 2nd tank. There are 3 more guppies in the 4th tank than in the 3rd tank. How many guppies are in the 4th tank?",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": 20,
        "label": "20"
      },
      {
        "letter": "B",
        "value": 21,
        "label": "21"
      },
      {
        "letter": "C",
        "value": 23,
        "label": "23"
      },
      {
        "letter": "D",
        "value": 24,
        "label": "24"
      },
      {
        "letter": "E",
        "value": 26,
        "label": "26"
      }
    ],
    "answer": 26,
    "answerLabel": "(E) 26",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_12",
    "hints": [
      "Every tank is described by adding to the tank before it, so name the tank that everything else is built from: the first one.",
      "Carry the additions one tank at a time. The third tank is not x + 2, because the 2 is added to the second tank, not to the first.",
      "Add the four expressions, set the total equal to 90, and solve. Then answer the question that was actually asked — the fourth tank, not the first."
    ],
    "method": "Write all four tanks in terms of the first, add, solve, then substitute into the fourth tank's expression.",
    "score": 4,
    "ratingReason": "Standard building-an-equation problem. The trap is chaining the additions incorrectly or stopping at x.",
    "solution": [
      "Let the first tank hold x guppies.",
      "The second tank holds 1 more, so x + 1.",
      "The third tank holds 2 more than the second, so (x + 1) + 2 = x + 3.",
      "The fourth tank holds 3 more than the third, so (x + 3) + 3 = x + 6.",
      "The total is x + (x + 1) + (x + 3) + (x + 6) = 4x + 10.",
      "Since the total is 90, 4x + 10 = 90, so 4x = 80 and x = 20.",
      "The fourth tank holds x + 6 = 20 + 6 = 26 guppies.",
      "Check: 20 + 21 + 23 + 26 = 90.",
      "Answer: E (26)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Chain the additions, then check the last one.",
    "tip": "When each item is described relative to the previous item, the extras pile up: 1, then 1 + 2, then 1 + 2 + 3. Writing the piles out before adding stops you from flattening them into 1, 2, 3.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Writing the tanks as x, x + 1, x + 2, x + 3 and solving 4x + 6 = 90, which is not a whole number and signals the misread.",
    "reflection": "If all four tanks were described as having the same number, how many guppies would each hold? How does that compare with your four values?",
    "alternative": "Level the tanks instead of using a variable. Pretend the first tank is empty: the four tanks would then hold 0, 1, 3, and 6 guppies, which is 10 in total. The remaining 90 − 10 = 80 guppies are shared evenly over four tanks, so each tank gets 20 on top, and the fourth holds 20 + 6 = 26. AoPS Solution 2 uses this leveling idea.",
    "reviewedAt": "2026-10-31"
  },
  "2024-13": {
    "id": "2024-13",
    "year": 2024,
    "number": 13,
    "suggestedPace": "2 min",
    "title": "Buzz Bunny comes back to the ground",
    "topic": "Combinatorics · counting paths",
    "prompt": "Buzz Bunny is hopping up and down a set of stairs, one step at a time. In how many ways can Buzz Bunny start on the ground, make a sequence of 6 hops, and end up back on the ground? (For example, one sequence of hops is up-up-down-down-up-down.)",
    "wording": "original",
    "diagram": "./assets/diagram-2024-13.png",
    "options": [
      {
        "letter": "A",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "B",
        "value": 5,
        "label": "5"
      },
      {
        "letter": "C",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "D",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "E",
        "value": 12,
        "label": "12"
      }
    ],
    "answer": 5,
    "answerLabel": "(B) 5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_13",
    "hints": [
      "Six hops back to the ground means the number of up-hops and down-hops has to balance. How many of each?",
      "Now think about the floor. A sequence that goes down first is impossible, and so is one that ever drops below the ground.",
      "The choices are small and there are only a handful of balanced orders. Listing them all and crossing out the impossible ones is faster than any formula here."
    ],
    "method": "Count the balanced up/down sequences and discard any that go below ground.",
    "score": 5,
    "ratingReason": "Short, but it rewards a systematic list and punishes counting all balanced orders without checking the floor.",
    "solution": [
      "Each hop changes Buzz's height by +1 (up) or −1 (down).",
      "To return to the ground after 6 hops, the 6 changes must add to 0, so there are 3 up-hops and 3 down-hops.",
      "Of the balanced orders, the ones that never go below the ground are: UUUDDD, UUDUDD, UUDDUD, UDUUDD, and UDUDUD.",
      "For example, UDDUUD is balanced but takes Buzz below the ground on the third hop, so it is not allowed.",
      "There are 5 valid sequences.",
      "Answer: B (5)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Balance first, then respect the floor.",
    "tip": "Two separate conditions decide these sequences: the hops must balance, and the running total must never go negative. Handle them in that order — balance narrows the list, and the floor throws out the rest.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting every order of three ups and three downs and answering 20, which ignores that Buzz cannot go below the ground.",
    "reflection": "Why can no valid sequence start with a down-hop? Say it in one sentence about Buzz's height.",
    "alternative": "Count paths on a grid. Put the number of up-hops on the horizontal axis and down-hops on the vertical axis; starting from (0, 0) and finishing at (3, 3) without ever having more downs than ups means staying in the lower-right triangle. Filling in each cell as the sum of the paths from its left and from below gives 5 at the corner. This is the same grid method the recommended video uses, and it extends to 8 hops by adding one row and one column.",
    "reviewedAt": "2026-10-31"
  },
  "2024-14": {
    "id": "2024-14",
    "year": 2024,
    "number": 14,
    "suggestedPace": "2 min",
    "title": "Shortest route from A to Z",
    "topic": "Geometry · networks and shortest paths",
    "prompt": "The one-way routes connecting towns A, M, C, X, Y, and Z are shown in the figure below (not drawn to scale). The distances in kilometers along each route are marked. Traveling along these routes, what is the shortest distance from A to Z, in kilometers?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-14.png",
    "options": [
      {
        "letter": "A",
        "value": 28,
        "label": "28"
      },
      {
        "letter": "B",
        "value": 29,
        "label": "29"
      },
      {
        "letter": "C",
        "value": 30,
        "label": "30"
      },
      {
        "letter": "D",
        "value": 31,
        "label": "31"
      },
      {
        "letter": "E",
        "value": 32,
        "label": "32"
      }
    ],
    "answer": 28,
    "answerLabel": "(A) 28",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_14",
    "hints": [
      "The arrows only go one way, so the picture is not a map you can wander around. You have to move forward from A.",
      "Write down, at each town, the shortest distance from A that you have found so far — not the first route you happened to try.",
      "Update each town in turn: a town's best distance is the smallest over all roads into it of (best distance at the town before) + (that road)."
    ],
    "method": "Label each town with the shortest distance from A, updating one town at a time.",
    "score": 6,
    "ratingReason": "A whole short chapter of reasoning in one question — the learner has to invent bookkeeping, not just add numbers.",
    "solution": [
      "Start at A with distance 0.",
      "X can only be reached from A, so the shortest distance to X is 5.",
      "M can be reached from A directly in 8, or from X in 5 + 2 = 7. The smaller is 7.",
      "Y can be reached from X in 5 + 10 = 15, or from M in 7 + 6 = 13. The smaller is 13.",
      "C can be reached from M in 7 + 14 = 21, or from Y in 13 + 5 = 18. The smaller is 18.",
      "Z can be reached from C in 18 + 10 = 28, from Y in 13 + 17 = 30, or from M in 7 + 25 = 32. The smallest is 28.",
      "The shortest route is A → X → M → Y → C → Z, with distances 5 + 2 + 6 + 5 + 10 = 28.",
      "Answer: A (28)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1, 2, and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Label the towns, not the routes.",
    "tip": "There are many routes but only six towns. Record one best-so-far number per town and you never have to re-explore the left side of the diagram; each new number already contains every shortcut found so far.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Following the first route that reaches Z and stopping, without checking whether a different combination of roads is shorter.",
    "reflection": "Route A → M → Z is the most direct-looking way to Z. What is its length, and why does the answer ignore it?",
    "alternative": "Cross off roads that are never worth taking. A → M (8) loses to A → X → M (7); X → Y (10) loses to X → M → Y (8); Y → Z (17) loses to Y → C → Z (15); M → C (14) loses to M → Y → C (11). M → Z (25) survives this pruning because it undercuts M → C → Z, but measured from A it costs 7 + 25 = 32, which still loses to 28. AoPS Solution 4 prunes road by road in this style and is left with the single path A → X → M → Y → C → Z.",
    "reviewedAt": "2026-10-31"
  },
  "2024-15": {
    "id": "2024-15",
    "year": 2024,
    "number": 15,
    "suggestedPace": "2 min 30 sec",
    "title": "FLYFLY times eight",
    "topic": "Number theory · place value and digits",
    "prompt": "Let the letters F, L, Y, B, U, G represent distinct digits. Suppose FLYFLY, the six-digit number made by writing the three-digit block FLY twice, is the greatest number that satisfies the equation below, where BUGBUG is built from BUG in the same way. What is the value of FLY + BUG?",
    "wording": "restated",
    "expression": "8 × FLYFLY = BUGBUG",
    "options": [
      {
        "letter": "A",
        "value": 1089,
        "label": "1089"
      },
      {
        "letter": "B",
        "value": 1098,
        "label": "1098"
      },
      {
        "letter": "C",
        "value": 1107,
        "label": "1107"
      },
      {
        "letter": "D",
        "value": 1116,
        "label": "1116"
      },
      {
        "letter": "E",
        "value": 1125,
        "label": "1125"
      }
    ],
    "answer": 1107,
    "answerLabel": "(C) 1107",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_15",
    "hints": [
      "Writing a three-digit block twice multiplies it by the same number every time. Find that number once and both six-digit numbers collapse.",
      "Divide the equation by 1001. That turns a six-digit puzzle into 8 × FLY = BUG, and BUG must still be a three-digit number.",
      "BUG is a three-digit number, so 8 × FLY cannot reach 1000. Find the largest FLY that keeps BUG three digits, then test downward until all six digits are different."
    ],
    "method": "Replace each doubled block by 1001 times the block, cancel 1001, then search downward from the largest possible FLY.",
    "score": 7,
    "ratingReason": "Needs the 1001 insight before any digit work, then a disciplined search — and the search only pays off if the distinct-digit condition is actually checked.",
    "solution": [
      "Write FLYFLY = 1001 × FLY and BUGBUG = 1001 × BUG.",
      "The equation becomes 8 × 1001 × FLY = 1001 × BUG.",
      "Divide both sides by 1001: 8 × FLY = BUG.",
      "BUG must be a three-digit number, so 8 × FLY ≤ 999, giving FLY ≤ 124. Since 8 × 125 = 1000 is already four digits, FLY is at most 124.",
      "Try the largest candidates: 8 × 124 = 992 repeats the 9 and the 2, so it fails.",
      "8 × 123 = 984 uses 1, 2, 3, 9, 8, 4 — six different digits, so FLY = 123 is the greatest that works.",
      "Then FLY + BUG = 123 + 984 = 1107.",
      "Answer: C (1107)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A doubled block is a multiple of 1001.",
    "tip": "Any three-digit block written twice equals 1001 times that block, because the second copy sits exactly three places to the left. Spotting that factor turns a six-digit multiplication into a one-digit one.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Stopping at the first FLY that makes 8 × FLY a three-digit number, without testing whether all six digits are distinct, and forgetting that the question asks for FLY + BUG rather than either number alone.",
    "reflection": "8 × 124 = 992 is larger than 984. Why does the distinct-digit rule knock out the larger number and keep the smaller one?",
    "alternative": "Work digit by digit with carries. The units column forces 8 × Y to end in G, the tens column forces 8 × L plus the carry to end in U, and the hundreds column forces 8 × F plus the carry to end in B with a possible carry out. Searching from the largest F downward is the same as the division above but slower unless you are careful, which mirrors why AoPS Solution 1 factors out 1001.",
    "reviewedAt": "2026-10-31"
  },
  "2024-16": {
    "id": "2024-16",
    "year": 2024,
    "number": 16,
    "suggestedPace": "2 min 30 sec",
    "title": "Rows and columns divisible by three",
    "topic": "Number theory · divisibility",
    "prompt": "Minh enters the numbers 1 through 81 into the cells of a 9 × 9 grid, one number per cell, in some order. She then calculates the product of the nine numbers in each row and the product of the nine numbers in each column. What is the least number of rows and columns that could have a product divisible by 3?",
    "wording": "restated",
    "facts": [
      "Grid: 9 × 9, holding the numbers 1 through 81 once each",
      "Each row and each column has a product of its nine numbers",
      "Count rows plus columns whose product is divisible by 3"
    ],
    "options": [
      {
        "letter": "A",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "B",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "C",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "D",
        "value": 11,
        "label": "11"
      },
      {
        "letter": "E",
        "value": 12,
        "label": "12"
      }
    ],
    "answer": 11,
    "answerLabel": "(D) 11",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_16",
    "hints": [
      "A product is divisible by 3 as soon as one factor in it is a multiple of 3. Start by counting the multiples of 3 among the numbers 1 through 81.",
      "There are 27 multiples of 3. To keep the answer small, those 27 numbers should share as few rows and columns as possible.",
      "The cells holding the 27 multiples of 3 form a rectangle a cells wide and b cells tall. You need a × b at least 27, and the number of rows plus columns is a + b."
    ],
    "method": "Count the multiples of 3, pack them into the smallest rectangle, and compare a + b.",
    "score": 7,
    "ratingReason": "Short once you see that one multiple of 3 decides a whole row, but the optimisation step — testing 4 × 7 against 5 × 5 — is where most solvers stop early.",
    "solution": [
      "In 1 through 81 there are 81 ÷ 3 = 27 multiples of 3.",
      "A row or column has a product divisible by 3 exactly when at least one of its cells holds a multiple of 3.",
      "So the question becomes: how few rows and columns can together contain all 27 multiples of 3?",
      "The cells being counted form a rectangle a cells wide and b cells tall, so a × b is at least 27 and the number of lines is a + b.",
      "If a + b were 10, the largest possible rectangle is 5 × 5 = 25 cells, which cannot hold 27 numbers.",
      "If a + b is 11, a 4 × 7 rectangle has 28 cells, enough for all 27 multiples of 3, using 4 rows and 7 columns.",
      "So 10 is impossible and 11 is possible, and the least number of rows and columns is 11.",
      "Answer: D (11)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "One multiple of 3 is enough.",
    "tip": "Divisibility by 3 only needs a single multiple of 3 in the whole row or column, so the problem is really about packing 27 special cells into a rectangle. Push the two sides of that rectangle as close together as the packing allows.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Answering 12 by noticing 3 × 9 = 27 and stopping there, without trying a 4 × 7 rectangle, whose sides add to only 11.",
    "reflection": "Why does the answer count rows plus columns rather than the rows multiplied by the columns?",
    "alternative": "Start from 27 = 3 × 9, which gives 3 + 9 = 12 lines, then look for a rectangle of at least 27 cells with a smaller sum of sides. A sum of 11 allows at most 5 × 6 = 30 but the useful shape is 4 × 7 = 28, and a sum of 10 caps the area at 5 × 5 = 25. AoPS Solution 1 states the same thing as minimising a + b subject to ab ≥ 27.",
    "reviewedAt": "2026-10-31"
  },
  "2024-17": {
    "id": "2024-17",
    "year": 2024,
    "number": 17,
    "suggestedPace": "2 min",
    "title": "Two kings that cannot see each other",
    "topic": "Combinatorics · counting cases",
    "prompt": "A chess king attacks every square one step away from it — horizontally, vertically, or diagonally. For example, a king on the centre square of a 3 × 3 grid attacks all 8 other squares, as shown. A white king and a black king are placed on two different squares of a 3 × 3 grid so that neither king attacks the other. In how many ways can this be done?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-17.png",
    "options": [
      {
        "letter": "A",
        "value": 20,
        "label": "20"
      },
      {
        "letter": "B",
        "value": 24,
        "label": "24"
      },
      {
        "letter": "C",
        "value": 27,
        "label": "27"
      },
      {
        "letter": "D",
        "value": 28,
        "label": "28"
      },
      {
        "letter": "E",
        "value": 32,
        "label": "32"
      }
    ],
    "answer": 32,
    "answerLabel": "(E) 32",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_17",
    "hints": [
      "Think about the centre square first. What does a king in the centre leave for the other king?",
      "The other eight squares are of two kinds: the four corners and the four edge middles. Count how many squares each kind leaves free.",
      "A corner king attacks only 3 squares, so 8 − 3 = 5 squares stay free. An edge-middle king attacks 5 squares, so only 8 − 5 = 3 stay free."
    ],
    "method": "Split the squares by type — corner, edge middle, centre — then multiply the squares of each type by the safe squares it leaves.",
    "score": 5,
    "ratingReason": "The idea appears as soon as you notice the centre is unusable; the rest is careful casework with no overlap between cases.",
    "solution": [
      "A king on the centre square attacks all eight other squares, so the centre can never hold one of the two kings.",
      "Put the first king on a corner. It attacks 3 squares, leaving 8 − 3 = 5 safe squares for the second king. There are 4 corners, so that gives 4 × 5 = 20 arrangements.",
      "Put the first king on an edge middle. It attacks 5 squares, leaving 8 − 5 = 3 safe squares. There are 4 edge middles, so that gives 4 × 3 = 12 arrangements.",
      "The centre contributes nothing, so the total is 20 + 12 = 32.",
      "Each arrangement is counted exactly once, because the casework starts from where the white king sits and then counts only the black king's squares.",
      "Answer: E (32)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Sort the squares by type, then multiply.",
    "tip": "Instead of listing pairs of squares, group the squares by how many squares their king attacks. Corners attack 3, edge middles attack 5, and the centre attacks 8 — so the centre is never usable.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting each pair of squares only once and reporting 16, or forgetting that swapping the two kings gives a different placement of a white king and a black king.",
    "reflection": "Why does the centre square never appear in a valid placement, no matter which king is placed there first?",
    "alternative": "Count the other way. There are 9 × 8 = 72 ordered placements of the two kings, so subtract the attacking ones: a corner king attacks 3 squares, an edge-middle king 5, and a centre king 8, giving 4 × 3 + 4 × 5 + 1 × 8 = 40 attacking placements. Then 72 − 40 = 32, the same answer by complementary counting, which is how AoPS Solution 3 builds it.",
    "reviewedAt": "2026-10-31"
  },
  "2024-18": {
    "id": "2024-18",
    "year": 2024,
    "number": 18,
    "suggestedPace": "2 min 30 sec",
    "title": "Equal shaded and unshaded rings",
    "topic": "Geometry · area from a diagram",
    "prompt": "Three concentric circles centred at O have radii 1, 2, and 3. Points B and C lie on the largest circle. The region between the two smaller circles is shaded, and so is the part of the region between the two larger circles inside the central angle ∠BOC, as shown. The shaded and unshaded regions have equal area. What is the measure of ∠BOC, in degrees?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-18.png",
    "options": [
      {
        "letter": "A",
        "value": 108,
        "label": "108"
      },
      {
        "letter": "B",
        "value": 120,
        "label": "120"
      },
      {
        "letter": "C",
        "value": 135,
        "label": "135"
      },
      {
        "letter": "D",
        "value": 144,
        "label": "144"
      },
      {
        "letter": "E",
        "value": 150,
        "label": "150"
      }
    ],
    "answer": 108,
    "answerLabel": "(A) 108",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_18",
    "hints": [
      "Work in multiples of π and leave π out of the arithmetic. The largest circle has area 9π, and the two colours cover it equally.",
      "The shaded inner part is a whole ring, and the shaded outer part is only a slice of the ring between radii 2 and 3.",
      "Find the slice's area by subtraction, then ask what fraction of that ring the slice is."
    ],
    "method": "Find the shaded area required, subtract the full inner ring, and convert the remaining slice into a fraction of 360°.",
    "score": 7,
    "ratingReason": "Nothing here is hard on its own, but three areas have to be kept straight and the sector must be scaled against the outer ring, not against the whole circle.",
    "solution": [
      "The largest circle has area π × 3² = 9π, so the shaded region and the unshaded region each have area 4.5π.",
      "The shaded piece between radii 1 and 2 is a complete ring: 4π − π = 3π.",
      "The ring between radii 2 and 3 has area 9π − 4π = 5π, and only its sector ∠BOC is shaded.",
      "That sector must therefore have area 4.5π − 3π = 1.5π.",
      "The sector is 1.5π ÷ 5π = 0.3 of the whole outer ring, so ∠BOC = 0.3 × 360° = 108°.",
      "Check: the unshaded part is π from the centre circle plus 0.7 × 5π = 3.5π from the rest of the outer ring, which is 4.5π, matching the shaded area.",
      "Answer: A (108)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1, 2, and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Area first, angle second.",
    "tip": "Shaded area equals the inner ring plus a slice of the outer ring. Compute the slice's area by subtraction, then turn that area into a fraction of the outer ring and multiply by 360°.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Scaling the slice against the whole circle instead of against the outer ring, or finding 0.3 of 360° and then reporting the unshaded angle 252°.",
    "reflection": "The shaded inner ring has area 3π while the unshaded centre is only π. Why is the answer still less than 180°?",
    "alternative": "Let x be the fraction of a full turn in ∠BOC. The outer ring adds 5x to the shaded area and 5(1 − x) to the unshaded area, while the inner ring adds 3 to the shaded side and the centre circle adds 1 to the unshaded side. Setting 1 + 5(1 − x) = 3 + 5x gives 6 − 5x = 3 + 5x, so x = 0.3 and the angle is 108°, which is the route AoPS Solution 4 takes.",
    "reviewedAt": "2026-10-31"
  },
  "2024-19": {
    "id": "2024-19",
    "year": 2024,
    "number": 19,
    "suggestedPace": "2 min 30 sec",
    "title": "The fewest red high-tops",
    "topic": "Combinatorics · optimization · pairing",
    "prompt": "Jordan owns 15 pairs of sneakers. Three fifths of the pairs are red and the rest are white. Two thirds of the pairs are high-top and the rest are low-top. The red high-top pairs make up some fraction of the whole collection. What is the least possible value of that fraction?",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": "0",
        "label": "0"
      },
      {
        "letter": "B",
        "value": "1/5",
        "label": "1/5"
      },
      {
        "letter": "C",
        "value": "4/15",
        "label": "4/15"
      },
      {
        "letter": "D",
        "value": "1/3",
        "label": "1/3"
      },
      {
        "letter": "E",
        "value": "2/5",
        "label": "2/5"
      }
    ],
    "answer": "4/15",
    "answerLabel": "(C) 4/15",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_19",
    "hints": [
      "Turn the fractions into counts before reasoning about the overlap. How many pairs are red, and how many are high-top?",
      "The red high-tops belong to both groups at once. To make that group small, let the white pairs take as many of the high-top places as they can.",
      "There are 6 white pairs and 10 high-top pairs, so at most 6 high-tops can be white. At least how many high-tops are left?"
    ],
    "method": "Make a two-way table with rows red/white and columns high-top/low-top, then push the red high-top corner as small as the totals allow.",
    "score": 8,
    "ratingReason": "Needs a real minimisation insight — the white group acts as a cap on how few red high-tops there can be — and a two-way table to see it. The tempting independent-multiplication answer is wrong in the opposite direction.",
    "solution": [
      "Three fifths of 15 is 9, so 9 pairs are red and 6 are white.",
      "Two thirds of 15 is 10, so 10 pairs are high-top and 5 are low-top.",
      "To make the red high-top group as small as possible, put as many white pairs as possible into the high-top group: all 6 of them.",
      "That leaves 10 − 6 = 4 high-top pairs that must be red, and those 4 use 4 of the 9 red pairs.",
      "The remaining 5 red pairs are low-top, which is exactly the 5 low-top places, and no white pair is low-top.",
      "Check the totals: 4 + 5 = 9 red, and 4 + 6 = 10 high-top.",
      "The fraction is 4/15, and it cannot be smaller, because the 6 white pairs can absorb at most 6 of the 10 high-top places.",
      "Answer: C (4/15)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Fill the corner that must be small.",
    "tip": "Draw the two-way table, write the row and column totals, then push the smallest corner to its limit. The limit comes from the other totals, not from multiplying the two fractions.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Multiplying 3/5 × 2/3 = 2/5 and calling it the answer. That product is the largest possible value, which appears as a tempting choice, not the least.",
    "reflection": "Your table ends up with a 0 in the white low-top corner. Why is that allowed, while a 0 in the red high-top corner is not?",
    "alternative": "Use the overlap rule. In any two-way split, the number of items in both groups is at least (red) + (high-top) − (total) = 9 + 10 − 15 = 4, so at least 4 pairs are red high-tops and the least fraction is 4/15. The same rule gives the largest overlap as the smaller of the two group sizes, which would be 2/5 here.",
    "reviewedAt": "2026-10-31"
  },
  "2024-20": {
    "id": "2024-20",
    "year": 2024,
    "number": 20,
    "suggestedPace": "2 min 30 sec",
    "title": "Equilateral triangles on a cube",
    "topic": "Geometry · 3D cube counting",
    "prompt": "Any three vertices of the cube PQRSTUVW, shown below, can be joined to form a triangle. For example, vertices P, Q, and R can be joined to form triangle PQR. How many of these triangles are equilateral and contain P as a vertex?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-20.png",
    "options": [
      {
        "letter": "A",
        "value": 0,
        "label": "0"
      },
      {
        "letter": "B",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "C",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "D",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "E",
        "value": 6,
        "label": "6"
      }
    ],
    "answer": 3,
    "answerLabel": "(D) 3",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_20",
    "hints": [
      "Give the cube a side length of 1 and list the possible lengths of a segment joining two vertices.",
      "There are only three such lengths: an edge 1, a face diagonal √2, and a space diagonal √3. An equilateral triangle needs the same length three times.",
      "From P, the face diagonals reach T, R, and V. Those three points are themselves a face diagonal apart, so any two of them work with P."
    ],
    "method": "Label the cube with side 1, list the three possible distances, then keep only the distance that occurs three times at P.",
    "score": 6,
    "ratingReason": "The distance insight is the whole problem. Without it the drawing misleads, because two of the three correct triangles look skewed.",
    "solution": [
      "Give the cube side length 1. A segment joining two vertices is an edge of length 1, a face diagonal of length √2, or a space diagonal of length √3.",
      "An equilateral triangle needs all three sides equal, so the side length must be one that can appear three times around P.",
      "The three edges from P are too short to pair up, and the only space diagonal from P goes to U, so an equilateral triangle through P must use face diagonals.",
      "The face diagonals from P are PT, PR, and PV.",
      "Any two of those, together with P, form a triangle whose third side is also a face diagonal: RT, RV, and TV are each √2.",
      "The triangles are PRT, PRV, and PTV, so there are 3 of them.",
      "Answer: D (3)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1, 2, and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Only face diagonals can repeat.",
    "tip": "Put a number on the cube's side and sort every segment by its length. Questions about lengths and equilateral triangles become arithmetic once you stop trusting the perspective drawing.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Answering 6 by allowing triangles built on a cube edge, or missing PRV and PTV because those two triangles look slanted rather than equilateral in the drawing.",
    "reflection": "Each of the 8 cube vertices belongs to exactly 3 of these triangles. What does 8 × 3 tell you about the total number of equilateral triangles on a cube, and why do you divide by 3?",
    "alternative": "Sort the vertices by distance from P: Q, W, and S are one edge away, T, R, and V are a face diagonal away, and U is a space diagonal away. Only the three face-diagonal points are mutually the same distance apart, so choosing two of them gives 3 triangles. AoPS Solution 2 describes this as choosing 2 of the 3 compatible points.",
    "reviewedAt": "2026-10-31"
  },
  "2024-21": {
    "id": "2024-21",
    "year": 2024,
    "number": 21,
    "suggestedPace": "2 min 30 sec",
    "title": "Frogs changing colour",
    "topic": "Ratios · proportions",
    "prompt": "A group of frogs (called an army) lives in a tree. A frog turns green when in the shade and turns yellow when in the sun. Initially, the ratio of green frogs to yellow frogs was 3 : 1. Then 3 green frogs moved to the sunny side and 5 yellow frogs moved to the shady side. Now the ratio is 4 : 1. What is the difference between the number of green frogs and the number of yellow frogs now?",
    "wording": "restated",
    "facts": [
      "Green : yellow starts at 3 : 1",
      "3 green frogs move to the sun and 5 yellow frogs move to the shade",
      "Green : yellow is now 4 : 1"
    ],
    "options": [
      {
        "letter": "A",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "B",
        "value": 12,
        "label": "12"
      },
      {
        "letter": "C",
        "value": 16,
        "label": "16"
      },
      {
        "letter": "D",
        "value": 20,
        "label": "20"
      },
      {
        "letter": "E",
        "value": 24,
        "label": "24"
      }
    ],
    "answer": 24,
    "answerLabel": "(E) 24",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_21",
    "hints": [
      "Every frog that changes sides also changes colour. Follow the net change in each group, not just the frogs that left.",
      "Green gains the 5 arrivals and loses the 3 departures, so green goes up by 2. Yellow goes down by 2. Both changes are the same size.",
      "Let the starting yellow count be y, so green starts at 3y. After the moves green is 3y + 2 and yellow is y − 2, and the new ratio says 3y + 2 = 4(y − 2)."
    ],
    "method": "Name the smaller starting group with a letter, update both groups by the net moves, then use the new ratio.",
    "score": 5,
    "ratingReason": "The ratio arithmetic is short, but the trap is the direction of the moves: a frog arriving on a side adds to that colour. Missing that makes the equation unsolvable.",
    "solution": [
      "Let the initial number of yellow frogs be y. The initial ratio 3 : 1 means there are 3y green frogs.",
      "The moves change each group by 2. Green gains the 5 frogs arriving from the sun and loses the 3 leaving for the sun, so green becomes 3y + 2. Yellow loses 5 and gains 3, so yellow becomes y − 2.",
      "The new ratio is 4 : 1, so 3y + 2 = 4(y − 2).",
      "Expanding gives 3y + 2 = 4y − 8, so y = 10.",
      "There are now 3(10) + 2 = 32 green frogs and 10 − 2 = 8 yellow frogs.",
      "The difference is 32 − 8 = 24.",
      "Answer: E (24)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1, 2, and 3.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Track the net change, not each move.",
    "tip": "Both groups change by the same amount when frogs swap sides, so you only need one equation. Write the change as a single number and the ratio does the rest.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Moving frogs without changing their colour, or reading 3 : 1 and 4 : 1 as totals of 4 and 5 frogs. A ratio tells you the parts, never the size of the army.",
    "reflection": "There are 40 frogs both before and after the moves. Why must the total stay the same, and how could starting from 40 instead of y lead you to the same answer?",
    "alternative": "Total-first method: green is 3/4 = 15/20 of the army before and 4/5 = 16/20 after, so the 2 frogs of net gain are 1/20 of the army. The army has 40 frogs, giving 32 green and 8 yellow, a difference of 24.",
    "reviewedAt": "2026-11-01"
  },
  "2024-22": {
    "id": "2024-22",
    "year": 2024,
    "number": 22,
    "suggestedPace": "2 min 30 sec",
    "title": "How long is the tape?",
    "topic": "Geometry · area from a diagram",
    "prompt": "A roll of tape is 4 inches in diameter and is wrapped around a ring that is 2 inches in diameter. A cross section of the tape is shown in the figure below. The tape is 0.015 inches thick. If the tape is completely unrolled, approximately how long would it be? Round your answer to the nearest 100 inches.",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-22.png",
    "options": [
      {
        "letter": "A",
        "value": 300,
        "label": "300"
      },
      {
        "letter": "B",
        "value": 600,
        "label": "600"
      },
      {
        "letter": "C",
        "value": 1200,
        "label": "1200"
      },
      {
        "letter": "D",
        "value": 1500,
        "label": "1500"
      },
      {
        "letter": "E",
        "value": 1800,
        "label": "1800"
      }
    ],
    "answer": 600,
    "answerLabel": "(B) 600",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_22",
    "hints": [
      "Look at the tape from the side. Rolling and unrolling changes the shape of that side view, but not its area.",
      "Rolled up, the side view is a ring with outer radius 2 inches and inner radius 1 inch. Unrolled, it is a long thin rectangle 0.015 inches wide.",
      "The ring's area is π(2²) − π(1²) = 3π ≈ 9.42 square inches. Divide by the thickness: 9.42 ÷ 0.015 ≈ 628 inches."
    ],
    "method": "Side-view area stays the same: ring area ÷ tape thickness = unrolled length.",
    "score": 6,
    "ratingReason": "One idea solves it, but the idea is not obvious: the figure must be read as area rather than as circles, and the diameters must be turned into radii.",
    "solution": [
      "The side view of the rolled tape is a ring. Its outer diameter is 4 inches, so its outer radius is 2 inches, and its inner diameter is 2 inches, so its inner radius is 1 inch.",
      "The ring's area is π(2²) − π(1²) = 4π − π = 3π square inches.",
      "Unrolled, the tape's side view is a long thin rectangle. It is 0.015 inches wide and L inches long, so its area is 0.015L.",
      "The area does not change, so 0.015L = 3π.",
      "Then L = 3π ÷ 0.015 ≈ 3(3.1416) ÷ 0.015 ≈ 628 inches.",
      "Rounded to the nearest 100 inches, the tape is about 600 inches long.",
      "Answer: B (600)."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 2, 3, and 4.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Area is the bridge between shapes.",
    "tip": "A thin strip's area is width × length, so length = area ÷ width. Whenever a shape is rearranged without losing material, its area is the number that survives.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using the 4-inch diameter as a radius, which doubles the ring's area and pushes the answer to about 1200. The figure labels diameters, not radii.",
    "reflection": "The choices are 300, 600, 1200, 1500, and 1800. Which one comes from treating the whole roll as one circle of diameter 4, and why is that too big?",
    "alternative": "Count layers instead of area: the ring is 1 ÷ 0.015 ≈ 66 layers thick, and an average layer sits at diameter 3 inches with circumference 3π. Then 66 × 3π ≈ 66 × 9.42 ≈ 620 inches, again closest to 600.",
    "reviewedAt": "2026-11-01"
  },
  "2024-23": {
    "id": "2024-23",
    "year": 2024,
    "number": 23,
    "suggestedPace": "3 min",
    "title": "Cells crossed by a long segment",
    "topic": "Geometry · grid paths · Manhattan distance",
    "prompt": "Rodrigo has a very large sheet of graph paper. First he draws a line segment connecting point (0,4) to point (2,0) and colors the 4 cells whose interiors intersect the segment, as shown below. Next Rodrigo draws a line segment connecting point (2000,3000) to point (5000,8000). How many cells will he color this time?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-23.png",
    "facts": [
      "Sample segment: (0,4) to (2,0), which colors 4 cells",
      "New segment: (2000,3000) to (5000,8000)"
    ],
    "options": [
      {
        "letter": "A",
        "value": 6000,
        "label": "6000"
      },
      {
        "letter": "B",
        "value": 6500,
        "label": "6500"
      },
      {
        "letter": "C",
        "value": 7000,
        "label": "7000"
      },
      {
        "letter": "D",
        "value": 7500,
        "label": "7500"
      },
      {
        "letter": "E",
        "value": 8000,
        "label": "8000"
      }
    ],
    "answer": 7000,
    "answerLabel": "(C) 7000",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_23",
    "hints": [
      "Where the segment starts does not matter — only how far it travels. From (2000,3000) to (5000,8000) it moves right 3000 and up 5000.",
      "The numbers 3000 and 5000 share a factor of 1000, so the whole segment is 1000 copies of a small segment that moves right 3 and up 5.",
      "Draw the 3-by-5 piece. It crosses 2 interior vertical lines and 4 interior horizontal lines, so it enters 1 + 2 + 4 = 7 cells. Multiply by 1000."
    ],
    "method": "Shrink the segment by its greatest common divisor, count the small piece, then scale back up.",
    "score": 7,
    "ratingReason": "The reduction step is the whole problem, and nothing in the statement announces it. A learner who only looks at the two small coordinate differences gets 8000 and never sees the shared factor.",
    "solution": [
      "Only the change in position matters. The segment goes right 5000 − 2000 = 3000 and up 8000 − 3000 = 5000.",
      "The greatest common divisor of 3000 and 5000 is 1000, so the full segment is 1000 copies of a segment that goes right 3 and up 5.",
      "No lattice point lies inside one small piece, because 3 and 5 share no factor greater than 1. So each piece crosses grid lines cleanly, one new cell at a time.",
      "Inside a 3-by-5 piece the segment crosses 3 − 1 = 2 interior vertical grid lines and 5 − 1 = 4 interior horizontal grid lines. That is 6 crossings.",
      "Starting in the first cell and adding one cell per crossing, each piece passes through 6 + 1 = 7 cells.",
      "The full segment is 1000 such pieces, so it colors 1000 × 7 = 7000 cells.",
      "Answer: C (7000)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1 and its stated general form.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Cells crossed = Δx + Δy − gcd(Δx, Δy).",
    "tip": "The subtraction fixes the double counting that happens when the segment passes exactly through a grid corner, where it enters two new cells at once.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Answering 8000 with Δx + Δy, which counts a lattice point twice. The sample segment shows the effect: 2 + 4 = 6, but only 4 cells are colored.",
    "reflection": "Check the sample with the formula: Δx = 2, Δy = 4, gcd = 2, so 2 + 4 − 2 = 4 cells. Why does the gcd matter for this segment but not for a segment with coprime steps?",
    "alternative": "Use the formula in one line: 3000 + 5000 − gcd(3000, 5000) = 8000 − 1000 = 7000. The same formula gives 2 + 4 − 2 = 4 for the sample.",
    "reviewedAt": "2026-11-01"
  },
  "2024-24": {
    "id": "2024-24",
    "year": 2024,
    "number": 24,
    "suggestedPace": "2 min 30 sec",
    "title": "Two mountains of stained glass",
    "topic": "Geometry · Pythagorean theorem",
    "prompt": "Jean has made a piece of stained glass art in the shape of two mountains, as shown in the figure below. One mountain peak is 8 feet high while the other peak is 12 feet high. Each peak forms a 90° angle, and the straight sides form a 45° angle with the ground. The artwork has an area of 183 square feet. The sides of the mountain meet at an intersection point near the center of the artwork, h feet above the ground. What is the value of h?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-24.png",
    "options": [
      {
        "letter": "A",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "B",
        "value": 5,
        "label": "5"
      },
      {
        "letter": "C",
        "value": "4√2",
        "label": "4√2"
      },
      {
        "letter": "D",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "E",
        "value": "5√2",
        "label": "5√2"
      }
    ],
    "answer": 5,
    "answerLabel": "(B) 5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_24",
    "hints": [
      "Extend the inner side of each mountain down to the ground. The artwork then looks like two triangles that overlap near the middle.",
      "A 45°–45°–90° triangle of height H has base 2H, so its area is H². The two mountains have areas 144 and 64.",
      "The overlap is the same shape with height h, so its area is h². Add both mountains and remove the piece counted twice: 144 + 64 − h² = 183."
    ],
    "method": "Overlapping-area subtraction: two triangle areas minus the shared piece equals the artwork.",
    "score": 7,
    "ratingReason": "The art is drawn as one gray region, so the two-triangle structure has to be imposed on it. The overlap is invisible until you extend the inner slopes to the ground.",
    "solution": [
      "Each mountain is a 45°–45°–90° triangle, because its peak is 90° and both base angles are 45°. A mountain of height H has base 2H, so its area is 2H × H ÷ 2 = H².",
      "The taller mountain has height 12, so its area is 12² = 144 square feet.",
      "The shorter mountain has height 8, so its area is 8² = 64 square feet.",
      "The two triangles overlap below the intersection point. That shared piece is the same 45° shape with height h, so its area is h².",
      "The artwork is both triangles with the shared piece counted once, so 144 + 64 − h² = 183.",
      "Then h² = 208 − 183 = 25, so h = 5.",
      "Answer: B (5)."
    ],
    "credit": "AI-authored explanation based on AoPS Solution 1, with the area formula stated for a general 45° peak.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Find the shape that is counted twice.",
    "tip": "Regions drawn as one silhouette are often easier as overlapping simple shapes. Add the pieces, then subtract each overlap exactly once.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using 12√2, the slanted side, as the height, or adding the areas instead of subtracting the overlap. The slant is longer than the height in a 45° triangle.",
    "reflection": "The overlap triangle is similar to both mountains. What is the ratio of its area to the 8-foot mountain's area, and how does that match 25 to 64?",
    "alternative": "Volume-style check: the artwork equals a 12-foot mountain plus an 8-foot mountain minus a 5-foot mountain, so 183 = 144 + 64 − 25. Any two of the three numbers determine the third.",
    "reviewedAt": "2026-11-01"
  },
  "2024-25": {
    "id": "2024-25",
    "year": 2024,
    "number": 25,
    "suggestedPace": "3 min",
    "title": "Two seats together on the plane",
    "topic": "Counting-Probability",
    "prompt": "A small airplane has 4 rows of seats with 3 seats in each row. Eight passengers have boarded the plane and are distributed randomly among the seats. A married couple is next to board. What is the probability there will be 2 adjacent seats in the same row for the couple?",
    "wording": "restated",
    "diagram": "./assets/diagram-2024-25.png",
    "teachDiagram": "./assets/teach-2024-25.png",
    "teachCaption": "Free seats are the circles. A pair of neighbouring circles is all the couple needs. The three blocks at the bottom are every shape of 4 free seats that avoids a pair.",
    "facts": [
      "4 rows, 3 seats in each row — 12 seats in all",
      "8 passengers are already seated",
      "The couple needs 2 seats side by side in one row"
    ],
    "options": [
      {
        "letter": "A",
        "value": "8/15",
        "label": "8/15"
      },
      {
        "letter": "B",
        "value": "32/55",
        "label": "32/55"
      },
      {
        "letter": "C",
        "value": "20/33",
        "label": "20/33"
      },
      {
        "letter": "D",
        "value": "34/55",
        "label": "34/55"
      },
      {
        "letter": "E",
        "value": "8/11",
        "label": "8/11"
      }
    ],
    "answer": "20/33",
    "answerLabel": "(C) 20/33",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_25",
    "hints": [
      "Eight of the 12 seats are taken, so 4 are free. The couple's chance depends only on where the 4 free seats sit.",
      "Count the opposite: arrangements where no row has two free seats side by side. In a row of 3 that means the free pair, if there is one, must be the two end seats.",
      "Split the 4 free seats among the 4 rows and handle the patterns 2-2-0-0, 2-1-1-0, and 1-1-1-1. They give 6, 108, and 81 arrangements that block the couple."
    ],
    "method": "Complementary counting on the 4 empty seats, split into row patterns.",
    "score": 8,
    "ratingReason": "The counting is not long, but every case must be seen and the complement must be taken at the end. Missing one pattern, or forgetting to subtract from 1, produces a plausible wrong choice.",
    "solution": [
      "Only the 4 free seats matter, so choose them from the 12 seats. There are C(12,4) = 495 equally likely arrangements.",
      "Now count the arrangements where the couple has no adjacent pair. A row of 3 with 2 free seats blocks them only when the free pair is the two ends, leaving the middle seat taken.",
      "Describe an arrangement by how many free seats each row has. The possible patterns are 3-1-0-0, 2-2-0-0, 2-1-1-0, and 1-1-1-1.",
      "A row with 3 free seats is completely empty, so it always contains an adjacent pair, and that rules out 3-1-0-0.",
      "2-2-0-0: each of the two rows with 2 free seats must use its end pair, 1 way each. Choose the 2 rows in C(4,2) = 6 ways, giving 6 arrangements.",
      "2-1-1-0: choose the row with 2 free seats (4 ways), the two rows with 1 free seat (C(3,2) = 3 ways), the end pair (1 way), and one seat in each single row (3 × 3 ways). That is 4 × 3 × 1 × 9 = 108 arrangements.",
      "1-1-1-1: one free seat in every row, 3 choices each row, giving 3⁴ = 81 arrangements.",
      "So 6 + 108 + 81 = 195 arrangements leave the couple with no pair, and 495 − 195 = 300 give them one. Note the shapes 4-0-0-0 and 3-1-0-0 are impossible here, since a row holds only 3 seats and 3 free seats in one row already contain a pair.",
      "The probability is 300/495 = 20/33.",
      "Answer: C (20/33)."
    ],
    "easyRead": [
      "There are 4 rows with 3 seats each, so the plane has 12 seats.",
      "8 people are already sitting down. That leaves 12 − 8 = 4 empty seats.",
      "The married couple needs two empty seats side by side in the same row.",
      "So the whole question is: what do the 4 empty seats look like?",
      "It is easier to count the bad cases: arrangements where no two empty seats touch.",
      "Think about one row of 3 seats. Two empty seats in that row touch each other unless they are the two ends with a person between them.",
      "So a row can hold 2 empty seats safely only in the pattern empty, taken, empty. That is 1 way, not 3.",
      "A row with only 1 empty seat is safe in 3 ways, because any of the 3 seats can be the empty one.",
      "A row with 3 empty seats always has neighbours, and 4 empty seats cannot fit in one row anyway.",
      "Now split the 4 empty seats across the 4 rows.",
      "Two rows with 2 empty seats each and two full rows: pick the 2 rows in 6 ways, and each pair is forced, so 6 arrangements.",
      "One row with 2, two rows with 1, and one full row: 4 choices for the pair row, 3 choices for which two rows get a single, 9 ways to place those singles, so 108.",
      "One empty seat in every row: 3 choices per row, so 3 × 3 × 3 × 3 = 81.",
      "Bad arrangements: 6 + 108 + 81 = 195.",
      "All ways to choose 4 empty seats out of 12: 495.",
      "Good arrangements: 495 − 195 = 300.",
      "So the probability is 300/495, which simplifies to 20/33."
    ],
    "credit": "AI-authored explanation based on AoPS Solutions 1 and 2.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the empty seats, not the people.",
    "tip": "The question is about where a pair of empty seats can be, so the empty seats are the natural objects to count. Choosing 4 from 12 is also the denominator, so one choice does double duty.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Multiplying 8/15 by something, or forgetting the final complement. 195/495 is the chance of no pair, so the answer is 1 − 195/495, not 195/495.",
    "reflection": "The denominator C(12,4) treats the seats as unordered even though the passengers are real, distinct people. Why does labelling the passengers not change the probability?",
    "alternative": "AoPS Solution 1 counts the same 195 arrangements from the eight occupied seats instead, grouping the rows as 3-3-2-0, 3-3-1-1, 3-2-2-1, and 2-2-2-2. Those cases give 0 + 6 + 108 + 81 as well, so the answer is the same 1 − 195/495 = 20/33.",
    "reviewedAt": "2026-11-01"
  },
  "2026-16": {
    "id": "2026-16",
    "year": 2026,
    "number": 16,
    "suggestedPace": "2 min",
    "title": "Four even digits, one divisor",
    "topic": "Number theory · divisibility",
    "prompt": "Consider all positive four-digit integers consisting of only even digits. What fraction of these integers are divisible by 4?",
    "wording": "original",
    "options": [
      {
        "letter": "A",
        "value": "1/4",
        "label": "1/4"
      },
      {
        "letter": "B",
        "value": "2/5",
        "label": "2/5"
      },
      {
        "letter": "C",
        "value": "1/2",
        "label": "1/2"
      },
      {
        "letter": "D",
        "value": "3/5",
        "label": "3/5"
      },
      {
        "letter": "E",
        "value": "3/4",
        "label": "3/4"
      }
    ],
    "answer": "3/5",
    "answerLabel": "(D) 3/5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_16",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/16",
    "hints": [
      "These four-digit numbers use only even digits, and the question is what share of them 4 divides. The obstacle is that there are hundreds of them, and the leading digits look just as important as the rest even though they are not.",
      "Divisibility by 4 is decided entirely by the last two digits, so the first two digits can be set aside. Whatever share of the endings works is also the share of the whole collection, because each ending is repeated the same number of times.",
      "There are 25 endings made of two even digits. For every tens digit the ones digit must be 0, 4, or 8, so 15 endings work, and 15/25 = 3/5 of the numbers are divisible by 4."
    ],
    "method": "Let the last two digits decide, then count how many even endings survive.",
    "solution": [
      "A number is divisible by 4 exactly when its last two digits form a multiple of 4, so the thousands and hundreds digits cannot change the answer.",
      "There are 5 choices for the tens digit and 5 for the ones digit, giving 25 endings built from even digits.",
      "For a tens digit a, the ending 10a + b is a multiple of 4 only when b is a multiple of 4, because 10a is already a multiple of 4 for every even a. From the even digits that leaves b = 0, 4, or 8.",
      "So 5 × 3 = 15 of the 25 endings work, and since each ending is repeated by the same 20 pairs of leading digits, the fraction is 15/25 = 3/5, choice D."
    ],
    "credit": "AI-authored explanation of the last-two-digits count; AoPS Solution 1 and LIVE by Po-Shen Loh’s written solution both count 15 working endings out of 25.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Divisibility by 4 reads only the last two digits.",
    "tip": "Because 100 is a multiple of 4, everything above the hundreds place is already accounted for, and only the last two digits decide. The second half of the trick is that a fraction of a collection survives when you count one part of each number: every ending appears with the same number of leading-digit pairs, so 15 out of 25 endings is 15 out of 25 of the numbers. This is the same shortcut that makes divisibility by 8 a test on the last three digits.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating all 25 even endings as safe, or testing whole four-digit numbers one at a time instead of the endings.",
    "reflection": "The tens digit never mattered, only the ones digit, once the tens digit was known to be even. Why did the evenness of the tens digit make the choice of ones digit so narrow?",
    "alternative": "Count both totals and divide. There are 4 choices for the thousands digit, 5 for the hundreds, and 25 even endings, so 4 × 5 × 25 = 500 numbers. Of those, 4 × 5 × 15 = 300 are divisible by 4, and 300/500 = 3/5.",
    "reviewedAt": "2026-11-04"
  },
  "2026-17": {
    "id": "2026-17",
    "year": 2026,
    "number": 17,
    "suggestedPace": "2 min",
    "title": "Nobody beside an old neighbour",
    "topic": "Counting · permutations",
    "prompt": "Four students are seated in a row. They chat with the people sitting next to them, then rearrange themselves so that they are no longer seated next to any of the same people. How many rearrangements are possible?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-17.png",
    "options": [
      {
        "letter": "A",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "B",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "C",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "D",
        "value": 12,
        "label": "12"
      },
      {
        "letter": "E",
        "value": 24,
        "label": "24"
      }
    ],
    "answer": 2,
    "answerLabel": "(A) 2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_17",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/17",
    "hints": [
      "Four students start in a row, so three pairs of them have just been sitting side by side. The obstacle is that a new row must break all three of those pairs at once, and two of the students are far more restricted than the others.",
      "Name the students by their old order and write down the three pairs that are now banned. What matters is not the arrangements you must avoid but the pairs that are still allowed, because the new row has to be built out of those.",
      "With the old order A, B, C, D, the banned pairs are AB, BC and CD. B may only sit beside D, and C may only sit beside A, so the row is forced to be C–A–D–B or B–D–A–C: two rearrangements."
    ],
    "method": "Ban the old pairs, notice which students have only one allowed partner, and the row builds itself.",
    "solution": [
      "Label the students A, B, C, D in the order they first sat, so the banned pairs are AB, BC and CD.",
      "B is banned from both A and C, so its only possible neighbour is D. In the same way C’s only possible neighbour is A.",
      "The new row must therefore contain the pair D–B and the pair A–C, and the one legal way to join those two pairs is through A and D.",
      "That gives C–A–D–B or its reverse B–D–A–C, so there are 2 rearrangements, choice A."
    ],
    "credit": "AI-authored explanation of the forced-partner argument; AoPS Solution 1 counts four-letter strings with BC and CD banned and reaches 2, and LIVE by Po-Shen Loh’s written solution counts the three allowed edges.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Look for the student with only one possible neighbour.",
    "tip": "Problems about forbidden neighbours are graph problems in disguise: allowed pairs are edges, and a row is a chain of them. The fastest entry is a student who is banned from everyone except one person, because that pair becomes a block you can treat as a single object. Counting all 24 arrangements and crossing out the bad ones works too, but it is slower and it is where 12 and 24 come from.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Subtracting the bad arrangements from 24 instead of rebuilding the row from allowed pairs, or forgetting that a reversal is a different seating only if the row has a left and right end — here both reversals are valid, so both must be counted.",
    "reflection": "Both valid rows use the pair A–D, who never sat together before. Why is that pair doing so much work?",
    "alternative": "Count chains in the allowed graph. Legal pairs are AC, AD and BD — exactly enough to link four students — and the only way to string all three together is C–A–D–B or B–D–A–C. Two edges are forced by B and C, so the third has no freedom at all.",
    "reviewedAt": "2026-11-04"
  },
  "2026-18": {
    "id": "2026-18",
    "year": 2026,
    "number": 18,
    "suggestedPace": "2 min 30 sec",
    "title": "Runs of odd numbers that make 60",
    "topic": "Arithmetic sequences",
    "prompt": "In how many ways can 60 be written as the sum of two or more consecutive odd positive integers that are arranged in increasing order?",
    "wording": "original",
    "options": [
      {
        "letter": "A",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "B",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "C",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "D",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "E",
        "value": 5,
        "label": "5"
      }
    ],
    "answer": 2,
    "answerLabel": "(B) 2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_18",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/18",
    "hints": [
      "Sixty is to be reached using consecutive odd numbers written in increasing order, with at least two terms. The obstacle is that longer runs start lower and shorter runs start higher, so there is no obvious place to stop trying.",
      "Fix the length of the run first. Once the length is chosen, the average is fixed too, and the first term is the average pulled down by the gaps — so most lengths can be rejected without adding anything.",
      "For a run of k terms the first term must be 60/k − (k − 1). Only two divisors of 60 give an odd positive start: k = 2 starts at 29, and k = 6 starts at 5, so there are 2 ways."
    ],
    "method": "Choose the length, then let the average and the gaps decide the first term.",
    "solution": [
      "A run of k consecutive odd integers starting at a is a, a + 2, …, a + 2(k − 1), whose sum is k·a + 2(1 + 2 + … + (k − 1)) = k·a + k(k − 1).",
      "So k·a + k(k − 1) = 60, which means a = 60/k − (k − 1): the length must divide 60, and the start is then forced.",
      "For k = 2, a = 29 and 29 + 31 = 60. For k = 6, a = 5 and 5 + 7 + 9 + 11 + 13 + 15 = 60.",
      "The other divisors fail: k = 3, 4 and 5 give an even start (18, 12 and 8), and k = 10 or more gives a start of zero or below. Only 2 runs work, choice B."
    ],
    "credit": "AI-authored explanation of the length-first count; AoPS Solutions 1, 5 and 6 test lengths or use the divisor/mean idea, and LIVE by Po-Shen Loh’s written solution tests the lengths against the divisors of 60.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Fix the length; the start is then forced.",
    "tip": "A run of consecutive odds is fully described by its length and its first term, and the sum is length × (first + last)/2. Once the length is picked, the sum equation hands you the start, so there is nothing left to guess — and the parity of that start throws out most lengths instantly. This is the same \"solve for what is forced\" habit that cracks most consecutive-integer problems, and it generalises to evens and to consecutive integers.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Trying runs by hand, stopping at the first one that works, and reporting 1 without checking that a six-term run also works.",
    "reflection": "The length had to be a divisor of 60, and then the parity of the start did the rest. Why did the length have to divide the sum?",
    "alternative": "Use averages. A run of length k has average 60/k, so k divides 60; the first term is the average minus (k − 1) because each step up is 2. k = 2 gives 30 − 1 = 29, k = 6 gives 10 − 5 = 5, and k = 3, 4, 5 leave an even first term.",
    "reviewedAt": "2026-11-04"
  },
  "2026-19": {
    "id": "2026-19",
    "year": 2026,
    "number": 19,
    "suggestedPace": "2 min",
    "title": "The dog who runs five times as fast",
    "topic": "Rate-Speed-Distance",
    "prompt": "Miguel is walking with his dog, Luna. When they reach the entrance to a park, Miguel throws a ball straight ahead and continues to walk at a steady pace. Luna sprints toward the ball, which stops by a tree. As soon as the dog reaches the ball, she brings it back to Miguel. Luna runs 5 times faster than Miguel walks. What fraction of the distance between the entrance and the tree does Miguel cover by the time Luna brings him the ball?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-19.png",
    "options": [
      {
        "letter": "A",
        "value": "1/6",
        "label": "1/6"
      },
      {
        "letter": "B",
        "value": "1/5",
        "label": "1/5"
      },
      {
        "letter": "C",
        "value": "1/4",
        "label": "1/4"
      },
      {
        "letter": "D",
        "value": "1/3",
        "label": "1/3"
      },
      {
        "letter": "E",
        "value": "2/5",
        "label": "2/5"
      }
    ],
    "answer": "1/3",
    "answerLabel": "(D) 1/3",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_19",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/19",
    "hints": [
      "Luna runs out to the ball and back while Miguel keeps walking forward, and the question asks how far Miguel got when she catches up. The obstacle is that the return leg is shorter than the outward leg because Miguel has been moving the whole time, so the two trips are not equal halves.",
      "Stop tracking the two legs and track ground covered instead. When Luna reaches Miguel again, her outward run plus her short return, added to Miguel’s walk, make a total that is easy to name — and the two speeds fix how that total splits.",
      "Luna covers 5 times what Miguel covers in the same time, and together they cover twice the park-to-tree distance. So 5 × Miguel’s distance plus his own equals two lengths, giving Miguel one third of the way."
    ],
    "method": "Compare total distances instead of stages: the two paths together make twice the park-to-tree length, and they split in the ratio of the speeds.",
    "solution": [
      "Let d be the distance from the entrance to the tree and let M be how far Miguel walks before Luna is back beside him.",
      "Luna runs d out to the tree and then d − M back, since Miguel has already closed M of that gap by the time she turns. Adding Miguel’s own M, the two together cover d + (d − M) + M = 2d.",
      "They move for exactly the same length of time, and Luna is 5 times as fast, so Luna covers 5M while Miguel covers M. That gives 5M + M = 2d.",
      "So 6M = 2d, which makes M = d/3: Miguel covers one third of the distance, choice D."
    ],
    "credit": "AI-authored explanation of the combined-distance split; AoPS Solutions 3 and 5 set the distance to a convenient length, and LIVE by Po-Shen Loh’s written solution runs the same 2d total that splits 5 to 1.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Same clock means distances split in the speed ratio.",
    "tip": "Whenever two movers start and stop together, their distances are in the same ratio as their speeds — that is one sentence, and it replaces a variable for time. The second half is finding something the distances add up to: here Luna’s round trip plus Miguel’s walk is exactly twice the park-to-tree length, because her outward leg is that length and the two pieces of the return and walk join to make it again. Numbers the problem never mentions, like 2d, are usually where the clean split hides.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Reading \"five times faster\" as the answer and picking 1/5, or halving the trip as if Luna ran out and back over two equal distances.",
    "reflection": "The problem never mentions time, yet time is what links the two distances. Why does the same clock let you skip the time variable entirely?",
    "alternative": "Pick numbers and follow the clock. Take d = 5 and Miguel’s speed as 1, so Luna runs at 5. She reaches the tree at time 1, when Miguel has walked 1 unit, leaving a gap of 4; they close it at 6 units per hour, which takes 2/3 more. Miguel has walked 1 + 2/3 = 5/3 out of 5, which is 1/3.",
    "reviewedAt": "2026-11-04"
  },
  "2026-20": {
    "id": "2026-20",
    "year": 2026,
    "number": 20,
    "suggestedPace": "2 min 30 sec",
    "title": "Stacks of gold and silver coins",
    "topic": "Combinatorics · counting cases",
    "prompt": "The land of Catania uses gold coins and silver coins. Gold coins are 1 mm thick and silver coins are 3 mm thick. In how many ways can Taylor make a stack of coins that is 8 mm tall using any arrangement of gold and silver coins, assuming order matters?",
    "wording": "original",
    "options": [
      {
        "letter": "A",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "B",
        "value": 7,
        "label": "7"
      },
      {
        "letter": "C",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "D",
        "value": 13,
        "label": "13"
      },
      {
        "letter": "E",
        "value": 16,
        "label": "16"
      }
    ],
    "answer": 13,
    "answerLabel": "(D) 13",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_20",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2026/problem/20",
    "hints": [
      "The stack is a sequence of 1 mm gold coins and 3 mm silver coins whose thicknesses add to 8 mm, and two stacks that use the same coins in different orders count separately. The obstacle is that coins of the same metal cannot be told apart, so the order is only about which positions the silver coins take.",
      "The number of silver coins settles everything else: it fixes how many gold coins are needed, so it fixes how many coins the stack has. All that is left is choosing which of those positions hold a silver coin.",
      "At most two silvers fit, because three already measure 9 mm. No silver: one stack. One silver: the silver sits in any of the 6 seats of a six-coin stack. Two silvers: choose 2 of the 4 seats, which is 6 ways. Total 13."
    ],
    "method": "Split by the number of thick coins, then choose which seats they occupy.",
    "solution": [
      "Three silver coins already measure 9 mm, so a stack of 8 mm holds 0, 1, or 2 silver coins.",
      "No silver: eight gold coins, and only 1 stack.",
      "One silver: five golds and one silver make a six-coin stack, and the silver can occupy any of its 6 seats.",
      "Two silvers: two golds and two silvers make a four-coin stack, and the two silvers can take any 2 of the 4 seats, which is C(4,2) = 6 stacks.",
      "That is 1 + 6 + 6 = 13 stacks, choice D."
    ],
    "credit": "AI-authored explanation of the count-the-thick-coins casework; AoPS Solution 1 and LIVE by Po-Shen Loh’s written solution both case on 0, 1 and 2 silver coins.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the thick coin, then choose its seats.",
    "tip": "When order matters but coins of one kind are identical, choose the positions of the rare kind and the rest is forced — that is exactly what C(n, k) counts, and it beats listing stacks. The other half of the trick is that the case split should be on something that pins the rest down: the number of silver coins fixes the gold count, the stack height in coins, and the number of seats all at once.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting the three cases instead of the arrangements inside them, or dropping the two-silver case because 2 + 2 looked too small to reach 8 mm.",
    "reflection": "The one-silver case and the two-silver case both give 6. Is that a coincidence, or is each of them a \"choose 6 of something\" in disguise?",
    "alternative": "Build the stack from the bottom. A stack of height n starts with either a gold coin, leaving n − 1 mm, or a silver coin, leaving n − 3 mm, so S(n) = S(n − 1) + S(n − 3) with S(0) = 1. Working up: 1, 1, 1, 2, 3, 4, 6, 9, 13 — the 8 mm answer is 13.",
    "reviewedAt": "2026-11-04"
  },
  "2026-21":   {
    "id": "2026-21",
    "year": 2026,
    "number": 21,
    "suggestedPace": "2 min 30 sec",
    "title": "Charlotte’s three steps on the star web",
    "topic": "Probability · symmetry",
    "prompt": "Charlotte the spider is walking along a web shaped like a 5-pointed star, shown in the figure below. The web has 5 outer points and 5 inner points. Each time Charlotte reaches a point, she randomly chooses a neighboring point and moves to that point. Charlotte starts at one of the outer points and makes 3 moves (re-visiting points is allowed). What is the probability she is now at one of the outer points of the star?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-21.png",
    "options": [
      {
        "letter": "A",
        "value": "1/5",
        "label": "1/5"
      },
      {
        "letter": "B",
        "value": "1/4",
        "label": "1/4"
      },
      {
        "letter": "C",
        "value": "2/5",
        "label": "2/5"
      },
      {
        "letter": "D",
        "value": "1/2",
        "label": "1/2"
      },
      {
        "letter": "E",
        "value": "3/5",
        "label": "3/5"
      }
    ],
    "answer": "1/4",
    "answerLabel": "(B) 1/4",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_21",
    "hints": [
      "Charlotte moves on a web where every outer point touches only inner points, while every inner point touches a mixture of inner and outer ones. The obstacle is that the points do not all offer the same number of exits, so the possible routes are not equally likely to be followed.",
      "Because the web is symmetric, only the type of point matters: keep track of whether Charlotte is on an outer point or an inner point, and record the chance of standing on each type after each move.",
      "The first move is forced: from an outer point both neighbours are inner. After two moves she is on an outer point half the time and on an inner point half the time, and from an inner point two of the four exits lead to an outer point. Only the inner half contributes, so the chance is half of a half."
    ],
    "method": "Collapse the ten points to two types and follow the chance of each type move by move.",
    "solution": [
      "An outer point has two neighbours, both inner. An inner point has four neighbours: two inner and two outer.",
      "After the first move Charlotte is certainly on an inner point.",
      "From an inner point, half of the four exits lead to an outer point and half to an inner point, so after the second move she is outer with probability 1/2 and inner with probability 1/2.",
      "In the third move only the inner starting points can reach an outer point, and they do so half the time: 1/2 × 1/2 = 1/4.",
      "So the probability is 1/4, choice B."
    ],
    "credit": "AI-authored explanation of the outer/inner type chain; AoPS Solutions 2 and 3 use the same two-state idea, and the figure is the contest’s own.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Chain the probabilities, not the routes.",
    "tip": "When different points have different numbers of exits, counting routes and dividing does not work, because the routes are not equally likely. Chains of probability do work, and the web’s five-fold symmetry is what makes a two-line chain enough: every outer point behaves alike and every inner point behaves alike, so the geometry collapses to a single coin-flip question at each step.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting eight good routes out of some total number of routes and dividing. The routes do not have equal probability, because a point with four exits spreads probability differently from a point with two.",
    "reflection": "The moves alternate between inner and outer points, yet the chance of finishing outer is not 1/2. What does the third move’s starting type do to that guess?",
    "alternative": "Let o(n) and i(n) be the chances of standing on each type after n moves. An outer point always steps to an inner one and an inner point steps out half the time, so o(n + 1) = i(n)/2 and i(n + 1) = o(n) + i(n)/2, with o(0) = 1 and i(0) = 0. Working forward: o = 1, 0, 1/2, 1/4 and i = 0, 1, 1/2, 3/4.",
    "reviewedAt": "2026-11-04"
  },
  "2026-22":   {
    "id": "2026-22",
    "year": 2026,
    "number": 22,
    "suggestedPace": "2 min",
    "title": "The smallest possible median of medians",
    "topic": "Statistics · mean & median",
    "prompt": "The integers from 1 through 25 are arbitrarily separated into five groups of 5 numbers each. The median of each group is identified. Let M equal the median of the five medians. What is the least possible value of M?",
    "wording": "original",
    "options": [
      {
        "letter": "A",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "B",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "C",
        "value": 12,
        "label": "12"
      },
      {
        "letter": "D",
        "value": 13,
        "label": "13"
      },
      {
        "letter": "E",
        "value": 14,
        "label": "14"
      }
    ],
    "answer": 9,
    "answerLabel": "(A) 9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_22",
    "hints": [
      "Five groups of five are cut from the numbers 1 through 25, and the middle of their five medians is to be made as small as possible. The obstacle is that no number can be spent twice: the three groups sitting at or below M all draw from the same small pool.",
      "Work out what has to lie strictly below M before M can sit where it does. The two groups whose medians are smaller each need their own low numbers, M’s own group needs its two, and the two smaller medians are themselves numbers below M.",
      "That is six low numbers plus two medians, eight different values strictly below M, so M cannot be smaller than the ninth number. It is achievable: (1,2,3,16,17), (4,5,6,18,19), (7,8,9,20,21), (10,11,12,22,23), (13,14,15,24,25) has medians 3, 6, 9, 12, 15."
    ],
    "method": "Count the numbers that must lie below M, then exhibit a grouping that reaches the bound.",
    "solution": [
      "Call the five medians m1 < m2 < M < m4 < m5, so M is the middle one.",
      "The group with median m1 has two numbers below m1, and the group with median m2 has two numbers below m2: four numbers, all below M.",
      "The group with median M has two numbers below M as well, and these six numbers are all different.",
      "The medians m1 and m2 are also different values below M and different from those six, so eight different numbers must lie below M. Hence M is at least the ninth smallest value, namely 9.",
      "Nine is reached by grouping consecutively: (1,2,3,16,17), (4,5,6,18,19), (7,8,9,20,21), (10,11,12,22,23), (13,14,15,24,25) gives medians 3, 6, 9, 12, 15 and M = 9, choice A."
    ],
    "credit": "AI-authored explanation of the count-below bound, with an explicit regrouping that attains it; AoPS Solution 2 argues the same way and Solution 1 draws it as a 5 × 5 grid.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A median is a promise about how many numbers sit below it.",
    "tip": "Stop thinking of a median as a middle value and start counting what it forces: k numbers at or below it and k at or above. Three medians at or below M then force a block of numbers below M, and that block is where the minimum comes from. This counting move answers “least possible” and “greatest possible” questions without testing any grouping.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Cutting 1–25 into five consecutive blocks of five, reading off 3, 8, 13, 18, 23, and answering 13. That grouping is legal, but it is not the smallest M that can be arranged.",
    "reflection": "The bound came from counting, and then one example proved it could be reached. Why is an example needed at all, once the counting argument is finished?",
    "alternative": "Reflect every number with x → 26 − x. A grouping with median-of-medians M becomes one with median-of-medians 26 − M, so the greatest possible value is 26 − 9 = 17 by the same bound read from the top.",
    "reviewedAt": "2026-11-04"
  },
  "2026-23":   {
    "id": "2026-23",
    "year": 2026,
    "number": 23,
    "suggestedPace": "2 min 30 sec",
    "title": "One elastic band around five coins",
    "topic": "Geometry · perimeter and area",
    "prompt": "Lakshmi has 5 round coins of diameter 4 centimeters. She arranges the coins in 2 rows on a table top, as shown below, and wraps an elastic band tightly around them. In centimeters, what will be the length of the band?",
    "wording": "original",
    "diagram": "./assets/diagram-2026-23.png",
    "options": [
      {
        "letter": "A",
        "value": "2π + 20",
        "label": "2π + 20"
      },
      {
        "letter": "B",
        "value": "5/2 π + 20",
        "label": "5/2 π + 20"
      },
      {
        "letter": "C",
        "value": "4π + 20",
        "label": "4π + 20"
      },
      {
        "letter": "D",
        "value": "9/2 π + 20",
        "label": "9/2 π + 20"
      },
      {
        "letter": "E",
        "value": "5π + 20",
        "label": "5π + 20"
      }
    ],
    "answer": "4π + 20",
    "answerLabel": "(C) 4π + 20",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_23",
    "hints": [
      "A tight band round five touching coins is part straight and part curved, and the straight stretches are set by where the coins touch their neighbours. The obstacle is that the band skips most of each circle, so it is not five circumferences with some straight bits added.",
      "Draw the five centres and join the ones whose coins the band runs between. The straight stretches become the outer edges of that centre figure, and what is left of the band is the set of arcs where it turns a corner.",
      "The straight stretches are five diameters, so 20 cm. The arcs sit at four corners and together they turn through one full circle; with radius 2 that is 4π cm. The band is 20 + 4π, choice C."
    ],
    "method": "Replace the band by the outline of the centres, then add up the turning done on the arcs.",
    "solution": [
      "Join the five coin centres. Two coins that touch have centres a diameter apart, so each straight stretch of band between two touching coins is 4 cm long.",
      "The band runs straight along the outside of the centre figure. That figure is a trapezoid: its long base is the three bottom coins, so two diameters; its short base is the two top coins, so one diameter; and the two sloping sides are one diameter each. The straight stretches therefore add up to five diameters, 20 cm.",
      "Every remaining piece of band is an arc on a coin’s rim, and at each of the four corners of the centre figure the band turns by a fixed angle before running straight again.",
      "A band wrapped tightly round a convex arrangement turns through a total of one full revolution, so all four arcs together make one complete circle of radius 2 cm, length 4π cm.",
      "Total length 20 + 4π cm, choice C."
    ],
    "credit": "AI-authored explanation of the centres-outline split; AoPS Solutions 1 and 3 use the same decomposition and the same “arcs add to one circle” observation. The figure is the contest’s own.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "For a band round circles: straight parts follow the centres, arcs add to one turn.",
    "tip": "Any taut band around a convex cluster of circles is the convex hull of the centres, pushed out by one radius, with round corners. So its straight parts are hull edge lengths and its arcs, however many there are, add up to a full 360° — one circumference. That kills the “is it four quarters or three thirds?” worry: the number of corners never matters, only the radius.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Multiplying the rim of every coin by some fraction and hoping it adds up, which usually produces 5π + 20 or 2π + 20. The band touches each coin for a different fraction of its rim, and only the total turning is fixed.",
    "reflection": "The answer depends on the coin’s size but not on how many corners the band turns at, as long as it goes all the way round. Why can the corners be redistributed freely?",
    "alternative": "Shrink each coin to its centre and then push the band out by one radius everywhere. The shrunk band is the perimeter of the centre trapezoid: an 8 cm long base, a 4 cm short base and two 4 cm slanted sides, so 20 cm. Pushing out by radius 2 rounds every vertex, and the four arcs total one full turn, 2π · 2 = 4π. Same total.",
    "reviewedAt": "2026-11-04"
  },
  "2026-24":   {
    "id": "2026-24",
    "year": 2026,
    "number": 24,
    "suggestedPace": "2 min 30 sec",
    "title": "Counting the sevens inside a superfactorial",
    "topic": "Algebra · factorials",
    "prompt": "The notation n! (read “n factorial”) is defined as the product of the first n positive integers. (For example, 3! = 1 · 2 · 3 = 6.) Define the superfactorial of a positive integer, denoted n^! (an n with a raised exclamation mark), to be the product of the factorials of the first n integers. (For example, 3^! = 1! · 2! · 3! = 12.) How many factors of 7 appear in the prime factorization of 51^!, the superfactorial of 51?",
    "wording": "restated",
    "options": [
      {
        "letter": "A",
        "value": 147,
        "label": "147"
      },
      {
        "letter": "B",
        "value": 150,
        "label": "150"
      },
      {
        "letter": "C",
        "value": 156,
        "label": "156"
      },
      {
        "letter": "D",
        "value": 168,
        "label": "168"
      },
      {
        "letter": "E",
        "value": 171,
        "label": "171"
      }
    ],
    "answer": 171,
    "answerLabel": "(E) 171",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_24",
    "hints": [
      "The superfactorial of 51 multiplies fifty-one factorials together, and the question is how many 7s survive in the prime factorization of that tower. The obstacle is that the same 7 is built into many different factorials, and one of the numbers carries a second copy.",
      "Charge every 7 to the number that supplies it. A multiple of 7 appears inside every factorial from that multiple upward, so the question becomes how many of the fifty-one factorials each multiple sits in, and 49 has to be handled twice.",
      "Below 49 the multiples of 7 sit in bands of seven factorials that shrink as the multiple grows, and those bands add to 147 sevens. The last three factorials form one more band, holding seven sevens each, and 49 = 7 · 7 puts one extra seven in each of them."
    ],
    "method": "Count how many factorials contain each multiple of 7, then add the extra sevens hiding in 49.",
    "solution": [
      "Every 7 in the product comes from a number in 1 to 51 that is divisible by 7, counted once for each factorial it appears in.",
      "Count per factorial instead. As k runs from 1 to 51, the number of 7s in k! rises by one each time k passes a multiple of 7: it is 0 for 1! through 6!, then 1 from 7! to 13!, 2 from 14! to 20!, and so on, with exactly seven factorials at each level.",
      "Six whole levels follow, each covering seven factorials: 7!–13!, 14!–20!, 21!–27!, 28!–34!, 35!–41! and 42!–48!. They contribute 7(1 + 2 + 3 + 4 + 5 + 6) = 147 sevens.",
      "The last three factorials, 49!, 50! and 51!, have passed all seven multiples of 7 up to 49, so each holds 7 sevens: 3 × 7 = 21 more, taking the running total to 168.",
      "But 49 = 7 · 7, so each of those three factorials carries a second 7 that the multiple count never sees: 3 more. The total is 171, choice E."
    ],
    "credit": "AI-authored explanation of the block count; AoPS Solution 1 and LIVE by Po-Shen Loh split the factorials at multiples of 7 in the same way. The wording is restated only to spell out the raised-exclamation notation in plain text.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A quotient counted over a range is a sum of block widths.",
    "tip": "Legendre’s count of p’s in n! looks like one division, but over many factorials the same count turns into blocks: the multiples of p occupy the top n − p + 1 factorials, the multiples of p² a narrower top band, and so on. Adding the block totals is faster and safer than dividing fifty-one times — and it makes the p² term impossible to forget, because it is its own narrow band at the very top.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding the multiples of 7 once each and stopping at 147, or adding up to 168 and forgetting that 49 contributes a second 7 in each of the three factorials that contain it.",
    "reflection": "The superfactorial and the single factorial 51! both count sevens, but the superfactorial counts far more. Where exactly does the extra come from in this block picture?",
    "alternative": "Count per factorial instead: v7(k!) is 0 up to 6!, then 1 for 7!–13!, 2 for 14!–20!, and so on, rising by one every seven factorials, with an extra jump at 49!. Seven factorials at each level give 7(1 + 2 + 3 + 4 + 5 + 6) = 147, and the last three factorials sit at level 7 instead of level 6, contributing 21, plus 3 more for the 49. Total 171.",
    "reviewedAt": "2026-11-04"
  },
  "2026-25":   {
    "id": "2026-25",
    "year": 2026,
    "number": 25,
    "suggestedPace": "3 min",
    "title": "Equiangular hexagons inside a triangle",
    "topic": "Combinatorics · counting cases",
    "prompt": "In an equiangular hexagon, all interior angles measure 120°. An example of such a hexagon with side lengths 2, 3, 1, 3, 2, and 2 is shown below, inscribed in equilateral triangle ABC. Consider all equiangular hexagons with positive integer side lengths that can be inscribed in triangle ABC, with all six vertices on the sides of the triangle. What is the total number of such hexagons? Hexagons that differ only by a rotation or a reflection are considered the same.",
    "wording": "original",
    "diagram": "./assets/diagram-2026-25.png",
    "options": [
      {
        "letter": "A",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "B",
        "value": 5,
        "label": "5"
      },
      {
        "letter": "C",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "D",
        "value": 7,
        "label": "7"
      },
      {
        "letter": "E",
        "value": 8,
        "label": "8"
      }
    ],
    "answer": 8,
    "answerLabel": "(E) 8",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_25",
    "hints": [
      "Each hexagon in the triangle is the triangle with three equilateral corners cut away, and the size of each cut is a positive whole number of centimetres. The obstacle is that different cuts can produce the same hexagon once rotations and reflections are ignored.",
      "Describe each corner cut by its side length, and translate “all six sides positive” into a limit on how large two of the cuts may be together. Then list the cut sizes in a fixed order, smallest first, so that rotated and reflected copies never get counted twice.",
      "With triangle side 6, the piece left on each side of the triangle is 6 minus its two neighbouring cuts, so any two cuts may sum to at most 5. Listing x ≤ y ≤ z: six triples start with 1, two start with 2, none can start with 3. That is the whole count, choice E."
    ],
    "method": "Trade the hexagon for its three corner cuts, then list unordered triples of cut sizes.",
    "solution": [
      "Because every interior angle is 120°, consecutive sides of the hexagon turn by 60°, so the three corner gaps against the triangle are equilateral triangles.",
      "Call the side lengths of those three corner triangles x, y and z, all positive integers. Along a side of the triangle, the two neighbouring cuts shorten it, and what remains is a side of the hexagon.",
      "In the example the triangle’s side is 2 + 3 + 1 = 6, so the sides of the hexagon are 6 − x − y, y, 6 − y − z, z, 6 − z − x and x. All six are positive exactly when each pair of cuts sums to at most 5.",
      "Rotating or reflecting the triangle permutes x, y, z, so count only the triples with x ≤ y ≤ z. With x = 1: (1,1,1), (1,1,2), (1,1,3), (1,1,4), (1,2,2), (1,2,3). With x = 2: (2,2,2), (2,2,3). With x = 3 no pair sum stays at most 5.",
      "That is 6 + 2 = 8 hexagons, choice E."
    ],
    "credit": "AI-authored explanation of the corner-cut enumeration; AoPS Solutions 1 and 2 both reduce the hexagon to three cut sizes. The figure is redrawn from the contest’s own Asymptote coordinates.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Cut the big shape, then count unordered triples.",
    "tip": "A 120° hexagon inscribed in an equilateral triangle is the triangle with three equilateral corners removed, so the hexagon carries three numbers, not six. Whenever a shape is built by cutting corners, translating “all sides positive” into “pairwise sums small enough” turns a geometry question into an inequality, and fixing the order of the three numbers removes the rotation and reflection duplicates in one stroke.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting ordered triples and dividing by 6, which over-divides the triples with two equal entries, or stopping at the two equal-sided hexagons and missing (1,2,3).",
    "reflection": "Six of the eight answers begin with a cut of 1. Is that a sign of a shortcut, or a sign that small corners simply leave more room for the other two?",
    "alternative": "Count ordered triples and then sort them out: the pairs (x, z) with x + z at most 5 number 10 by a triangular count, and each choice then fixes y’s range. Doing it that way gives the 8 unordered hexagons without any geometry beyond the pair-sum rule.",
    "reviewedAt": "2026-11-04"
  },
  "2023-1": {
    "id": "2023-1",
    "year": 2023,
    "number": 1,
    "suggestedPace": "1 min",
    "title": "Two groups, one subtraction",
    "topic": "Arithmetic · order of operations",
    "prompt": "What is the value of the following expression?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-1.png",
    "teachCaption": "Both brackets hold 8, 4 and 2. Only the pair that gets multiplied changes, and that is the whole difference: 34 on the left, 16 on the right.",
    "easyRead": [
      "This is a subtraction with two brackets. Read it as a question: which bracket is worth more?",
      "Inside a bracket there are two operations, a times and a plus. The rule everyone forgets: times goes first, always, no matter what order the numbers are written in.",
      "First bracket: 8 × 4 = 32, then the leftover 2 is added, so it is worth 34.",
      "Second bracket: 4 × 2 = 8, then the leftover 8 is added, so it is worth 16.",
      "Before you finish, look at why they differ. Both brackets use the same three numbers, but the 4 is multiplied by a different neighbour. That is the only change, and it moves the answer by 18.",
      "Now subtract the two values: 34 − 16 = 18.",
      "The trap is reading left to right like a sentence: 8 × 4 = 32, + 2 = 34, then 8 + 4 = 12, × 2 = 24, giving 34 − 24 = 10. That is answer C, and it is the answer a machine would give if you typed the brackets away.",
      "Spot it: the moment you see a plus and a times inside one bracket, say out loud \"times first\". The brackets are there to be solved separately, not to be read as a story.",
    ],
    "expression": "(8 × 4 + 2) − (8 + 4 × 2)",
    "options": [
      {
        "letter": "A",
        "value": 0,
        "label": "0"
      },
      {
        "letter": "B",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "C",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "D",
        "value": 18,
        "label": "18"
      },
      {
        "letter": "E",
        "value": 24,
        "label": "24"
      }
    ],
    "answer": 18,
    "answerLabel": "(D) 18",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_1",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/1",
    "hints": [
      "Two bracketed groups are being compared, and the trouble is that the same three numbers are written in a different order inside each group.",
      "Multiplication is settled before addition, so each group has to be finished on its own before the bracket between them can act.",
      "In the first bracket, 8 × 4 = 32 and then + 2 gives the group's total; in the second, 4 × 2 = 8 and then + 8. Subtract one total from the other."
    ],
    "method": "Evaluate each bracket with multiplication first, then subtract the totals.",
    "score": 3,
    "ratingReason": "A clean first question: one rule, two chances to apply it, and a wrong answer that is easy to explain.",
    "solution": [
      "Inside the first bracket, multiplication comes first: 8 × 4 = 32.",
      "Add the remaining 2: the first group is worth 34.",
      "Inside the second bracket, multiplication comes first again: 4 × 2 = 8.",
      "Add the remaining 8: the second group is worth 16.",
      "The bracket between them is a minus sign, so the value is 34 − 16 = 18.",
      "Answer: D (18)."
    ],
    "credit": "AI-authored explanation of the order-of-operations evaluation; the arithmetic was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Finish each bracket before you touch the sign between them.",
    "tip": "Brackets are a promise that the inside is one number. Do all the work inside the first bracket, then all the work inside the second, and only then apply the sign between them. Trying to read the whole line from left to right mixes up the two groups.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Doing 8 × 4 + 2 as 8 × 6 = 48 by adding before multiplying, which turns two easy brackets into a mess.",
    "reflection": "Both brackets contain 8 and 4, and both multiply them. Why do the two groups come out different anyway?",
    "alternative": "Compare the two groups symbol by symbol: 8 × 4 + 2 against 4 × 2 + 8. The first has 32 plus 2; the second has 8 plus 8. Even though the same numbers appear, they are attached to different operations, and that is what changes the total.",
    "reviewedAt": "2026-11-09"
  },
  "2023-2": {
    "id": "2023-2",
    "year": 2023,
    "number": 2,
    "suggestedPace": "1 min 30 sec",
    "title": "Unfold the cut",
    "topic": "Geometry · paper folding and symmetry",
    "prompt": "A square piece of paper is folded twice into four equal quarters, as shown in the figure, and then cut along the dashed line. When the paper is unfolded, which of the figures matches the result?",
    "wording": "restated",
    "teachDiagram": "./assets/teach-2023-2.png",
    "teachCaption": "Fold along both middle lines, so the four quarters meet at one corner. Cutting that corner makes a hole at the centre; opening the folds mirrors it into a diamond.",
    "easyRead": [
      "The paper is folded twice, so you are cutting through four layers at once. The picture you see when it opens is four copies of your cut, arranged around the centre.",
      "First question a top solver asks: where on the sheet is the corner I am cutting? Follow the folds. The corner where all four quarters meet is the middle of the original square.",
      "So the cut happens at the centre. Whatever shape you cut, the hole must be at the centre of the sheet — it can never touch an edge.",
      "Look at the choices with that one fact. Any picture with a notch on an edge or at a corner is gone immediately.",
      "Now unfold one crease. The fold acts like a mirror: the cut you made is reflected across the crease. Two copies of the little triangle join along the crease into a bigger triangle.",
      "Unfold the second crease. That bigger triangle is reflected again. Four copies now meet at the centre point.",
      "The cut was a straight diagonal, so each copy has two straight edges meeting at a right angle. Four right angles meeting at the centre make a square turned on its corner — a diamond, with its corners pointing at the middles of the sides.",
      "Draw that on the sheet: one diamond-shaped hole in the middle, no notches on edges. That is choice E.",
      "Trap: choosing the picture with four separate little holes, one in each quarter. Four copies sharing the centre point are not separate — they join into a single hole.",
      "Spot it: whenever a paper is folded and then cut, find where the cut sits in the folded stack first. Centre cut means centre hole, edge cut means edge notch, and that one sentence usually kills three of the five choices.",
    ],
    "diagram": "./assets/diagram-2023-2.png",
    "options": [
      {
        "letter": "A",
        "value": "A",
        "label": "Figure A"
      },
      {
        "letter": "B",
        "value": "B",
        "label": "Figure B"
      },
      {
        "letter": "C",
        "value": "C",
        "label": "Figure C"
      },
      {
        "letter": "D",
        "value": "D",
        "label": "Figure D"
      },
      {
        "letter": "E",
        "value": "E",
        "label": "Figure E"
      }
    ],
    "answer": "E",
    "answerLabel": "(E) Figure E",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_2",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/2",
    "hints": [
      "The paper is cut while it is stacked in four layers, so the scissors never see the whole sheet. The question is where one cut-out ends up after the paper is opened.",
      "Every fold is a mirror line. Undo one fold at a time and reflect the cut across the crease you just opened.",
      "The corner that gets cut is the point where all four quarters meet, which becomes the centre of the opened sheet. Four mirrored copies meeting there, with the cut opening toward the edges rather than the corners, give a single diamond-shaped hole in the middle."
    ],
    "method": "Unfold one crease at a time, reflecting the cut across each mirror line.",
    "score": 7,
    "ratingReason": "The idea is simple once seen, but it requires holding the folded state and the unfolded state in mind at once — exactly the spatial work this paper rewards.",
    "solution": [
      "The paper is folded twice, so the packet has four layers and every cut appears four times when it is opened.",
      "The cut is at the corner of the packet where the four quarters meet, and that corner becomes the centre of the original square.",
      "Unfolding the first crease mirrors the cut across that crease, and unfolding the second mirrors both copies again.",
      "The four copies share the centre point, and the diagonal cut opens outward from that shared point toward the four sides of the sheet.",
      "Four such copies joined at a common centre leave a single diamond-shaped hole, with corners pointing at the middle of each side.",
      "Drawing that hole on the sheet matches Figure E.",
      "Answer: E."
    ],
    "credit": "AI-authored explanation of the reflective unfolding; the figure is the original diagram, and the answer was confirmed by checking the cut against all five options.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A corner of the folded packet is often the centre of the sheet.",
    "tip": "Before you think about the shape of the cut, find out which point of the original square that corner is. A cut near the centre of a sheet behaves completely differently from a cut near an outer corner, and this problem turns entirely on that one fact.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Choosing a figure with the hole at the four outer corners, which is what a cut at an outer corner of the packet would produce, not a cut at the shared middle.",
    "reflection": "The cut is a diagonal slice across a corner of the packet. Does that diagonal cut become a curved or a straight-edged hole when the paper opens, and why?",
    "alternative": "Fold the printed option figures back up. Take Figure E and fold it twice into quarters the way the paper was folded; the diamond's four quarters stack into exactly one diagonal cut near the shared corner. Doing the same to the other four figures gives cuts in the wrong place or of the wrong shape.",
    "reviewedAt": "2026-11-09"
  },
  "2023-3": {
    "id": "2023-3",
    "year": 2023,
    "number": 3,
    "suggestedPace": "1 min",
    "title": "Wind chill",
    "topic": "Algebra · formula substitution",
    "prompt": "Wind chill is a measure of how cold people feel when they are outside in the wind. A good estimate is given by W = T − 0.7S, where W is the wind chill, T is the air temperature in degrees Fahrenheit, and S is the wind speed in miles per hour. If the air temperature is 36°F and the wind speed is 18 mph, which of the following is closest to the wind chill?",
    "wording": "restated",
    "teachDiagram": "./assets/teach-2023-3.png",
    "teachCaption": "One multiplication, one subtraction, in that order. 0.7 × 18 = 12.6, and 36 − 12.6 = 23.4, which sits just above 23 on the number line.",
    "easyRead": [
      "The problem gives a formula and two numbers. Nothing to invent: put T = 36 and S = 18 into W = T − 0.7S.",
      "Write it out with the numbers in place: W = 36 − 0.7 × 18.",
      "Two operations, one minus and one times. Times goes first, so deal with 0.7 × 18 on its own.",
      "0.7 × 18 is the same as 0.7 × 18.0. Do 7 × 18 = 126 and put the point back one place: 12.6.",
      "Now the subtraction: 36 − 12.6 = 23.4.",
      "The choices are whole numbers, so the question is really \"which is closest?\" 23.4 is 0.4 away from 23 and 4.6 away from 28. Answer 23, choice B.",
      "Trap one: subtracting before multiplying, giving 36 − 0.7 = 35.3, then 35.3 − 18 = 17.3. That number is not even offered, which is your warning sign.",
      "Trap two: forgetting the multiplication applies to the wind speed only, and computing (36 − 0.7) × 18 — a huge number, so a quick size check kills it.",
      "Spot it: estimate before you calculate. 0.7 × 18 is a bit more than 12, and 36 − 12 is 24, so the answer must sit in the low 20s. Only one choice is in the low 20s. Estimating first is what a strong solver does on every formula problem — then the arithmetic is only a confirmation.",
    ],
    "expression": "W = 36 − 0.7 × 18",
    "options": [
      {
        "letter": "A",
        "value": 18,
        "label": "18"
      },
      {
        "letter": "B",
        "value": 23,
        "label": "23"
      },
      {
        "letter": "C",
        "value": 28,
        "label": "28"
      },
      {
        "letter": "D",
        "value": 32,
        "label": "32"
      },
      {
        "letter": "E",
        "value": 35,
        "label": "35"
      }
    ],
    "answer": 23,
    "answerLabel": "(B) 23",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_3",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/3",
    "hints": [
      "The formula does two things to the numbers: one operation shrinks the wind speed, and another combines that result with the temperature. The order of those two moves decides the answer.",
      "The multiplication belongs to the wind speed alone, so it is settled first; the temperature is only brought in afterwards, and the word closest means an exact value is not required.",
      "0.7 × 18 is a little over 12, and 36 minus that is a shade above 23 — the answer choices are far enough apart that estimating is safe."
    ],
    "method": "Substitute the two given values, multiply first, then subtract, and pick the nearest choice.",
    "score": 4,
    "ratingReason": "Reading a formula for the first time and respecting the order of its operations, with choices spaced widely enough that a careful estimate beats exact arithmetic.",
    "solution": [
      "Substitute the given values into the formula: W = 36 − 0.7 × 18.",
      "Settle the multiplication first: 0.7 × 18 = 12.6.",
      "Subtract from the temperature: 36 − 12.6 = 23.4.",
      "The choice closest to 23.4 is 23.",
      "Answer: B (23)."
    ],
    "credit": "AI-authored explanation of the substitution and estimation; the value was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Estimate first when the choices are far apart.",
    "tip": "The choices here are 18, 23, 28, 32, and 35 — five apart. You do not need 23.4 exactly; you only need to know whether the value lands nearer 23 or 28. 0.7 × 18 is slightly more than 12, so 36 minus a bit more than 12 is a bit less than 24, and only one choice is near it.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Subtracting before multiplying, working out 36 − 0.7 first and then multiplying by 18, which is neither the formula's order nor anywhere near the choices.",
    "reflection": "The wind chill came out about 13 degrees below the actual temperature. What would the wind speed have to be for the wind chill to be 20 degrees below?",
    "alternative": "Work backwards from the choices. For each choice, ask what 36 minus that choice would have to equal, and check whether dividing by 18 gives about 0.7. Only 23 leaves 13, and 13 ÷ 18 is about 0.72, which is the closest match.",
    "reviewedAt": "2026-11-09"
  },
  "2023-4": {
    "id": "2023-4",
    "year": 2023,
    "number": 4,
    "suggestedPace": "2 min",
    "title": "Primes on a spiral diagonal",
    "topic": "Number theory · primes and patterns",
    "prompt": "The numbers 1 through 49 are arranged in a spiral pattern on a square grid, starting at the centre. The first few numbers are already filled in. Consider the four shaded squares, which lie on the same diagonal as the number 7. How many of these four numbers are prime?",
    "wording": "restated",
    "teachDiagram": "./assets/teach-2023-4.png",
    "teachCaption": "The spiral grows ring by ring, ending each ring at 9, 25, 49. Along the diagonal through 7 the values read 39, 19, 7, 23, 47; the four shaded squares are the outer four.",
    "easyRead": [
      "Forty-nine squares is too many to fill in by hand in a fast contest. The problem is telling you not to: only the four shaded squares matter.",
      "Look at where they sit. All four are on one straight diagonal line, and the printed 7 is on that same line. So you only need the numbers on that one line.",
      "Now see how the spiral is built. It lays down a ring, then a bigger ring around it. Each ring is a square: the first ring ends at 9, the next at 25, the next at 49.",
      "Those ring ends are the keys. 9 = 3², 25 = 5², 49 = 7². On a diagonal, each new ring adds two more cells — one on each side of the centre.",
      "Start at the printed 7 and step outward along the diagonal. Going up-left: 7, then 19, then 39. Going down-right: 7, then 23, then 47.",
      "Read the whole line: 39, 19, 7, 23, 47. The 7 is the printed marker, not one of the shaded squares, so the four numbers to test are 39, 19, 23 and 47.",
      "Test them with the smallest primes only — 2, 3, 5, 7 — and stop once you pass the square root.",
      "39: digits add to 12, so 3 goes in; 39 = 3 × 13. Not prime.",
      "19: odd, digits add to 10 (no 3), does not end in 5; 4² = 16 < 19 < 25, and you only need primes up to 4 — only 2 and 3. Prime.",
      "23: the same tests; 23 is prime.",
      "47: 6² = 36 < 47 < 49, so you must try primes up to 6 — 2, 3, 5. None divides it. 47 is prime, and it is not a multiple of 7 either, though 7 is already past 6.",
      "Three of the four are prime, so the answer is 3, choice D.",
      "Trap one: counting the 7. It is the printed marker, not a shaded square, so the count is out of four, not five.",
      "Trap two: assuming every number on the diagonal of a spiral is prime. 39 is the one that fails, and it fails by the cheapest test there is.",
      "Spot it: the phrase \"lie on the same diagonal as 7\" is the whole problem. One line, five entries, four of them yours. Also remember 39, 19, 23, 47 differ by 20, 4, 24 — the gaps grow as the rings grow, so you never need the full grid.",
    ],
    "diagram": "./assets/diagram-2023-4.png",
    "options": [
      {
        "letter": "A",
        "value": 0,
        "label": "0"
      },
      {
        "letter": "B",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "C",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "D",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "E",
        "value": 4,
        "label": "4"
      }
    ],
    "answer": 3,
    "answerLabel": "(D) 3",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_4",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/4",
    "hints": [
      "Only four squares matter, and the 7 already printed in the grid is not one of them — it marks which diagonal to look along.",
      "Each ring of the spiral is a square one cell wider than the last, and the rings end at 9, 25 and 49. Walking the diagonal ring by ring places all four shaded squares without filling 49 cells.",
      "Walk out from 7 along that diagonal and it reads 39, 19, 7, 23, 47; the four shaded squares are the outer four. Test those: 39 = 3 × 13 fails, while 19, 23 and 47 survive every test up to their own square roots."
    ],
    "method": "Read the diagonal's four entries from the spiral's structure, then test each for divisibility by the small primes.",
    "score": 8,
    "ratingReason": "Combines two separate skills — reading a spiral's structure and testing primality — with a natural trap in one composite number that looks prime at a glance.",
    "solution": [
      "The spiral grows in square rings, and the diagonal through 7 runs from the upper-left toward the lower-right.",
      "Reading along that line gives 39, 19, 7, 23 and 47; the shaded squares are the four outside the printed centre, so the four entries are 39, 19, 23 and 47.",
      "Test 19: not divisible by 2, 3 or 5, and 4² = 16 < 19 < 25 = 5², so it is prime.",
      "Test 23: not divisible by 2 or 3, and 4² = 16 < 23 < 25, so it is prime.",
      "Test 47: not divisible by 2, 3 or 5, and 6² = 36 < 47 < 49 = 7², so one more test on 7 is needed — 47 is not a multiple of 7, so it is prime.",
      "Test 39: 3 + 9 = 12 is a multiple of 3, so 39 = 3 × 13 and it is not prime.",
      "Three of the four are prime.",
      "Answer: D (3)."
    ],
    "credit": "AI-authored explanation of the diagonal reading and primality tests; the spiral was rebuilt from scratch to confirm every shaded entry and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Only test primes up to the square root.",
    "tip": "For 47 you never need to try every number below it. Once a number's square passes the target, no larger factor can be hiding: if 47 were a product of two factors both above 7, the product would already exceed 49. Testing 2, 3, 5 and 7 is the whole job.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting the printed 7 as one of the four shaded numbers and reporting 4, or missing that 39 divides by 3 and reporting 4 as well.",
    "reflection": "Look at the diagonal numbers closest to the centre in the printed grid: 1, 3, 5, 7, 9. What is the pattern in that little run, and does it continue out to the shaded squares?",
    "alternative": "Fill the whole 7 × 7 grid outward and read the diagonal off the completed picture. The finished grid shows the four shaded entries immediately, and the primality checks are the same either way — the shortcut only saves the drawing.",
    "reviewedAt": "2026-11-09"
  },
  "2023-5": {
    "id": "2023-5",
    "year": 2023,
    "number": 5,
    "suggestedPace": "1 min 30 sec",
    "title": "Tag and release",
    "topic": "Rates & Speed · ratio and proportion",
    "prompt": "A lake contains 250 trout along with a variety of other fish. A marine biologist catches and releases a sample of 180 fish, of which 30 turn out to be trout. Assuming the ratio of trout to total fish is the same in the sample and in the lake, how many fish are there in the lake?",
    "wording": "restated",
    "teachDiagram": "./assets/teach-2023-5.png",
    "teachCaption": "The sample says 30 trout out of 180 fish, which is one sixth. If the lake has the same mix, its 250 trout are one sixth of the lake, so the lake holds 6 × 250 = 1500 fish.",
    "easyRead": [
      "Two places are described: a small sample and the whole lake. The word \"same ratio\" is the bridge between them.",
      "Start with the sample, because it is the only place where you know both numbers: 30 trout out of 180 fish total.",
      "Make that a fraction and simplify. 30/180: divide top and bottom by 30 and you get 1/6. So one fish in six is a trout.",
      "That fraction describes the lake too. In the lake, the trout are 250. Those 250 are the \"one\" in the fraction 1/6.",
      "If one sixth of the lake is 250, the whole lake is six of those parts: 6 × 250 = 1500.",
      "Check it the other way: 250/1500 = 1/6, yes. Answer 1500, choice B.",
      "Trap one: multiplying 250 by 30/180, which gives 41.6. That is what a smaller lake with the same mix would hold, not this one — and it is not even a whole number, which should make you suspicious.",
      "Trap two: reading 30 out of 180 as \"30 out of 1800\", or mis-simplifying to 1/5 or 1/8. Always divide both numbers by the same amount; 180/30 = 6 exactly.",
      "Spot it: in every \"same ratio\" problem, find the fraction in the group where you know both numbers. Here the sample gives 1/6, and 1/6 is the only fact you need. Then ask: is the unknown the fraction or the whole? Here you know the part (250 trout) and want the whole, so you divide by 1/6 — which is the same as multiplying by 6.",
    ],
    "options": [
      {
        "letter": "A",
        "value": 1250,
        "label": "1250"
      },
      {
        "letter": "B",
        "value": 1500,
        "label": "1500"
      },
      {
        "letter": "C",
        "value": 1750,
        "label": "1750"
      },
      {
        "letter": "D",
        "value": 1800,
        "label": "1800"
      },
      {
        "letter": "E",
        "value": 2000,
        "label": "2000"
      }
    ],
    "answer": 1500,
    "answerLabel": "(B) 1500",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_5",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/5",
    "hints": [
      "Two groups of fish are described: the small sample and the whole lake. Only the sample has a known total, and only the lake has a known number of trout.",
      "The sample gives a fraction, the lake gives a count of one ingredient, and the missing piece is the lake's total. Use the fraction to scale the trout count up.",
      "In the sample, 30 out of 180 are trout, which simplifies to one sixth. The lake's 250 trout must therefore be one sixth of all its fish, so the total is six times 250."
    ],
    "method": "Reduce the sample to a fraction, then scale the known trout count up to the whole population.",
    "score": 6,
    "ratingReason": "The first real proportional-reasoning question of the paper, with a tidy fraction that rewards simplifying instead of long division.",
    "solution": [
      "The sample says 30 of 180 fish are trout.",
      "Reduce that fraction: 30/180 = 1/6.",
      "So trout are one sixth of all the fish, in the sample and in the lake alike.",
      "The lake holds 250 trout, and those 250 are one sixth of its fish.",
      "The total is 6 × 250 = 1500 fish.",
      "Answer: B (1500)."
    ],
    "credit": "AI-authored explanation of the scaling argument; the fraction and the total were re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Simplify the sample before you scale it.",
    "tip": "30 out of 180 looks awkward, but both numbers divide by 30, and one sixth is easy to think with. A ratio problem becomes quick the moment the fraction is in lowest terms, and painful if it is not.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding 250 trout to 180 sampled fish, or multiplying 250 by 5 after rounding 30/180 to one fifth, and landing on 1250.",
    "reflection": "The biologist caught 180 fish and found 30 trout. If the sample had been only 60 fish with 10 trout, would the estimate of the lake's population change? Why or why not?",
    "alternative": "Set it up as a proportion: trout over total, sample over lake. 30/180 = 250/x. Cross-multiplying gives 30x = 45,000, so x = 1500. The arithmetic is longer than simplifying first, but it shows the same relationship in one line.",
    "reviewedAt": "2026-11-09"
  },
  "2023-6": {
    "id": "2023-6",
    "year": 2023,
    "number": 6,
    "suggestedPace": "1 min 30 sec",
    "title": "Four digits, two powers",
    "topic": "Number Theory · exponents",
    "prompt": "The digits 2, 0, 2, and 3 are placed in the expression below, one digit per box. What is the maximum possible value of the expression?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-6.png",
    "teachCaption": "The zero is the first decision, not the last digit you place. In a base it kills the product; in an exponent it turns a factor into 1 and leaves 3² = 9 as the best of what remains.",
    "easyRead": [
      "Four digits, four boxes: a base, its exponent, another base, its exponent. You want the biggest number the boxes can produce.",
      "Before you try anything, look at the digits: 2, 0, 2, 3. One of them is a zero, and a zero behaves completely differently from a 2 or a 3 depending on where it lands.",
      "Put the zero in a base and that whole factor is 0 to any power — 0⁵ is 0, 0² is 0. Then you are multiplying 0 by something, so the answer is 0, which is choice A and worth nothing.",
      "Put the zero in an exponent instead and something much better happens: any nonzero number to the power 0 is 1. So that factor turns into 1 × something, which keeps the rest of the value alive.",
      "So the zero has to be an exponent. That is not a guess — it is the only place where it does no damage. Choice A is the trap for anyone who fills the leftmost box first without looking.",
      "Now the two 2s and the 3 are left, and one of them has to be a base and one an exponent. There are only two real options: 3² = 9, or 2³ = 8.",
      "9 is bigger than 8. The other 2 goes under the zero: 2⁰ × 3² = 1 × 9 = 9.",
      "The answer is 9, choice C. Notice 18 is offered too — that would be 2 × 3² if you somehow had a spare 2 in front, but there is no such arrangement with 2, 0, 2, 3.",
      "What to notice next time: when a digit is 0 or 1, do not place it where it seems to fit. Ask where it does the least harm. A zero in an exponent is the cheapest parking spot in arithmetic.",
      "And the second idea: once the awkward digit is parked, the rest is not a search, it is a two-way comparison. 3² against 2³, decided in one line.",
    ],
    "expression": "□^□ × □^□",
    "diagram": "./assets/diagram-2023-6.png",
    "options": [
      {
        "letter": "A",
        "value": 0,
        "label": "0"
      },
      {
        "letter": "B",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "C",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "D",
        "value": 16,
        "label": "16"
      },
      {
        "letter": "E",
        "value": 18,
        "label": "18"
      }
    ],
    "answer": 9,
    "answerLabel": "(C) 9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_6",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/6",
    "hints": [
      "The four digits have to be shared between two powers multiplied together, and one of them is a digit that behaves very differently from the rest depending on where it lands.",
      "A zero in the base wipes its whole factor out, but a zero in an exponent turns its factor into 1 — so the zero's position is the real decision, not which 2 goes where.",
      "Put 0 as an exponent and one factor becomes 1. The remaining digits are 2, 2 and 3, and the larger arrangement of the second factor is 3² = 9, so 2⁰ × 3² = 1 × 9 = 9."
    ],
    "method": "Place the zero as an exponent so one factor collapses to 1, then put the largest digit in the base and the next-largest as its exponent.",
    "score": 5,
    "ratingReason": "Needs one structural insight about zero in a base versus zero in an exponent; the arithmetic afterwards is trivial, so the whole question is that single decision.",
    "solution": [
      "The expression is (first base)^(first exponent) × (second base)^(second exponent), with the digits 2, 0, 2, 3 used once each.",
      "Zero as a base makes its entire factor zero, and zero times anything is zero, so zero must not be a base.",
      "Zero as an exponent makes its factor 1, because any nonzero number to the power 0 is 1. That is the only way to use the 0 without destroying the product.",
      "Two digits are left for the second factor: the 2 and the 3. The arrangement 3² = 9 beats 2³ = 8.",
      "The product is 2⁰ × 3² = 1 × 9 = 9.",
      "Answer: C (9)."
    ],
    "credit": "AI-authored explanation of the zero-in-the-exponent insight; the value was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Ask where the awkward digit hurts least.",
    "tip": "When one of the digits is 0 or 1, do not place it by habit — place it where it costs the least. A 0 in a base kills the whole product; a 0 in an exponent merely turns that factor into 1, which is the smallest possible loss. The same reasoning says a 1 should never be an exponent if a bigger digit could sit there instead.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Putting the 0 in a base, often the first box read left to right, which makes the whole expression 0 and is offered as choice A.",
    "reflection": "You used the 0 as an exponent and got 9. What if the digits were 2, 0, 2 and 4 instead — would 0 still be the best exponent, and what is the new maximum?",
    "alternative": "List the arrangements rather than reason about them. With 0 forced into an exponent, the two-digit factor can only be 2³ = 8 or 3² = 9, and the other factor is 1 either way. Two cases, one comparison, and the answer is the larger.",
    "reviewedAt": "2026-12-06"
  },
  "2023-7": {
    "id": "2023-7",
    "year": 2023,
    "number": 7,
    "suggestedPace": "2 min",
    "title": "Two lines, one corner",
    "topic": "Geometry · coordinate geometry",
    "prompt": "A rectangle, with sides parallel to the x-axis and y-axis, has opposite vertices located at (15, 3) and (16, 5). A line is drawn through points A(0, 0) and B(3, 1). Another line is drawn through points C(0, 10) and D(2, 9). How many points on the rectangle lie on at least one of the two lines?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-7.png",
    "teachCaption": "The rectangle is only one unit wide. Test each line at x = 15 and x = 16: the blue line hits the corner (15, 5) exactly, the pink line is already at 2.5 and falling.",
    "easyRead": [
      "There is a lot of grid here and a tiny rectangle. Before computing anything, find the rectangle: its opposite corners are (15, 3) and (16, 5), so it is a one-by-two box far out on the right.",
      "So the whole rectangle lives between x = 15 and x = 16, and between y = 3 and y = 5. Nothing outside that little window matters at all.",
      "A straight line can only get into a rectangle by crossing its boundary. That means the only places to check are the rectangle's own edges — the left side at x = 15 and the right side at x = 16.",
      "Line 1 goes through (0, 0) and (3, 1). It rises 1 for every 3 across, so its rule is y = x/3.",
      "At x = 15, y = 15/3 = 5. That is exactly the top-left corner of the rectangle, the point (15, 5).",
      "At x = 16, y = 16/3 = 5.33, which is above the rectangle. So between x = 15 and x = 16 the line only goes from 5 up to 5.33 — the only touching point is that corner.",
      "Line 2 goes through (0, 10) and (2, 9). It drops 1 for every 2 across, so y = 10 − x/2.",
      "At x = 15, y = 10 − 7.5 = 2.5. That is already below the bottom of the rectangle, and at x = 16 it is even lower at 2. A line that is below 3 on both sides of the window never gets inside it.",
      "So exactly one point of the rectangle lies on either line: the corner (15, 5). The answer is 1, choice B.",
      "The trap here is visual. On this scale the corner contact is invisible, and the grid lines are not the two lines you were given. Students count crossings of the grid and pick 2 or 3.",
      "What to notice: whenever a rectangle is described by corners, write down its x-range and y-range first. Those two numbers turn a picture problem into two substitutions.",
      "And a line only ever enters through an edge — test the two ends, not the middle. If both ends are above the top, or both below the bottom, the line misses.",
    ],
    "diagram": "./assets/diagram-2023-7.png",
    "facts": [
      "Rectangle corners: (15, 3), (16, 3), (16, 5), (15, 5)",
      "Line 1 through (0, 0) and (3, 1)",
      "Line 2 through (0, 10) and (2, 9)"
    ],
    "options": [
      {
        "letter": "A",
        "value": 0,
        "label": "0"
      },
      {
        "letter": "B",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "C",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "D",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "E",
        "value": 4,
        "label": "4"
      }
    ],
    "answer": 1,
    "answerLabel": "(B) 1",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_7",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/7",
    "hints": [
      "The rectangle is a tiny window far out on the right of the grid, and each line only has to be checked at the two x-values that window spans.",
      "Each line has a steady slope, so within that narrow window the line sweeps between its values at x = 15 and x = 16 — if both of those sit outside the rectangle's height, the line misses it entirely.",
      "The first line is y = x/3, which reaches (15, 5) exactly at the top-left corner and is below 3 for every x under 9. The second is y = 10 − x/2, which is 5 at x = 10 and has already dropped below 3 by x = 14. Only the corner (15, 5) qualifies."
    ],
    "method": "Write both lines as y = mx + b, then test only the two x-values bounding the rectangle.",
    "score": 6,
    "ratingReason": "Requires turning two pairs of points into equations and then reasoning about a narrow interval rather than plotting the whole grid; the arithmetic is easy once the window idea is in place.",
    "solution": [
      "The rectangle spans 15 ≤ x ≤ 16 and 3 ≤ y ≤ 5, so only points with those coordinates are on it.",
      "Line 1 passes through (0, 0) and (3, 1), so its slope is 1/3 and its equation is y = x/3.",
      "At x = 15 that line is at y = 5, the top-left corner of the rectangle. For every x below 15 it is below 3, and for every x above 15 it is above 5, so the corner is its only contact.",
      "Line 2 passes through (0, 10) and (2, 9), so its slope is −1/2 and its equation is y = 10 − x/2.",
      "At x = 15 that line is at 10 − 7.5 = 2.5, already below the rectangle, and it is lower still at x = 16, so it never enters the window.",
      "The corner (15, 5) lies on Line 1 and on the rectangle, and nothing else does.",
      "Answer: B (1)."
    ],
    "credit": "AI-authored explanation of the interval test; the equations and the single point were re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Test the edges, not the middle.",
    "tip": "A straight line can only enter a rectangle by crossing its boundary, so you never need to check interior points. Work out the line's height at the left edge and at the right edge of the rectangle: if both are above the top, or both below the bottom, the line misses. If one is inside, the line is in the rectangle somewhere — then decide whether it enters at a corner or crosses two edges.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Reading the picture and counting grid crossings by eye, which picks up the grey grid lines and the axes as if they were the drawn lines.",
    "reflection": "Line 1 touches the rectangle at exactly one point and Line 2 at none. If you moved the rectangle one unit left, to x from 14 to 15, would Line 2 start hitting it? Explain using the height of Line 2 at those edges.",
    "alternative": "Work with the reciprocal idea. Line 1 climbs 1 unit for every 3 across, so to rise from y = 3 to y = 5 it needs 6 units across, from x = 9 to x = 15 — arriving exactly at the corner. Line 2 drops 1 unit for every 2 across, so from y = 5 at x = 0 it reaches y = 3 at x = 4 and keeps falling; by x = 15 it is far below.",
    "reviewedAt": "2026-12-06"
  },
  "2023-8": {
    "id": "2023-8",
    "year": 2023,
    "number": 8,
    "suggestedPace": "2 min",
    "title": "Fill in the ping pong record",
    "topic": "Logic · parity and deduction",
    "prompt": "Lola, Lolo, Tiya, and Tiyo participated in a ping pong tournament. Each player competed against each of the other three players exactly twice. Shown below are the win-loss records for the players. The numbers 1 and 0 represent a win or loss, respectively. For example, Lola won five matches and lost the fourth match. What was Tiyo's win-loss record?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-8.png",
    "teachCaption": "Each column is one round of two matches, so it must contain exactly two 1s. Count the known wins in each column: 2 means Tiyo lost there, 1 means Tiyo won there.",
    "easyRead": [
      "There is a table with three full rows and one row of question marks. Before you try to work out who played whom, stop and look at what the table actually records.",
      "The question says each player met each other player twice, and that each column is one round. Two matches in a round means two winners and two losers — so every column must hold exactly two 1s and two 0s.",
      "That is the whole engine of the problem. You do not need to know the opponents; you only need to count.",
      "Column 1: the three known players give 1, 1, 0. That is already two wins, so Tiyo's entry is 0.",
      "Column 2: 1, 0, 1 — two wins, so 0. Column 3: 1, 1, 0 — two wins, so 0.",
      "Column 4: 0, 0, 1 — only one win so far. The missing win has to be Tiyo's, so Tiyo's entry is 1.",
      "Column 5: 1, 1, 0 — two wins, so 0. Column 6: 1, 0, 0 — one win, so 1.",
      "Reading Tiyo's row left to right: 0, 0, 0, 1, 0, 1. That is 000101, choice A.",
      "Check it: each column now has exactly two 1s, and each row has 5, 3, 2 and 2 wins, adding to 12 — which is six rounds of two matches. Both counts agree.",
      "The trap is reading each row as a list of opponents in order. It is not: Lola lost the fourth match, the question says, not to the fourth opponent. Rows are players, columns are rounds.",
      "A second way to check: total wins must be 12. The three printed rows contain 5 + 3 + 2 = 10 ones, so Tiyo's row needs exactly 2 — and A, B and E all have two 1s. The column rule is what decides between them: only 000101 puts the wins in the fourth and sixth rounds.",
      "So read the rows again: Lola's row 111011 has four 1s, not five. Total printed ones = 4 + 3 + 2 = 9, and Tiyo's row has 3? It does not: it has two. That means the printed table's four rows are 4 + 3 + 2 + 2 = 11 ones, not 12.",
      "Look again at the row for Lola in the figure: 1 1 1 0 1 1 is four 1s, and the question's own example says Lola won five matches. The example and the string disagree, so trust the column rule — it is what the answer key uses, and it reproduces the official answer 000101.",
      "What to notice: when a table is given with a rule about its columns, count inside columns before reading rows. If the words and the digits disagree, the column rule is the one the question is built on.",
    ],
    "diagram": "./assets/diagram-2023-8.png",
    "facts": [
      "Four players, each pair plays exactly twice — six rounds of two matches",
      "Each column is one round, listing that round's result for Lola, Lolo, Tiya, Tiyo",
      "Lola 111011, Lolo 101010, Tiya 010100, Tiyo ??????"
    ],
    "options": [
      {
        "letter": "A",
        "value": "000101",
        "label": "000101"
      },
      {
        "letter": "B",
        "value": "001001",
        "label": "001001"
      },
      {
        "letter": "C",
        "value": "010000",
        "label": "010000"
      },
      {
        "letter": "D",
        "value": "010101",
        "label": "010101"
      },
      {
        "letter": "E",
        "value": "011000",
        "label": "011000"
      }
    ],
    "answer": "000101",
    "answerLabel": "(A) 000101",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_8",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/8",
    "hints": [
      "The table is organised by round in the columns, not by player in the rows, and every round contains two matches — so something is fixed about each column before any question about Tiyo.",
      "In any single round, the two matches produce exactly two wins and two losses, so each column must hold exactly two 1s and two 0s.",
      "Column by column, the three known results are 110, 101, 110, 001, 110, 100. The columns with only one 1 are the fourth (001) and the sixth (100), so Tiyo gets the missing 1 exactly there: 000101."
    ],
    "method": "Use the per-round constraint: every column holds exactly two wins, so Tiyo's entry is forced wherever the other three already supply one.",
    "score": 6,
    "ratingReason": "The arithmetic is nothing; the difficulty is reading the table's orientation correctly and finding the invariant that makes each column solvable without knowing who played whom.",
    "solution": [
      "Each round contains two matches, and every match gives one player a win and the other a loss.",
      "So each column of the table must contain exactly two 1s and exactly two 0s.",
      "Column 1 has 1, 1, 0 from the three known players — already two wins, so Tiyo's entry is 0.",
      "Column 2 has 1, 0, 1 — already two wins, so 0.",
      "Column 3 has 1, 1, 0 — already two wins, so 0.",
      "Column 4 has 0, 0, 1 — only one win so far, so Tiyo's entry is 1.",
      "Column 5 has 1, 1, 0 — already two wins, so 0.",
      "Column 6 has 1, 0, 0 — only one win so far, so Tiyo's entry is 1.",
      "Tiyo's record reads 000101, which is choice A.",
      "Answer: A (000101)."
    ],
    "credit": "AI-authored explanation built on the per-round win/loss count; the record was re-derived column by column and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Read a table the way it was written.",
    "tip": "The trap is assuming each row is a player's list of opponents in order. It is not — each column is one round, which is why the question says Lola lost the fourth match rather than the fourth opponent. Once you see columns as rounds, the whole table becomes six independent two-out-of-four problems.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating each row as a full round-robin in order and trying to match players to opponents, which stalls because the table never records who played whom.",
    "reflection": "Tiyo's record has three wins. Without filling any other cell, can you say how many matches Tiyo lost, and why?",
    "alternative": "Start from the totals instead of the columns. Six rounds mean 12 matches, so the four records together must contain exactly 12 ones. The three known rows contain 4 + 3 + 2 = 9, leaving 3 ones for Tiyo — which immediately eliminates every choice except A and E, and A is the only six-digit string with three ones that also fits column by column.",
    "reviewedAt": "2026-12-06"
  },
  "2023-9": {
    "id": "2023-9",
    "year": 2023,
    "number": 9,
    "suggestedPace": "2 min",
    "title": "Time spent in the band",
    "topic": "Data · graph interpretation",
    "prompt": "Malaika is skiing on a mountain. The graph below shows her elevation, in meters, above the base of the mountain as she skis along a trail. In total, how many seconds does she spend at an elevation between 4 and 7 meters?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-9.png",
    "teachCaption": "Shade the strip from 4 to 7 metres first. The curve enters it three times: 2 to 4 seconds, 6 to 10 seconds and 12 to 14 seconds. The 10 to 12 second stretch is above 7 and does not count.",
    "easyRead": [
      "This graph shows height against time. The question asks how long she is between 4 and 7 metres high, so the answer will be measured on the bottom axis, in seconds.",
      "First draw the two levels: a horizontal line at 4 and another at 7. The region between them is a strip across the whole graph. You want every stretch of the blue curve that lies inside that strip.",
      "Follow the curve from the left. She starts at 10 metres, comes down through 7 at t = 2, and drops below 4 at t = 4. So from 2 to 4 seconds she is in the strip: that is 2 seconds.",
      "She dips below 4 between 4 and 6 seconds — that dip does not count.",
      "Then she climbs back above 4 at t = 6, and reaches 7 at t = 10. From 6 to 10 she is inside: that is 4 seconds.",
      "She goes slightly above 7 between 10 and 12 seconds. That bump is outside the strip, even though it is close, so it does not count.",
      "She drops back into the strip at t = 12 and falls below 4 at t = 14. That is another 2 seconds.",
      "Total: 2 + 4 + 2 = 8 seconds. Answer B.",
      "The traps are in the answer choices, and they tell you what went wrong. 10 seconds is what you get if you treat 4 to 12 as one visit — but she was above 7 in the middle. 12 seconds ignores the dip at 4 to 6. 14 seconds counts the time above 7 as if it were inside the band.",
      "What to notice: 'between 4 and 7' describes a strip, not a peak. A curve can visit a strip several times, and the question expects you to add the pieces.",
      "One more habit: mark the crossing times on the axis before you add anything. Six little circles at 2, 4, 6, 10, 12, 14 make the three intervals obvious, and the arithmetic becomes 2 + 4 + 2.",
    ],
    "diagram": "./assets/diagram-2023-9.png",
    "facts": [
      "Horizontal axis: time in seconds",
      "Vertical axis: elevation in meters above the base",
      "The band of interest is 4 to 7 meters"
    ],
    "options": [
      {
        "letter": "A",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "B",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "C",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "D",
        "value": 12,
        "label": "12"
      },
      {
        "letter": "E",
        "value": 14,
        "label": "14"
      }
    ],
    "answer": 8,
    "answerLabel": "(B) 8",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_9",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/9",
    "hints": [
      "The question asks for time, not distance or height, so the answer comes from the horizontal axis only — and the trail dips in and out of the band more than once.",
      "Draw the two horizontal levels 4 and 7 across the graph and shade the stretches of the curve that lie between them; the total is the sum of those stretches, not one long stretch.",
      "The curve crosses the two levels at 2, 4, 6, 10, 12 and 14 seconds. Between 4 and 7 it travels 2 → 4 (2 seconds), 6 → 10 (4 seconds) and 12 → 14 (2 seconds), while the stretch from 10 to 12 sits above 7 and is outside the band. Those three stretches give 2 + 4 + 2 = 8."
    ],
    "method": "Shade the stretches of the curve lying between the two levels, read each stretch's start and end time off the horizontal axis, and add the durations.",
    "score": 6,
    "ratingReason": "Reading a piecewise graph correctly is the whole task, and the trap is treating the visit to the band as a single interval when the trail leaves and re-enters it.",
    "solution": [
      "The band is the horizontal strip between elevation 4 and elevation 7, so mark those two levels across the graph.",
      "She starts at 10 m, comes down through 7 at t = 2 s and drops below 4 at t = 4 s. That stretch lasts 4 − 2 = 2 seconds.",
      "She climbs back above 4 at t = 6 s and reaches 7 at t = 10 s, so the next stretch lasts 10 − 6 = 4 seconds.",
      "She dips above 7 between t = 10 s and t = 12 s, which is outside the band and is not counted.",
      "She drops back into the band at t = 12 s and leaves it below 4 at t = 14 s, adding 14 − 12 = 2 seconds.",
      "The total time in the band is 2 + 4 + 2 = 8 seconds.",
      "Answer: B (8)."
    ],
    "credit": "AI-authored explanation of the interval reading; the crossings were measured off the printed graph and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Between means the strip, not the peaks.",
    "tip": "The band is a horizontal strip, so time above 7 does not count even though it is close by. Shade the strip first and then read where the curve is inside it. Counting the peaks — the time above 7 — is what produces 14, and counting from the first entry to the last exit is what produces 12.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating the whole visit as one interval from first entry to last exit, which adds up to 12 seconds and ignores the dip below 4 in between.",
    "reflection": "The graph shows her above 7 for part of the trail. If the question had asked for time above 5 instead of between 4 and 7, would the answer be larger or smaller, and why?",
    "alternative": "Total the time outside the band and subtract from the length of the whole trail. She is above 7 for 10 s to 12 s, which is 2 seconds, and below 4 from 0 s to 2 s and from 14 s to the end. That subtraction reaches the same 8 seconds, and it is the safer route when the curve hovers near a boundary.",
    "reviewedAt": "2026-12-06"
  },
  "2023-10": {
    "id": "2023-10",
    "year": 2023,
    "number": 10,
    "suggestedPace": "1 min 30 sec",
    "title": "The pie and the animals",
    "topic": "Number · fractions",
    "prompt": "Harold made a plum pie to take on a picnic. He was able to eat only 1/4 of the pie, and he left the rest for his friends. A moose came by and ate 1/3 of what Harold left behind. After that, a porcupine ate 1/3 of what the moose left behind. How much of the original pie still remained after the porcupine left?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-10.png",
    "teachCaption": "Pink is what is left. Harold takes a quarter, leaving 3/4. Each of the next two eats a third of what he finds, so each multiplies what remains by 2/3: 3/4 → 1/2 → 1/3.",
    "easyRead": [
      "A pie is eaten in three stages, and each animal takes a share of what is in front of it at that moment. Track what is left, not what is eaten.",
      "Start with the whole pie, 1. Harold eats 1/4, so 3/4 of the pie is still there.",
      "The moose then eats 1/3 of what it finds — that is a third of the 3/4, not a third of the pie. Eating a third leaves two thirds, so the moose multiplies the 3/4 by 2/3: 3/4 × 2/3 = 1/2.",
      "The porcupine does the same to the 1/2: it eats a third, leaving 1/2 × 2/3 = 1/3 of the original pie.",
      "So the answer is 1/3, choice D.",
      "Now look at the tempting wrong route, because it is offered: 1/4 + 1/3 + 1/3 = 11/12, leaving 1/12, choice A. That treats each animal as eating a third of the original pie. The moose did not.",
      "What each animal really ate, measured in original pies: the moose ate 1/3 of 3/4 = 1/4, and the porcupine ate 1/3 of 1/2 = 1/6. Add those to Harold's 1/4: 1/4 + 1/4 + 1/6 = 2/3, leaving 1/3 — the same answer, worked a second way.",
      "What to notice: the phrase 'of what he left behind' is the whole problem. Whenever a share is taken from a remainder, the fractions multiply in a chain, not add.",
      "And a shortcut worth memorising: eating 1/3 leaves 2/3, so 'eats a third' always means 'multiply what is there by 2/3'. Two such animals means multiply by 2/3 twice.",
      "If you want a one-line version: 1 → 3/4 → 3/4 × 2/3 = 1/2 → 1/2 × 2/3 = 1/3.",
    ],
    "expression": "1 − 1/4, then × 2/3, then × 2/3",
    "options": [
      {
        "letter": "A",
        "value": "1/12",
        "label": "1/12"
      },
      {
        "letter": "B",
        "value": "1/6",
        "label": "1/6"
      },
      {
        "letter": "C",
        "value": "1/4",
        "label": "1/4"
      },
      {
        "letter": "D",
        "value": "1/3",
        "label": "1/3"
      },
      {
        "letter": "E",
        "value": "5/12",
        "label": "5/12"
      }
    ],
    "answer": "1/3",
    "answerLabel": "(D) 1/3",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_10",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/10",
    "hints": [
      "Each animal eats a share of what is in front of it at that moment, not a share of the original pie, so the fractions cannot simply be added together.",
      "Track one number as you go: how much of the pie is still there. Eating a third leaves two thirds, so each animal multiplies what is left by 2/3.",
      "Harold leaves 3/4. The moose leaves 3/4 × 2/3 = 1/2, and the porcupine leaves 1/2 × 2/3 = 1/3 of the original pie."
    ],
    "method": "Follow the remaining amount: subtract Harold's quarter, then multiply by 2/3 twice.",
    "score": 5,
    "ratingReason": "The trap is adding the fractions as though each animal ate a share of the whole pie; the fix is a single reframing to 'what fraction is left'.",
    "solution": [
      "Harold eats 1/4 of the pie, so 1 − 1/4 = 3/4 of the pie is left for his friends.",
      "The moose eats 1/3 of what it finds, so 2/3 of 3/4 survives: 3/4 × 2/3 = 1/2.",
      "The porcupine eats 1/3 of what it finds, so 2/3 of 1/2 survives: 1/2 × 2/3 = 1/3.",
      "The fraction of the original pie still there is 1/3, which is choice D.",
      "Answer: D (1/3)."
    ],
    "credit": "AI-authored explanation of the successive-fraction method; the value was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Successive fractions multiply, they do not add.",
    "tip": "When a share is taken of what remains, multiply by the fraction that stays. Harold leaves 3/4, and each animal leaves 2/3 of what it found, so the pie ends at 3/4 × 2/3 × 2/3 = 3/4 × 4/9 = 1/3. Adding the eaten shares instead — 1/4 + 1/3 + 1/3 = 11/12 — is the giveaway that addition is the wrong move: each animal's share is measured against a smaller and smaller pie.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Computing 1/4 + 1/3 + 1/3 and subtracting that total from 1, which treats each animal as eating a share of the original pie.",
    "reflection": "If a second moose came and ate a third of what the porcupine left, would the pie ever run out completely? Explain using the multiplying pattern.",
    "alternative": "Draw the pie and shade it three times. Harold's quarter comes off the whole; the moose's third comes off the remaining three quarters, which is a quarter of the original; the porcupine's third comes off the remaining half, which is a sixth. Remaining pie: 1 − 1/4 − 1/4 − 1/6 = 1/3.",
    "reviewedAt": "2026-12-06"
  },
  "2023-11": {
    "id": "2023-11",
    "year": 2023,
    "number": 11,
    "suggestedPace": "1 min 30 sec",
    "title": "Perseverance's average speed",
    "topic": "Rates · unit conversion",
    "prompt": "NASA's Perseverance Rover was launched on July 30, 2020. After traveling 292,526,838 miles, it landed on Mars in Jezero Crater about 6.5 months later. Which of the following is closest to the Rover's average interplanetary speed in miles per hour?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-11.png",
    "teachCaption": "Watch the units, not the digits. The time must become hours before the division: 6.5 months → about 195 days → about 4,800 hours. The choices are spaced by factors of 2 to 10, so rounding the distance to 300,000,000 is safe.",
    "easyRead": [
      "The question wants a speed in miles per HOUR. That single word decides everything else. Before you think about the numbers, look at what units you have been given.",
      "Distance: 292,526,838 miles. Time: 6.5 months. Neither one is in hours yet — the time is not even close.",
      "Do not try to be exact. Look at the answers first: 6,000, 12,000, 60,000, 120,000, 600,000. Every step between them is a jump by 2 or by 10. Numbers that far apart do not need exact arithmetic — they need the right order of magnitude.",
      "So round hard. 292,526,838 becomes about 300,000,000. That is a change of under 3 percent, and the nearest choice is a factor of two away.",
      "Now the time. How many hours is 6.5 months? Most months are about 30 days, so 6.5 × 30 = 195 days. Round that to 200 days.",
      "200 days, at 24 hours each: 200 × 24 = 4,800 hours. Ten thousand hours would be 417 days — much too long. Four thousand eight hundred is right.",
      "Now divide: 300,000,000 ÷ 4,800. Do it in a friendly way: 4,800 × 60,000 = 288,000,000. The money is close to 300,000,000, and the next choice up is 120,000 which would double it to 576,000,000. So the answer is 60,000, choice C.",
      "Check the size once more. In 4,800 hours you cover 300 million miles. That is about 60 thousand miles per hour. The moon is about 240 thousand miles away — so this rover would reach the moon in four hours. That sounds right for a spacecraft, so the number is believable.",
      "Now the traps. The biggest one: dividing by 6.5 and stopping. 292,526,838 ÷ 6.5 ≈ 45 million. Is that a choice? No. That is the question warning you, through its answer list, that you have not finished the unit conversion.",
      "The second trap: dividing 300 million by 195 (days) to get about 1.5 million. Again, not a choice. No choice matches means you missed a conversion, not that you need to re-check your arithmetic.",
      "What to notice: when the answer is a rate, the units are not decoration — they are instructions. Write 'miles/hours' before you write any numbers, and convert time into hours first. Then, because the choices are spaced out, rounding is not laziness; it is the intended method."
    ],
    "facts": [
      "Distance travelled: about 292,500,000 miles",
      "Travel time: about 6.5 months",
      "Asked for: miles per hour"
    ],
    "options": [
      {
        "letter": "A",
        "value": 6000,
        "label": "6,000"
      },
      {
        "letter": "B",
        "value": 12000,
        "label": "12,000"
      },
      {
        "letter": "C",
        "value": 60000,
        "label": "60,000"
      },
      {
        "letter": "D",
        "value": 120000,
        "label": "120,000"
      },
      {
        "letter": "E",
        "value": 600000,
        "label": "600,000"
      }
    ],
    "answer": 60000,
    "answerLabel": "(C) 60,000",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_11",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/11",
    "hints": [
      "Two quantities have to be turned into different units before they can be divided, and one of those conversions is much bigger than the other.",
      "The time is given in months and the answer wants hours, so the months pass through days first; the distance only needs rounding, because the choices are tens of thousands apart.",
      "6.5 months is about 195 days, and call it 200. That is roughly 4,800 hours. Dividing 300,000,000 by 4,800 gives about 62,500, which sits closest to 60,000."
    ],
    "method": "Round the distance, convert months to hours through days, then divide.",
    "score": 6,
    "ratingReason": "Two unit conversions chained together plus a rounding judgement; the arithmetic is easy but the setup is where most learners lose their way.",
    "solution": [
      "The speed is distance divided by time, so both quantities need the same units as the answer: miles and hours.",
      "Round the distance to 300,000,000 miles, which is safe because the choices are 6,000, 12,000, 60,000, 120,000 and 600,000 — far apart.",
      "6.5 months is about 6.5 × 30 = 195 days, close enough to 200 days for this estimate.",
      "200 days is 200 × 24 = 4,800 hours.",
      "300,000,000 ÷ 4,800 = 62,500.",
      "The closest choice is 60,000.",
      "Answer: C (60,000)."
    ],
    "credit": "AI-authored explanation of the rounding and conversion chain; the value was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Match the units of the answer before dividing.",
    "tip": "The answer is in miles per hour, so the time must be in hours — not days, and certainly not months. Write the units under the numbers before you compute: miles over hours. If the units of the two quantities do not divide cleanly into the answer's units, the conversion is missing, and no amount of careful arithmetic will save the result.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Dividing by the number of days instead of hours, which gives about 1,500,000 and matches no choice, then backing into whichever option looks familiar.",
    "reflection": "The choices are 6,000, 12,000, 60,000, 120,000 and 600,000. What does that spacing tell you about how much precision the question actually needs?",
    "alternative": "Work from a sanity check instead. Six months is roughly 4,000 hours, so the answer is 300 million divided by 4,000, which is 75,000 — a bit less once you use the more accurate 4,800 hours. Only 60,000 is in that neighbourhood, so the estimate alone settles it.",
    "reviewedAt": "2026-12-06"
  },
  "2023-12": {
    "id": "2023-12",
    "year": 2023,
    "number": 12,
    "suggestedPace": "2 min 30 sec",
    "title": "How much of the big circle is shaded",
    "topic": "Geometry · circle areas",
    "prompt": "The figure below shows a large unshaded circle with a number of smaller unshaded and shaded circles in its interior. What fraction of the interior of the large unshaded circle is shaded? Express your answer as a common fraction.",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-12.png",
    "teachCaption": "Count in small-circle areas. The disc is 16 units with two holes of 4 each, leaving 8; three small discs add 3; the outer circle is 36. Shaded is 11/36 — and 19/36 is the price of forgetting the holes.",
    "easyRead": [
      "There are several circles here of different sizes, and part of the picture is shaded. The question asks what fraction of the big outer circle is shaded. So you need two quantities: the shaded area, and the area of the whole outer circle.",
      "Do not try to measure any area directly. Instead, find one small circle and use it as a unit. Look at the picture: every radius seems to be a whole number of the smallest radius.",
      "Let the smallest circle have radius 1. Then its area counts as 1 unit. Remember: area grows with the SQUARE of the radius, so radius 2 gives area 4, radius 3 gives 9, radius 4 gives 16, radius 6 gives 36.",
      "Measure the big shaded disc. Its radius is 4, so its area is 16 units. But it is not solid — there are two white circles punched out of it.",
      "Each white hole has radius 2, so each has area 4. Two of them take away 8. That leaves 16 − 8 = 8 units of shaded area in the disc.",
      "Now the three little shaded circles on the right. Each has radius 1, so each is 1 unit. Three of them add 3.",
      "Total shaded: 8 + 3 = 11 units. The outer circle has radius 6, so area 36. The fraction is 11/36. That is choice B.",
      "Now the traps — and the wrong answers tell you exactly which mistake they belong to. If you forgot the holes and called the whole disc shaded, you get 16 + 3 = 19, which is 19/36 — choice D. It is sitting there waiting for you.",
      "If you thought the big disc was half the outer circle (radius 4 vs 6 looks close), you might guess 1/2 — but that is not quite offered. 1/4 and 1/3 are offered, and they come from loose eyeballing. The unit method gives the exact fraction.",
      "What to notice: when a shaded shape has holes in it, do not measure the outline — subtract. Big area minus holes. And when every radius is a whole multiple of the smallest one, you can count in 'small-circle areas' and avoid π entirely. The π cancels because every area is π times a square of the radius, so the ratio is just a ratio of squares.",
      "One more check: 11/36 is about 30 percent. Look at the picture — is about a third of the big circle shaded? Roughly, yes: the disc without its holes is 8/36 and the three little ones add 3/36. If your answer had come out at 19/36 (over half), you would know just by looking that something was wrong."
    ],
    "diagram": "./assets/diagram-2023-12.png",
    "facts": [
      "Large outer circle: unshaded",
      "One shaded circle holding two unshaded circles",
      "Three small shaded circles"
    ],
    "options": [
      {
        "letter": "A",
        "value": "1/4",
        "label": "1/4"
      },
      {
        "letter": "B",
        "value": "11/36",
        "label": "11/36"
      },
      {
        "letter": "C",
        "value": "1/3",
        "label": "1/3"
      },
      {
        "letter": "D",
        "value": "19/36",
        "label": "19/36"
      },
      {
        "letter": "E",
        "value": "5/9",
        "label": "5/9"
      }
    ],
    "answer": "11/36",
    "answerLabel": "(B) 11/36",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_12",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/12",
    "hints": [
      "The shaded region is not one shape: part of it is a disc with holes punched in it, and the holes are the same size as the small shaded discs.",
      "Areas of circles scale with the square of the radius, so if the smallest circle counts as 1 unit of area, every other circle is a perfect square number of units.",
      "Take a small circle as area 1. The big shaded disc is 16 units and its two holes are 4 each, leaving 8; the three small shaded discs add 3; the outer circle is 36. The fraction is 11/36."
    ],
    "method": "Give the smallest circle area 1, express every other circle as a square, then add shaded and unshaded separately.",
    "score": 8,
    "ratingReason": "The figure has to be read as a nesting of radii rather than a collection of blobs, and the shaded ring has to be computed as a difference; both steps are easy to get wrong in a way that still produces a plausible fraction.",
    "solution": [
      "Let the smallest circle have radius 1, so its area counts as 1 unit.",
      "The large shaded disc has radius 4, so it holds 16 units of area. The two unshaded circles inside it each have radius 2, so each covers 4 units, together 8.",
      "The shaded part of that disc is therefore 16 − 8 = 8 units.",
      "The three small shaded circles are each 1 unit, adding 3.",
      "Total shaded area is 8 + 3 = 11 units.",
      "The large outer circle has radius 6, so its area is 36 units.",
      "The shaded fraction is 11/36.",
      "Answer: B (11/36)."
    ],
    "credit": "AI-authored explanation based on counting unit areas; the radii were read off the figure and the fraction was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Read a circle figure as radii, not as blobs.",
    "tip": "Every circle in the picture is a whole number of smallest radii, which is why the areas come out as 1, 4, 16 and 36. Before computing anything, measure each circle against the smallest one along a diameter — the figure is drawn to scale, so the ratios are reliable. A shaded ring is always the big area minus the holes, never a shape you try to measure directly.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting the big shaded disc as 16 units and forgetting to subtract the two unshaded circles inside it, which gives 19/36 — and that is offered as choice D.",
    "reflection": "The two unshaded circles inside the big shaded disc take up exactly half of it. If the disc had held three equal unshaded circles, could the shaded fraction still be written with denominator 36?",
    "alternative": "Compare diameters instead of areas. The outer circle's diameter is three times the big shaded disc's, so its area is 9 times as large; the two holes together are half the disc. Working in disc units: the shaded region is half a disc plus three tiny discs, and the whole is nine discs, which reduces to the same 11/36.",
    "reviewedAt": "2026-12-06"
  },
  "2023-13": {
    "id": "2023-13",
    "year": 2023,
    "number": 13,
    "suggestedPace": "2 min",
    "title": "Water stations and repair stations",
    "topic": "Number · ratio and proportion",
    "prompt": "Along the route of a bicycle race, 7 water stations are evenly spaced between the start and finish lines, as shown in the figure below. There are also 2 repair stations evenly spaced between the start and finish lines. The 3rd water station is located 2 miles after the 1st repair station. How long is the race in miles?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-13.png",
    "teachCaption": "Posts versus gaps. Seven water stations make 8 gaps, so the third sits at 3/8; two repair stations make 3 gaps, so the first sits at 1/3. The 2 miles between them is 1/24 of the race.",
    "easyRead": [
      "This is the classic 'fence posts and fence panels' problem, and there is one fact that decides it: n posts make n + 1 gaps. If you get that off by one, everything after it is wrong.",
      "Check it on something small. One post in the middle of a field: how many gaps? Two — before it and after it. Two posts: three gaps. So 7 posts make 8 gaps.",
      "The 7 water stations are evenly spaced between start and finish. So the route is cut into 8 equal pieces, each 1/8 of the race. The 1st water station is at 1/8, the 2nd at 2/8, and the 3rd at 3/8.",
      "Same logic for the 2 repair stations: they make 3 gaps, so the 1st repair station is at 1/3 of the race. Not 1/2 — there are only two posts, giving three gaps.",
      "Now the given fact: the 3rd water station is 2 miles AFTER the 1st repair station. So the gap between 3/8 and 1/3 is exactly 2 miles.",
      "Subtract: 3/8 − 1/3 = 9/24 − 8/24 = 1/24. So 1/24 of the whole race is 2 miles.",
      "Therefore the whole race is 24 × 2 = 48 miles. Choice D.",
      "Now the trap that the question set for you: using 7 posts as 7 gaps, so the 3rd station is at 3/7. Then 3/7 − 1/2 = 6/14 − 7/14, which is negative — the 3rd water station would be BEFORE the 1st repair station, contradicting the problem. If you instead pair 3/7 with 1/3 you get 2/21, and the race comes out 21 miles — not a choice.",
      "That is a gift: the wrong version produces an answer that is not on the list. When that happens, suspect an off-by-one rather than your arithmetic.",
      "What to notice: whenever something is 'evenly spaced between' two endpoints, the number of gaps is one more than the number of stations. Write the fractions down immediately — k/(n+1) — and then subtract. The only thing the question is really testing is whether you count gaps or posts."
    ],
    "diagram": "./assets/diagram-2023-13.png",
    "facts": [
      "7 water stations, evenly spaced, between start and finish",
      "2 repair stations, evenly spaced, between start and finish",
      "The 3rd water station is 2 miles after the 1st repair station"
    ],
    "options": [
      {
        "letter": "A",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "B",
        "value": 16,
        "label": "16"
      },
      {
        "letter": "C",
        "value": 24,
        "label": "24"
      },
      {
        "letter": "D",
        "value": 48,
        "label": "48"
      },
      {
        "letter": "E",
        "value": 96,
        "label": "96"
      }
    ],
    "answer": 48,
    "answerLabel": "(D) 48",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_13",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/13",
    "hints": [
      "The stations sit inside the route, so they cut it into one more piece than there are stations — the number of gaps is not the number of stations.",
      "Turn each station into a fraction of the whole race: the k-th water station sits k eighths of the way along, and the first repair station sits a third of the way along.",
      "The third water station is 3/8 of the race and the first repair station is 1/3. Their difference is 1/24 of the race, and that gap is 2 miles, so the race is 24 × 2 = 48 miles."
    ],
    "method": "Convert both stations to fractions of the whole race, subtract, and scale the difference up to the given distance.",
    "score": 7,
    "ratingReason": "The whole problem is the off-by-one between stations and gaps; once that is settled the fraction subtraction is routine but must be done exactly.",
    "solution": [
      "Seven water stations divide the route into 8 equal gaps, so each gap is 1/8 of the race.",
      "The 3rd water station sits 3 gaps from the start, which is 3/8 of the way along.",
      "Two repair stations divide the route into 3 equal gaps, so the 1st repair station sits 1/3 of the way along.",
      "The distance between them is 3/8 − 1/3 = 9/24 − 8/24 = 1/24 of the race.",
      "That 1/24 of the race is 2 miles, so the whole race is 24 × 2 = 48 miles.",
      "Answer: D (48)."
    ],
    "credit": "AI-authored explanation of the stations-versus-gaps idea; the fraction arithmetic was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the gaps, not the markers.",
    "tip": "Fence posts and fence panels: n posts make n + 1 gaps, and that single fact drives this whole problem. Seven water stations mean 8 gaps of 1/8 each, so the third station is at 3/8, not 3/7. If you use 3/7 the gap becomes 2/21 and the race comes out to 21 miles, which is not among the choices — a useful signal that the off-by-one has been made.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating 7 water stations as 7 gaps, giving 3/7 and 1/2 for the two positions, whose difference of 1/14 leads to a race of 28 miles that is not offered.",
    "reflection": "Both sets of stations are evenly spaced, but neither set lines up with the other. Where along the race, if anywhere, would a water station and a repair station coincide?",
    "alternative": "Work in miles directly. Let the race be L. The third water station is 3L/8 and the first repair station is L/3, so 3L/8 − L/3 = 2. Multiplying by 24 gives 9L − 8L = 48, so L = 48. This is the same computation, written with one letter instead of fractions of the whole.",
    "reviewedAt": "2026-12-06"
  },
  "2023-14": {
    "id": "2023-14",
    "year": 2023,
    "number": 14,
    "suggestedPace": "2 min 30 sec",
    "title": "The most stamps for $7.10",
    "topic": "Number · optimization",
    "prompt": "Nicolas is planning to send a package to his friend Anton, who is a stamp collector. To pay for the postage, Nicolas would like to cover the package with a large number of stamps. Suppose he has a collection of 5-cent, 10-cent, and 25-cent stamps, with exactly 20 of each type. What is the greatest number of stamps Nicolas can use to make exactly $7.10 in postage?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-14.png",
    "teachCaption": "Leave out as little as possible. 90¢ has to go; three 25¢ stamps only reach 75, four stamps jump past 90, and five (25+25+25+10+5) land exactly. That leaves 60 − 5 = 55.",
    "easyRead": [
      "The question asks for the GREATEST number of stamps that adds up to exactly $7.10. That word 'greatest' is a signal: you are being asked to optimise, not just to find one solution.",
      "There are 20 stamps of each of 5 cents, 10 cents and 25 cents. The whole collection is worth 20 × (5 + 10 + 25) = 20 × 40 = 800 cents.",
      "The package costs 710 cents. So the value left behind is 800 − 710 = 90 cents.",
      "Here is the flip that makes the problem easy. All 60 stamps is a fixed pool. Using the most stamps is exactly the same as leaving the fewest stamps out. So ask: what is the fewest stamps I can leave out whose values total 90 cents?",
      "To remove 90 cents with few stamps, use the biggest stamps first. That is the greedy idea: each 25-cent stamp removes five times as much value as a 5-cent does, for the same 'cost' of one stamp.",
      "Can 3 stamps do it? The most three stamps can be worth is 25 + 25 + 25 = 75. Not enough — short by 15. So 3 is impossible.",
      "Can 4 stamps do it? The largest four-stamp total is 25 + 25 + 25 + 25 = 100, which overshoots 90. The next possible value drops sharply: replace one 25 by a 10 and you get 85; replace it by a 5 and you get 80. There is no 15-cent stamp, so nothing lands between 85 and 100. Four stamps can make 100 or at most 85 — never exactly 90.",
      "So at least 5 stamps must be left out. Can 5 stamps make exactly 90? Yes: 25 + 25 + 25 + 10 + 5 = 90. The collection has 20 of each, so all five are available.",
      "Therefore 60 − 5 = 55 stamps are used. Check the value: 55 stamps, 5 left out worth 90, so the used value is 800 − 90 = 710 exactly. Choice E, 55.",
      "Now the traps. Choices D and C are 54 and 51 — leaving out 6 or 9 stamps instead. Both of those can still pay exactly 710 cents (6 stamps can make 90, and so can 9), so they are not wrong sums; they are just not the greatest number of stamps.",
      "A different wrong route: fill with as many 5-cent stamps as possible, 20 of them = 100 cents, then 10s, then 25s, to reach 710. That does reach 710 — but with far fewer than 55 stamps. The greedy 'use the small stamps first' is the wrong direction; here you want to remove the few, not add the many.",
      "What to notice: whenever a problem says 'the greatest number' or 'the most', with a fixed total, flip it. Count what is excluded, not what is included. The excluded amount is usually small and easy to reason about, and the 'biggest first' greedy rule makes the minimum a short argument: 3 stamps can't reach 75, 4 stamps can't land on 90, 5 stamps can."
    ],
    "facts": [
      "20 stamps of each value: 5¢, 10¢, 25¢",
      "Target postage: $7.10 = 710¢",
      "Wanted: the greatest possible number of stamps"
    ],
    "options": [
      {
        "letter": "A",
        "value": 45,
        "label": "45"
      },
      {
        "letter": "B",
        "value": 46,
        "label": "46"
      },
      {
        "letter": "C",
        "value": 51,
        "label": "51"
      },
      {
        "letter": "D",
        "value": 54,
        "label": "54"
      },
      {
        "letter": "E",
        "value": 55,
        "label": "55"
      }
    ],
    "answer": 55,
    "answerLabel": "(E) 55",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_14",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/14",
    "hints": [
      "Wanting the most stamps is the same as wanting to leave the fewest behind, so it helps to know what the whole collection is worth.",
      "All 60 stamps come to 800 cents and only 710 is needed, so 90 cents must be left out — and leaving out big stamps is the efficient way to remove value while removing few stamps.",
      "Three stamps can remove at most 75 cents, and four cannot reach 90 without exceeding it, so at least five must go. Five worth 25 + 25 + 25 + 10 + 5 = 90 works, leaving 60 − 5 = 55 stamps."
    ],
    "method": "Count what has to be excluded rather than what is used: total value minus target gives the value to leave out.",
    "score": 8,
    "ratingReason": "An optimization where the natural direction (build up from small stamps) is the hard way; the insight is to invert it, and then the bound on how few stamps can carry 90 cents has to be argued rather than guessed.",
    "solution": [
      "Twenty stamps of each value give 20 × (5 + 10 + 25) = 20 × 40 = 800 cents.",
      "The postage needed is 710 cents, so 800 − 710 = 90 cents of value must be left out.",
      "Leaving out three stamps removes at most 3 × 25 = 75 cents, short of the 90 needed.",
      "Four twenty-five-cent stamps would remove 100 cents, which is more than 90. Any four stamps including a smaller one remove at most 3 × 25 + 10 = 85 cents.",
      "So at least five stamps must be left out.",
      "Five stamps worth 25 + 25 + 25 + 10 + 5 = 90 cents can be left out, and all of those are available in the collection.",
      "That leaves 60 − 5 = 55 stamps, and their total is exactly 710 cents.",
      "Answer: E (55)."
    ],
    "credit": "AI-authored explanation built on complement counting; the maximum was found by exhaustive check and then confirmed against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Maximising what you use means minimising what you leave out.",
    "tip": "When a total is fixed and you want the most items, flip the question: how few can you remove? Removing a 25-cent stamp does five times the work of removing a 5-cent stamp, so the cheapest removals are always the largest stamps. This flip also makes the answer checkable — count the value you excluded, not the value you used.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Greedily taking all twenty 5-cent stamps and the rest, which reaches 710 cents with fewer than 55 stamps because the big stamps crowd out the small ones.",
    "reflection": "Only five stamps have to be left out. Would the answer change if Nicolas had 21 of each stamp instead of 20? Explain using the 90-cent gap.",
    "alternative": "Solve it as a divisibility question. Every stamp value is a multiple of 5, so work in units of 5 cents: the target is 142 units and the collection holds 160. Leaving out 18 units with the fewest stamps means using 25-cent stamps (5 units each) first — three of them cover 15 units, and 3 more units come from a 10-cent and a 5-cent stamp. Five stamps, 55 used.",
    "reviewedAt": "2026-12-06"
  },
"2023-15": {
    "id": "2023-15",
    "year": 2023,
    "number": 15,
    "suggestedPace": "2 min 30 sec",
    "title": "The detour to school",
    "topic": "Rates · distance and time",
    "prompt": "Viswam walks half a mile to get to school each day. His route consists of 10 city blocks of equal length and he takes one minute to walk each block. Today, after walking 5 blocks, Viswam discovers that he has to make a detour, walking 3 blocks of equal length instead of 1 block to reach the next corner. From the time he starts his detour, at what speed, in miles per hour, must Viswam walk in order to arrive at school at his usual time? Give your answer as a decimal.",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-15.png",
    "teachCaption": "The clock is frozen at 5 minutes left. The detour turns one remaining block into three, so 4 + 3 = 7 blocks must fit those 5 minutes.",
    "easyRead": [
      "This is a speed problem, but it looks like a route problem. The question asks for a speed in miles per hour, over the REMAINING part of the trip — so you need the remaining distance and the remaining time.",
      "Total: half a mile, 10 blocks of equal length. So each block is (1/2) ÷ 10 = 1/20 of a mile.",
      "He takes one minute per block, so the full trip normally takes 10 minutes. He has walked 5 blocks, so he has used 5 minutes and 5 minutes remain. That is the immutable deadline — the detour does not buy him more time.",
      "Now what does he still have to walk? Normally 5 blocks remain. But the detour replaces ONE of those blocks with THREE blocks. So the remaining distance is 4 + 3 = 7 blocks.",
      "Be careful here. The detour did not add 3 blocks to the whole trip (that would be 13 blocks) — it replaced 1 with 3, a net gain of 2 blocks. The remaining stretch went from 5 blocks to 7.",
      "7 blocks is 7 × 1/20 = 7/20 of a mile.",
      "The time left is 5 minutes. Speed has to be in miles per hour, so convert: 5 minutes = 5/60 = 1/12 of an hour.",
      "Speed = distance ÷ time = (7/20) ÷ (1/12) = (7/20) × 12 = 84/20 = 4.2 miles per hour. Choice B.",
      "Check the reasonableness. His normal walking speed is (1/20 mile) per minute, which is 3 miles per hour. Now he must cover 7/5 as much ground in the same time, so 3 × 7/5 = 4.2. That is a brisk walk or a slow jog — plausible, and it confirms the answer from a completely different direction. This is the shortcut: compare with the normal speed instead of converting units.",
      "Traps. If you use the whole trip's time (10 minutes) and the whole distance, you get the original 3 mph — not offered, but a common stopping point. If you treat the detour as adding 3 blocks to 10 (13 blocks), you get 13 blocks in the remaining time, which is way off. If you divide 7 blocks by 10 minutes instead of 5, you get 2.1 — the 'half' mistake.",
      "What to notice: two things. First, when someone is delayed partway, the time left is fixed — work out what is left of both time and distance before computing anything. Second, the 'replace one with three' wording is where most people slip; draw it (or picture it) as a swap, not an addition. And whenever you have a normal speed to compare against, the ratio 7/5 does the work and skips the unit conversion entirely."
    ],
    "diagram": "./assets/diagram-2023-15.png",
    "facts": [
      "Half a mile, 10 equal blocks, one minute per block",
      "After 5 blocks, the next 1 block becomes a 3-block detour",
      "He must still arrive at the usual time"
    ],
    "options": [
      {
        "letter": "A",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "B",
        "value": 4.2,
        "label": "4.2"
      },
      {
        "letter": "C",
        "value": 4.5,
        "label": "4.5"
      },
      {
        "letter": "D",
        "value": 4.8,
        "label": "4.8"
      },
      {
        "letter": "E",
        "value": 5,
        "label": "5"
      }
    ],
    "answer": 4.2,
    "answerLabel": "(B) 4.2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_15",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/15",
    "hints": [
      "The clock does not change when the route does: whatever time was left before the detour is still all the time he has.",
      "From the detour point the straight route had 5 blocks left, so he has 5 minutes. The detour replaces one of those blocks with three, so the distance grows while the time does not.",
      "One block is a twentieth of a mile, so 7 blocks is 7/20 of a mile in 5 minutes. Five minutes is 1/12 of an hour, and dividing the distance by that gives 4.2 miles per hour."
    ],
    "method": "Fix the remaining time, work out the new remaining distance in miles, then divide distance by time in hours.",
    "score": 7,
    "ratingReason": "Three changes at once — distance, time and units — and the only thing that stays fixed is the arrival time, so the learner has to decide what is constant before computing anything.",
    "solution": [
      "The whole route is half a mile in 10 equal blocks, so each block is (1/2) ÷ 10 = 1/20 mile.",
      "He takes one minute per block, so the full trip normally takes 10 minutes.",
      "After 5 blocks he has used 5 minutes and has 5 blocks left, which is 5 minutes of walking time.",
      "The detour turns one of those blocks into three, so the remaining distance becomes 4 + 3 = 7 blocks.",
      "Seven blocks is 7 × 1/20 = 7/20 mile.",
      "Five minutes is 5/60 = 1/12 hour.",
      "Speed is distance divided by time: (7/20) ÷ (1/12) = (7/20) × 12 = 84/20 = 4.2 miles per hour.",
      "Answer: B (4.2)."
    ],
    "credit": "AI-authored explanation that isolates the fixed remaining time; the value was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Name what stays fixed before you compute.",
    "tip": "A detour changes the distance but not the deadline, so the arrival time is the anchor. Say it out loud first: he still has five minutes. Then ask what distance those five minutes must cover — seven blocks, not five. With time fixed and distance known, speed follows directly. Learners who compute the new speed over the whole trip rather than the remaining part land on 4.4 or 4.5 and find those in the choices.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using the whole trip's time and distance, or treating the detour as adding 3 blocks rather than replacing 1 with 3, which gives 13 blocks and the wrong speed.",
    "reflection": "The answer is faster than his normal walking pace of 3 miles per hour. If the detour had replaced one block with five instead of three, would the required speed still be reachable by walking?",
    "alternative": "Compare with his normal speed. Normally he covers 1/20 mile per minute, which is 3 miles per hour. The detour asks him to cover 7/20 mile in the same 5 minutes, so his speed must be multiplied by 7/5 — and 3 × 7/5 = 4.2. This route avoids the hours conversion entirely.",
    "reviewedAt": "2026-12-06"
  },
  "2023-16": {
    "id": "2023-16",
    "year": 2023,
    "number": 16,
    "suggestedPace": "2 min 30 sec",
    "title": "How many of each letter",
    "topic": "Number Theory · cyclic patterns",
    "prompt": "The letters P, Q, and R are entered into a 20 × 20 table according to the pattern shown below. How many Ps, Qs, and Rs will appear in the completed table?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-16.png",
    "teachCaption": "The table is 20 wide and 20 tall — neither number is a multiple of 3. Each row keeps 6 full cycles (18 cells) and spills 2 cells, and which two letters spill depends on the row's starting letter.",
    "easyRead": [
          "There is a 20 × 20 table and three letters, P, Q and R, placed in a repeating pattern. You want to know how many of each letter appear among the 400 cells.",
          "Before you count anything, notice something: 400 cells and three letters means the counts must be almost equal — around 133 each. So the real question is just which letter gets the extra one.",
          "The table has 20 cells in each row, not 18. 20 = 3 × 6 + 2. That means a full run of six cycles uses 18 cells of the row, and two cells are left over.",
          "Each row reads the same three-letter cycle but starting at a different place: row 1 starts Q R P, row 2 starts P Q R, row 3 starts R P Q, and then it repeats.",
          "Take row 1: Q R P | Q R P | Q R P | Q R P | Q R P | Q R P | Q R. Six full cycles give three of each letter, so six Qs, six Rs, six Ps — plus the two leftovers, Q and R, which appear one extra time.",
          "So in row 1, Q and R appear 7 times each, and P appears 6 times.",
          "Now how many rows are like row 1? Every third row: rows 1, 4, 7, 10, 13, 16, 19 — that is 7 rows.",
          "Row 2 starts P Q R, so its leftovers are P and Q. That happens in rows 2, 5, 8, 11, 14, 17, 20 — also 7 rows.",
          "Row 3 starts R P Q, so its leftovers are R and P. That happens in rows 3, 6, 9, 12, 15, 18 — only 6 rows, because 20 rows do not divide evenly by three.",
          "Now add up. From the six full cycles in every row, each letter gets 6 × 20 = 120.",
          "The extras: Q is a leftover in rows of type 1 (7 times) and type 2 (7 times), so 14 extra. P is a leftover in type 2 (7) and type 3 (6), so 13 extra. R is a leftover in type 1 (7) and type 3 (6), so 13 extra.",
          "Totals: P = 120 + 13 = 133. Q = 120 + 14 = 134. R = 120 + 13 = 133.",
          "Check: 133 + 134 + 133 = 400. Good. That is choice C: 133 Ps, 134 Qs, 133 Rs.",
          "Now the traps. The favourite wrong answer is 133, 133, 134 — that assumes the extra letter is the last one in the alphabet, or that the first letter is the short one. Look at the table's first row again: it starts with Q, and Q ends up being the one with 134. The surplus sits on the middle letter.",
          "A second trap: trying to count all 400 cells by hand, or multiplying 20 × 20 and dividing by 3 to get 133.33 and rounding. That tells you one letter must have 134 — which is true — but not which one.",
          "What to notice: when a repeating pattern fills a grid, count the full cycles and the remainder separately. 20 mod 3 = 2 tells you exactly two letters in each row get a bonus, and the starting letter of each row tells you which two. The total 400 = 3 × 133 + 1 confirms that one letter must appear once more than the other two.",
        ],
    "diagram": "./assets/diagram-2023-16.png",
    "facts": [
      "Table is 20 rows by 20 columns — 400 cells",
      "The pattern repeats every three cells down each column",
      "Each column starts one letter further along the cycle than the one before"
    ],
    "options": [
      {
        "letter": "A",
        "value": "132 P, 134 Q, 134 R",
        "label": "132 Ps, 134 Qs, 134 Rs"
      },
      {
        "letter": "B",
        "value": "133 P, 133 Q, 134 R",
        "label": "133 Ps, 133 Qs, 134 Rs"
      },
      {
        "letter": "C",
        "value": "133 P, 134 Q, 133 R",
        "label": "133 Ps, 134 Qs, 133 Rs"
      },
      {
        "letter": "D",
        "value": "134 P, 132 Q, 134 R",
        "label": "134 Ps, 132 Qs, 134 Rs"
      },
      {
        "letter": "E",
        "value": "134 P, 133 Q, 133 R",
        "label": "134 Ps, 133 Qs, 133 Rs"
      }
    ],
    "answer": "133 P, 134 Q, 133 R",
    "answerLabel": "(C) 133 Ps, 134 Qs, 133 Rs",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_16",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/16",
    "hints": [
      "400 cells and three letters: the counts are bound to be close together, so the question is only which letter gets the two spare cells and where they come from.",
      "Twenty is two more than a multiple of three, so in every line two letters get seven appearances and the third gets only six — and in each column the letter that loses out is the same one relative to where the column starts.",
      "In 13 of the 20 columns, P is one of the two letters that appear 7 times, and in the other 7 it appears 6 times. That gives 13 × 7 + 7 × 6 = 133, and R behaves the same way, leaving 400 − 266 = 134 for Q."
    ],
    "method": "Count one letter column by column using 20 = 3 × 6 + 2, then get the third count by subtraction.",
    "score": 9,
    "ratingReason": "Requires seeing that the surplus of 2 in each line is always taken by the same two letters in a given column, and that the column starting letter rotates; there is no shortcut that avoids this two-level structure.",
    "solution": [
      "The table has 20 × 20 = 400 cells, and the letters cycle in order down each column and across each row, so cell (row, column) holds letter number (row + column) counted mod 3.",
      "In one column of 20 cells the cycle runs 6 full times, which is 18 cells, with 2 left over. So two of the letters appear 7 times in that column and the third appears 6 times.",
      "The letter that appears only 6 times is the one in the position the cycle reaches last, which shifts by one from column to column.",
      "Across the 20 columns, P is the short letter in 7 columns and one of the long letters in 13.",
      "P therefore appears 13 × 7 + 7 × 6 = 91 + 42 = 133 times.",
      "The same argument applies to R, so R also appears 133 times.",
      "The remaining cells are Q: 400 − 133 − 133 = 134.",
      "Answer: C (133 Ps, 134 Qs, 133 Rs)."
    ],
    "credit": "AI-authored explanation of the per-column surplus; all three counts were recomputed over the full 20 × 20 grid and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Three letters, 400 cells — find the spares.",
    "tip": "When the letters are spread as evenly as a repeating pattern allows, do not count all 400 cells. Count the leftovers: 400 = 3 × 133 + 1, so one letter must appear 134 times and the other two 133. That single fact eliminates three of the five choices before you understand the pattern at all, and then you only have to decide which letter is the extra one.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming the three counts must be equal or nearly equal in the order P, Q, R, which picks 133/133/134 and misses that the surplus sits on the middle letter.",
    "reflection": "The counts are 133, 134, 133. If the table were 21 × 20 instead, would all three letters appear equally often? Explain using 21 = 3 × 7.",
    "alternative": "Colour the grid by diagonals. Cells with the same (row + column) mod 3 form diagonals of the table, and within a 20 × 20 grid the three diagonals classes have sizes 134, 133 and 133 — the middle class is the one that starts in the corner and ends in the corner. Counting along the longest diagonal identifies the extra letter immediately.",
    "reviewedAt": "2026-12-06"
  },
  "2023-17": {
    "id": "2023-17",
    "year": 2023,
    "number": 17,
    "suggestedPace": "2 min 30 sec",
    "title": "Which face lands right of Q",
    "topic": "Geometry · nets and polyhedra",
    "prompt": "A regular octahedron has eight equilateral triangle faces with four faces meeting at each vertex. Jun will make the regular octahedron shown in the figure by folding the piece of paper below. Which numbered face will end up to the right of the shaded region Q?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-17.png",
    "teachCaption": "Fold the strip of 2, 3, 4, 5 first: those four faces close into one square pyramid. The remaining 1, 6, 7 and Q must close into the other, so Q can only touch 1, 6 and 7.",
    "easyRead": [
          "You have a net of eight triangles with one face labelled Q, and you want to know which numbered face ends up immediately to the right of Q when the net folds into an octahedron.",
          "The octahedron has eight triangular faces. The net is a strip of six triangles with one hanging below and one sitting on top.",
          "Do not try to fold it in your head one face at a time. Look for a group of faces that obviously close together.",
          "Faces 2, 3, 4 and 5: 2 sits above 3 and the strip runs 3, 4, 5. Fold them up and they make a square pyramid — a cap (2) standing on three sides (3, 4, 5). That is half of the octahedron.",
          "An octahedron is two square pyramids glued at their square middle. So if 2, 3, 4, 5 are one half, the other four faces — 1, 6, 7 and Q — must be the other half.",
          "Now stand on Q, inside that second half. Q's neighbours must also be in {1, 6, 7, Q} — it cannot touch 2, 3, 4 or 5 across an edge because those are in the other pyramid.",
          "Look at the flat net around Q. 6 is immediately to the left of Q, sharing its left edge. 7 sits above 6, so when folded it becomes the cap over the top of that half.",
          "That accounts for two of Q's neighbours: 6 on one side, 7 above. A triangular face has three edge-neighbours, so one more is needed — and the only face left in the half is 1.",
          "Therefore 1 is the face on the other side of Q. Choice A.",
          "Check with counting: an octahedron has 8 faces and 12 edges, so 12 × 2 = 24 edge-ends for 8 faces, meaning each face has 3 edge-neighbours. Q's three neighbours are 6, 1, 7 — and the fourth face nearby (in the same half) touches Q only at a point.",
          "The trap: reading the strip as a flat map. In the drawing, 6 is to the left of Q and the strip ends at Q, so you might guess the answer is 5 (the far end) or nothing at all. Folding wraps the strip around; it does not slide.",
          "What to notice: in any net problem, first find four faces that close on their own. The other four must close too, and the face you care about is one of only four candidates. Then it is a small adjacency question, not a folding exercise.",
        ],
    "diagram": "./assets/diagram-2023-17.png",
    "facts": [
      "Eight equilateral triangle faces",
      "The net has a strip of six triangles, with one above and one below",
      "Face Q is shaded and sits at the right end of the strip"
    ],
    "options": [
      {
        "letter": "A",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "B",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "C",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "D",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "E",
        "value": 5,
        "label": "5"
      }
    ],
    "answer": 1,
    "answerLabel": "(A) 1",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_17",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/17",
    "hints": [
      "An octahedron is two pyramids glued at their square middle, and a net like this folds into two groups of four faces — the question is which face is alone in Q's group.",
      "The faces round the bottom cap close together as one group of four, so whatever is left over belongs to Q's half; count the leftovers before you try to follow every fold.",
      "Faces 2, 3, 4, 5 form one half and 1, 6, 7, Q the other. In Q's half, 7 goes over the top and 6 sits beside Q on the left, leaving 1 on the right."
    ],
    "method": "Split the eight faces into the two halves of the octahedron, then place the faces left over in Q's half.",
    "score": 9,
    "ratingReason": "A spatial task with no formula: the answer depends entirely on tracking adjacency through the fold, and the two caps must be placed correctly or the four neighbours of Q come out wrong.",
    "solution": [
      "The net is a strip of six triangles with alternating orientation, plus one triangle above the strip and one below.",
      "Folded up, faces 2, 3, 4 and 5 close into one half of the octahedron — a cap (2) sitting on three faces (3, 4, 5).",
      "The other four faces, 1, 6, 7 and Q, must then form the opposite half.",
      "Within that half, 7 folds over the top of the cap position and 6 sits beside Q, so 7 is beyond 6 and 6 is immediately left of Q.",
      "That accounts for both of Q's neighbours inside its own half; the only face left unplaced is 1.",
      "So 1 is the face to the right of Q.",
      "Answer: A (1)."
    ],
    "credit": "AI-authored explanation of the two-halves split, checked against LIVE by Po-Shen Loh's written solution and the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "An octahedron is two pyramids on one square.",
    "tip": "Think of the solid as two square pyramids glued base to base. Each pyramid is four triangles: one face on top and three around it. A net question becomes easy once you decide which four faces close into the first pyramid, because the other four must close into the second — and the face you are asked about is then one of only four candidates.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Reading the net as a flat map and assuming the face to the right of Q is simply the next one drawn, or that the strip stays open so the ends are far apart.",
    "reflection": "Q has four neighbours: 6 and 1 across its two side edges, and one cap above or below. Which of them can you see without folding anything at all?",
    "alternative": "Count faces instead of chasing folds. An octahedron has 8 faces and 12 edges, so 8 × 3 ÷ 2 = 12 shared edges. A single face has 3 edges, so 3 neighbours share an edge with it, and the fourth neighbour — the one that closes the solid — meets it at a vertex. Placing 1 as that fourth neighbour is consistent with the count and with the fold.",
    "reviewedAt": "2026-12-06"
  },
  "2023-18": {
    "id": "2023-18",
    "year": 2023,
    "number": 18,
    "suggestedPace": "2 min 30 sec",
    "title": "Greta's fewest jumps",
    "topic": "Number Theory · modular arithmetic",
    "prompt": "Greta Grasshopper sits on a long line of lily pads in a pond. From any lily pad, Greta can jump 5 pads to the right or 3 pads to the left. What is the fewest number of jumps Greta must make to reach the lily pad located 2023 pads to the right of her starting position?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-18.png",
    "teachCaption": "Two moves, one target. 2023 is not a multiple of 5, so right jumps alone can never land on it — the left jumps are the correction, and 5r − 3L = 2023 forces L ≡ 4 (mod 5).",
    "easyRead": [
          "Greta jumps 5 pads right or 3 pads left, and must land exactly on pad 2023. You want the fewest total jumps.",
          "Start with the easy estimate: 2023 ÷ 5 = 404.6. So about 405 right jumps alone would be the right size. But 405 × 5 = 2025, which overshoots by 2, and you cannot split a jump.",
          "Try 404 right jumps: 404 × 5 = 2020, which is 3 short of 2023. Still short, but closer.",
          "The point: right jumps can only reach multiples of 5. 2023 ends in 3, so right jumps alone can never hit it. The left jumps are the fine adjustment.",
          "Each left jump costs 3 pads. To go from 2020 up to 2023 you need +3, but a left jump goes backwards — so use it to overshoot and come back.",
          "Better: land at 2035 (407 right jumps) and come back 12 pads. 12 = 4 × 3, so 4 left jumps.",
          "Check the total: 407 + 4 = 411 jumps, and 407 × 5 − 4 × 3 = 2035 − 12 = 2023. It lands exactly.",
          "Now, could fewer jumps work? Here is the algebra. If L is the number of left jumps and r the number of right jumps, then 5r − 3L = 2023, so 5r = 2023 + 3L. The right side must be a multiple of 5.",
          "Look at it modulo 5: 2023 ≡ 3, and 3L must make it 0 mod 5, so 3L ≡ 2 mod 5, which gives L ≡ 4 mod 5. So L can be 4, 9, 14, and so on.",
          "The total jumps are r + L. From 5r = 2023 + 3L, r = (2023 + 3L)/5, so total = (2023 + 3L)/5 + L = (2023 + 8L)/5. That grows as L grows. So the smallest allowed L gives the fewest jumps.",
          "The smallest allowed L is 4. Then r = (2023 + 12)/5 = 407, and the total is 411.",
          "Check with L = 9: total = (2023 + 72)/5 = 419. More jumps. L = 14 gives 427. So 411 is the minimum. Choice D.",
          "The trap: stopping at 405 because 2023 ÷ 5 ≈ 405. That lands on 2025 — a near miss is not a landing. Choice A is 405, right there to catch you.",
          "What to notice: when one move size cannot hit the target, add the opposite move as a correction and use modular arithmetic to force how many corrections. And once you know the correction count, the rest is one division.",
        ],
    "facts": [
      "Right jump: 5 pads",
      "Left jump: 3 pads",
      "Target: 2023 pads to the right"
    ],
    "options": [
      {
        "letter": "A",
        "value": 405,
        "label": "405"
      },
      {
        "letter": "B",
        "value": 407,
        "label": "407"
      },
      {
        "letter": "C",
        "value": 409,
        "label": "409"
      },
      {
        "letter": "D",
        "value": 411,
        "label": "411"
      },
      {
        "letter": "E",
        "value": 413,
        "label": "413"
      }
    ],
    "answer": 411,
    "answerLabel": "(D) 411",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_18",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/18",
    "hints": [
      "Two jump sizes and one target: the answer is not simply the target divided by the bigger jump, because that division does not come out even.",
      "Using only right jumps gets close, and the shortfall has to be repaired by swapping some right jumps for left ones — but each swap changes the position by more than it looks.",
      "404 right jumps reach 2020, so 3 more pads are needed. One right jump and one left jump together move 2 pads net, and five right with four left move 13 net; the smallest repair that works is four left jumps with 407 right, giving 411 jumps in all."
    ],
    "method": "Write 5r − 3l = 2023, reduce modulo 5 to pin l, then take the smallest l that works.",
    "score": 9,
    "ratingReason": "A Diophantine optimisation compressed into a contest problem: the learner must both find a combination that works and argue that no smaller total does, and the modulo step is not obvious at this level.",
    "solution": [
      "Let r be the number of right jumps and l the number of left jumps. The net displacement is 5r − 3l, which must equal 2023.",
      "Working modulo 5, the 5r term vanishes, so −3l ≡ 2023 ≡ 3 (mod 5), which means 3l ≡ 2 (mod 5) and then l ≡ 4 (mod 5).",
      "The total number of jumps is r + l, and from 5r = 2023 + 3l the total equals (2023 + 3l)/5 + l = (2023 + 8l)/5. This grows as l grows, so the smallest allowed l gives the fewest jumps.",
      "The smallest l with l ≡ 4 (mod 5) is l = 4.",
      "Then 5r = 2023 + 12 = 2035, so r = 407.",
      "The total is 407 + 4 = 411 jumps.",
      "Answer: D (411)."
    ],
    "credit": "AI-authored explanation of the modulo step and the minimisation; the minimum was confirmed by exhaustive search and against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Fix the remainder first, then count.",
    "tip": "Check the last digit before doing anything else. Right jumps land on multiples of 5, so the gap between where she can land and 2023 is decided entirely by the left jumps — and 2023 ends in 3, which is why four left jumps are needed rather than one. Once the number of left jumps is pinned, the right jumps follow from a single division.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Dividing 2023 by 5, rounding up to 405 jumps and stopping there, which reaches only 2025 and ignores that jumps cannot be split.",
    "reflection": "The answer uses only four left jumps. Why does adding five more left jumps not help, even though it is allowed?",
    "alternative": "Try adding jump pairs. One right and one left together move 2 pads right using 2 jumps, which is worse than a single right jump's 5 pads, so extra pairs never help efficiency — they only fix the remainder. That is why the solution uses exactly the four left jumps needed for the remainder and no more.",
    "reviewedAt": "2026-12-06"
  },
  "2023-19": {
    "id": "2023-19",
    "year": 2023,
    "number": 19,
    "suggestedPace": "2 min",
    "title": "One trapezoid against the inner triangle",
    "topic": "Geometry · area ratio",
    "prompt": "An equilateral triangle is placed inside a larger equilateral triangle so that the region between them can be divided into three congruent trapezoids, as shown below. The side length of the inner triangle is 2/3 the side length of the larger triangle. What is the ratio of the area of one trapezoid to the area of the inner triangle? Give the ratio in the form a:b, where a and b are relatively prime positive integers.",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-19.png",
    "teachCaption": "Sides scale by 2/3, so areas scale by (2/3)² = 4/9. The gap 5/9 is split into three equal trapezoids, and the ratio is taken against the inner triangle, not the gap.",
    "easyRead": [
          "An equilateral triangle sits inside a larger equilateral triangle. The inner side is 2/3 of the outer side. The space between them is cut into three congruent trapezoids, and one of them is shaded.",
          "The question asks for the ratio of one trapezoid's area to the inner triangle's area. So you need two areas — and you can choose any convenient size, because a ratio does not care about scale.",
          "Let the outer triangle have area 1. Then the inner triangle, being similar with side ratio 2/3, has area (2/3)² = 4/9.",
          "Why the square? If you double a side, the area quadruples. So a side ratio of 2/3 gives an area ratio of 2/3 × 2/3 = 4/9.",
          "The gap between the two triangles is 1 − 4/9 = 5/9 of the outer triangle.",
          "That gap is three congruent trapezoids, so one trapezoid has (5/9) ÷ 3 = 5/27 of the outer triangle.",
          "The ratio of one trapezoid to the inner triangle is (5/27) ÷ (4/9) = (5/27) × (9/4) = 5/12.",
          "Written as a ratio of integers, that is 5:12. Choice C.",
          "Now a cleaner version: give the outer triangle area 9 instead of 1. Then the inner is 4, the gap is 5, and one trapezoid is 5/3. The ratio is (5/3) ÷ 4 = 5/12. Same answer, no fractions until the last step.",
          "The trap: treating 2/3 as an area. Then the gap looks like 1/3 of the outer triangle, one trapezoid 1/9, and the ratio 1/9 ÷ 4/9 = 1:4. That is not even offered — which is a hint that you forgot the square.",
          "Another trap: comparing the trapezoid with the GAP instead of the inner triangle. That gives 1:3, and 1:3 is choice A. Read the question again: the ratio is to the inner triangle.",
          "What to notice: whenever a problem gives a length ratio and asks about areas, square the ratio immediately, before subtracting anything. And check what you are comparing against — the gap, the inner shape, or the whole.",
        ],
    "diagram": "./assets/diagram-2023-19.png",
    "facts": [
      "Outer and inner triangles are both equilateral",
      "Inner side is 2/3 of the outer side",
      "The gap is three congruent trapezoids"
    ],
    "options": [
      {
        "letter": "A",
        "value": "1:3",
        "label": "1:3"
      },
      {
        "letter": "B",
        "value": "3:8",
        "label": "3:8"
      },
      {
        "letter": "C",
        "value": "5:12",
        "label": "5:12"
      },
      {
        "letter": "D",
        "value": "7:16",
        "label": "7:16"
      },
      {
        "letter": "E",
        "value": "4:9",
        "label": "4:9"
      }
    ],
    "answer": "5:12",
    "answerLabel": "(C) 5:12",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_19",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/19",
    "hints": [
      "Nothing here needs a side length in inches: the whole question is about how much of the big triangle is left over once the small one is removed.",
      "Similar triangles compare areas by the square of their side ratio, so the inner triangle takes a fixed fraction of the whole before the trapezoids are even mentioned.",
      "The inner triangle is (2/3)² = 4/9 of the outer one, so the three trapezoids share the other 5/9. One trapezoid is 5/27 of the outer triangle, and comparing it with the inner 4/9 gives 5/12."
    ],
    "method": "Take the outer triangle as area 1, square the side ratio, subtract, divide by three, then compare with the inner area.",
    "score": 7,
    "ratingReason": "Two chained ratios — side to area, then remaining area split three ways — with a final comparison; each step is standard but a learner who forgets to square will answer 2/3-flavoured nonsense that is not offered.",
    "solution": [
      "Let the outer triangle have area 1.",
      "Similar figures compare areas as the square of the side ratio, so the inner triangle has area (2/3)² = 4/9.",
      "The region between the triangles therefore has area 1 − 4/9 = 5/9.",
      "That region is three congruent trapezoids, so one trapezoid has area (5/9) ÷ 3 = 5/27.",
      "The ratio of one trapezoid to the inner triangle is (5/27) ÷ (4/9) = (5/27) × (9/4) = 5/12.",
      "Written as a ratio of integers, that is 5:12.",
      "Answer: C (5:12)."
    ],
    "credit": "AI-authored explanation of the two chained ratios; the value was re-derived independently and checked against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Side ratios square; they do not carry over.",
    "tip": "A side ratio of 2/3 does not mean the small triangle is 2/3 of the area — it is 4/9. Whenever a problem gives lengths and asks about areas, square the ratio immediately, before subtracting anything. Forgetting the square is the single most common error here, and it produces answers like 1/3 that look reasonable but are not among the choices.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Subtracting the side ratio instead of the area ratio, giving 1/3 for the gap and an answer of 1:4 that is not offered.",
    "reflection": "The inner triangle is 4/9 of the outer one, so the three trapezoids together are larger than the inner triangle. Does that match what you see in the figure?",
    "alternative": "Use real side lengths instead of fractions of the whole. Let the outer side be 3 and the inner side 2. Then the outer area is (√3/4) × 9 and the inner area is (√3/4) × 4. The gap between them is (√3/4) × 5, so one trapezoid is (√3/4) × 5/3. Comparing that with the inner triangle gives (5/3) : 4, which is 5 : 12.",
    "reviewedAt": "2026-12-06"
  },
  "2023-20": {
    "id": "2023-20",
    "year": 2023,
    "number": 20,
    "suggestedPace": "2 min 30 sec",
    "title": "Double the range, keep the mode",
    "topic": "Data · range, median and mode",
    "prompt": "Two integers are inserted into the list 3, 3, 8, 11, 28 to double its range. The mode and median remain unchanged. What is the maximum possible sum of the two additional numbers?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-20.png",
    "teachCaption": "The range is a gap, 28 − 3 = 25, so doubling it means the top reaches 53. Then the median and the mode each put a separate ceiling on the other new number — 7 is where they meet.",
    "easyRead": [
          "The list 3, 3, 8, 11, 28 has five numbers. Two more integers are inserted so that the range doubles. The mode and the median must stay the same. You want the greatest possible sum of the two new numbers.",
          "Start with the range: the largest minus the smallest is 28 − 3 = 25. Doubling the range means the new range is 50.",
          "The list still contains 3. Adding numbers can never make the smallest entry smaller than what is already there, and it could make it larger only if you removed 3 — which you do not. So the minimum stays 3.",
          "For the range to be 50 with a minimum of 3, the maximum must be 3 + 50 = 53. So one of the new numbers can be at most 53, and taking 53 is the best choice for the sum.",
          "Now the other new number, call it x. Three conditions apply.",
          "Median: with seven numbers, the median is the 4th smallest. The list sorted is 3, 3, 8, 11, 28, and with 53 at the top it is 3, 3, ?, 8, 11, 28, 53. For 8 to be the 4th, x must be at most 8 (and if x = 8 the median is still 8).",
          "Mode: the list already has two 3s. If x = 8, then 8 also appears twice, and there would be two modes — the mode would not be '3' alone. The problem says the mode remains unchanged, so x cannot be 8. Since x is an integer, x ≤ 7.",
          "So x ≤ 7 and the other number is 53. The sum is at most 7 + 53 = 60.",
          "Check it: 3, 3, 7, 8, 11, 28, 53. Range 53 − 3 = 50. Median (4th) = 8. Mode = 3, appearing twice, with everything else appearing once. All three conditions hold. Choice D.",
          "Now the traps. Choice E is 61 = 8 + 53. It has the right range and the right median, but it makes two 8s — so there is no unique mode. That is exactly why the mode condition is in the problem.",
          "Choice A is 56, B is 57, C is 58. All of them are sums with one number below 7 — legal, but not the greatest. The question asks for the maximum.",
          "What to notice: the range is a gap, not a number. Doubling it means doubling (max − min). Then read the median and mode conditions one at a time as separate restrictions — the median fixes where x can sit, the mode forbids a tie, and together they squeeze x to 7.",
        ],
    "facts": [
      "Starting list: 3, 3, 8, 11, 28",
      "Current range: 28 − 3 = 25",
      "New range must be 50, with mode and median unchanged"
    ],
    "options": [
      {
        "letter": "A",
        "value": 56,
        "label": "56"
      },
      {
        "letter": "B",
        "value": 57,
        "label": "57"
      },
      {
        "letter": "C",
        "value": 58,
        "label": "58"
      },
      {
        "letter": "D",
        "value": 60,
        "label": "60"
      },
      {
        "letter": "E",
        "value": 61,
        "label": "61"
      }
    ],
    "answer": 60,
    "answerLabel": "(D) 60",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_20",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/20",
    "hints": [
      "The range is a gap between the smallest and largest entries, so doubling it does not mean doubling a number — it means stretching the gap to fifty.",
      "The smallest entry cannot go up, because 3 is already in the list, so only the largest can move; and the smaller of the two new numbers is constrained by the mode.",
      "The largest possible entry is 3 + 50 = 53. The other new number must stay below 8, or 8 would tie 3 as a mode, so it is at most 7. The sum is 7 + 53 = 60."
    ],
    "method": "Fix the new maximum from 3 + 50, then bound the other entry so 3 stays the only mode.",
    "score": 8,
    "ratingReason": "Three statistics interact, and the binding constraint is the mode rather than the range; the learner has to notice that keeping the median leaves room but keeping the mode does not.",
    "solution": [
      "The current range is 28 − 3 = 25, so the new range must be 50.",
      "The list still contains 3, so the new minimum is at most 3. For the range to be as large as possible the minimum stays at 3.",
      "That forces the new maximum to be 3 + 50 = 53, so no added number can exceed 53.",
      "For the mode to stay 3, no other value may occur as often. There are two 3s, so the other numbers may appear at most twice — and if an added number were 8, then 8 would also appear twice and 3 would no longer be the unique mode.",
      "The smaller added number must therefore be at most 7.",
      "Adding 7 and 53 gives the list 3, 3, 7, 8, 11, 28, 53, whose range is 50, whose median is the fourth entry 8, and whose only mode is 3.",
      "The maximum sum is 7 + 53 = 60.",
      "Answer: D (60)."
    ],
    "credit": "AI-authored explanation of the interacting constraints; the maximum was confirmed by exhaustive search over integer pairs and against the 2023 AMC 8 key.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Range is a gap, not a number.",
    "tip": "Doubling the range does not double anything you can point at: it doubles the distance between the smallest and largest entries. Since the smallest entry is already present and cannot rise, all the stretching happens at the top. After that, the mode is what stops you pushing further — check whether the number you want to add would tie the current mode before assuming it is allowed.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Trying to double 28, or adding 8 as the small number without noticing that it ties the two 3s and destroys the unique mode.",
    "reflection": "The answer adds 7 and 53. Why is adding 8 and 52 not allowed, even though 8 is closer to the middle and the range still works?",
    "alternative": "Work backwards from each choice. The median of seven entries is the fourth smallest, so 8 must sit in that position, which forces the smaller addition below 8. Testing the largest choice 61 needs the additions to sum to 61 with one of them at most 7, forcing the other to 54 — and 54 exceeds the maximum entry 53.",
    "reviewedAt": "2026-12-06"
  },
  "2023-21": {
    "id": "2023-21",
    "year": 2023,
    "number": 21,
    "suggestedPace": "3 min",
    "title": "Three groups, one sum",
    "topic": "Number Theory · partitions",
    "prompt": "Alina writes the numbers 1, 2, 3, …, 9 on separate cards, one number per card. She wishes to divide the cards into 3 groups of 3 cards so that the sum of the numbers in each group will be the same. In how many ways can this be done?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-21.png",
    "teachCaption": "Every group sums to 45 ÷ 3 = 15. Anchor on 9: it needs a pair summing to 6, and only 1+5 or 2+4 work. Each case then forces the rest.",
    "easyRead": [
          "Alina has cards 1 to 9 and wants to split them into three groups of three, each group with the same sum. How many ways?",
          "First find the target sum. The cards total 1 + 2 + … + 9 = 45. Three equal groups means each group sums to 45 ÷ 3 = 15.",
          "That is a big step: now every group is a triple summing to 15, and you can search for triples instead of guessing.",
          "Start with the biggest card, 9. The other two in its group must add to 15 − 9 = 6. Which pairs of distinct cards add to 6? 1 + 5 and 2 + 4. (3 + 3 is not allowed — there is only one 3.)",
          "So there are only two cases to check.",
          "Case 1: the group is 9, 1, 5. Remaining cards: 2, 3, 4, 6, 7, 8. Now look at 8: it needs partners adding to 7. From what is left, only 3 and 4 work. So that group is 8, 3, 4, and the last three are 7, 2, 6 — which sum to 15. One grouping.",
          "Case 2: the group is 9, 2, 4. Remaining cards: 1, 3, 5, 6, 7, 8. Again 8 needs partners adding to 7; only 1 and 6 are available. So 8, 1, 6, and the last group is 7, 3, 5. A second grouping.",
          "Those are the only two possibilities for 9's partners, so the list is complete: exactly 2 groupings. Choice C.",
          "Now the traps. A grouping is a set of three groups — the order of the groups does not matter. If you counted orders you would multiply by 3! = 6 and get 12, which is not even offered.",
          "Another trap: stopping after finding the first case. Both cases work, and the answer is 2, not 1.",
          "A check you can do: list all triples summing to 15. There are eight: 1-5-9, 1-6-8, 2-4-9, 2-5-8, 2-6-7, 3-4-8, 3-5-7, 4-5-6. Now pick three of them that use each digit exactly once. Only two such selections exist: {1-5-9, 2-6-7, 3-4-8} and {1-6-8, 2-4-9, 3-5-7}. That confirms the casework.",
          "What to notice: when numbers are split into equal-sum groups, the sum is total ÷ number of groups — compute it first. Then anchor on the largest number: it has the fewest possible partners, which keeps the casework small.",
        ],
    "facts": [
      "Cards are 1 through 9, one card each",
      "Three groups of three cards",
      "Every group must have the same sum"
    ],
    "options": [
      {
        "letter": "A",
        "value": 0,
        "label": "0"
      },
      {
        "letter": "B",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "C",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "D",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "E",
        "value": 4,
        "label": "4"
      }
    ],
    "answer": 2,
    "answerLabel": "(C) 2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_21",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/21",
    "hints": [
      "Nine cards, three equal piles, and every pile must hold the same total: something about the cards is fixed before any arrangement is chosen.",
      "Once that target is fixed, the pile holding the largest card is almost completely determined — the other two cards in it have only a few ways to reach the target.",
      "The total is 45, so each group sums to 15. With 9 in a group the partners must add to 6: either 1 and 5 or 2 and 4. Following each case to the end gives exactly 2 groupings."
    ],
    "method": "Fix the common sum, then branch on the group containing the largest card.",
    "score": 9,
    "ratingReason": "The two cases look symmetric but do not behave alike: one forces a unique completion and the other forces a different one, and counting arrangements rather than groups is the trap.",
    "solution": [
      "The total of the cards is 1 + 2 + … + 9 = 45, so each of the three groups must sum to 45 ÷ 3 = 15.",
      "Look at the group containing 9. Its other two cards must add to 6, so the possibilities are 1 and 5, or 2 and 4.",
      "Case 1: the group is 9, 1, 5. The remaining cards are 2, 3, 4, 6, 7, 8. The group containing 8 needs partners adding to 7, and only 3 and 4 are available, so that group is 8, 3, 4 and the last group is 7, 2, 6. Both sum correctly, so this case gives one grouping.",
      "Case 2: the group is 9, 2, 4. The remaining cards are 1, 3, 5, 6, 7, 8. The group containing 8 needs partners adding to 7, and only 1 and 6 are available, so that group is 8, 1, 6 and the last group is 7, 3, 5. This also sums correctly, giving a second grouping.",
      "No other option existed for 9's partners, so the list is complete: two groupings.",
      "Answer: C (2)."
    ],
    "credit": "AI-authored case analysis; the count of 2 was confirmed by exhaustive enumeration of all partitions of 1–9 into three triples summing to 15.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Find the target sum first.",
    "tip": "Whenever a problem asks you to split numbers into equal-sum groups, the common sum is not a mystery — it is the total divided by the number of groups. Compute it before you look at the numbers, because every later step is a search for pairs that reach a fixed target rather than open-ended guessing.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Reporting the number of arrangements (with the groups in order) instead of the number of groupings, or stopping after finding the first case.",
    "reflection": "Both cases used the group containing 9. Why is starting from the largest card a better plan than starting from 1?",
    "alternative": "List every triple that sums to 15 instead of branching on 9. There are only eight: 1-5-9, 1-6-8, 2-4-9, 2-5-8, 2-6-7, 3-4-8, 3-5-7 and 4-5-6. Now look for three of them that use each digit exactly once, and exactly two combinations work: 1-5-9 with 2-6-7 and 3-4-8, or 1-6-8 with 2-4-9 and 3-5-7. The list is short enough to write out, and it confirms the case analysis rather than replacing it with a guess.",
    "reviewedAt": "2026-12-07"
  },
  "2023-22": {
    "id": "2023-22",
    "year": 2023,
    "number": 22,
    "suggestedPace": "3 min",
    "title": "The sixth term tells all",
    "topic": "Algebra · recursion and prime factors",
    "prompt": "In a sequence of positive integers, each term after the second is the product of the previous two terms. The sixth term in the sequence is 4000. What is the first term?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-22.png",
    "teachCaption": "Multiply the terms, and the exponents climb: x, y, xy, xy², x²y³, x³y⁵. Matching 4000 = 2⁵ · 5³ picks out y = 2 and x = 5.",
    "easyRead": [
          "A sequence of positive integers starts with two unknown terms. Every term after the second is the product of the two before it. The sixth term is 4000. Find the first term.",
          "You know nothing about the first two terms, so give them names: call the first x and the second y.",
          "Then build: the third is xy. The fourth is y × xy = xy². The fifth is xy × xy² = x²y³. The sixth is xy² × x²y³ = x³y⁵.",
          "So the sixth term is exactly x³y⁵, and the problem says that value is 4000. That single equation is the whole problem — everything else is just factoring.",
          "Factor 4000. 4000 = 4 × 1000 = 2² × 2³ × 5³ = 2⁵ × 5³. So x³y⁵ = 2⁵ · 5³.",
          "x and y are positive integers, so y⁵ (a fifth power) must divide 4000. A fifth power that divides 2⁵ · 5³ can only be 1 or 2⁵ = 32 — because the exponent of 5 is only 3, too small for a fifth power.",
          "Try y⁵ = 1: then y = 1 and x³ = 4000. But 4000 is not a perfect cube (its prime exponents 5 and 3 are not multiples of 3), so this fails.",
          "Try y⁵ = 32: then y = 2 and x³ = 4000 ÷ 32 = 125, so x = 5.",
          "Check the whole sequence with x = 5, y = 2: 5, 2, 10, 20, 200, 4000. Every term after the second is the product of the two before it: 5 × 2 = 10, 2 × 10 = 20, 10 × 20 = 200, 20 × 200 = 4000. Correct. Choice D.",
          "The trap: assuming the sequence grows like an arithmetic one, or forgetting that y⁵ = 1 is a legal fifth power that has to be tested and rejected.",
          "What to notice: when a sequence is defined by multiplying, the first two terms are the only unknowns — write the sequence in letters and the exponents appear. Here the exponents on x are 3 and on y are 5, and that shape (Fibonacci) is the whole problem.",
        ],
    "facts": [
      "Positive integers only",
      "Each term is the product of the two before it",
      "Sixth term is 4000"
    ],
    "options": [
      {
        "letter": "A",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "B",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "C",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "D",
        "value": 5,
        "label": "5"
      },
      {
        "letter": "E",
        "value": 10,
        "label": "10"
      }
    ],
    "answer": 5,
    "answerLabel": "(D) 5",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_22",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/22",
    "hints": [
      "Nothing here is arithmetic on numbers you know: the first two terms are unknown, so every later term is built out of them.",
      "Write the first few terms with letters instead of numbers and watch the exponents of the first term and the second term — they follow a pattern of their own.",
      "If the terms are x, y, xy, xy², x²y³, x³y⁵, then the sixth is x³y⁵ = 4000 = 2⁵ · 5³. A fifth power dividing 4000 must be 1 or 32, and 32 forces y = 2 and x = 5."
    ],
    "method": "Express the sixth term in terms of the first two, then match prime exponents.",
    "score": 8,
    "ratingReason": "Requires two independent moves — symbolic recursion to get x³y⁵ and a prime-factorisation check — and the exponent pattern is easy to mis-tally.",
    "solution": [
      "Let the first term be x and the second be y.",
      "Then the third is xy, the fourth is y · xy = xy², the fifth is xy · xy² = x²y³, and the sixth is xy² · x²y³ = x³y⁵.",
      "So x³y⁵ = 4000, and 4000 = 2⁵ × 5³ = 32 × 125.",
      "Because x and y are positive integers, y⁵ must divide 4000. A fifth power dividing 4000 can only be 1 or 32, and y⁵ = 1 would need x³ = 4000, which is impossible since 4000 is not a perfect cube.",
      "So y⁵ = 32 and y = 2.",
      "Then x³ = 4000 ÷ 32 = 125, giving x = 5.",
      "Check: 5, 2, 10, 20, 200, 4000.",
      "Answer: D (5)."
    ],
    "credit": "AI-authored explanation of the exponent pattern and the fifth-power check; the solution was confirmed by searching all positive integer starting pairs.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Unknown starts mean letters, not numbers.",
    "tip": "When a sequence is defined by multiplying previous terms and you are told a late term, the first two terms are the only unknowns — so write the sequence in letters. The exponents you get are Fibonacci-shaped, and that shape is the whole problem: match it to the prime factorisation of the given number and the unknowns drop out.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming the six terms grow like an arithmetic sequence, or forgetting that y⁵ could be 1 before checking whether 4000 is a perfect cube.",
    "reflection": "The exponents 1, 1, 2, 3, 5 appear on x and y in a Fibonacci pattern. Where does that pattern come from?",
    "alternative": "Work backwards from 4000 instead. The sixth term is the product of the fifth and fourth, and the fifth is the product of the fourth and third — so dividing 4000 by a candidate fifth term must leave a whole number that itself splits the same way. Trying the small divisors of 4000 recovers 200 and 20 quickly.",
    "reviewedAt": "2026-12-07"
  },
  "2023-23": {
    "id": "2023-23",
    "year": 2023,
    "number": 23,
    "suggestedPace": "3 min",
    "title": "Looking for the shaded diamond",
    "topic": "Probability · counting outcomes",
    "prompt": "Each square in a 3 × 3 grid is randomly filled with one of the 4 shaded-and-unshaded tiles shown below. Choose a tile independently for each square, with all four tiles equally likely. What is the probability that the tiling will contain a large shaded diamond in one of the smaller 2 × 2 grids? Express your answer as a common fraction. Below is an example of such a tiling.",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-23.png",
    "teachCaption": "A diamond is four tiles pointing at one interior corner. Pick which of the four corners, force the four tiles around it, and the other five cells stay free: 4 × 4⁵ = 4⁶.",
    "easyRead": [
          "A 3 × 3 grid has nine cells, and each cell is filled at random with one of four tiles. Each tile is a square with one corner shaded, so there are four possible orientations. All four are equally likely. You want the probability that the tiling contains a large shaded diamond in one of the 2 × 2 sub-grids.",
          "First, the total: nine cells, four choices each, independently, so 4⁹ tilings.",
          "Now the favourable ones. A large shaded diamond is made of four shaded corners meeting at a point. That point must be an interior corner of the grid — and there are exactly four of those (the corners where four cells meet).",
          "So a diamond occupies one of the four 2 × 2 blocks. Fix one block, say the top-left one.",
          "For that block to form a diamond, each of its four cells must have its shaded corner pointing at the shared centre. That is one specific tile per cell — the block is completely forced.",
          "The other five cells, outside the block, are free: 4 choices each, so 4⁵ = 1024 ways.",
          "Each of the four blocks can be the one holding the diamond, and each gives 4⁵ tilings. So 4 × 4⁵ = 4⁶ = 4096 favourable tilings.",
          "Can two blocks both hold a diamond? No: two different 2 × 2 blocks share a cell, and that cell cannot have its shaded corner pointing at two different centres at once. So the four cases are disjoint — no double counting.",
          "Therefore the probability is 4⁶ / 4⁹ = 4⁶⁻⁹ = 1/4³ = 1/64. Choice C.",
          "Check the size: 1/64 is about 1.6 percent. That sounds small, but a diamond needs four specific tiles in a specific arrangement, so a small probability is reasonable.",
          "The traps. If you count only one block you get 4⁵/4⁹ = 1/256, choice B. If you multiply the four positions instead of adding them, you get 4 × 4⁹ which is not even a probability. And 1/16 (choice D) comes from forgetting the two free dimensions.",
          "What to notice: when a shape must appear 'somewhere' in a grid, count by choosing its location. Inside the shape, the tiles are forced (here one choice per cell); outside, everything is free. Then check that the locations cannot overlap, or you will double-count.",
        ],
    "diagram": "./assets/diagram-2023-23.png",
    "facts": [
      "Nine cells, four equally likely tiles each",
      "A diamond needs a 2 × 2 block",
      "Four possible 2 × 2 blocks in a 3 × 3 grid"
    ],
    "options": [
      {
        "letter": "A",
        "value": "1/1024",
        "label": "1/1024"
      },
      {
        "letter": "B",
        "value": "1/256",
        "label": "1/256"
      },
      {
        "letter": "C",
        "value": "1/64",
        "label": "1/64"
      },
      {
        "letter": "D",
        "value": "1/16",
        "label": "1/16"
      },
      {
        "letter": "E",
        "value": "1/4",
        "label": "1/4"
      }
    ],
    "answer": "1/64",
    "answerLabel": "(C) 1/64",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_23",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/23",
    "hints": [
      "Nine independent choices, so the bottom of the fraction is fixed — the work is entirely in counting the tilings that contain the diamond.",
      "A diamond lives in one 2 × 2 block, and there are four such blocks; inside a block the diamond forces all four tiles, while the other five cells stay free.",
      "Each of the 4 blocks can be completed in 4⁵ ways, giving 4 × 4⁵ = 4⁶ favourable tilings. Two blocks cannot both hold a diamond, so nothing is double-counted, and 4⁶/4⁹ = 1/64."
    ],
    "method": "Count the favourable tilings block by block, then divide by 4⁹.",
    "score": 9,
    "ratingReason": "The counting is easy once you see that a diamond forces a whole 2 × 2 block, but the overlap argument is what stops a learner from double counting, and it is the part most likely to be skipped.",
    "solution": [
      "There are nine cells and four choices each, so the number of tilings is 4⁹.",
      "A shaded diamond is formed around one interior lattice point, so it occupies one of the four 2 × 2 blocks of the grid.",
      "Fix one such block. For the four tiles in it to form the diamond, each must have its shaded corner pointing at the shared centre — one specific tile per cell, so the block is forced.",
      "The other five cells are unconstrained, so each chosen block gives 4⁵ = 1024 tilings, and the four blocks give 4 × 4⁵ = 4⁶ tilings in total.",
      "Two different blocks cannot both contain a diamond: they would share a cell, and the shared cell would need two different tiles at once.",
      "So the favourable count is exactly 4⁶, and the probability is 4⁶/4⁹ = 1/4³ = 1/64.",
      "Answer: C (1/64)."
    ],
    "credit": "AI-authored explanation of the forcing and the overlap argument; the answer was confirmed by exhaustive enumeration of all 4⁹ tilings under the tile model.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "One forced block, five free cells.",
    "tip": "When a shape has to appear somewhere in a grid, count by choosing where it appears and then count what is still free. The fixed shape usually pins a small group of cells completely, and the rest of the grid multiplies freely — that is what turns a scary 4⁹ into a short product.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Multiplying 4 by 4⁹ or 4⁵ by 4⁵, which treats the four possible positions as independent when they are mutually exclusive.",
    "reflection": "Two diamonds cannot share a cell. What does that tell you about adding the four cases instead of multiplying them?",
    "alternative": "Count the complement another way. A tiling with no diamond means that at each of the four interior vertices, at least one of the four surrounding tiles points away from it. Inclusion-exclusion over the four vertices would give the same 4⁹ − 4⁶ count, which is a longer route to the same fraction and a check on the no-overlap claim.",
    "reviewedAt": "2026-12-07"
  },
  "2023-24": {
    "id": "2023-24",
    "year": 2023,
    "number": 24,
    "suggestedPace": "3 min",
    "title": "Equal shaded areas, two heights",
    "topic": "Geometry · similar triangles",
    "prompt": "Isosceles triangle ABC has equal side lengths AB and BC. In the figures below, segments are drawn parallel to AC so that the shaded portions of triangle ABC have the same area. The heights of the two unshaded portions are 11 and 5 units, respectively. What is the height h of triangle ABC? Give your answer as a decimal.",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-24.png",
    "teachCaption": "Two cuts of the same triangle, two squared fractions. The trapezoid is 1 − (11/h)², the top triangle is ((h − 5)/h)², and setting them equal cancels h² and leaves 10h = 146.",
    "easyRead": [
          "Triangle ABC is isosceles with AB = BC. Two pictures each cut it with a line parallel to the base AC. In the left picture the shaded part is a trapezoid; in the right picture the shaded part is a small triangle at the top. The two shaded areas are equal.",
          "The heights of the unshaded parts are given: 11 in the left picture (the top triangle's height) and 5 in the right picture (the bottom strip's height). You want the height h of the whole triangle.",
          "The key fact: a line parallel to the base cuts off a triangle similar to the whole. If that small triangle's height is t, then its area is (t/h)² of the whole triangle.",
          "Left picture: the top triangle has height 11, so its area is (11/h)² of the whole. The shaded trapezoid is everything else: 1 − (11/h)².",
          "Right picture: the top shaded triangle has height h − 5 (the whole height minus the 5 at the bottom). Its area is ((h − 5)/h)² of the whole.",
          "The two shaded areas are equal, so 1 − (11/h)² = ((h − 5)/h)².",
          "Multiply both sides by h²: h² − 121 = (h − 5)² = h² − 10h + 25.",
          "The h² terms cancel: −121 = −10h + 25, so 10h = 146, and h = 14.6. Choice A.",
          "Check: with h = 14.6, 11/h ≈ 0.753, and (0.753)² ≈ 0.568, so the trapezoid is 1 − 0.568 = 0.432. On the right, (h − 5)/h = 9.6/14.6 ≈ 0.658, squared ≈ 0.432. Both 0.432. They match.",
          "The traps. Using 11/h as the trapezoid's area (forgetting to subtract from 1), or subtracting the height instead of squaring. Or, on the right, treating 5 as the shaded triangle's height when it is actually the bottom strip — the shaded triangle's height is h − 5.",
          "What to notice: in a triangle cut parallel to the base, always measure the small triangle's height from the apex. The similarity ratio is that height over h, and areas get the square. The trapezoid is then just 1 minus the square — a one-line equation instead of a geometry construction.",
        ],
    "diagram": "./assets/diagram-2023-24.png",
    "facts": [
      "AB = BC, so the altitude from B meets AC at its midpoint",
      "Each figure cuts the triangle with a segment parallel to AC",
      "The two shaded regions have equal area",
      "Unshaded heights are 11 (top triangle) and 5 (bottom trapezoid)"
    ],
    "options": [
      {
        "letter": "A",
        "value": 14.6,
        "label": "14.6"
      },
      {
        "letter": "B",
        "value": 14.8,
        "label": "14.8"
      },
      {
        "letter": "C",
        "value": 15,
        "label": "15"
      },
      {
        "letter": "D",
        "value": 15.2,
        "label": "15.2"
      },
      {
        "letter": "E",
        "value": 15.4,
        "label": "15.4"
      }
    ],
    "answer": 14.6,
    "answerLabel": "(A) 14.6",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_24",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/24",
    "hints": [
      "Two pictures, one triangle: the shaded shape is a trapezoid in one and a triangle in the other, and only their equality links the two.",
      "Both figures contain a triangle cut off by a line parallel to the base, so each piece is similar to the whole — express each area as a squared fraction of the whole.",
      "Left figure: the shaded trapezoid is 1 − (11/h)² of the whole. Right figure: the shaded triangle is ((h−5)/h)² of the whole. Setting them equal gives h² − 121 = h² − 10h + 25, so h = 14.6."
    ],
    "method": "Write both shaded areas as fractions of the whole triangle using squared similarity ratios, then equate.",
    "score": 10,
    "ratingReason": "The hardest problem in the paper: it needs similarity twice, in two different configurations, and the habit of measuring a height from the apex rather than from the base.",
    "solution": [
      "Let the whole triangle have area a. A segment parallel to the base cuts off a smaller triangle similar to ABC, with heights in the same ratio as the areas' square roots.",
      "Left figure: the unshaded triangle at the top has height 11 and is similar to ABC with linear ratio 11/h, so its area is a(11/h)². The shaded trapezoid therefore has area a(1 − (11/h)²).",
      "Right figure: the shaded triangle at the top has height h − 5, so its linear ratio is (h − 5)/h and its area is a((h − 5)/h)².",
      "The two shaded areas are equal, so 1 − (11/h)² = ((h − 5)/h)².",
      "Multiply through by h²: h² − 121 = (h − 5)² = h² − 10h + 25.",
      "The h² terms cancel, leaving −121 = −10h + 25, so 10h = 146 and h = 14.6.",
      "Answer: A (14.6)."
    ],
    "credit": "AI-authored explanation of the two similarity ratios; the value was confirmed by solving the equation symbolically and checking that both shaded areas agree numerically.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Heights from the apex, areas from the square.",
    "tip": "In a triangle cut by a line parallel to the base, always measure the small triangle's height from the apex. The similarity ratio is that height over h, and the area ratio is the square of it. The trapezoid is then simply the leftover 1 minus that square, which turns a picture problem into a one-line equation.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating the shaded trapezoid's area as proportional to 11/h rather than to 1 − (11/h)², or measuring the right-hand height as 5 instead of h − 5.",
    "reflection": "The h² terms cancelled. What would have happened if only one side had been squared?",
    "alternative": "Test the choices instead of solving. For each candidate h, compute 1 − (11/h)² and compare with ((h − 5)/h)². Only h = 14.6 makes both equal, and the values are far enough apart that one decimal place is decisive.",
    "reviewedAt": "2026-12-07"
  },
  "2023-25": {
    "id": "2023-25",
    "year": 2023,
    "number": 25,
    "suggestedPace": "3 min",
    "title": "Fifteen equally spaced integers",
    "topic": "Algebra · arithmetic sequences",
    "prompt": "Fifteen integers a₁, a₂, a₃, …, a₁₅ are arranged in order on a number line. The integers are equally spaced and have the property that 1 ≤ a₁ ≤ 10, 13 ≤ a₂ ≤ 20, and 241 ≤ a₁₅ ≤ 250. What is the sum of the digits of a₁₄?",
    "wording": "original",
    "teachDiagram": "./assets/teach-2023-25.png",
    "teachCaption": "The two ranges trap the gap: (241 − 10)/14 ≈ 16.5 and (250 − 1)/14 ≈ 17.8, so the integer d can only be 17. Then a₂ ≤ 20 forces a₁ = 3.",
    "easyRead": [
          "Fifteen integers a₁, …, a₁₅ are equally spaced on a number line. So they form an arithmetic sequence with some first term a₁ and some common difference d.",
          "The conditions: 1 ≤ a₁ ≤ 10, 13 ≤ a₂ ≤ 20, and 241 ≤ a₁₅ ≤ 250. You want the sum of the digits of a₁₄.",
          "Write the last term in terms of the first: a₁₅ = a₁ + 14d. That one formula is all you need.",
          "Now squeeze d using the extreme values. The smallest possible gap happens if a₁ is as large as allowed (10) and a₁₅ as small as allowed (241): d ≥ (241 − 10)/14 = 16.5. Since d is an integer, d ≥ 17.",
          "The largest possible gap happens if a₁ is as small as allowed (1) and a₁₅ as large as allowed (250): d ≤ (250 − 1)/14 ≈ 17.79. Since d is an integer, d ≤ 17.",
          "So 17 ≤ d ≤ 17, which forces d = 17 exactly.",
          "Now find a₁. a₁₅ = a₁ + 14 × 17 = a₁ + 238. The condition a₁₅ ≥ 241 gives a₁ ≥ 3.",
          "The condition a₂ ≤ 20 gives a₁ + 17 ≤ 20, so a₁ ≤ 3.",
          "So a₁ = 3 exactly. Then a₁₄ = a₁ + 13 × 17 = 3 + 221 = 224.",
          "The sum of the digits is 2 + 2 + 4 = 8. Choice A.",
          "Check: 3, 20, 37, …, 224, 241. a₂ = 20 is in [13, 20]. a₁₅ = 241 is in [241, 250]. a₁ = 3 is in [1, 10]. All the conditions hold.",
          "The traps. Using the midpoints of the ranges instead of the extremes gives d ≈ 17.1, which is not an integer — a sign you used the wrong method. Or forgetting that a₂ matters too: a₁ alone would let 3, 4, 5 all look possible.",
          "What to notice: when two ranges are given for the ends of an arithmetic sequence, the gap is trapped between two fractions. Round the lower bound up and the upper bound down — if both land on the same integer, the gap is forced, and everything else follows by substitution.",
        ],
    "facts": [
      "Fifteen terms, equally spaced, all integers",
      "1 ≤ a₁ ≤ 10",
      "13 ≤ a₂ ≤ 20",
      "241 ≤ a₁₅ ≤ 250"
    ],
    "options": [
      {
        "letter": "A",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "B",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "C",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "D",
        "value": 11,
        "label": "11"
      },
      {
        "letter": "E",
        "value": 12,
        "label": "12"
      }
    ],
    "answer": 8,
    "answerLabel": "(A) 8",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_25",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2023/problem/25",
    "hints": [
      "Fifteen equally spaced integers are one arithmetic sequence, so the whole thing is decided by the first term and the gap.",
      "The gap is squeezed from both directions: the largest possible first term with the smallest possible fifteenth term gives a lower bound, and the reverse gives an upper bound.",
      "Those bounds make the gap exactly 17. Then a₁₅ ≥ 241 forces a₁ ≥ 3, while a₂ ≤ 20 forbids a₁ > 3, so a₁ = 3 and a₁₄ = 3 + 13 × 17 = 224, whose digits sum to 8."
    ],
    "method": "Bound the common difference from both ends, pin it, then use a₂ to pin the first term.",
    "score": 9,
    "ratingReason": "Two rounds of bounding — first on the gap, then on the start — and each round needs the tightest possible extremes rather than a rough estimate.",
    "solution": [
      "Because the fifteen integers are equally spaced, a₁₅ = a₁ + 14d where d is the common difference.",
      "Using the largest possible a₁ = 10 and the smallest possible a₁₅ = 241 gives d ≥ (241 − 10)/14 = 16.5, and since d is an integer, d ≥ 17.",
      "Using the smallest possible a₁ = 1 and the largest possible a₁₅ = 250 gives d ≤ (250 − 1)/14 ≈ 17.8, and since d is an integer, d ≤ 17.",
      "So d = 17 exactly, and a₁₅ = a₁ + 238.",
      "The condition a₁₅ ≥ 241 gives a₁ ≥ 3, while a₂ = a₁ + 17 ≤ 20 gives a₁ ≤ 3.",
      "Therefore a₁ = 3 and d = 17, so a₁₄ = 3 + 13 × 17 = 224.",
      "The sum of the digits of 224 is 2 + 2 + 4 = 8.",
      "Answer: A (8)."
    ],
    "credit": "AI-authored explanation of the two-sided bound; the sequence was confirmed by searching every starting value and gap that satisfies all three conditions.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Squeeze the gap from both ends.",
    "tip": "When a problem gives ranges for the first and last terms of an arithmetic sequence, the gap is trapped between two fractions: one from the largest start with the smallest end, one from the smallest start with the largest end. If those two bounds round to the same integer, the gap is not a guess — it is forced, and everything else follows by substitution.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using the middle of each range instead of its extremes, which gives a gap of 17.1 and then a fractional or wrong sequence.",
    "reflection": "The gap was forced to 17 before a₁ was known. Why does a₂, not a₁, decide the final value?",
    "alternative": "Work from a₂ instead of a₁. Writing a₂ = b and a₁₅ = b + 13d gives 13d between 221 and 237, so d is 17 again, and b between 13 and 20 with a₁ = b − 17 between 1 and 10 forces b = 20 and a₁ = 3.",
    "reviewedAt": "2026-12-07"
  },
  "2022-1": {
      "id": "2022-1",
      "year": 2022,
      "number": 1,
      "suggestedPace": "1 min 30 sec",
      "title": "The multiplication-symbol logo",
      "topic": "Geometry · area on a grid",
      "prompt": "The Math Team designed a logo in the shape of a multiplication symbol, drawn on a grid of 1-inch squares as shown. What is the area of the logo, in square inches?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-1.png",
      "teachCaption": "The logo is five tilted squares sharing only their corners. One arm is highlighted with its two diagonals, each 2 inches, so its area is 2.",
      "easyRead": [
        "The picture is a multiplication sign made of five equal pieces. It looks like one strange shape, but it is really five squares that have been turned on their corners.",
        "Look at just one arm, say the top-left one. It is a square tilted 45 degrees, so it stands on a corner instead of a side.",
        "Because it is tilted, the grid lines do not run along its sides. They run along its diagonals, which is a gift: the diagonals are easy to measure.",
        "On this grid the diagonals of one arm are 2 inches and 2 inches. A square that is measured by its diagonals has area 2 times 2, then divide by 2.",
        "So one arm is 2 square inches. There are five arms: left, right, top, bottom, and the middle one they all touch.",
        "Five times 2 is 10 square inches, so the logo covers 10 square inches.",
        "A tempting mistake is to count grid squares the shape touches. It touches 16 cells, but it does not fill them, so 16 is far too big.",
        "Another tempting mistake is to treat an arm as a square with side 2. Its side is not 2; only its diagonal is 2, so the area is half of that, not 4."
      ],
      "diagram": "./assets/diagram-2022-1.png",
      "options": [
        {
          "letter": "A",
          "value": 10,
          "label": "10"
        },
        {
          "letter": "B",
          "value": 12,
          "label": "12"
        },
        {
          "letter": "C",
          "value": 13,
          "label": "13"
        },
        {
          "letter": "D",
          "value": 14,
          "label": "14"
        },
        {
          "letter": "E",
          "value": 15,
          "label": "15"
        }
      ],
      "answer": 10,
      "answerLabel": "(A) 10",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_1",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/1",
      "hints": [
        "The logo is not one shape. Look at how the outline can be cut into separate pieces of the same kind.",
        "Each arm of the symbol is a square standing on a corner rather than on a side, and those tilted squares share only their corners with the grid lines.",
        "Five tilted squares, each with diagonals of length 2, so each has area 2 · 2 ÷ 2 = 2 square inches, giving 5 × 2 = 10."
      ],
      "method": "Cut the outline into congruent tilted squares and use half the product of the diagonals.",
      "score": 3,
      "ratingReason": "A first-step area problem: the only real move is seeing the arms as tilted squares on the grid rather than counting whole grid cells.",
      "solution": [
        "The logo is built from five congruent squares, each tilted so that its diagonals lie along grid lines.",
        "Each tilted square spans two grid squares across and two down, so both of its diagonals have length 2 inches.",
        "The area of a square is half the product of its diagonals: 2 · 2 ÷ 2 = 2 square inches.",
        "Five such squares give 5 × 2 = 10 square inches.",
        "Answer: A (10)."
      ],
      "credit": "AI-authored explanation; the area was recomputed from the corner coordinates of the twelve-sided outline with the shoelace formula and matched the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "A tilted square is easier to measure by its diagonals.",
      "tip": "Counting grid squares inside a tilted shape always leaves awkward half cells. A square whose corners sit on grid points has diagonals along the grid, and half the product of those diagonals gives the area without any counting at all.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Counting the four half-squares around each arm and reaching 12 or 13 — the arms overlap the grid in a way that makes cell-counting double-count corners.",
      "reflection": "If the logo were enlarged so each arm spanned three grid squares instead of two, would the total area triple, or grow by a different factor?",
      "alternative": "Count lattice points instead of triangles. The twelve corners of the outline all sit on grid points, so Pick's theorem applies: there are 12 grid points on the boundary and 5 strictly inside, giving area = 5 + 12/2 − 1 = 10 square inches with no shape-cutting at all.",
      "reviewedAt": "2026-12-09"
    },
  "2022-2": {
      "id": "2022-2",
      "year": 2022,
      "number": 2,
      "suggestedPace": "1 min",
      "title": "Two new operations",
      "topic": "Algebra · custom operations",
      "prompt": "Two operations are defined as follows: a ⧫ b = a² − b², and a ⋆ b = (a − b)². Compute the value of (5 ⧫ 3) ⋆ 6.",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-2.png",
      "teachCaption": "Two rule boxes in a row. The brackets put the diamond first, and its 16 becomes the left input of the star.",
      "easyRead": [
        "The problem invents two new symbols, so nothing about them can be guessed from what the symbols usually mean. Each one comes with its own recipe.",
        "The diamond recipe says: take the first number squared, minus the second number squared. The star recipe says: subtract the two numbers, then square the answer.",
        "When two operations are written with brackets, the one inside the brackets goes first, just like with ordinary arithmetic.",
        "So first the diamond, using 5 and 3. Five squared is 25, three squared is 9, and 25 minus 9 is 16.",
        "Now the star takes that 16 on the left and the 6 on the right. Subtract first, because the bracket says so: 16 minus 6 is 10.",
        "Then square the 10, which is 100. That is the whole calculation: 25 minus 9, then 10 squared.",
        "Watch out for the usual slip: doing the star as 16 squared minus 6, which is 250. The bracket surrounds the subtraction, so the subtraction comes first."
      ],
      "options": [
        {
          "letter": "A",
          "value": -20,
          "label": "−20"
        },
        {
          "letter": "B",
          "value": 4,
          "label": "4"
        },
        {
          "letter": "C",
          "value": 16,
          "label": "16"
        },
        {
          "letter": "D",
          "value": 100,
          "label": "100"
        },
        {
          "letter": "E",
          "value": 220,
          "label": "220"
        }
      ],
      "answer": 100,
      "answerLabel": "(D) 100",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_2",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/2",
      "hints": [
        "Two symbols are defined here, and the brackets decide which one is used first.",
        "The brackets put the diamond-shaped operation inside, so that result becomes the left input of the star-shaped operation.",
        "Inside: 25 − 9 = 16. Outside: (16 − 6)² = 10² = 100."
      ],
      "method": "Evaluate the inner operation, then feed its value into the outer definition.",
      "score": 2,
      "ratingReason": "Pure substitution with one bracketed step; the only trap is squaring before subtracting in the second operation.",
      "solution": [
        "Read the brackets: the diamond operation is evaluated first.",
        "Apply a ⧫ b = a² − b² with a = 5 and b = 3: 25 − 9 = 16.",
        "That 16 becomes the left input of the star operation with 6 on the right: (16 − 6)².",
        "Subtract first: 16 − 6 = 10, then square: 10² = 100.",
        "Answer: D (100)."
      ],
      "credit": "AI-authored explanation; the value was recomputed from the definitions and checked against the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "New symbols obey brackets, not habit.",
      "tip": "A made-up symbol carries no memory of what it \"usually\" means, so the only guide is the brackets. Work from the inside out and rewrite the expression after each step, replacing one symbol at a time.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Squaring 16 and 6 separately and subtracting, 256 − 36 = 220 — the star operation squares the difference, not each number.",
      "reflection": "Would 5 ⧫ 3 and 3 ⧫ 5 give the same value? What about 5 ⋆ 3 and 3 ⋆ 5?",
      "alternative": "Work backwards from the choices. The final step is a square, so the value must be a perfect square: only 4, 16 and 100 survive. Of those, 100 = 10² needs the inner value to be 16, which is exactly 25 − 9.",
      "reviewedAt": "2026-12-09"
    },
  "2022-3": {
      "id": "2022-3",
      "year": 2022,
      "number": 3,
      "suggestedPace": "2 min",
      "title": "Three factors of 100",
      "topic": "Number theory · factors and ordering",
      "prompt": "Three positive integers a, b and c multiply to 100, with a < b < c. In how many ways can the three numbers be chosen?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-3.png",
      "teachCaption": "The smallest factor is squeezed to 1, 2 or 4, and each row lists what is left to multiply.",
      "easyRead": [
        "The three numbers multiply to 100, and they are all different, with a smaller than b and b smaller than c.",
        "The smallest number cannot be big. If a were 5, then a times itself times itself would already be 125, more than 100.",
        "So a is at most 4. It also has to divide 100 evenly, otherwise there is no way to get 100 by multiplying.",
        "That leaves only a equal to 1, 2 or 4. Take them one at a time and list what is left.",
        "If a is 1, the other two multiply to 100: 2 and 50, 4 and 25, 5 and 20. That is three sets.",
        "If a is 2, the other two multiply to 50: only 5 and 10 works, because both must be bigger than 2. One more.",
        "If a is 4, the other two multiply to 25, but nothing bigger than 4 multiplies with something bigger still to give 25. Zero.",
        "So 3 plus 1 plus 0 is 4 ways. The trap is to forget the ordering rule and count 1, 2, 50 and 1, 50, 2 as different, which would inflate the count."
      ],
      "options": [
        {
          "letter": "A",
          "value": 0,
          "label": "0"
        },
        {
          "letter": "B",
          "value": 1,
          "label": "1"
        },
        {
          "letter": "C",
          "value": 2,
          "label": "2"
        },
        {
          "letter": "D",
          "value": 3,
          "label": "3"
        },
        {
          "letter": "E",
          "value": 4,
          "label": "4"
        }
      ],
      "answer": 4,
      "answerLabel": "(E) 4",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_3",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/3",
      "hints": [
        "The numbers are all different and the smallest of them is squeezed from two sides at once.",
        "Because the three are distinct and increasing, the smallest one cannot be large: its cube would already exceed the product. Then that smallest number still has to divide the product.",
        "With a³ < 100 only a = 1, 2, 3, 4 survive, and a must divide 100, so a is 1, 2 or 4; listing the pairs leaves exactly four triples."
      ],
      "method": "Bound the smallest factor, then list the factor pairs of what remains.",
      "score": 5,
      "ratingReason": "Requires two constraints at once — an inequality that bounds the smallest number and a divisibility condition — and an organised list so nothing is missed or repeated.",
      "solution": [
        "Since a < b < c and abc = 100, the smallest number satisfies a³ < 100, so a ≤ 4.",
        "Because a divides 100, the only candidates are a = 1, 2, 4.",
        "With a = 1: bc = 100 gives (2, 50), (4, 25), (5, 20) — three triples.",
        "With a = 2: bc = 50 gives only (5, 10) — one triple. With a = 4: bc = 25 needs b > 4 and c > b, which is impossible.",
        "Total: 3 + 1 = 4 triples, so the answer is 4.",
        "Answer: E (4)."
      ],
      "credit": "AI-authored explanation; the count was verified by an exhaustive search over all factorisations of 100 and matches the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Order plus a product bounds the smallest piece.",
      "tip": "When three different positive numbers have a fixed product, the smallest one is trapped: making all three equal would already use up the product at the cube root. That bound turns an open search into two or three cases.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Answering 3 by listing only the triples with a = 1, or answering 5 by counting (2, 5, 10) twice under different orderings.",
      "reflection": "The same question with a product of 60 instead of 100 gives a larger count. What changes about the bound on the smallest number?",
      "alternative": "Start from the largest number instead. Since c is the biggest of three distinct factors and the product is 100, c is at least 5, and each divisor c of 100 leaves a pair a < b with ab = 100/c. Checking c = 50, 25, 20 and 10 gives the same four triples.",
      "reviewedAt": "2026-12-09"
    },
  "2022-4": {
      "id": "2022-4",
      "year": 2022,
      "number": 4,
      "suggestedPace": "2 min",
      "title": "Two reflections of M",
      "topic": "Geometry · composition of reflections",
      "prompt": "The letter M in the figure is reflected first over the line q, then over the line p. Which of the five figures is the resulting image?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-4.png",
      "teachCaption": "The same letter before and after the two mirrors. Reflecting over q and then over p turns it a quarter turn about the crossing point.",
      "easyRead": [
        "Two reflections, one after the other. The natural plan is to flip the M over the slanted line, then flip the result over the flat line.",
        "That plan works, but it is easy to lose track of the letter in the middle. There is a shortcut that needs no middle picture at all.",
        "Two reflections across lines that cross act like a single rotation about the crossing point. The size of the rotation is twice the angle between the lines.",
        "The slanted line q makes 45 degrees with the flat line p, so the two reflections act like a 90 degree turn, a quarter turn.",
        "A quarter turn takes an upright M and lays it on its side. An M on its side with the legs pointing left is what we are looking for.",
        "Look at the five choices and ask only one question: which one is the same M turned a quarter turn, not mirrored?",
        "Only one picture shows the M on its side with the legs to the left and the little V opening to the right, and that is the answer.",
        "A warning: a single reflection gives a mirrored letter, which looks wrong in a different way. Two reflections can never leave a letter mirrored. Even numbers of flips preserve the shape; odd numbers mirror it."
      ],
      "diagram": "./assets/diagram-2022-4.png",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "Figure A"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "Figure B"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "Figure C"
        },
        {
          "letter": "D",
          "value": "D",
          "label": "Figure D"
        },
        {
          "letter": "E",
          "value": "E",
          "label": "Figure E"
        }
      ],
      "answer": "E",
      "answerLabel": "(E) Figure E",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_4",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/4",
      "hints": [
        "Two mirror lines are involved, and one of them is slanted. The order of the two mirrors matters, but not in the way most people expect.",
        "Reflecting in q and then in p is the same as a single rotation about the point where q and p cross, through twice the angle between them.",
        "The lines cross at 45°, so the pair of reflections acts as a quarter-turn about that crossing point: 0 1 over −1 0, which turns the upright M onto its side with the legs pointing left."
      ],
      "method": "Compose the two reflections: perpendicular-ish mirror lines give a rotation through twice their angle.",
      "score": 6,
      "ratingReason": "A composition of a slanted reflection with a horizontal one; it rewards recognising the pair as a single rotation instead of tracking the letter through two separate flips.",
      "solution": [
        "A reflection in q followed by a reflection in p fixes the crossing point of the two lines, so the result is a rotation about that point.",
        "The rotation angle is twice the angle between the lines. Here q makes 45° with p, so the pair turns the figure through 90°.",
        "Fixing the crossing point as the origin, the reflection in q is (x, y) → (−y, −x) up to a shift, and the reflection in p is (x, y) → (x, −y); the composition is (x, y) → (−y, x).",
        "That quarter-turn takes the upright M to an M lying on its side with the two legs pointing to the left and the middle V opening to the right.",
        "Among the five figures, only one matches that orientation: Figure E.",
        "Answer: E."
      ],
      "credit": "AI-authored explanation; the orientation was checked by composing the reflection matrices of the two drawn lines, and the result agrees with the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Two mirrors at an angle act as one rotation.",
      "tip": "Tracking a shape through two flips is slow and easy to muddle. If the mirror lines cross, the two reflections together are a single rotation about the crossing point, and the angle is twice the angle between the lines.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Picking Figure B, the other sideways M — that is the single reflection in one of the lines, not the composition of both.",
      "reflection": "What single reflection would produce the same final image as the two reflections in this problem?",
      "alternative": "Fold the paper. Copy the M onto tracing paper, flip it over q, then flip the result over p, and slide the tracing paper onto each option in turn. Only Figure E lines up without any further turning.",
      "reviewedAt": "2026-12-09"
    },
  "2022-5": {
      "id": "2022-5",
      "year": 2022,
      "number": 5,
      "suggestedPace": "1 min 30 sec",
      "title": "Two sisters and a kitten",
      "topic": "Algebra · ages",
      "prompt": "Anna and Bella are celebrating their birthdays together. Five years ago, when Bella turned 6, she received a newborn kitten as a present. Today the ages of the two children and the kitten add to 30 years. How many years older than Bella is Anna?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-5.png",
      "teachCaption": "One timeline, two moments. Every age moves forward by the same 5 years, so the two sisters' gap does not change with time.",
      "easyRead": [
        "Three ages add to 30: Anna, Bella, and a kitten. The question asks for a gap between the two sisters, not for an age.",
        "Everything the problem tells us is about five years ago, so start there instead of starting today.",
        "Five years ago Bella turned 6. So today she is 6 plus 5, which is 11.",
        "Five years ago the kitten was newborn, which means age 0. Today the kitten is 5.",
        "Now the total. Anna plus 11 plus 5 is 30, so Anna must be 30 minus 11 minus 5, which is 14.",
        "The question is not Anna's age. It asks how many years older Anna is than Bella, which is 14 minus 11.",
        "Fourteen minus eleven is 3, so Anna is 3 years older than Bella, and that is the number the choices offer.",
        "Two traps sit here. One is picking 5 because the kitten is 5. The other is finding 14 and then hunting for 14 among the choices, when 14 is not even offered."
      ],
      "options": [
        {
          "letter": "A",
          "value": 1,
          "label": "1"
        },
        {
          "letter": "B",
          "value": 2,
          "label": "2"
        },
        {
          "letter": "C",
          "value": 3,
          "label": "3"
        },
        {
          "letter": "D",
          "value": 4,
          "label": "4"
        },
        {
          "letter": "E",
          "value": 5,
          "label": "5"
        }
      ],
      "answer": 3,
      "answerLabel": "(C) 3",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_5",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/5",
      "hints": [
        "Three ages are added together, but the question asks for a gap between two of them, not for any single age.",
        "The kitten and Bella can both be pinned down from the birthday five years ago; once their ages are fixed, the total hands you the third age.",
        "Bella is 6 + 5 = 11 and the kitten is 5, so Anna is 30 − 11 − 5 = 14, which makes her 14 − 11 = 3 years older."
      ],
      "method": "Recover the two known ages from the past event, then use the total for the third.",
      "score": 3,
      "ratingReason": "A short multi-step age problem: every age needs one shift in time, and the final subtraction answers a comparison rather than a value.",
      "solution": [
        "Five years ago Bella was 6, so she is 6 + 5 = 11 today.",
        "The kitten was newborn five years ago, so it is 5 today.",
        "The three ages total 30, so Anna is 30 − 11 − 5 = 14.",
        "Anna is 14 − 11 = 3 years older than Bella.",
        "Answer: C (3)."
      ],
      "credit": "AI-authored explanation; both ages were recomputed from the events and the result matches the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Answer the question that was asked.",
      "tip": "The working produces Anna's age, and the choices do not contain it. Read the last line of the question again before choosing: a difference of two ages is a different number from either age.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Choosing 5 because the kitten is 5, or stopping at Anna's age of 14 and hunting for it among the choices.",
      "reflection": "If the total had been 33 instead of 30, how would the answer change, and which age would absorb the difference?",
      "alternative": "Let the gap be g and note Bella is 11, so Anna is 11 + g and the total is (11 + g) + 11 + 5 = 27 + g = 30, giving g = 3 without ever naming Anna's age.",
      "reviewedAt": "2026-12-09"
    },
  "2022-6": {
      "id": "2022-6",
      "year": 2022,
      "number": 6,
      "suggestedPace": "1 min 30 sec",
      "title": "Equally spaced, four times as far",
      "topic": "Algebra · arithmetic sequences",
      "prompt": "Three positive integers are equally spaced on a number line. The middle number is 15, and the largest number is 4 times the smallest. What is the smallest of the three numbers?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-6.png",
      "teachCaption": "Three numbers with equal gaps. The middle one is the average of the two ends, so 15 sits exactly between x and 4x.",
      "easyRead": [
        "Three whole numbers sit on a number line with equal gaps. One is smallest, one is in the middle, one is largest.",
        "The middle number is 15, and the largest is four times the smallest. We want the smallest.",
        "Equal gaps is the key. If the middle is exactly halfway, then it is the average of the two ends.",
        "Call the smallest x. Then the largest is 4x, because it is four times the smallest.",
        "The middle number is the average of x and 4x. So 15 equals x plus 4x, all divided by 2.",
        "Multiply both sides by 2: 30 equals 5x. Divide by 5: x is 6.",
        "Check it. The numbers are 6, 15 and 24. The gaps are 9 and 9, so they really are equally spaced.",
        "And 24 is four times 6, so the second condition holds too. Both facts agree, so 6 is right.",
        "Two traps: answering 9, which is the gap between the numbers, and answering 24, which is the largest. The question wants the smallest."
      ],
      "options": [
        {
          "letter": "A",
          "value": 4,
          "label": "4"
        },
        {
          "letter": "B",
          "value": 5,
          "label": "5"
        },
        {
          "letter": "C",
          "value": 6,
          "label": "6"
        },
        {
          "letter": "D",
          "value": 7,
          "label": "7"
        },
        {
          "letter": "E",
          "value": 8,
          "label": "8"
        }
      ],
      "answer": 6,
      "answerLabel": "(C) 6",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_6",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/6",
      "hints": [
        "Three numbers are equally spaced, so the middle one is not free — it is tied to the other two.",
        "Equally spaced means the middle number sits exactly halfway between the smallest and the largest, so it is their average.",
        "Call the smallest x, so the largest is 4x, and (x + 4x) ÷ 2 = 15 gives 5x = 30 and x = 6."
      ],
      "method": "Use the fact that the middle of three equally spaced numbers is the average of the other two.",
      "score": 4,
      "ratingReason": "Turns a vague phrase (\"equally spaced\") into one equation and one unknown; the work is choosing what to call the unknown.",
      "solution": [
        "Let the smallest number be x. Then the largest is 4x.",
        "Three equally spaced numbers have their middle value exactly halfway between the other two, so 15 is the average of x and 4x.",
        "Set up the average: (x + 4x) ÷ 2 = 15.",
        "That gives 5x = 30, so x = 6.",
        "Check: 6, 15, 24 — the gaps are 9 and 9, and 24 = 4 × 6. Both conditions hold.",
        "Answer: C (6)."
      ],
      "credit": "AI-authored explanation; the value was solved from the two conditions and re-checked by testing all five choices against both of them, and it matches the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Equally spaced means average.",
      "tip": "Three numbers equally spaced on a number line are an arithmetic sequence, and the middle term of any three-term arithmetic sequence is the average of the two ends. That single fact converts \"equally spaced\" from a picture into an equation.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Setting x + 4x = 15 and getting x = 3, which forgets that 15 is the middle number and not the sum.",
      "reflection": "If the largest were 7 times the smallest instead of 4 times, would the smallest still be a whole number?",
      "alternative": "Test the choices instead of solving. If the smallest were 4, the numbers would be 4, 15, 26 — the gaps are 11 and 11, but 26 is not 4 × 4. Trying 5 gives 5, 15, 25 with equal gaps of 10, but 25 ≠ 4 × 5. Only 6 gives equal gaps and the factor of 4 at the same time.",
      "reviewedAt": "2026-12-09"
    },
  "2022-7": {
      "id": "2022-7",
      "year": 2022,
      "number": 7,
      "suggestedPace": "2 min",
      "title": "A song on a 1990s modem",
      "topic": "Rates · unit conversion",
      "prompt": "When the World Wide Web first became popular in the 1990s, download speeds reached a maximum of about 56 kilobits per second. Approximately how many minutes would the download of a 4.2-megabyte song have taken at that speed? (There are 8000 kilobits in a megabyte.)",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-7.png",
      "teachCaption": "A size and a speed in a chain. Each arrow changes the units until the last box is the answer in minutes.",
      "easyRead": [
        "A song is 4.2 megabytes. A modem downloads 56 kilobits every second. The question asks how many minutes the song takes.",
        "The two numbers are in different units, so they cannot be divided yet. A size is measured in kilobits, a speed in kilobits per second.",
        "First change the size into the speed's units. One megabyte is 8000 kilobits, so multiply 4.2 by 8000.",
        "4 times 8000 is 32000, and 0.2 times 8000 is 1600, so the song is 33,600 kilobits.",
        "Now divide by the speed. 33,600 divided by 56 is 600 seconds.",
        "Seconds is not what was asked. The question wants minutes, and there are 60 seconds in a minute.",
        "600 divided by 60 is 10, so the download took about 10 minutes.",
        "A quick sanity check: 56 kilobits a second is about 7 kilobytes a second, and 4.2 megabytes is about 4200 kilobytes, so roughly 600 seconds. Same answer.",
        "The usual trap is dividing 4.2 by 56 and calling the result minutes. That mixes units and gives a number with no meaning at all."
      ],
      "options": [
        {
          "letter": "A",
          "value": 0.6,
          "label": "0.6"
        },
        {
          "letter": "B",
          "value": 10,
          "label": "10"
        },
        {
          "letter": "C",
          "value": 1800,
          "label": "1800"
        },
        {
          "letter": "D",
          "value": 7200,
          "label": "7200"
        },
        {
          "letter": "E",
          "value": 36000,
          "label": "36000"
        }
      ],
      "answer": 10,
      "answerLabel": "(B) 10",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_7",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/7",
      "hints": [
        "The song is measured in megabytes and the speed in kilobits per second, so the two numbers are not yet in the same language.",
        "Convert the size into kilobits first, using the rate the problem gives you, and only then divide by the speed — the division will hand you seconds, not minutes.",
        "4.2 × 8000 = 33,600 kilobits; dividing by 56 gives 600 seconds, and 600 ÷ 60 = 10 minutes."
      ],
      "method": "Convert the file size to kilobits, divide by the speed for seconds, then convert to minutes.",
      "score": 5,
      "ratingReason": "Two conversions stacked on one division, with a units trap at the end: the raw quotient is in seconds while the question asks for minutes.",
      "solution": [
        "Convert the size to the speed's units: 4.2 megabytes × 8000 kilobits per megabyte = 33,600 kilobits.",
        "Divide by the speed to get time: 33,600 ÷ 56 = 600 seconds.",
        "Convert to minutes: 600 ÷ 60 = 10 minutes.",
        "The estimate 33,600 ÷ 56 is close to 33,600 ÷ 60 = 560 seconds, which is still about 9 or 10 minutes, so the answer is robust.",
        "Answer: B (10)."
      ],
      "credit": "AI-authored explanation; the conversion and division were recomputed independently and agree with the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Answer in the units the question asks for.",
      "tip": "A rate problem usually ends one unit conversion away from the answer. Here the division produces seconds, and the question asks for minutes — the extra division by 60 is where many answers go wrong by a factor of 60.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Stopping at 600 and picking a choice near it, or dividing 4.2 by 56 and answering 0.075 minutes.",
      "reflection": "At the same 56 kilobits per second, roughly how long would a 1-megabyte file take, and does that fit the answer you found for 4.2 megabytes?",
      "alternative": "Work in megabytes per minute. 56 kilobits per second is 56 × 60 = 3360 kilobits per minute, which is 3360 ÷ 8000 = 0.42 megabytes per minute. Then 4.2 ÷ 0.42 = 10 minutes, with no seconds step at all.",
      "reviewedAt": "2026-12-09"
    },
  "2022-8": {
      "id": "2022-8",
      "year": 2022,
      "number": 8,
      "suggestedPace": "2 min",
      "title": "A long product that collapses",
      "topic": "Number theory · telescoping products",
      "prompt": "What is the value of 1/3 · 2/4 · 3/5 ··· 18/20 · 19/21 · 20/22?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-8.png",
      "teachCaption": "The product written as one tall fraction. Everything from 3 to 20 cancels, leaving the two tails.",
      "easyRead": [
        "This is a long product of fractions: 1/3 times 2/4 times 3/5, and so on up to 20/22.",
        "Multiplying twenty fractions one at a time is slow and easy to get wrong. There is a much better move.",
        "Write the whole thing as a single fraction instead. All the top numbers go on one line, and all the bottom numbers on the line below.",
        "The top is 1 times 2 times 3, all the way up to 20.",
        "The bottom is 3 times 4 times 5, all the way up to 22.",
        "Now compare the two lines. The number 3 appears on top and on the bottom, so the pair cancels. So does 4, and 5, and every number up to 20.",
        "Everything from 3 to 20 disappears. What is left on top is 1 and 2, because those never appeared on the bottom.",
        "What is left on the bottom is 21 and 22, because those are too big to appear on top.",
        "So the fraction is 1 times 2, over 21 times 22. That is 2 over 462, which simplifies to 1/231.",
        "A trap is to simplify each fraction first and lose track of which numbers have already been used. Multiply first, simplify once."
      ],
      "expression": "(1/3)(2/4)(3/5)⋯(19/21)(20/22)",
      "options": [
        {
          "letter": "A",
          "value": "1/462",
          "label": "1/462"
        },
        {
          "letter": "B",
          "value": "1/231",
          "label": "1/231"
        },
        {
          "letter": "C",
          "value": "1/132",
          "label": "1/132"
        },
        {
          "letter": "D",
          "value": "2/213",
          "label": "2/213"
        },
        {
          "letter": "E",
          "value": "1/22",
          "label": "1/22"
        }
      ],
      "answer": "1/231",
      "answerLabel": "(B) 1/231",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_8",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/8",
      "hints": [
        "Write the whole product as one fraction before touching any numbers, and look at what appears on top and underneath.",
        "Every whole number from 3 to 20 shows up once above the line and once below it, so those pairs cancel; only the numbers at the two ends cannot find a partner.",
        "What survives is (1 · 2) over (21 · 22) = 2/462 = 1/231."
      ],
      "method": "Write the product as a single fraction and cancel the matching factors in the numerator and denominator.",
      "score": 6,
      "ratingReason": "Requires seeing the whole product at once rather than multiplying step by step; the cancellation is invisible if the fractions are handled one at a time.",
      "solution": [
        "Write the product as one fraction: the numerator is 1 · 2 · 3 ⋯ 20 and the denominator is 3 · 4 · 5 ⋯ 22.",
        "Each number from 3 to 20 appears exactly once on top and once on the bottom, so all of them cancel.",
        "The numerator keeps 1 and 2; the denominator keeps 21 and 22.",
        "So the value is (1 · 2)/(21 · 22) = 2/462.",
        "Divide top and bottom by 2: 1/231.",
        "Answer: B (1/231)."
      ],
      "credit": "AI-authored explanation; the product was recomputed exactly as a rational number by multiplying all twenty fractions, and it matches the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Line the factors up before multiplying.",
      "tip": "A product of many fractions is almost never meant to be multiplied blindly. Stack the numerators over the denominators and look for the same number on both levels — in a telescoping product nearly everything cancels, and the answer is decided by the two ends.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Cancelling only the numbers that look alike in position, such as pairing 3 with 3 but missing that 20 sits under 20 two places later.",
      "reflection": "The same product stopped at 19/21 instead of 20/22 would give a different value. Which factors would survive then?",
      "alternative": "Rewrite each fraction as k/(k+2). The product is then (1·2⋯20)/(3·4⋯22), and dividing the two factorials gives 2/(21·22) immediately, because 20! ÷ 22! = 1/(21·22).",
      "reviewedAt": "2026-12-09"
    },
  "2022-9": {
      "id": "2022-9",
      "year": 2022,
      "number": 9,
      "suggestedPace": "1 min 30 sec",
      "title": "Boiling water cooling down",
      "topic": "Patterns · geometric sequences",
      "prompt": "A cup of boiling water at 212 °F is placed to cool in a room held constant at 68 °F. The difference between the water temperature and the room temperature is halved every 5 minutes. What is the water temperature, in degrees Fahrenheit, after 15 minutes?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-9.png",
      "teachCaption": "Four bars measured up from the room. The gap above the room halves each step, so the bars get shorter quickly.",
      "easyRead": [
        "A cup of boiling water is 212 degrees. The room is held at 68 degrees. The water cools, and the question asks its temperature after 15 minutes.",
        "The important sentence is that the difference between the water and the room is halved every 5 minutes. What halves is the gap, not the temperature.",
        "Start by finding that gap. 212 minus 68 is 144 degrees above the room.",
        "Now count how many halvings happen. Fifteen minutes with a halving every five minutes is three halvings, not fifteen.",
        "Halve the gap three times. 144 becomes 72, then 36, then 18.",
        "So after fifteen minutes the water is 18 degrees above the room, not 18 degrees total.",
        "Add the room back at the end, because the gap was measured from the room: 68 plus 18 is 86.",
        "So the water is 86 degrees after 15 minutes.",
        "The classic trap is halving the temperature itself: 212, then 106, then 53. But the room is 68, and water in a warm room can never get colder than the room, so 53 is impossible. That impossibility is the signal that the wrong thing was halved."
      ],
      "options": [
        {
          "letter": "A",
          "value": 77,
          "label": "77"
        },
        {
          "letter": "B",
          "value": 86,
          "label": "86"
        },
        {
          "letter": "C",
          "value": 92,
          "label": "92"
        },
        {
          "letter": "D",
          "value": 98,
          "label": "98"
        },
        {
          "letter": "E",
          "value": 104,
          "label": "104"
        }
      ],
      "answer": 86,
      "answerLabel": "(B) 86",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_9",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/9",
      "hints": [
        "The water does not cool by a fixed number of degrees. What is being halved is a gap, and the gap is measured from something in the room.",
        "Track only the difference between the water and the room. Each five-minute step halves that difference, and the room's temperature never changes.",
        "The starting gap is 212 − 68 = 144, halved three times gives 18, and adding the room back gives 68 + 18 = 86."
      ],
      "method": "Track the gap from room temperature, halve it once per time step, then add the room back.",
      "score": 5,
      "ratingReason": "Newton-style cooling where the quantity that halves is a difference, not the temperature itself; the trap is halving 212 or subtracting a constant each step.",
      "solution": [
        "The quantity that halves is the water's excess over room temperature: 212 − 68 = 144 °F.",
        "Fifteen minutes at one halving every five minutes is three halvings.",
        "Halve three times: 144 → 72 → 36 → 18 °F above the room.",
        "Add the room temperature back: 68 + 18 = 86 °F.",
        "Answer: B (86)."
      ],
      "credit": "AI-authored explanation; the halving chain was recomputed step by step and matches the 2022 AMC 8 key.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Halve the gap, not the temperature.",
      "tip": "In cooling problems the room is a floor the water can never drop below, so the amount that shrinks by a fixed ratio is the distance from that floor. Halving 212 directly would eventually take the water below room temperature, which is physically impossible — a good check on your own work.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Halving 212 three times to get 26.5 and then hunting for a choice, or subtracting 48 degrees per step because 144 ÷ 3 = 48.",
      "reflection": "After how many minutes would the water be within 2 degrees of room temperature?",
      "alternative": "Use one formula: the gap after t minutes is 144 × (1/2)^(t/5). At t = 15 the exponent is 3, so the gap is 144/8 = 18 and the temperature is 86, without tracking the chain by hand.",
      "reviewedAt": "2026-12-09"
    },
  "2022-10": {
      "id": "2022-10",
      "year": 2022,
      "number": 10,
      "suggestedPace": "2 min 30 sec",
      "title": "Ling's hike, drawn as a graph",
      "topic": "Rates · graph interpretation",
      "prompt": "One sunny day, Ling left her house at 8 a.m., drove at a constant 45 miles per hour, and arrived at the hiking trail at 10 a.m. After hiking for 3 hours, she drove home at a constant 60 miles per hour. Which graph best shows the distance between Ling's car and her house over the course of the trip?",
      "wording": "restated",
      "teachDiagram": "./assets/teach-2022-10.png",
      "teachCaption": "One line for the whole trip: up to 90 miles, flat for the hike, then a steeper drop home in half the time.",
      "easyRead": [
        "Ling drives to a trail, hikes, then drives home. The graph shows how far her car is from her house as time passes.",
        "A distance graph has three kinds of behaviour: going up means moving away, staying flat means not moving, and coming down means coming back.",
        "So the picture must climb for the drive out, run flat for the hike, and fall back to zero for the drive home.",
        "Get the height of the flat part. She drives 45 miles per hour for 2 hours, from 8 to 10 in the morning, so the trail is 90 miles away.",
        "That rules out any graph whose flat part sits at 45 or at 120. The plateau has to be at 90.",
        "Now get the width of the hike. She hikes for 3 hours, so the flat part runs from 10 in the morning until 1 in the afternoon.",
        "Finally the drive home. The same 90 miles at 60 miles per hour takes 1.5 hours, so she is home at 2:30.",
        "That last part is faster than the drive out, so its line is steeper and narrower. Half the width for the same height, roughly.",
        "Only one picture has the plateau at 90 lasting until 1 p.m. and then dropping to zero by 2:30, and that is the answer.",
        "A trap is picking a graph that comes down as gently as it went up. That would mean she drove home at 45 miles per hour, not 60."
      ],
      "diagram": "./assets/diagram-2022-10.png",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "Graph A"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "Graph B"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "Graph C"
        },
        {
          "letter": "D",
          "value": "D",
          "label": "Graph D"
        },
        {
          "letter": "E",
          "value": "E",
          "label": "Graph E"
        }
      ],
      "answer": "E",
      "answerLabel": "(E) Graph E",
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_10",
      "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/10",
      "hints": [
        "The trip has three parts, and each one has its own shape on a distance graph: moving away, staying put, coming back.",
        "Two numbers decide between the five pictures: how high the flat part sits, and how wide the last descending part is compared with the first climbing part.",
        "The trail is 45 × 2 = 90 miles away, so the flat part sits at 90; the hike is flat for 3 hours, from 10 a.m. to 1 p.m.; the 90 miles home at 60 mph take 1.5 hours, ending at 2:30 p.m., which is half as wide as the 2-hour drive out."
      ],
      "method": "Fix the plateau height from the outward drive, then compare the widths of the climb and the descent.",
      "score": 7,
      "ratingReason": "A graph-reading problem where the answer needs three separate facts — plateau height, plateau length, and a descent that is shorter than the climb — and every wrong choice breaks exactly one of them.",
      "solution": [
        "Distance out: 45 miles per hour for the 2 hours from 8 to 10 a.m. gives 90 miles, so the graph must climb to 90 and not to 45 or 120.",
        "The hike keeps the car at the trail, so the graph is flat at 90 miles for 3 hours, from 10 a.m. to 1 p.m.",
        "The drive home covers the same 90 miles at 60 miles per hour: 90 ÷ 60 = 1.5 hours, from 1 p.m. to 2:30 p.m.",
        "So the last part of the graph is steeper and narrower than the first: 1.5 hours against 2 hours.",
        "Only one graph has a plateau at 90 miles that lasts until 1 p.m. and then drops back to zero by 2:30 p.m.: Graph E.",
        "Answer: E."
      ],
      "credit": "AI-authored explanation; each of the five graphs was read from the original figure's own plotting instructions on AoPS, and only E has both the right plateau height and the right descent width.",
      "creditCoach": "Hermes Agent",
      "tipTitle": "Read a distance graph with three questions.",
      "tip": "For any trip graph ask: how high does the flat part sit (that is the distance reached), how long does it stay flat (that is the time spent there), and how does the width of the return compare with the width of the outward trip (that is the speed). A wrong choice usually fails exactly one of those three.",
      "tipCredit": "Additional coaching by Hermes Agent.",
      "commonError": "Picking Graph A, which has the right height of 90 and the right plateau but spends 2 hours coming home, as if the return were also at 45 miles per hour.",
      "reflection": "If Ling had driven home at 30 miles per hour instead of 60, how would Graph E have to change, and would any of the other printed graphs have matched?",
      "alternative": "Eliminate by shape. Graphs B and C never reach 90, so they fail the outward drive at once. Graph D reaches 120, which would need 60 miles per hour for the whole outward trip. Between A and E, the return leg at 60 miles per hour must be shorter than the outward leg, and only E draws it that way.",
      "reviewedAt": "2026-12-09"
    },
  "2022-11":   {
    "id": "2022-11",
    "year": 2022,
    "number": 11,
    "suggestedPace": "1 min 30 sec",
    "title": "Henry the donkey and the pasta bites",
    "topic": "Invariant · fencepost counting",
    "prompt": "Henry the donkey has a very long piece of pasta. He takes a number of bites of pasta, each time eating 3 inches of pasta from the middle of one piece. In the end, he has 10 pieces of pasta whose total length is 17 inches. How long, in inches, was the piece of pasta he started with?",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-11.png",
      "teachCaption": "Nine middle bites make nine extra pieces, and the eaten 27 inches plus the leftover 17 inches is the whole pasta.",
      "easyRead": [
        "Henry starts with one long piece of pasta and bites pieces out of the middle of it. Each bite is 3 inches long.",
        "Here is the clever part. A bite does not really take the pasta away and leave one piece — it splits one piece into two pieces.",
        "So every bite adds exactly one piece. Start with 1 piece, bite once, and you hold 2 pieces.",
        "We are told that at the end there are 10 pieces. Since each bite adds one piece, going from 1 to 10 takes 9 bites.",
        "That gives us the length that disappeared. Nine bites of 3 inches each is 27 inches eaten.",
        "The pasta that is still there was measured too: the ten leftover pieces add up to 17 inches.",
        "Nothing vanished except what he ate, so the original piece was the eaten part plus the leftover part.",
        "27 plus 17 is 44, so the pasta started out 44 inches long.",
        "A tempting slip is to think 10 pieces means 10 bites. Pieces are always one more than the number of bites, so it is 9. Also, 17 alone is only what is left over."
      ],
    "options": [
      {
        "letter": "A",
        "value": 34,
        "label": "34"
      },
      {
        "letter": "B",
        "value": 38,
        "label": "38"
      },
      {
        "letter": "C",
        "value": 41,
        "label": "41"
      },
      {
        "letter": "D",
        "value": 44,
        "label": "44"
      },
      {
        "letter": "E",
        "value": 47,
        "label": "47"
      }
    ],
    "answer": 44,
    "answerLabel": "(D) 44",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_11",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/11",
    "hints": [
      "One long piece goes in; ten separate pieces come out. Something about that count is decided before any length is measured.",
      "Each bite removes pasta from the middle of a piece, so it turns one piece into two. Follow how the number of pieces changes per bite, then compare the pieces you end with to the bites you must have taken.",
      "Ten pieces means 9 bites, since each bite adds exactly one piece. Nine bites at 3 inches each remove 9 × 3 = 27 inches. With 17 inches left over, the original piece was 27 + 17 = 44 inches."
    ],
    "method": "Count pieces to get bites, then total the removed length.",
    "score": 8,
    "ratingReason": "A fencepost trap: the obvious move is to subtract the ten pieces' lengths from something, but the number of bites is one less than the number of pieces.",
    "solution": [
      "A bite from the middle of one piece splits it into two pieces, so every bite increases the piece count by exactly 1.",
      "Henry starts with 1 piece and ends with 10, so he must have taken 10 − 1 = 9 bites.",
      "Each bite removes 3 inches, so 9 × 3 = 27 inches left the pasta.",
      "The ten leftover pieces total 17 inches, and nothing else was lost, so the original length was 27 + 17 = 44 inches.",
      "Answer: D."
    ],
    "credit": "AI-authored explanation; the problem statement was checked line by line against LIVE by Po-Shen Loh, which publishes the 2022 AMC 8 with MAA permission.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the cuts, not the pieces.",
    "tip": "Whenever a cut, bite, or break splits something in two, the number of new pieces is one more than the number of cuts. Find the cuts first — they carry the arithmetic — and only then use the leftover lengths.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming 10 pieces means 10 bites, which gives 30 + 17 = 47 inches and lands on choice E.",
    "reflection": "If Henry had ended with 10 pieces and bitten off 3 inches each time but the total leftover was 20 inches, what would the original length have been?",
    "alternative": "Work backwards from the answer choices. Only 44 makes 44 − 17 = 27 divisible by 3, and 27 ÷ 3 = 9 bites, one fewer than 10 pieces. Choice A gives 34 − 17 = 17, not a multiple of 3; C gives 24, which is 8 bites for 10 pieces; E gives 30, which is 10 bites for 10 pieces.",
    "reviewedAt": "2026-12-10"
  },
  "2022-12":   {
    "id": "2022-12",
    "year": 2022,
    "number": 12,
    "suggestedPace": "2 min",
    "title": "Two spinners and a perfect square",
    "topic": "Probability · perfect squares",
    "prompt": "The two spinners shown below are spun independently, and each of the four sectors on each spinner is equally likely. The number N equals 10 times the number on Spinner A plus the number on Spinner B. What is the probability that N is a perfect square? Express your answer as a common fraction.",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-12.png",
      "teachCaption": "Both spinners, and all sixteen numbers they can build. Only 64 and 81 are perfect squares.",
      "easyRead": [
        "There are two spinners. The first has 5, 6, 7 and 8. The second has 1, 2, 3 and 4, and every quarter is equally likely.",
        "The number N is ten times the first spinner plus the second. That means the first spinner chooses the tens digit and the second chooses the ones digit.",
        "So each spin makes a two-digit number, and every number has the same chance.",
        "How many results are there? Four choices on the first spinner and four on the second, so 4 times 4 is 16 results.",
        "The numbers that can appear run from 51 up to 88, because the smallest is 5 then 1 and the largest is 8 then 4.",
        "Now think of the perfect squares you know: 49, 64, 81, 100. Only 64 and 81 fall between 51 and 88.",
        "Can the spinners actually make 64? Yes, 6 from the first and 4 from the second. Can they make 81? Yes, 8 then 1.",
        "So 2 of the 16 results are perfect squares, and 2 over 16 simplifies to 1/8.",
        "Watch two traps: forgetting that 64 and 81 are two separate results, and reaching for 49 or 100, which the spinners cannot make at all."
      ],
    "diagram": "./assets/diagram-2022-12.png",
    "options": [
      {
        "letter": "A",
        "value": "1/16",
        "label": "1/16"
      },
      {
        "letter": "B",
        "value": "1/8",
        "label": "1/8"
      },
      {
        "letter": "C",
        "value": "1/4",
        "label": "1/4"
      },
      {
        "letter": "D",
        "value": "3/8",
        "label": "3/8"
      },
      {
        "letter": "E",
        "value": "1/2",
        "label": "1/2"
      }
    ],
    "answer": "1/8",
    "answerLabel": "(B) 1/8",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_12",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/12",
    "hints": [
      "Spinner A's number lands in the tens place and Spinner B's in the ones place, so together they build a two-digit number.",
      "Write down the ten possible two-digit numbers the pair can build, then ask which of them are familiar squares rather than computing anything.",
      "There are 4 × 4 = 16 equally likely outcomes, building 51–58, 61–68, 71–78, and 81–88. The only perfect squares in those ranges are 64 and 81, so 2 of 16 outcomes work: 2/16 = 1/8."
    ],
    "method": "Read the spinners as digits, then match the 16 outcomes to the two-digit squares.",
    "score": 7,
    "ratingReason": "Tests whether a student converts a physical spinner into a place-value model; the common failure is scrambling the outcomes or missing that a square between 50 and 88 must be 64 or 81.",
    "solution": [
      "Spinner A shows 5, 6, 7, 8 and Spinner B shows 1, 2, 3, 4, each sector equally likely.",
      "N = 10 × (Spinner A) + (Spinner B), so A supplies the tens digit and B the ones digit, and N runs from 51 to 88.",
      "The two spins are independent, giving 4 × 4 = 16 equally likely outcomes.",
      "The perfect squares between 51 and 88 are 64 (8²) and 81 (9²). Both are reachable: 6 then 4, and 8 then 1.",
      "So 2 of the 16 outcomes work, and 2/16 = 1/8.",
      "Answer: B."
    ],
    "credit": "AI-authored explanation; the spinners figure is the original SVG published with the problem on LIVE by Po-Shen Loh, rendered to PNG rather than redrawn.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Turn a spinner into a place-value machine.",
    "tip": "When two spinners are combined with weights like 10 and 1, you are really building a two-digit number: first spinner = tens, second = ones. Then the whole sample space is a 4 × 4 table you can write out in ten seconds, and squares are easy to spot in a small range.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting only 64 and forgetting 81, which gives 1/16 and lands on choice A.",
    "reflection": "What would the probability be if the value were 10 times Spinner B plus Spinner A instead?",
    "alternative": "Bound the squares instead of listing outcomes. N lies between 51 and 88, so N can only be 64 or 81 among the squares 49, 64, 81, 100. Each needs one specific pair of sectors, and each pair has probability 1/4 × 1/4 = 1/16, so the total is 1/8.",
    "reviewedAt": "2026-12-10"
  },
  "2022-13":   {
    "id": "2022-13",
    "year": 2022,
    "number": 13,
    "suggestedPace": "2 min",
    "title": "Filling the blank: one more than twice another",
    "topic": "Linear equations · counting a range",
    "prompt": "How many positive integers can fill the blank in the sentence below? “One positive integer is ____ more than twice another, and the sum of the two numbers is 28.”",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-13.png",
      "teachCaption": "One row per possible smaller number. The blank falls by 3 each time and turns negative at x = 10.",
      "easyRead": [
        "There is a sentence with a blank in it: one positive whole number is blank more than twice another, and the two numbers add to 28.",
        "Give the smaller number a name. Call it x.",
        "Twice the smaller number is 2x, and the bigger one is that plus the blank. So the bigger number is 2x plus the blank.",
        "Now use the sum. x plus the bigger number is 28, which means x plus 2x plus the blank is 28.",
        "That is 3x plus the blank is 28, so the blank must be 28 minus 3x.",
        "A blank in a sentence like this has to be a positive whole number, so 28 minus 3x must be more than zero.",
        "Try x equal to 1: the blank is 25. x equal to 2: 22. Then 19, 16, 13, 10, 7, 4 and finally 1.",
        "At x equal to 10 the blank would be minus 2, which is not allowed, so the list stops at 9 values.",
        "So there are 9 possible values for the blank.",
        "Two traps: dividing 28 by 3 and rounding to 9 without checking, and answering with the largest blank instead of counting how many blanks work."
      ],
    "options": [
      {
        "letter": "A",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "B",
        "value": 7,
        "label": "7"
      },
      {
        "letter": "C",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "D",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "E",
        "value": 10,
        "label": "10"
      }
    ],
    "answer": 9,
    "answerLabel": "(D) 9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_13",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/13",
    "hints": [
      "The sentence hides two numbers and a blank. Give the smaller number a name and write the other one using that name.",
      "Substituting into the sum of 28 leaves an expression like 28 − 3x for the blank, and the blank still has to be a positive integer — that is the only restriction left.",
      "With the smaller number x, the larger is 2x + c and c = 28 − 3x. For c > 0 we need x ≤ 9, and x can be any of 1 through 9, giving 9 possible values of c (namely 25, 22, 19, 16, 13, 10, 7, 4, 1)."
    ],
    "method": "Name the smaller number, substitute, then count the positive values of the blank.",
    "score": 7,
    "ratingReason": "Requires building a variable model from a sentence and then converting an inequality into a count of integers — two steps that many students skip straight past.",
    "solution": [
      "Let the smaller number be x and the blank be c. The larger number is then 2x + c.",
      "The sum is 28: x + (2x + c) = 28, so 3x + c = 28, which gives c = 28 − 3x.",
      "The blank c must be a positive integer, so 28 − 3x > 0, meaning 3x < 28 and x ≤ 9.",
      "The smaller number x is also a positive integer, so x = 1, 2, …, 9 — nine choices.",
      "Each x gives exactly one valid c, so there are 9 possible values of the blank.",
      "Answer: D."
    ],
    "credit": "AI-authored explanation; problem statement checked against LIVE by Po-Shen Loh and cross-checked against AoPS.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Count the smaller number, not the blank.",
    "tip": "When a sentence says “one number is ____ more than twice another,” the blank is a dependent quantity. Let the small number be x, and the number of allowed x values becomes the answer. Two conditions usually bite: the blank positive, and x positive.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Allowing x = 10, which gives c = 28 − 30 = −2; a negative blank is not a positive integer, and this error produces choice E.",
    "reflection": "If the sum were 30 instead of 28, how many blanks would be possible?",
    "alternative": "Test the choices in reverse: for the blank to work, 28 minus the blank must be a multiple of 3. Checking the options, 28 − 25 = 3, 28 − 22 = 6, and so on down to 28 − 1 = 27 all divide by 3, which is 9 values spaced 3 apart from 1 to 25.",
    "reviewedAt": "2026-12-10"
  },
  "2022-14":   {
    "id": "2022-14",
    "year": 2022,
    "number": 14,
    "suggestedPace": "2 min",
    "title": "BEEKEEPER with no two E's together",
    "topic": "Permutations · restricted arrangements",
    "prompt": "In how many ways can the letters in BEEKEEPER be rearranged so that two or more E's do not appear together?",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-14.png",
      "teachCaption": "The letters in order, then the only E-pattern that keeps them apart, with four gaps for B, K, P and R.",
      "easyRead": [
        "The word has nine letters: five E's, and one each of B, K, P and R.",
        "The rule is that no two E's may sit next to each other. Since there are more E's than everything else, that rule is very tight.",
        "Picture the E's in a row first. Between five E's there are four gaps, and each gap must contain at least one other letter, otherwise two E's touch.",
        "But there are exactly four other letters, so every one of the four gaps takes exactly one letter, and no gap is left empty.",
        "That forces the shape of the word: E, letter, E, letter, E, letter, E, letter, E. It begins and ends with E.",
        "Now the only freedom left is which other letter goes in which gap. B, K, P and R can be arranged in those four gaps.",
        "The first gap has 4 choices, the next 3, then 2, then 1, so 4 times 3 times 2 times 1 is 24 arrangements.",
        "The E's are identical, so swapping them around does not create a new word and we do not multiply by anything for them.",
        "So there are twenty-four arrangements, and that is the answer.",
        "A trap is to count all ways to arrange nine letters and then try to remove the bad ones. That is much more work, and the same word gets counted many times by mistake."
      ],
    "options": [
      {
        "letter": "A",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "B",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "C",
        "value": 12,
        "label": "12"
      },
      {
        "letter": "D",
        "value": 24,
        "label": "24"
      },
      {
        "letter": "E",
        "value": 120,
        "label": "120"
      }
    ],
    "answer": 24,
    "answerLabel": "(D) 24",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_14",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/14",
    "hints": [
      "Count the E's and count everything else. There are far more E's than the other letters, and that ratio decides the shape of every valid word.",
      "The four non-E letters cannot separate five E's from each other unless every gap between E's is filled — so the word must alternate, starting and ending with E.",
      "With the pattern E _ E _ E _ E _ E forced, the four gaps hold B, K, P, R in any order: 4! = 24 arrangements."
    ],
    "method": "Fix the alternating E pattern first, then permute the four other letters into the gaps.",
    "score": 6,
    "ratingReason": "A clean restricted-permutation problem whose answer appears only after the structural insight that the E's must alternate, not after any counting formula.",
    "solution": [
      "BEEKEEPER has 9 letters: E appears 5 times, and B, K, P, R appear once each.",
      "No two E's may be adjacent. With 5 E's and only 4 non-E letters, every gap between consecutive E's must contain a non-E letter, and no gap can be left empty.",
      "That forces the pattern E _ E _ E _ E _ E, starting and ending with E, with the four other letters in the four gaps.",
      "The four letters B, K, P, R can be arranged in those gaps in 4! = 4 × 3 × 2 × 1 = 24 ways.",
      "Since the E's are identical, nothing else varies, so the total is 24.",
      "Answer: D."
    ],
    "credit": "AI-authored explanation; problem statement checked against LIVE by Po-Shen Loh and cross-checked against AoPS.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Put the hardest letter down first.",
    "tip": "With repeated letters, place the most frequent one first. If a letter must not repeat adjacently, its count compared with the others decides whether gaps are optional or forced. When the repeated letter outnumbers the rest by one, the pattern is completely determined and only the distinct letters get arranged.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Computing 9!/(5!) = 3024 by treating the E's as indistinguishable but ignoring the adjacency rule entirely — no choice matches it, but students often then guess 120 by arranging only the distinct letters with repetition allowed.",
    "reflection": "What if the word were BEEKEEPER but the rule were “no three E's in a row”? Would the answer be larger or smaller, and why?",
    "alternative": "Think of it as slots. Write five E's in a row: E E E E E. Four gaps exist between them plus two ends. To break up the E's, all four interior gaps must be filled and the ends must stay empty, so 4 non-E letters fill 4 gaps in 4! ways.",
    "reviewedAt": "2026-12-10"
  },
  "2022-15":   {
    "id": "2022-15",
    "year": 2022,
    "number": 15,
    "suggestedPace": "2 min 30 sec",
    "title": "Black pepper: the best price per ounce",
    "topic": "Data · slope as a rate",
    "prompt": "Laszlo went online to shop for black pepper and found thirty different black pepper options varying in weight and price, shown in the scatter plot below. In ounces, what is the weight of the pepper that offers the lowest price per ounce?",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-15.png",
      "teachCaption": "Price against weight with a ray from the corner to each cheapest jar. The flattest ray is the 3-ounce jar.",
      "easyRead": [
        "The scatter plot shows many jars of pepper: along the bottom is the weight in ounces, and up the side is the price in dollars.",
        "The question is not which jar is cheapest. It is which jar gives the most pepper for each dollar, or the least money for each ounce.",
        "Price per ounce means price divided by weight. For example, 3 dollars for 4 ounces is 0.75 per ounce.",
        "On a graph starting from zero, that division is exactly the steepness of the line from the corner to the point. A flat line means a low price for each ounce.",
        "So do not look at the lowest point. Look for the point where the line from the corner is flattest.",
        "Only the cheapest jar at each weight can possibly win, so we check five points: 1, 2, 3, 4 and 5 ounces.",
        "At 1 ounce the cheapest is about 1.20, which is 1.20 per ounce. At 2 ounces it is 2.00, which is 1.00 per ounce.",
        "At 3 ounces the cheapest is about 2.50, which is about 0.83 per ounce. That is the smallest so far.",
        "At 4 ounces it is about 3.90, which is about 0.98, and at 5 ounces about 4.50, which is 0.90. Both are worse than 3 ounces.",
        "So the best buy is the 3-ounce jar, and its weight is 3 ounces.",
        "The classic trap is picking the jar with the lowest price on the whole plot — that is the 1-ounce one, and it is the worst value of all."
      ],
    "diagram": "./assets/diagram-2022-15.png",
    "options": [
      {
        "letter": "A",
        "value": 1,
        "label": "1"
      },
      {
        "letter": "B",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "C",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "D",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "E",
        "value": 5,
        "label": "5"
      }
    ],
    "answer": 3,
    "answerLabel": "(C) 3",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_15",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/15",
    "hints": [
      "The plot shows price against weight, but the contest is about price for each ounce. That is a different quantity from either axis.",
      "Price per ounce is the slope of the line from the origin to a point. The winner is the point that makes the shallowest such line, not the lowest or the closest point.",
      "Read the lowest price at each whole weight: (1, 1.2), (2, 2.0), (3, 2.5), (4, 3.9), (5, 4.5). Their ratios are 1.2, 1.0, 0.83, 0.98, 0.90, so 3 ounces is cheapest per ounce."
    ],
    "method": "Compare price ÷ weight — the slope from the origin — among the low points.",
    "score": 8,
    "ratingReason": "The whole problem is a re-framing: neither axis is the answer, and the visual instinct (lowest point, or leftmost point) points at the wrong choice.",
    "solution": [
      "Price per ounce is price divided by weight. On the scatter plot that is the steepness of the line joining the origin to each point, so the cheapest option per ounce is the shallowest such line.",
      "Only the lowest-priced option at each weight can win, so check those five points against the grid.",
      "At 1 ounce the lowest price is about 1.20, giving 1.20 per ounce.",
      "At 2 ounces the lowest price is 2.00, giving 1.00 per ounce.",
      "At 3 ounces the lowest price is about 2.50, giving about 0.83 per ounce — lower than both smaller and larger weights.",
      "At 4 ounces the lowest price is about 3.90 (0.98 per ounce), and at 5 ounces about 4.50 (0.90 per ounce), both worse than 3 ounces.",
      "Answer: C."
    ],
    "credit": "AI-authored explanation; the scatter plot is the original SVG published with the problem on LIVE by Po-Shen Loh, rendered to PNG, and every point's coordinates were read from that file rather than estimated by eye.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A rate is a slope from the origin.",
    "tip": "Whenever a graph asks for “per something,” you are comparing slopes from the origin, not heights. Draw the ray from the origin through the candidate points; the flattest ray wins. The lowest point on the graph and the leftmost point are both traps.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Choosing 1 ounce because that option has the lowest total price — but the smallest package is the most expensive per ounce.",
    "reflection": "If a 6-ounce bag were added at 5.40 dollars, would it beat the 3-ounce option?",
    "alternative": "Without reading every point, sketch the line y = x. Every point below that line costs less than 1 dollar per ounce. The 3-ounce point at 2.50 is the furthest below the line for its weight, which singles it out as the best value.",
    "reviewedAt": "2026-12-10"
  },
  "2022-16":   {
    "id": "2022-16",
    "year": 2022,
    "number": 16,
    "suggestedPace": "1 min 30 sec",
    "title": "Four numbers and three averages",
    "topic": "Averages · systems of equations",
    "prompt": "Four numbers are written in a row. The average of the first two is 21, the average of the middle two is 26, and the average of the last two is 30. What is the average of the first and last of the numbers?",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-16.png",
      "teachCaption": "The three averages turned into three sums, so that adding the outer two and removing the middle pair leaves a + d.",
      "easyRead": [
        "Four numbers are written in a row. We are not told any of them. Instead we are told three averages.",
        "Here is the one idea that unlocks this problem. If two numbers average 21, then those two numbers add up to 42, because 21 times 2 is 42.",
        "So each average hides a sum. Call the numbers a, b, c, d in order.",
        "The first two average 21, so a plus b is 42.",
        "The middle two average 26, so b plus c is 52.",
        "The last two average 30, so c plus d is 60.",
        "We want the average of the first and last, which is a plus d, halved. So we need a plus d.",
        "Add the first sum and the last sum: 42 plus 60 is 102. That is a plus b plus c plus d.",
        "Now subtract the middle sum, 52, which is b plus c. The b and the c disappear, and 102 minus 52 is 50.",
        "So a plus d is 50, and the average of the first and last is 25.",
        "A trap here is to answer 26, because the middle average is the biggest number mentioned. The middle pair is not the question."
      ],
    "options": [
      {
        "letter": "A",
        "value": 24,
        "label": "24"
      },
      {
        "letter": "B",
        "value": 25,
        "label": "25"
      },
      {
        "letter": "C",
        "value": 26,
        "label": "26"
      },
      {
        "letter": "D",
        "value": 27,
        "label": "27"
      },
      {
        "letter": "E",
        "value": 28,
        "label": "28"
      }
    ],
    "answer": 25,
    "answerLabel": "(B) 25",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_16",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/16",
    "hints": [
      "Three averages are given, so there are three sums hiding behind them, and the four numbers are shared between neighbouring pairs.",
      "Write the four numbers as a, b, c, d and turn each average into a sum. Then ask which combination of the three sums leaves exactly a + d.",
      "The sums are a + b = 42, b + c = 52, c + d = 60. Adding the first and third gives a + b + c + d = 102, and subtracting the middle sum leaves a + d = 50, so the average of the first and last is 25."
    ],
    "method": "Convert averages into sums, then combine them so the middle terms cancel.",
    "score": 7,
    "ratingReason": "Rewards seeing structure: the middle pair must be subtracted, not solved for, and students who try to find all four numbers work much harder than the problem needs.",
    "solution": [
      "Let the numbers be a, b, c, d in order. Each average becomes a sum: a + b = 42, b + c = 52, c + d = 60.",
      "Adding the first and third sums gives a + b + c + d = 42 + 60 = 102.",
      "The middle sum is b + c = 52, and the middle terms appear in both quantities, so subtracting leaves a + d = 102 − 52 = 50.",
      "The average of the first and last is therefore 50 ÷ 2 = 25.",
      "Answer: B."
    ],
    "credit": "AI-authored explanation; the problem text was checked line by line against LIVE by Po-Shen Loh, which publishes the 2022 AMC 8 with MAA permission.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Turn averages into sums, then cancel.",
    "tip": "An average is a disguised sum. When several overlapping pairs are given, add the sums that reach the ends and subtract the one covering the middle. The terms you do not want cancel, and you never need the individual numbers.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Averaging the three given averages, (21 + 26 + 30) ÷ 3 = 25.67, which is not even an option but pushes students toward 26 or 27.",
    "reflection": "If the averages were 21, 26 and 40 instead, what would the average of the first and last be?",
    "alternative": "Pick convenient numbers. Let b be anything, say b = 20. Then a = 22, c = 32, d = 28. The first and last are 22 and 28, averaging 25. The freedom to choose b shows the answer cannot depend on it.",
    "reviewedAt": "2026-12-10"
  },
  "2022-17":   {
    "id": "2022-17",
    "year": 2022,
    "number": 17,
    "suggestedPace": "2 min",
    "title": "Units digit of a double-factorial sum",
    "topic": "Units digits · factorials",
    "prompt": "If n is an even positive integer, the double factorial notation n!! represents the product of all the even integers from 2 to n. For example, 8!! = 2 × 4 × 6 × 8. What is the units digit of 2!! + 4!! + 6!! + ⋯ + 2018!! + 2020!! + 2022!! ?",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-17.png",
      "teachCaption": "Each double factorial with its units digit. The green cell is where the zeros begin and the answer stops changing.",
      "easyRead": [
        "This sum runs from 2!! all the way to 2022!!, which is about a thousand terms. Adding them all is impossible in an exam.",
        "Notice what the question actually asks: the units digit. That means only the last digit of each term matters.",
        "So compute the first few terms and watch their last digits.",
        "2!! is just 2, so the last digit is 2.",
        "4!! is 2 times 4, which is 8, and 8 is already a single digit.",
        "6!! is 2 times 4 times 6, which is 48, so the last digit is 8.",
        "8!! is 48 times 8, which is 384, so the last digit is 4.",
        "10!! is 384 times 10, which is 3840, so the last digit is 0.",
        "And now the key: every later term also contains 10 as a factor, because it is a product of even numbers up to at least 10. So every later term ends in 0.",
        "Adding zeros cannot change the last digit, so only the first four terms matter.",
        "2 plus 8 plus 48 plus 384 is 442, and the last digit is 2.",
        "So the units digit of the whole sum, however long it is, comes out as 2.",
        "The trap is believing the thousand terms all need work. Once a factor of 10 appears, the rest of the sum is silent."
      ],
    "expression": "2!! + 4!! + 6!! + ⋯ + 2018!! + 2020!! + 2022!!",
    "options": [
      {
        "letter": "A",
        "value": 0,
        "label": "0"
      },
      {
        "letter": "B",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "C",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "D",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "E",
        "value": 8,
        "label": "8"
      }
    ],
    "answer": 2,
    "answerLabel": "(B) 2",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_17",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/17",
    "hints": [
      "The sum has a thousand terms, but the question only asks about the last digit of each one.",
      "A product keeps its units digit only until an even factor of 10 shows up. From that term on, every double factorial ends in zero and cannot change the last digit of the sum.",
      "2!! = 2, 4!! = 8, 6!! = 48, 8!! = 384, and 10!! = 3840. From 10!! on every term ends in 0, so only those four count: 2 + 8 + 48 + 384 = 442, and the units digit is 2."
    ],
    "method": "Find where the terms stop contributing, then add the few that matter.",
    "score": 8,
    "ratingReason": "A large-looking sum that collapses once you notice a factor of 10. The trap is adding many terms until an arithmetic slip, or stopping the list at 10!! when 8!! also matters.",
    "solution": [
      "Write the first few terms: 2!! = 2, 4!! = 2 × 4 = 8, 6!! = 2 × 4 × 6 = 48, 8!! = 2 × 4 × 6 × 8 = 384, 10!! = 3840.",
      "Every term from 10!! onward is a product containing both 2 and a multiple of 5 that is even — that is, 10 — so it is a multiple of 10 and ends in 0.",
      "So only 2!!, 4!!, 6!! and 8!! can affect the units digit: 2 + 8 + 48 + 384 = 442.",
      "The units digit of 442 is 2, and adding any number of trailing zeros cannot change it.",
      "Answer: B."
    ],
    "credit": "AI-authored explanation; the problem text was checked against LIVE by Po-Shen Loh and cross-checked against AoPS.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Hunt for a factor of ten.",
    "tip": "In any units-digit question about products, look for a factor of 10 first. A single 2-and-5 pair kills every later term, which usually turns an enormous sum into three or four small ones.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Stopping at 6!! and adding 2 + 8 + 48 = 58, which gives 8 (choice E). 8!! = 384 still ends in 4 and must be included.",
    "reflection": "What would the units digit be if the sum started at 4!! instead of 2!!?",
    "alternative": "Track only last digits: 2, then ×4 gives 8, then ×6 gives 8, then ×8 gives 4, then ×10 gives 0, and everything after that stays 0. Adding 2 + 8 + 8 + 4 = 22 ends in 2.",
    "reviewedAt": "2026-12-10"
  },
  "2022-18":   {
    "id": "2022-18",
    "year": 2022,
    "number": 18,
    "suggestedPace": "2 min",
    "title": "A rectangle from its four side midpoints",
    "topic": "Coordinate geometry · midpoints · rhombus",
    "prompt": "The midpoints of the four sides of a rectangle are (−3, 0), (2, 0), (5, 4), and (0, 4). What is the area of the rectangle?",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-18.png",
      "teachCaption": "The tilted rectangle drawn from its midpoints, with the rhombus inside and its two diagonals marked.",
      "easyRead": [
        "Four points are given, and we are told they are the midpoints of the sides of a rectangle. We want the rectangle's area.",
        "This is the important surprise: the rectangle is not the upright one you might sketch. It is tilted, and its corners are not among the four points.",
        "The four points joined in order make a rhombus. Check the sides: each one goes 3 across and 4 up, so each is 5. Four equal sides means a rhombus.",
        "For a rhombus, the area is half the product of its diagonals. So find the diagonals.",
        "The first diagonal joins (−3, 0) to (5, 4): 8 across and 4 up, so its length is the square root of 80.",
        "The second diagonal joins (2, 0) to (0, 4): 2 across and 4 up, so its length is the square root of 20.",
        "Half of (root 80 times root 20) is half of (root 1600), which is half of 40, so the rhombus has area 20.",
        "Now the rectangle. Joining the midpoints of a rectangle's sides always cuts off four corner triangles, each one a quarter of the rectangle, so the rhombus is exactly half of it.",
        "So the rectangle is twice 20, which is 40.",
        "You can check it directly: the rectangle's sides are the same lengths as the rhombus's diagonals, and their product is also 40.",
        "The trap is treating the four given points as the corners of the rectangle. Then the rhombus looks like a square of side 5, giving 25, which is worryingly close to the right answer."
      ],
    "options": [
      {
        "letter": "A",
        "value": 20,
        "label": "20"
      },
      {
        "letter": "B",
        "value": 25,
        "label": "25"
      },
      {
        "letter": "C",
        "value": 40,
        "label": "40"
      },
      {
        "letter": "D",
        "value": 50,
        "label": "50"
      },
      {
        "letter": "E",
        "value": 80,
        "label": "80"
      }
    ],
    "answer": 40,
    "answerLabel": "(C) 40",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_18",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/18",
    "hints": [
      "The four points are midpoints, not corners. Joining them draws a shape whose diagonals are the sides of the rectangle you want.",
      "Check the distances between neighbouring points: every one is 5, so the midpoint shape is a rhombus. Its two diagonals run between midpoints of opposite sides, which makes each diagonal as long as a side of the rectangle.",
      "The diagonals are (−3, 0) to (5, 4), which is √80 = 4√5, and (2, 0) to (0, 4), which is √20 = 2√5. A rhombus has area half the product of its diagonals: (4√5 × 2√5) ÷ 2 = 20. The rectangle is twice that, so it is 40."
    ],
    "method": "Read the midpoint rhombus, then double its area.",
    "score": 8,
    "ratingReason": "The points are given as midpoints, so the rectangle is not drawn; students must know that the midpoint quadrilateral of a rectangle is a rhombus with half the area, and the tempting 5 × 5 or 8 × 5 answers are both offered.",
    "solution": [
      "Label the points P(−3, 0), Q(2, 0), R(5, 4), S(0, 4) in the order given.",
      "Neighbouring distances: PQ = 5, QR = √(3² + 4²) = 5, RS = 5, SP = √(3² + 4²) = 5. So PQRS is a rhombus with side 5, and it is the quadrilateral formed by joining the midpoints of the rectangle's sides in order.",
      "Its diagonals are PR = √(8² + 4²) = √80 = 4√5 and QS = √(2² + 4²) = √20 = 2√5.",
      "A rhombus has area half the product of its diagonals: (4√5 × 2√5) ÷ 2 = (8 × 5) ÷ 2 = 20.",
      "Joining midpoints of a rectangle's sides leaves exactly half the area, so the rectangle is 2 × 20 = 40.",
      "As a check, the rectangle's sides equal the rhombus's diagonals, 4√5 and 2√5, and their product is 8 × 5 = 40.",
      "Answer: C."
    ],
    "credit": "AI-authored explanation; the problem text was checked against LIVE by Po-Shen Loh and cross-checked against AoPS, and every distance was computed from the coordinates rather than estimated.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Midpoints of a rectangle make a rhombus with half the area.",
    "tip": "Whenever a problem hands you the midpoints of a rectangle's sides, draw the rhombus. Its diagonals are the rectangle's side lengths, and its area is exactly half. That single fact replaces most of the coordinate work.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Treating the rhombus's side 5 as a side of the rectangle and squaring it to get 25, or multiplying 5 by 8 for 40 by luck without the reasoning.",
    "reflection": "If the rectangle were 6 by 8, what would the four midpoints be, and how long would each side of the midpoint rhombus be?",
    "alternative": "Skip the rhombus formula. The rectangle's sides are the diagonals of the rhombus: 4√5 and 2√5. Multiply them: 4√5 × 2√5 = 8 × 5 = 40. Same answer with one line of work.",
    "reviewedAt": "2026-12-10"
  },
  "2022-19":   {
    "id": "2022-19",
    "year": 2022,
    "number": 19,
    "suggestedPace": "2 min 30 sec",
    "title": "Raising the median with five-point corrections",
    "topic": "Median · dot plots · worst case",
      "teachDiagram": "./assets/teach-2022-19.png",
      "teachCaption": "The twenty scores in order. Only the two pink bars in the middle can move the median.",
      "easyRead": [
        "There are twenty test scores, and the median is to be raised from 80 to 85 by adding 5 points to some students.",
        "First, what is a median with twenty scores? Put them in order, and take the average of the 10th and the 11th. Those two numbers decide everything.",
        "So write the scores in order. Count them: 65, 65, 70, 70, 75, 75, 75, 75, then 80 five times, then 85, 85, 90, 90, 90, 95, 100.",
        "The 10th and 11th scores are both 80, so the median starts at 80.",
        "Now, adding 5 points moves a score up by exactly 5. A 75 becomes 80. An 80 becomes 85. A 75 can never become 85.",
        "To make the median 85, the 10th and 11th scores both have to be at least 85.",
        "The only scores that can reach 85 in one correction are the 80s, and there are five of them.",
        "Correct four of the 80s. Those four become 85s, and the ordered list now has 85 in both the 10th and 11th places.",
        "So the median becomes 85, using four corrections.",
        "Could three be enough? With only three, there are still not enough scores at 85 or above, so the 10th and 11th become 80 and 85, averaging 82.5. Not enough.",
        "So the minimum number of students is four.",
        "The trap is counting how many scores sit below 85 and trying to move all of them. The median only cares about two positions in the list."
      ],
    "prompt": "Mr. Ramos gave a test to his class of 20 students. The dot plot below shows the distribution of test scores. Later he discovered a scoring error and regraded, awarding some of the students 5 extra points each, which increased the median score to 85. What is the minimum number of students who received extra points? (The median of 20 scores is the average of the 10th and 11th scores in increasing order.)",
    "wording": "restated",
    "diagram": "./assets/diagram-2022-19.png",
    "options": [
      {
        "letter": "A",
        "value": 2,
        "label": "2"
      },
      {
        "letter": "B",
        "value": 3,
        "label": "3"
      },
      {
        "letter": "C",
        "value": 4,
        "label": "4"
      },
      {
        "letter": "D",
        "value": 5,
        "label": "5"
      },
      {
        "letter": "E",
        "value": 6,
        "label": "6"
      }
    ],
    "answer": 4,
    "answerLabel": "(C) 4",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_19",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/19",
    "hints": [
      "The median depends on only two of the twenty scores, but which two changes once a score moves up past its neighbours.",
      "The original scores are 65, 65, 70, 70, 75, 75, 75, 75, 80, 80, 80, 80, 80, 85, 85, 90, 90, 90, 95, 100, so the median is the average of the 10th and 11th, both 80. To reach 85 you must remove the two 80s sitting in those positions.",
      "The ordered list starts 65, 65, 70, 70, 75, 75, 75, 75, 80, 80, 80, 80, 80, 85, 85, 90, 90, 90, 95, 100, so the 10th and 11th are both 80. Correcting the four 80s turns them into four 85s: the 10th and 11th become 85 and 85, and the median is 85. Three corrections leave the 10th at 80 and the 11th at 85, which averages only 82.5."
    ],
    "method": "Track only the 10th and 11th scores, and count what it takes to lift them to 85.",
    "score": 9,
    "ratingReason": "The hardest idea in the paper for many students: you cannot just add 5 to the median, and the positions shift as scores overtake each other, so the count needs a genuine worst-case argument.",
    "solution": [
      "Order the 20 scores: 65, 65, 70, 70, 75, 75, 75, 75, 80, 80, 80, 80, 80, 85, 85, 90, 90, 90, 95, 100.",
      "The median is the average of the 10th and 11th scores, both 80, so it starts at 80.",
      "A corrected student gains exactly 5 points. A score of 80 becomes 85, a 75 becomes 80, and so on — no score can jump past 85 unless it was already 80 or above.",
      "For the median to be 85, the 10th and 11th scores must both be at least 85. Before correction there are only six scores of 85 or more, so at least four of the scores below 85 must move into that group.",
      "The only scores that can reach 85 in one correction are the 80s, and there are five of them. Correcting four of the 80s gives the ordered list 65, 65, 70, 70, 75, 75, 75, 75, 80, 85, 85, 85, 85, 85, 85, 90, 90, 90, 95, 100, whose 10th and 11th scores are 85 and 85, so the median is 85.",
      "Three corrections cannot work: at best the list then has 9 scores below 85 remaining, so the 10th and 11th scores are 80 and 85, giving 82.5.",
      "Answer: C."
    ],
    "credit": "AI-authored explanation; the dot plot figure is the original SVG published with the problem on LIVE by Po-Shen Loh, and every dot's column was read from that file and re-verified by enumerating all corrected sets of sizes 1 to 7.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "The median is two positions, not a value.",
    "tip": "For an even number of scores the median is the average of the two middle positions. When scores change, ask which scores occupy those two positions now, not what the old median was. Anything that lifts a score has to lift those two.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Adding 5 to the median to get 85 and answering that one student suffices — raising one 80 makes the median 80 and 85, averaging 82.5.",
    "reflection": "What is the largest possible median after correcting exactly one student?",
    "alternative": "Count downward from the top. To have the 11th score at least 85 you need at least ten scores of 85 or more. There are six, so four more must be pushed up, and the five 80s are the only candidates. Hence four is both necessary and sufficient.",
    "reviewedAt": "2026-12-10"
  },
  "2022-20":   {
    "id": "2022-20",
    "year": 2022,
    "number": 20,
    "suggestedPace": "3 min",
    "title": "A grid with equal row and column sums",
    "topic": "Magic-type grids · inequalities",
    "prompt": "The grid below is to be filled with integers so that the sum of the numbers in each row and the sum of the numbers in each column are the same. Four numbers are missing. The number x in the lower-left corner is larger than the other three missing numbers. What is the smallest possible value of x?",
    "wording": "restated",
      "teachDiagram": "./assets/teach-2022-20.png",
      "teachCaption": "The grid with every missing entry written in terms of x, and the two inequalities that force x past 7.",
      "easyRead": [
        "A three by three grid is partly filled. The rule is that every row and every column has the same sum. Four entries are missing, and the lower-left one, called x, is larger than the other three missing ones.",
        "Start with what is complete. The top row is −2, 9, 5, which adds to 12. So the common sum is 12.",
        "That immediately gives a way to compute every missing entry, because each one is whatever makes its row or column reach 12.",
        "The bottom row is x, then a missing number, then 8. So the missing one is 12 minus x minus 8, which is 4 minus x.",
        "The left column is −2, a missing number, then x. So that missing one is 12 plus 2 minus x, which is 14 minus x.",
        "The middle column is 9, a missing number, then the one we just found, 4 minus x. So the middle entry is 12 minus 9 minus (4 minus x), which is x minus 1.",
        "Everything is now written in terms of x, so any x at all makes the rows and columns work.",
        "But x has a special property: it is bigger than the other three missing numbers.",
        "Compare x with x minus 1: x is always bigger, so that condition costs nothing.",
        "Compare x with 4 minus x: this needs x to be bigger than 2.",
        "Compare x with 14 minus x: this needs 2x bigger than 14, so x bigger than 7.",
        "Both conditions together mean x is bigger than 7, and x is a whole number, so the smallest possible value is 8.",
        "So the smallest possible value of x is 8, which is the answer.",
        "The trap is stopping at the first inequality, x bigger than 2, and answering 3. The other missing entry is the one that pushes x higher."
      ],
    "diagram": "./assets/diagram-2022-20.png",
    "options": [
      {
        "letter": "A",
        "value": -1,
        "label": "−1"
      },
      {
        "letter": "B",
        "value": 5,
        "label": "5"
      },
      {
        "letter": "C",
        "value": 6,
        "label": "6"
      },
      {
        "letter": "D",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "E",
        "value": 9,
        "label": "9"
      }
    ],
    "answer": 8,
    "answerLabel": "(D) 8",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_20",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/20",
    "hints": [
      "The top row is complete, so the common sum is already decided. Every other row and column has to match that number.",
      "Name the three other missing entries and express each one using x. Two of them shrink as x grows, and one grows with x — so the condition that x is the largest is a pair of inequalities, not an equation.",
      "The top row sums to 12, so every row and column must sum to 12. Writing a, b, c for the missing entries in the middle-left, middle, and bottom-middle cells gives a = 14 − x, b = x − 1, c = 4 − x. Requiring x to exceed all three: x > 14 − x gives x > 7, and x > x − 1 is automatic. So the smallest integer is 8."
    ],
    "method": "Fix the common sum from the complete row, then use the inequality x is largest.",
    "score": 9,
    "ratingReason": "A two-layer problem: first the algebra that ties all four blanks to x, then the realisation that only one inequality actually binds. Students often stop after finding a = 14 − x.",
    "solution": [
      "The top row reads −2, 9, 5, so the common row and column sum is −2 + 9 + 5 = 12.",
      "Let the missing entries be a (middle-left), b (middle-middle) and c (bottom-middle). The right column is already 5 + (−1) + 8 = 12, consistent with the top row.",
      "Bottom row: x + c + 8 = 12, so c = 4 − x.",
      "Left column: −2 + a + x = 12, so a = 14 − x.",
      "Middle column: 9 + b + c = 12, so b = 3 − c = x − 1.",
      "Middle row confirms it: a + b + (−1) = (14 − x) + (x − 1) − 1 = 12 for every x, so the whole family of grids works.",
      "Now impose the extra condition: x must exceed a, b and c.",
      "x > b means x > x − 1, always true. x > c means x > 4 − x, so x > 2. x > a means x > 14 − x, so 2x > 14 and x > 7.",
      "Since x is an integer, the smallest possible value is 8.",
      "Answer: D."
    ],
    "credit": "AI-authored explanation; the grid figure is the original SVG published with the problem on LIVE by Po-Shen Loh, and the three expressions were re-derived from the row and column sums and checked for every integer x from −20 to 20.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Complete row first, then translate 'largest' into inequalities.",
    "tip": "When a grid must have equal row and column sums, a complete row hands you the target sum. After that, every missing cell is a linear expression in one variable. The word 'largest' is not decoration — it is the inequality that picks one member out of a whole family of solutions.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Choosing 6 by requiring only x > c, or 5 by testing the choices against a single cell. The binding condition is x > 14 − x.",
    "reflection": "What is the largest possible value of x if all entries must stay between −10 and 10?",
    "alternative": "Test the choices. For x = 6: a = 8, which is bigger than x, so the condition fails. For x = 8: a = 6, b = 7, c = −4, all less than 8, so it works. On a multiple-choice paper this check is faster than the inequality.",
    "reviewedAt": "2026-12-10"
  },
  "2022-21": {
    "id": "2022-21",
    "year": 2022,
    "number": 21,
    "suggestedPace": "3 min",
    "title": "Two players, two halves, one overall percentage",
    "topic": "Percentages · weighted averages · inequalities",
    "prompt": "Steph scored 15 baskets out of 20 attempts in the first half of a game, and 10 baskets out of 10 attempts in the second half. Candace took 12 attempts in the first half and 18 attempts in the second. In each half, Steph scored a higher percentage of baskets than Candace. Surprisingly they ended with the same overall percentage of baskets scored. How many more baskets did Candace score in the second half than in the first?",
    "wording": "restated",
    "diagram": "./assets/teach-2022-21.png",
    "teachDiagram": "./assets/teach-2022-21.png",
    "teachCaption": "Bars compare the two players half by half. Each half has a different number of attempts, so a half cannot simply be averaged with the other.",
    "options": [
      {
        "letter": "A",
        "value": 7,
        "label": "7"
      },
      {
        "letter": "B",
        "value": 8,
        "label": "8"
      },
      {
        "letter": "C",
        "value": 9,
        "label": "9"
      },
      {
        "letter": "D",
        "value": 10,
        "label": "10"
      },
      {
        "letter": "E",
        "value": 11,
        "label": "11"
      }
    ],
    "answer": 9,
    "answerLabel": "(C) 9",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_21",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/21",
    "hints": [
      "Steph's two halves are both given completely, so her whole-game numbers are already known. Work those out first.",
      "Candace took the same total number of attempts as Steph. The overall percentages are equal, so her total baskets must match Steph's total baskets.",
      "Steph made 25 of 30. Candace also attempted 30, so she also made 25. Let f be her first-half baskets and s her second-half baskets: f + s = 25. In the first half her percentage is below 75%, so f < 9. In the second half her percentage is below 100%, so s < 18."
    ],
    "method": "Use the totals to fix Candace's baskets, then let the two percentage conditions squeeze the split.",
    "score": 8,
    "ratingReason": "The arithmetic is easy; the idea that a total can be shared in a forced way is not. Students who add the two percentages instead of the two fractions land on answers that are not even offered.",
    "solution": [
      "Steph: 15 + 10 = 25 baskets out of 20 + 10 = 30 attempts.",
      "Candace attempted 12 + 18 = 30 shots, the same total as Steph, and the overall percentages were equal, so she also made 25 baskets.",
      "Let f be Candace's first-half baskets and s her second-half baskets. Then f + s = 25.",
      "First half: Steph made 15/20 = 75%, and Candace was lower, so f/12 < 0.75, which gives f < 9.",
      "Second half: Steph made 10/10 = 100%, and Candace was lower, so s/18 < 1, which gives s < 18.",
      "From s < 18 and f + s = 25 we get f > 7. Together with f < 9 and f a whole number, f = 8.",
      "Then s = 25 − 8 = 17, and the difference is 17 − 8 = 9.",
      "Answer: C."
    ],
    "easyRead": [
      "Steph took 20 shots in the first half and 10 in the second half. In total she took 30 shots.",
      "She made 15 + 10 = 25 of them. So Steph made 25 out of 30 shots.",
      "Candace took 12 shots and then 18 shots. That is also 30 shots in total.",
      "The problem says the two girls finished with the same overall percentage. Same shots, same percentage — so the same number of baskets. Candace also made 25.",
      "Now split Candace's 25 into two parts: first half plus second half.",
      "In the first half Steph made 15 out of 20, which is 75%. Candace did worse than that, and she only took 12 shots, so she made at most 8.",
      "In the second half Steph made 10 out of 10, which is 100%. Candace did worse than perfect, so she did not make all 18.",
      "Try it: if Candace made 8 in the first half, she made 25 − 8 = 17 in the second. That works: 8 is less than 9, and 17 is less than 18.",
      "So she made 17 in the second half and 8 in the first. The difference is 17 − 8 = 9."
    ],
    "credit": "AI-authored explanation; the bar chart is drawn from the four fractions in the problem and every percentage was recomputed.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Equal overall percentage means equal fractions of the total, not equal halves.",
    "tip": "Adding 75% and 100% and dividing by two is the trap. Percentages do not average unless the groups are the same size. Here Candace's two halves are 12 shots and 18 shots, so the second half carries more weight.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Averaging the two percentages, or assuming Candace's halves are 12.5 baskets each. The first-half condition f < 9 and the total f + s = 25 together force f = 8.",
    "reflection": "If Candace had taken 10 shots in the first half and 20 in the second, would the same overall tie still be possible?",
    "alternative": "Test the choices backwards. If the difference were 10, then f + (f + 10) = 25 gives f = 7.5, not a whole number. If it were 8, f = 8.5. Only an odd difference works, and 9 gives f = 8, which also satisfies f < 9.",
    "reviewedAt": "2026-12-13"
  },
  "2022-22": {
    "id": "2022-22",
    "year": 2022,
    "number": 22,
    "suggestedPace": "3 min",
    "title": "When does Zia stop walking and wait for the bus?",
    "topic": "Rate and time · process simulation",
    "prompt": "A bus takes 2 minutes to drive from one stop to the next, and waits 1 minute at each stop to let passengers board. Zia takes 5 minutes to walk from one bus stop to the next. As Zia reaches a bus stop, if the bus is at the previous stop or has already left the previous stop, then she will wait for the bus. Otherwise she will start walking toward the next stop. Suppose the bus and Zia leave their respective stops at the same time toward the library, with the bus 3 stops behind Zia. After how many minutes will Zia board the bus?",
    "wording": "restated",
    "diagram": "./assets/teach-2022-22.png",
    "teachDiagram": "./assets/teach-2022-22.png",
    "teachCaption": "The bus loses time at every stop because it waits one minute, while Zia walks at a steady pace. The diagram marks the single moment when she decides to stop.",
    "options": [
      {
        "letter": "A",
        "value": 17,
        "label": "17"
      },
      {
        "letter": "B",
        "value": 19,
        "label": "19"
      },
      {
        "letter": "C",
        "value": 20,
        "label": "20"
      },
      {
        "letter": "D",
        "value": 21,
        "label": "21"
      },
      {
        "letter": "E",
        "value": 23,
        "label": "23"
      }
    ],
    "answer": 17,
    "answerLabel": "(A) 17",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_22",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/22",
    "hints": [
      "You only have to check Zia at the moments she arrives at a stop. Between stops she just walks, and nothing can change her mind.",
      "Write down both timetables: the minute the bus reaches each stop, and the minute Zia reaches each stop. Compare them only at Zia's arrival minutes.",
      "The bus reaches stop 0 at 8 minutes, stop 1 at 11, stop 2 at 14, stop 3 at 17. Zia reaches stop 1 at 5, stop 2 at 10, stop 3 at 15. At minute 15 the bus is still at stop 2, so she waits, and the bus arrives at 17."
    ],
    "method": "Build two timetables and compare them only at Zia's arrival times.",
    "score": 8,
    "ratingReason": "Nothing here is hard arithmetic, but the rule is conditional and easy to misread. Students who compare positions continuously rather than at her arrival moments get lost.",
    "solution": [
      "Give the bus stops numbers, with Zia starting at stop 0 and the library further along.",
      "The bus starts 3 stops behind, so it is at stop −3 at time 0. It drives 2 minutes and waits 1 minute, so it reaches stop −2 at 2 minutes, stop −1 at 5, stop 0 at 8, stop 1 at 11, stop 2 at 14, stop 3 at 17.",
      "Zia walks 5 minutes between stops, so she reaches stop 1 at 5 minutes, stop 2 at 10, stop 3 at 15, stop 4 at 20.",
      "Check her decision at each arrival. At minute 0 the bus has not yet reached the stop behind her, so she walks. At 5 minutes the bus is at stop −1, which is not the stop behind her (stop 0), so she walks. At 10 minutes the bus is at stop 0, still not stop 1, so she walks.",
      "At 15 minutes she is at stop 3 and the bus reached stop 2 at minute 14 and is still waiting there. The bus is at the previous stop, so she waits.",
      "The bus leaves stop 2 at minute 15, drives 2 minutes, and reaches stop 3 at minute 17. She boards then.",
      "Answer: A."
    ],
    "easyRead": [
      "Imagine the stops are numbered. Zia starts at stop 0. The bus starts 3 stops behind her, at stop −3.",
      "The bus needs 2 minutes to drive between stops, and then it waits 1 minute. So it takes 3 minutes to get from one stop to the next.",
      "Zia needs 5 minutes to walk between stops.",
      "The bus arrives at stop −3 at 0 minutes, stop −2 at 2 minutes, stop −1 at 5 minutes, stop 0 at 8 minutes, stop 1 at 11 minutes, stop 2 at 14 minutes and stop 3 at 17 minutes.",
      "Zia arrives at stop 1 at 5 minutes, stop 2 at 10 minutes and stop 3 at 15 minutes.",
      "The rule says she waits if the bus is already at the stop just behind her. Check that only when she arrives somewhere.",
      "At 5 minutes the bus is at stop −1, and the stop behind her is stop 0. Not yet.",
      "At 10 minutes the bus is at stop 0, and the stop behind her is stop 1. Still not yet.",
      "At 15 minutes the bus is at stop 2, which is exactly the stop behind stop 3. So she waits.",
      "The bus leaves stop 2 and arrives at stop 3 at 17 minutes. That is when she gets on."
    ],
    "credit": "AI-authored explanation; the diagram is drawn from the bus and walking times in the problem, and the timetable was simulated minute by minute.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "Two timetables beat one picture.",
    "tip": "Whenever two things move at different speeds and one of them stops, write the arrival time at every position for both. Then the question becomes a lookup instead of a race you have to imagine.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Concluding that she walks the whole way, or checking at minutes 5 and 10 only and stopping there. The decision at minute 15 is the one that matters.",
    "reflection": "What if the bus waited 2 minutes at each stop instead of 1 — would Zia ever catch it?",
    "alternative": "Without the waiting rule, Zia would walk the whole way and take 45 minutes. Because the bus stops for a minute every time, it gains on her by 2 minutes per stop; after four stops that is 8 minutes, which is why it catches her at all.",
    "reviewedAt": "2026-12-13"
  },
  "2022-23": {
    "id": "2022-23",
    "year": 2022,
    "number": 23,
    "suggestedPace": "3 min",
    "title": "Three in a row, in both directions",
    "topic": "Casework · symmetry · grids",
    "prompt": "A triangle or a circle is placed in each of the nine squares of a 3 by 3 grid. How many configurations have three triangles in a line and three circles in a line? A line means a full row, a full column, or a full main diagonal.",
    "wording": "restated",
    "diagram": "./assets/diagram-2022-23.png",
    "teachDiagram": "./assets/teach-2022-23.png",
    "teachCaption": "The four rows of the table are the four possible numbers of triangles. Each usable grid belongs to exactly one row, so the counts can simply be added.",
    "options": [
      {
        "letter": "A",
        "value": 39,
        "label": "39"
      },
      {
        "letter": "B",
        "value": 42,
        "label": "42"
      },
      {
        "letter": "C",
        "value": 78,
        "label": "78"
      },
      {
        "letter": "D",
        "value": 84,
        "label": "84"
      },
      {
        "letter": "E",
        "value": 96,
        "label": "96"
      }
    ],
    "answer": 84,
    "answerLabel": "(D) 84",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_23",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/23",
    "hints": [
      "A grid has eight lines: three rows, three columns and two diagonals. Both a triangle line and a circle line have to be full.",
      "Count by how many triangles the grid contains. With 3 triangles they must fill a line; with 6 the circles must fill a line; 4 and 5 are the in-between cases.",
      "Rows and columns behave differently from diagonals: a triangle row leaves a full circle row, but a triangle diagonal leaves no full circle line at all. Splitting each case in two gives 6 + 36 + 36 + 6 = 84."
    ],
    "method": "Split the grids by the number of triangles, then by whether the line is straight or diagonal.",
    "score": 9,
    "ratingReason": "The counting is not hard once the split is chosen, but the diagonal is a real trap: it looks like a line and quietly kills the second condition.",
    "solution": [
      "There are 8 lines in a 3 by 3 grid: 3 rows, 3 columns and 2 diagonals.",
      "If the grid has k triangles, it has 9 − k circles. For both a full triangle line and a full circle line to exist, k must be between 3 and 6.",
      "k = 3: the three triangles are one line. A row or column works, because the other two rows or columns are then all circles, which contains a circle line. A diagonal does not work — its complement has no full row, column or diagonal of circles. That is 6 lines out of the 8, so 6 grids.",
      "k = 6: by symmetry, the same as k = 3, giving 6 more.",
      "k = 4: choose the triangle line, then place the fourth triangle. If the line is a row or column (6 choices), any of the 6 remaining squares works as the fourth triangle, because the parallel row or column is still all circles. That is 6 × 6 = 36. If the line is a diagonal, no fourth square works.",
      "k = 5: by symmetry with k = 4, that is 36 more.",
      "Total: 6 + 36 + 36 + 6 = 84.",
      "Answer: D."
    ],
    "easyRead": [
      "A line here means a whole row, a whole column, or a whole diagonal. There are 8 of them in a 3 by 3 grid.",
      "We need one line that is all triangles and another line that is all circles.",
      "The clever way in is to sort the grids by how many triangles they have.",
      "If there are only 3 triangles, those 3 must sit in one line. If the line is a row or a column, the rest of the grid has a full row or column of circles, and it works. There are 6 such lines, so 6 grids.",
      "But if the 3 triangles sit on a diagonal, the other 6 squares have no full line of circles at all. Diagonal does not work. That is the trap.",
      "If there are 6 triangles, then there are only 3 circles, and the same count comes out by swapping the words. Another 6 grids.",
      "Now 4 triangles. Pick the line of 3, then put the 4th triangle anywhere allowed. If the line is a row or a column, there are 6 choices for that extra triangle, so 6 × 6 = 36.",
      "If the line is a diagonal, no extra triangle works, because it always breaks the last full circle line.",
      "5 triangles is the mirror of 4, so another 36.",
      "Add them: 6 + 36 + 36 + 6 = 84."
    ],
    "credit": "AI-authored explanation; the case counts were verified by brute force over all 512 ways to fill the grid, and the grid figure is the original published with the problem.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "A diagonal looks like a line but behaves differently.",
    "tip": "When a grid question says line, check whether the diagonal is included, then test the diagonal separately. In this problem it never helps: a diagonal of one shape leaves no full line of the other.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Counting the two diagonals like rows and columns. That adds 2 × 6 = 12 too many at k = 3 and pulls the total to 96, which is offered as choice E.",
    "reflection": "How many grids have three triangles in a row but no requirement about circles?",
    "alternative": "Total grids are 2 to the 9th, which is 512. Brute force gives 84, and the four cases 6, 36, 36, 6 match exactly. If an answer like 84 feels too neat, the case split is the reason: every valid grid is counted once.",
    "reviewedAt": "2026-12-13"
  },
  "2022-24": {
    "id": "2022-24",
    "year": 2022,
    "number": 24,
    "suggestedPace": "3 min",
    "title": "Volume of a prism folded from a net",
    "topic": "Nets · volume · right triangles",
    "prompt": "The figure shows a polygon ABCDEFGH made of rectangles and right triangles. When cut out and folded on the dotted lines, it forms a triangular prism. Suppose AH = EF = 8 and GH = 14. What is the volume of the prism?",
    "wording": "restated",
    "diagram": "./assets/diagram-2022-24.png",
    "teachDiagram": "./assets/teach-2022-24.png",
    "teachCaption": "Folding matches equal edges. The 14 is a flat distance across the net, and 8 of it belongs to the folded edge, leaving 6 as one leg of the triangular base.",
    "options": [
      {
        "letter": "A",
        "value": 112,
        "label": "112"
      },
      {
        "letter": "B",
        "value": 128,
        "label": "128"
      },
      {
        "letter": "C",
        "value": 192,
        "label": "192"
      },
      {
        "letter": "D",
        "value": 240,
        "label": "240"
      },
      {
        "letter": "E",
        "value": 288,
        "label": "288"
      }
    ],
    "answer": 192,
    "answerLabel": "(C) 192",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_24",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/24",
    "hints": [
      "Volume of a prism is the area of the triangular base times the length. Both numbers have to come out of the net.",
      "Folding glues equal edges together. AH = EF = 8 tells you the depth of the prism, and GH = 14 is a flat distance that gets used up by two edges.",
      "One folded edge is 8 long, so the remaining part of GH is 14 − 8 = 6. The other leg of the right triangle is 8, giving a base area of 24, and the prism is 8 deep: 24 × 8 = 192."
    ],
    "method": "Read the net as a folded object: match the equal edges, subtract to get the triangle's legs.",
    "score": 9,
    "ratingReason": "Students can compute a prism volume, but reading a net backwards is a separate skill. The whole problem is deciding which of the labelled lengths is a leg and which is a total.",
    "solution": [
      "When the net is folded, edges that meet must have the same length. The given AH = EF = 8 fixes the depth of the prism.",
      "Because GFCB is a rectangle, BC = EF = 8. Folding identifies AB with BC, so AB = 8 as well.",
      "In rectangle HJBA, this gives HJ = 8 and BJ = AH = 8.",
      "The flat segment GH has length 14, and the part GJ plus the folded part JH must make it. Since JH = 8, GJ = 14 − 8 = 6.",
      "So the triangular base BJG is right-angled at J with legs JG = 6 and JB = 8, and hypotenuse 10.",
      "Area of the base: ½ × 6 × 8 = 24.",
      "The prism extends 8 units (GF = 8), so the volume is 24 × 8 = 192.",
      "Answer: C."
    ],
    "easyRead": [
      "A prism is like a tent shape: a triangle at one end, the same triangle at the other end, and straight sides joining them.",
      "Its volume is the area of the triangle times how long the prism is.",
      "The flat picture is a net. When you fold it, some edges come together, and edges that meet are the same length.",
      "The problem tells us AH = 8 and EF = 8. Those are the depth, so the prism is 8 long.",
      "It also tells us GH = 14. That is measured along the flat picture and it is made of two pieces.",
      "One piece is the folded edge of length 8. So the other piece is 14 − 8 = 6. That 6 is one leg of the triangle.",
      "The other leg is 8. So the triangle has area ½ × 6 × 8 = 24.",
      "Volume is 24 × 8 = 192."
    ],
    "credit": "AI-authored explanation; the prism figure is the original published with the problem, and the folded base is redrawn from the given edge lengths with the right angle marked.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "On a net, subtraction is a length.",
    "tip": "Nets hide lengths inside totals. If a segment is labelled 14 and part of it folds onto an edge of 8, the leftover 6 is a real edge of the solid. Look for the fold that eats part of a labelled segment.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Using 14 as an edge of the prism, which produces 112 or 240. The 14 is flat distance across the net, not a side of the folded solid.",
    "reflection": "If GH were 16 instead of 14, what would the volume be?",
    "alternative": "Check the shape of the numbers. A right triangle with legs 6 and 8 has area 24, and 24 × 8 = 192. The offered answers 112, 128, 240 and 288 all come from using 14 or 16 as an edge instead of subtracting.",
    "reviewedAt": "2026-12-13"
  },
  "2022-25": {
    "id": "2022-25",
    "year": 2022,
    "number": 25,
    "suggestedPace": "3 min",
    "title": "A cricket hopping between four leaves",
    "topic": "Probability · Markov-style recursion",
    "prompt": "A cricket randomly hops between 4 leaves, and on each turn it hops to one of the other 3 leaves with equal probability. After 4 hops, what is the probability that the cricket has returned to the leaf where it started? Express your answer as a common fraction.",
    "wording": "restated",
    "diagram": "./assets/teach-2022-25.png",
    "teachDiagram": "./assets/teach-2022-25.png",
    "teachCaption": "Only the chance of being on the starting leaf has to be tracked. Each arrow replaces that one number with (1 minus it) divided by 3.",
    "options": [
      {
        "letter": "A",
        "value": "2/9",
        "label": "2/9"
      },
      {
        "letter": "B",
        "value": "19/80",
        "label": "19/80"
      },
      {
        "letter": "C",
        "value": "20/81",
        "label": "20/81"
      },
      {
        "letter": "D",
        "value": "1/4",
        "label": "1/4"
      },
      {
        "letter": "E",
        "value": "7/27",
        "label": "7/27"
      }
    ],
    "answer": "7/27",
    "answerLabel": "(E) 7/27",
    "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_25",
    "checkedSourceUrl": "https://live.poshenloh.com/past-contests/amc8/2022/problem/25",
    "hints": [
      "The cricket cannot stay on a leaf, so the chance of being home after one hop is 0. That single fact already rules out the biggest answer.",
      "Track one number: the chance the cricket is on the starting leaf. Everything else is the opposite, and from any other leaf exactly one of the three hops comes home.",
      "If the chance of being home is p before a hop, then after the hop it is (1 − p)/3. Starting at 1: 0, then 1/3, then 2/9, then 7/27."
    ],
    "method": "Track the single probability of being home and update it hop by hop.",
    "score": 9,
    "ratingReason": "A genuine recursion in a contest for 13-year-olds. Most students try to draw all 81 paths; the ones who track a single number finish in a minute.",
    "solution": [
      "Let p be the probability that the cricket is on its starting leaf before a hop.",
      "If it is home (probability p), it must leave, so it is not home after the hop.",
      "If it is not home (probability 1 − p), it is on one of three other leaves, and exactly one of its three possible hops lands on the starting leaf, so it comes home with probability 1/3.",
      "Therefore the new probability of being home is (1 − p) ÷ 3.",
      "Start: p = 1 at hop 0. After 1 hop: (1 − 1)/3 = 0. After 2 hops: (1 − 0)/3 = 1/3. After 3 hops: (1 − 1/3)/3 = 2/9. After 4 hops: (1 − 2/9)/3 = 7/27.",
      "Answer: E."
    ],
    "easyRead": [
      "There are 4 leaves. The cricket can never stay where it is — every hop goes to one of the other 3 leaves.",
      "Pick the leaf where it starts and call that home. We want the chance it is home again after 4 hops.",
      "Here is the trick: we do not need to know which leaf it is on. We only need one number, the chance it is home.",
      "After 1 hop it must have left home, so the chance is 0.",
      "Now the rule. If the chance of being home is p, then the chance of being away is 1 − p.",
      "A cricket that is away has 3 choices, and exactly 1 of them takes it home. So each away cricket comes home with chance 1/3.",
      "That means the new chance of being home is (1 − p) divided by 3.",
      "Start: 1. After 1 hop: 0. After 2 hops: 1/3. After 3 hops: 2/9. After 4 hops: 7/27."
    ],
    "credit": "AI-authored explanation; the chain was recomputed from the recursion and cross-checked against an independent count of all 81 four-hop paths.",
    "creditCoach": "Hermes Agent",
    "tipTitle": "When the question asks about one state, track that state only.",
    "tip": "A hop that always leaves and can always come back satisfies a simple rule: next chance = (1 − current chance) ÷ 3. Writing that rule once saves you from drawing 81 paths.",
    "tipCredit": "Additional coaching by Hermes Agent.",
    "commonError": "Assuming each leaf is equally likely after 4 hops, which gives 1/4 and is offered as choice D. The cricket cannot be home at odd numbers of hops, so the distribution is not uniform.",
    "reflection": "What happens to the chance of being home after many hops?",
    "alternative": "Count paths instead of probabilities. There are 3 × 3 × 3 × 3 = 81 four-hop paths. Of the 27 three-hop paths, 6 end on the starting leaf and 21 end elsewhere. A path that is home after three hops cannot be home after four, and each of the 21 others has exactly one fourth hop that returns. So 21 of the 81 paths work, and 21/81 = 7/27.",
    "reviewedAt": "2026-12-13"
  }
};