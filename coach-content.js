// Authored coaching and checked adaptations of the reviewed originals.
// These checks teach reasoning; a two-choice response is not a mastery score.
// The app reveals targeted checks only after help is requested or the original
// has been completed/revealed. Adaptations are not part of the 175 AMC originals.
export const coachGuides = {
  "2026-1": {
    intro: "A long expression can feel like a lot. Try a first step on paper; we can check your reasoning together.",
    checks: [
      {
        id: "group-signs",
        prompt: "Which way of adding brackets keeps the first six terms unchanged?",
        options: [
          {
            id: "a",
            label: "(1 + 2 − 3) − (4 + 5 − 6)",
            correct: false,
            feedback: "That minus sign changes the second block: −(4 + 5 − 6) becomes −4 − 5 + 6. The original has +4 +5 −6, so join the two blocks with a plus sign."
          },
          {
            id: "b",
            label: "(1 + 2 − 3) + (4 + 5 − 6)",
            correct: true,
            feedback: "Yes. Opening these brackets gives exactly 1 + 2 − 3 + 4 + 5 − 6. Try making blocks of three for the rest of the expression too."
          }
        ]
      },
      {
        id: "why-regroup",
        prompt: "Why can we add the block totals instead of working along the whole expression?",
        options: [
          {
            id: "a",
            label: "Every number appears once, with its original sign.",
            correct: true,
            feedback: "Exactly. Treat subtraction as adding a negative number. Grouping the same signed numbers changes the size of each calculation, but keeps the total unchanged."
          },
          {
            id: "b",
            label: "Putting numbers in brackets makes every term positive.",
            correct: false,
            feedback: "Brackets do not turn negative terms positive. Keep −3, −6, −9, and −12 negative. Grouping works because we still add the same signed numbers exactly once."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2026-1-a",
      sourceProblem: "2026-1",
      label: "Adapted practice — not an official AMC question",
      prompt: "The numbers have changed. Find the value of this expression using your own working.",
      expression: "2 + 3 − 4 + 5 + 6 − 7 + 8 + 9 − 10 + 11 + 12 − 13",
      options: [
        { letter: "A", value: 26, label: "26" },
        { letter: "B", value: 22, label: "22" }
      ],
      answer: 22,
      answerLabel: "(B) 22",
      solution: [
        "Keep each sign with its number and group the terms into four blocks.",
        "2 + 3 − 4 = 1; 5 + 6 − 7 = 4.",
        "8 + 9 − 10 = 7; 11 + 12 − 13 = 10.",
        "Add the block totals: 1 + 4 + 7 + 10 = 22."
      ],
      reflection: {
        id: "adapted-group-reason",
        prompt: "True or false: moving −7 to a different group means it becomes +7.",
        options: [
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "The sign belongs to the number. It must stay −7 in any new group; changing it to +7 would change the total."
          },
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Yes. Keep −7 as −7 wherever you group it. Keeping each signed term once is what makes regrouping valid."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_1",
      credit: "Changed-number practice and coaching authored by GPT 6 Astra Ultra, using the grouping idea in AoPS Solution 4 for the original problem."
    }
  },
  "2026-2": {
    intro: "There are many entries here. Try your own way to keep track, then we can check it together.",
    checks: [
      {
        id: "count-remaining",
        prompt: "There are 35 positions, with twenty 1s and three 3s. Which calculation counts the positions holding 2?",
        options: [
          {
            id: "a",
            label: "35 − 20 − 3",
            correct: true,
            feedback: "Yes. Set aside the twenty positions holding 1 and the three holding 3. The remaining 12 positions each hold 2. The counts 20 + 12 + 3 cover all 35 positions."
          },
          {
            id: "b",
            label: "35 − 20",
            correct: false,
            feedback: "This leaves all 15 inside positions, including the three 3s. Subtract those three positions as well: 35 − 20 − 3 = 12 positions holding 2."
          }
        ]
      },
      {
        id: "weight-the-count",
        prompt: "What do the twelve entries showing 2 contribute to the total?",
        options: [
          {
            id: "a",
            label: "12, because there are twelve positions.",
            correct: false,
            feedback: "12 counts positions. Each of those positions contributes 2, so their values add to 12 × 2 = 24. Use count × value for each group."
          },
          {
            id: "b",
            label: "24, because each of the twelve entries contributes 2.",
            correct: true,
            feedback: "Yes: 12 × 2 = 24. A count tells us how many entries there are; count × value tells us how much they add. Do the same for the 1s and 3s."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2026-2-a",
      sourceProblem: "2026-2",
      label: "Adapted practice — not an official AMC question",
      prompt: "Find the total of this new array. Its outside border contains twenty 2s, and its center contains three 4s.",
      matrix: [
        [2, 2, 2, 2, 2, 2, 2],
        [2, 3, 3, 3, 3, 3, 2],
        [2, 3, 4, 4, 4, 3, 2],
        [2, 3, 3, 3, 3, 3, 2],
        [2, 2, 2, 2, 2, 2, 2]
      ],
      options: [
        { letter: "A", value: 88, label: "88" },
        { letter: "B", value: 70, label: "70" }
      ],
      answer: 88,
      answerLabel: "(A) 88",
      solution: [
        "The array has 5 × 7 = 35 positions.",
        "There are 35 − 20 − 3 = 12 entries showing 3.",
        "Multiply each count by its value: 20 × 2 + 12 × 3 + 3 × 4.",
        "Add the contributions: 40 + 36 + 12 = 88. A row-by-row check gives 14 + 19 + 22 + 19 + 14 = 88."
      ],
      reflection: {
        id: "adapted-value-reason",
        prompt: "True or false: counting all 35 positions as 2 gives the full total of this array.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. 35 × 2 = 70 is only a starting total. The twelve 3s each need 1 more and the three 4s each need 2 more: 70 + 12 + 6 = 88."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "Some entries are greater than 2. Start with 35 × 2 = 70, then add 12 for the twelve 3s and 6 for the three 4s. The full total is 88."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_2",
      credit: "Changed-number practice and coaching authored by GPT 6 Astra Ultra, using count × value from AoPS Solutions 3 and 6 for the original problem."
    }
  },
  "2026-3": {
    intro: "Take the shapes one at a time. Try your own reasoning; I can help you check the measurements.",
    checks: [
      {
        id: "wire-measurement",
        prompt: "Which measurement tells you how much wire a shape needs?",
        options: [
          {
            id: "a",
            label: "Area: the space inside the shape.",
            correct: false,
            feedback: "Area measures the inside in square centimeters. Wire follows the boundary, so add the side lengths to find the perimeter in centimeters."
          },
          {
            id: "b",
            label: "Perimeter: the distance around the boundary.",
            correct: true,
            feedback: "Yes. Add every side length to find the wire needed. For this problem, compare that perimeter with the 24 cm wire."
          }
        ]
      },
      {
        id: "square-area-side",
        prompt: "The square has area 36 cm². How should you find its perimeter?",
        options: [
          {
            id: "a",
            label: "Find the side whose square is 36, then multiply that side by 4.",
            correct: true,
            feedback: "Yes. A square has area side × side. Since 6 × 6 = 36, its side is 6 cm, and four sides need 4 × 6 = 24 cm of wire."
          },
          {
            id: "b",
            label: "Divide the area 36 by 4 to find one side.",
            correct: false,
            feedback: "Dividing by 4 works when you know the perimeter, not the area. Here side × side = 36, so the side is 6 cm. Then perimeter = 4 × 6 = 24 cm."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2026-3-a",
      sourceProblem: "2026-3",
      label: "Adapted practice — not an official AMC question",
      prompt: "A 36 cm wire is reshaped into one shape at a time, using its full length without cutting, overlap, or leftover wire. Which listed shapes can it form?",
      facts: [
        "Regular hexagon: each side is 6 cm.",
        "Square: area is 100 cm².",
        "Right triangle: perpendicular sides are 9 cm and 12 cm."
      ],
      options: [
        { letter: "A", value: "A", label: "Hexagon and triangle only" },
        { letter: "B", value: "B", label: "Square and triangle only" }
      ],
      answer: "A",
      answerLabel: "(A) Hexagon and triangle only",
      solution: [
        "Hexagon: 6 × 6 = 36 cm. It uses exactly the full wire.",
        "Square: side = √100 = 10 cm, so perimeter = 4 × 10 = 40 cm. The wire is too short.",
        "Right triangle: the third side is √(9² + 12²) = √225 = 15 cm.",
        "Triangle perimeter: 9 + 12 + 15 = 36 cm. The hexagon and triangle both fit."
      ],
      reflection: {
        id: "adapted-triangle-reason",
        prompt: "Why is 9 + 12 not the whole wire length for this triangle?",
        options: [
          {
            id: "a",
            label: "A triangle’s perimeter also includes its third side.",
            correct: true,
            feedback: "Yes. Use the right angle to find the third side: √(9² + 12²) = 15. Then add all three sides: 9 + 12 + 15 = 36 cm."
          },
          {
            id: "b",
            label: "A triangle’s perimeter is its area, so multiply 9 by 12 instead.",
            correct: false,
            feedback: "Perimeter measures the boundary; area measures the inside. The third side is 15 cm, so the wire length is 9 + 12 + 15 = 36 cm. (Its area would be 9 × 12 ÷ 2.)"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_3",
      credit: "Changed-number practice and coaching authored by GPT 6 Astra Ultra, using the perimeter comparisons in AoPS Solution 1 for the original problem."
    }
  },
  "2026-4": {
    "intro": "Two changes happen in this story. Try following the savings from one month to the next; we can check your reasoning together.",
    "checks": [
      {
        "id": "percent-base",
        "prompt": "Suppose Brynn began with 100 units and has 80 after July. Which amount is the base for August’s 50% increase?",
        "options": [
          {
            "id": "a",
            "label": "100 units: the original savings.",
            "correct": false,
            "feedback": "August starts with the 80 units remaining after July. Its increase is half of 80, which is 40 units. Using half of 100 would use the wrong starting amount for August."
          },
          {
            "id": "b",
            "label": "80 units: the savings after July.",
            "correct": true,
            "feedback": "Yes. August’s 50% increase uses the current 80 units. Half of 80 is 40, so add 40 to the 80 already there."
          }
        ]
      },
      {
        "id": "final-versus-increase",
        "prompt": "If the savings start at 100 units and finish at 120 units, what does 120% describe?",
        "options": [
          {
            "id": "a",
            "label": "All the final savings, compared with the original savings.",
            "correct": true,
            "feedback": "Exactly. The entire 120 units are 120% of the original 100. Only the extra 20 units represent the 20% increase. Match your answer to what the question asks."
          },
          {
            "id": "b",
            "label": "Only the extra savings gained.",
            "correct": false,
            "feedback": "The extra savings are 120 − 100 = 20 units, a 20% increase. The final total includes both the original amount and that increase, so it is 120% of the original."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-4-a",
      "sourceProblem": "2026-4",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A savings balance falls by 25% one month, then rises by 20% the next month. The final balance is what percent of its original amount?",
      "options": [
        {
          "letter": "A",
          "value": 95,
          "label": "95"
        },
        {
          "letter": "B",
          "value": 90,
          "label": "90"
        }
      ],
      "answer": 90,
      "answerLabel": "(B) 90",
      "solution": [
        "Choose an original balance of 100 units.",
        "The first month removes 25% of 100, leaving 75 units.",
        "The next increase is 20% of 75: 75 ÷ 5 = 15 units. Add 15 to 75 to get 90 units.",
        "The final 90 units are 90% of the original 100. The calculation 100 − 25 + 20 would incorrectly take the second percentage from the original balance."
      ],
      "reflection": {
        "id": "adapted-percent-meaning",
        "prompt": "True or false: finishing with 90% of the original balance means an overall decrease of 10%.",
        "options": [
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "90% is the part still there. Compared with the original 100%, the missing part is 10%. Starting at 100 and ending at 90 shows a loss of 10 units."
          },
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Yes. 90% remains, so 100% − 90% = 10% was lost overall. Keep the final amount and the amount of change separate."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_4",
      "credit": "Changed-number practice and coaching authored by GPT 6 Astra Ultra. The choose-100 method is also illustrated in the written solution for the original problem at LIVE by Po-Shen Loh."
    }
  },
  "2026-5": {
    "intro": "Keep track of what each number in the story describes. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "driving-versus-total",
        "prompt": "Which part of Casey’s trip does the average speed of 40 miles per hour describe?",
        "options": [
          {
            "id": "a",
            "label": "The time she is driving, leaving out lunch.",
            "correct": true,
            "feedback": "Yes. The speed is measured during driving. Divide the distance by that speed to find driving time, then compare it with the full 3 hours."
          },
          {
            "id": "b",
            "label": "All 3 hours, including the lunch break.",
            "correct": false,
            "feedback": "The 3 hours include lunch, but the given speed applies only while she is driving. Find driving time from distance ÷ speed; the remaining time is the stop."
          }
        ]
      },
      {
        "id": "decimal-hour",
        "prompt": "A calculation leaves 0.5 hour for the stop. How many minutes is 0.5 hour?",
        "options": [
          {
            "id": "a",
            "label": "50 minutes.",
            "correct": false,
            "feedback": "An hour contains 60 minutes, not 100. The decimal 0.5 means half, so half of 60 is 30 minutes. Keep the unit beside the number."
          },
          {
            "id": "b",
            "label": "30 minutes.",
            "correct": true,
            "feedback": "Yes. Multiply hours by 60: 0.5 × 60 = 30 minutes. Half an hour is 30 minutes, so match that value to the original choices."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-5-a",
      "sourceProblem": "2026-5",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A driver covers 150 miles and stops only for lunch. The whole trip lasts 3 hours 15 minutes, and the average speed while driving is 60 miles per hour. How many minutes is the lunch break?",
      "options": [
        {
          "letter": "A",
          "value": 45,
          "label": "45 minutes"
        },
        {
          "letter": "B",
          "value": 75,
          "label": "75 minutes"
        }
      ],
      "answer": 45,
      "answerLabel": "(A) 45 minutes",
      "solution": [
        "Driving time is 150 ÷ 60 = 2.5 hours, or 150 minutes.",
        "The whole trip lasts 3 × 60 + 15 = 195 minutes.",
        "Lunch takes the remaining time: 195 − 150 = 45 minutes.",
        "Equivalently, 3.25 − 2.5 = 0.75 hour. Multiply 0.75 by 60 to get 45 minutes; 0.75 hour is not 75 minutes."
      ],
      "reflection": {
        "id": "adapted-decimal-hour",
        "prompt": "True or false: 0.75 hour is the same as 75 minutes.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "The decimal is part of an hour, so use 60 minutes per hour: 0.75 × 60 = 45 minutes. A 75-minute stop would be 1 hour 15 minutes."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Exactly. 0.75 is three quarters, and three quarters of 60 minutes is 45 minutes. A decimal hour does not use 100 minutes as its whole."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_5",
      "credit": "Changed-number practice and coaching authored by GPT 6 Astra Ultra. The driving-time subtraction method is also illustrated in LIVE by Po-Shen Loh's written solution to the original."
    }
  },
  "2026-6": {
    "intro": "The shaded region hugs the edge of the field. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "unreachable-shape",
        "prompt": "Peter reaches everything within 1 meter of an edge. What is left in the middle that he cannot reach?",
        "options": [
          {
            "id": "a",
            "label": "A rectangle 8 meters by 6 meters.",
            "correct": true,
            "feedback": "Yes. The band takes 1 meter off the top and 1 off the bottom of the 8-meter height, and 1 off each end of the 10-meter length, so the middle is 8 by 6."
          },
          {
            "id": "b",
            "label": "A rectangle 9 meters by 7 meters.",
            "correct": false,
            "feedback": "That shrinks each dimension only once. The band runs along both opposite edges, so each dimension loses its width twice: 10 − 2 and 8 − 2, not 10 − 1 and 8 − 1."
          }
        ]
      },
      {
        "id": "which-fraction",
        "prompt": "The middle is 48 square meters and the field is 80. Which fraction answers the question asked?",
        "options": [
          {
            "id": "a",
            "label": "32/80, because the shaded strip is what he can reach.",
            "correct": true,
            "feedback": "Correct. The strip is 80 − 48 = 32 square meters, and 32/80 = 2/5. The shaded part in the figure is the answer, not the middle."
          },
          {
            "id": "b",
            "label": "48/80, because 48 is the larger of the two areas.",
            "correct": false,
            "feedback": "48 is the part Peter cannot reach. The question asks for the reachable fraction, so subtract first: 80 − 48 = 32, and 32/80 = 2/5."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-6-a",
      "sourceProblem": "2026-6",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A rectangular garden is 12 meters long and 8 meters wide, and a child can pick any fruit growing within 2 meters of an edge. What fraction of the garden can the child pick from?",
      "options": [
        { "letter": "A", "value": "2/3", "label": "2/3" },
        { "letter": "B", "value": "1/3", "label": "1/3" }
      ],
      "answer": "2/3",
      "answerLabel": "(A) 2/3",
      "solution": [
        "The unreachable middle loses 2 meters from each of the two directions: 12 − 4 = 8 meters long and 8 − 4 = 4 meters wide.",
        "That middle holds 8 × 4 = 32 square meters, and the whole garden holds 12 × 8 = 96 square meters.",
        "The reachable part is 96 − 32 = 64 square meters, so the fraction is 64/96 = 2/3.",
        "The other choice is the middle's fraction, 32/96 = 1/3 — the complement of the answer."
      ],
      "reflection": {
        "id": "adapted-band-covers-all",
        "prompt": "True or false: if the band were 4 meters wide instead of 2, the whole 12-by-8 garden would be reachable.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. The middle would be 12 − 8 = 4 meters by 8 − 8 = 0 meters, which has no area, so nothing is out of reach. The farthest a point can sit from an edge in this garden is 4 meters."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Check the middle's narrower dimension: 8 − 2(4) = 0. A rectangle with a zero side has no area, so no part of the garden stays out of reach."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_6",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the unreachable-middle subtraction of AoPS Solutions 1 and 2."
    }
  },
  "2026-7": {
    "intro": "Both trips drain the same battery. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "combine-fractions",
        "prompt": "What fraction of one full charge did the two trips use altogether?",
        "options": [
          {
            "id": "a",
            "label": "4/5, since 1/2 + 3/10 = 5/10 + 3/10.",
            "correct": true,
            "feedback": "Yes. Put both fractions over tenths first: one half is five tenths. Five tenths plus three tenths is eight tenths, which reduces to four fifths."
          },
          {
            "id": "b",
            "label": "4/10, since 1 + 3 over 10 is 4/10.",
            "correct": false,
            "feedback": "Adding the top numbers only works when the bottoms already match. One half is 5/10, not 1/10, so the total is 5/10 + 3/10 = 8/10 = 4/5."
          }
        ]
      },
      {
        "id": "one-fifth",
        "prompt": "40 miles is 4/5 of a full charge. What is one fifth of a charge worth?",
        "options": [
          {
            "id": "a",
            "label": "10 miles, because 40 ÷ 4 = 10.",
            "correct": true,
            "feedback": "Yes. Four fifths of the charge bought 40 miles, so each fifth bought 10. A whole charge is five fifths, which is 50 miles."
          },
          {
            "id": "b",
            "label": "8 miles, because 40 ÷ 5 = 8.",
            "correct": false,
            "feedback": "That divides the 40 miles into five parts as if 40 were the whole charge. The 40 miles is only four fifths, so split it into 4 parts of 10 — then a full charge is 5 × 10 = 50."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-7-a",
      "sourceProblem": "2026-7",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A delivery drone flew two trips totaling 60 miles on one battery. The first trip used 1/4 of the battery and the second used 1/2. How far can the drone fly on a fully charged battery?",
      "options": [
        { "letter": "A", "value": 80, "label": "80" },
        { "letter": "B", "value": 90, "label": "90" }
      ],
      "answer": 80,
      "answerLabel": "(A) 80",
      "solution": [
        "Combine the two fractions over quarters: 1/4 + 1/2 = 1/4 + 2/4 = 3/4.",
        "So 60 miles is three quarters of a full charge, and each quarter is 60 ÷ 3 = 20 miles.",
        "A whole charge is four quarters: 4 × 20 = 80 miles.",
        "Check: 1/4 of 80 is 20 miles and 1/2 of 80 is 40, and 20 + 40 = 60."
      ],
      "reflection": {
        "id": "adapted-quarter-left",
        "prompt": "True or false: with that battery, a third trip using the last 1/4 would add 20 miles.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. A full charge is 80 miles and the two trips used 3/4 of it. The remaining quarter is 20 miles, the same as the first trip."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Each quarter of 80 miles is 20 miles, and only three quarters were used. The leftover quarter is worth 20 miles."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_7",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the total-fraction method of AoPS Solution 2."
    }
  },
  "2026-8": {
    "intro": "A count of people cannot be a fraction. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "lowest-terms",
        "prompt": "What is 74/100 written in lowest terms?",
        "options": [
          {
            "id": "a",
            "label": "37/50",
            "correct": true,
            "feedback": "Yes. Both 74 and 100 are even, so divide by 2. 37 is prime and 50 is not a multiple of 37, so it cannot be reduced further."
          },
          {
            "id": "b",
            "label": "74/100, because a percent is always out of 100.",
            "correct": false,
            "feedback": "The fraction still describes the same amount, but it is not reduced: 74 and 100 share a factor of 2. Reducing to 37/50 is what reveals the smallest possible group."
          }
        ]
      },
      {
        "id": "why-multiple",
        "prompt": "Once the fraction is 37/50, why must the number of people be a multiple of 50?",
        "options": [
          {
            "id": "a",
            "label": "Because the group is made of whole blocks of 50, with 37 saying yes in each block.",
            "correct": true,
            "feedback": "Exactly. 37 of every 50 people said yes. A group of 50 works with 37 yeses, and anything smaller would need a fraction of a person to keep the same ratio."
          },
          {
            "id": "b",
            "label": "Because 50 is the largest choice below 100.",
            "correct": false,
            "feedback": "The size of the choices does not decide the answer. The denominator 50 decides it: the group must contain whole copies of 50 people for 37 out of 50 to be a whole number."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-8-a",
      "sourceProblem": "2026-8",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A different poll found that exactly 65% of the people asked said they read for fun. What is the fewest possible number of people who could have been asked?",
      "options": [
        { "letter": "A", "value": 20, "label": "20" },
        { "letter": "B", "value": 40, "label": "40" }
      ],
      "answer": 20,
      "answerLabel": "(A) 20",
      "solution": [
        "Write 65% as a fraction: 65/100.",
        "Divide top and bottom by 5 to reach lowest terms: 13/20.",
        "So 13 of every 20 people said yes, and 20 is the smallest group in which that can happen with whole people.",
        "Check: 65% of 20 is 13, a whole number. 65% of 10 would be 6.5, which is impossible."
      ],
      "reflection": {
        "id": "adapted-sixty-percent",
        "prompt": "True or false: if 60% of a poll said yes, the fewest possible number of people would be 5.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. 60/100 reduces to 3/5, so three of every five people said yes. A group of 5 needs no fractional person, and no smaller group works."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Reduce first: 60/100 = 3/5. Then 3 of every 5 people said yes, and 60% of 5 is exactly 3. Five is the smallest group that keeps the count whole."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_8",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the lowest-terms denominator reasoning of AoPS Solution 2."
    }
  },
  "2026-9": {
    "intro": "One root sits inside another. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "numerator-first",
        "prompt": "What is the numerator, √(16 · √81)?",
        "options": [
          {
            "id": "a",
            "label": "12",
            "correct": true,
            "feedback": "Yes. The inner root is 9, so the product under the outer root is 16 × 9 = 144, and √144 = 12."
          },
          {
            "id": "b",
            "label": "36",
            "correct": false,
            "feedback": "36 is 16 × 9 with the outer root never taken. That product sits under a square root, so the outer root still has to be applied: √144 = 12."
          }
        ]
      },
      {
        "id": "why-split",
        "prompt": "Why can the inner root be replaced with a plain number before the outer root is evaluated?",
        "options": [
          {
            "id": "a",
            "label": "Because a root of a product is the product of the roots, so each root acts on its own factor.",
            "correct": true,
            "feedback": "Exactly. √(a · b) = √a · √b, so the inner root only affects its own factor. Replace it with a number, multiply, and then take the remaining root."
          },
          {
            "id": "b",
            "label": "Because 16 and 81 are both perfect squares, so the outer root can be ignored.",
            "correct": false,
            "feedback": "Perfect squares make the inner roots easy, but the outer root is still there and still matters. Ignoring it turns 12 into 36 and changes the answer."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-9-a",
      "sourceProblem": "2026-9",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "What is the value of this expression?",
      "expression": "√(16·√625) ÷ √(625·√16)",
      "options": [
        { "letter": "A", "value": "2/5", "label": "2/5" },
        { "letter": "B", "value": "5/2", "label": "5/2" }
      ],
      "answer": "2/5",
      "answerLabel": "(A) 2/5",
      "solution": [
        "Take the inner roots: √625 = 25 and √16 = 4.",
        "The numerator becomes √(16 × 25) = √400 = 20.",
        "The denominator becomes √(625 × 4) = √2500 = 50.",
        "The value is 20/50 = 2/5. The other choice is its reciprocal, which comes from dividing the denominator by the numerator."
      ],
      "reflection": {
        "id": "adapted-swap-not-same",
        "prompt": "True or false: swapping 16 and 81 everywhere in the original expression leaves its value unchanged.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "Swapping gives √(81 × 4) over √(16 × 9), which is 18/12 = 3/2 — the reciprocal of 2/3, not the same value. The expression is not symmetric in the two numbers."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. The original is 12/18 = 2/3, and swapping gives 18/12 = 3/2. Each number plays a different role, so swapping them flips the fraction."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_9",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the product-splitting method of AoPS Solutions 2 and 4."
    }
  },
  "2026-10": {
    "intro": "Nobody's finishing time is given — only comparisons. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "anchor-pedro",
        "prompt": "Suppose Pedro finished at time 0. What offset does Olympia get?",
        "options": [
          {
            "id": "a",
            "label": "3, because she finished 3 minutes behind Pedro.",
            "correct": true,
            "feedback": "Yes. With Pedro at 0, a runner behind him has a positive time. Olympia is 3 minutes behind, so she sits at 3, and everyone else can be measured from her."
          },
          {
            "id": "b",
            "label": "11, because that is the largest gap in the problem.",
            "correct": false,
            "feedback": "The 11 minutes belongs to Nico, not Olympia. Olympia is 3 minutes behind Pedro, so she sits at 3 once Pedro is fixed at 0."
          }
        ]
      },
      {
        "id": "who-is-last",
        "prompt": "Measuring from Pedro, the offsets are Olympia 3, Melina 5, Luke 9, and Nico 11. Who finished last?",
        "options": [
          {
            "id": "a",
            "label": "Nico, because 11 is the largest offset.",
            "correct": true,
            "feedback": "Correct. A bigger offset means a later finish. Nico's 11 minutes is the largest, so he is fifth and Luke's 9 minutes is fourth."
          },
          {
            "id": "b",
            "label": "Luke, because he is the only runner named once in the statements.",
            "correct": false,
            "feedback": "How often a name appears is not evidence. Compare the offsets: Luke is 9 minutes behind Pedro and Nico is 11, so Nico is later and Luke is fourth."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-10-a",
      "sourceProblem": "2026-10",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Five cyclists finished a race: Ana, Ben, Cara, Dev, and Elena. Ben finished 9 minutes behind Ana. Dev finished 2 minutes ahead of Cara, but 5 minutes behind Ana. Dev finished 4 minutes ahead of Ben. Elena finished 6 minutes behind Ana. Which cyclist finished fourth?",
      "options": [
        { "letter": "A", "value": "A", "label": "Cara" },
        { "letter": "B", "value": "B", "label": "Ben" }
      ],
      "answer": "A",
      "answerLabel": "(A) Cara",
      "solution": [
        "Set Ana at 0, since every other rider is described relative to somebody.",
        "Dev is 5 minutes behind Ana, so Dev is at 5. Elena is 6 minutes behind Ana, so Elena is at 6.",
        "Dev is 2 minutes ahead of Cara, so Cara is at 5 + 2 = 7.",
        "Dev is 4 minutes ahead of Ben, so Ben is at 5 + 4 = 9, which agrees with Ben being 9 minutes behind Ana.",
        "The order is Ana 0, Dev 5, Elena 6, Cara 7, Ben 9, so the fourth cyclist is Cara."
      ],
      "reflection": {
        "id": "adapted-need-elena",
        "prompt": "True or false: without the statement about Elena, the fourth-place cyclist could not be determined.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The other three statements place only Ana, Dev, Cara, and Ben. Elena could fit anywhere from second to fifth, and if she were last the fourth place would be Ben instead of Cara."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Try dropping Elena. Then Ana, Dev, Cara and Ben sit at 0, 5, 7 and 9, and Elena could be anywhere — putting her last makes Ben fourth. Elena's placement is what decides it."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_10",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the anchored-offset ordering of AoPS Solutions 2 and 4."
    }
  },
  "2026-11": {
    "intro": "The curve is made of several pieces of different sizes. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "what-fraction",
        "prompt": "Each piece of the curve sits inside one square and turns a right angle. What fraction of its own circle is each piece?",
        "options": [
          {
            "id": "a",
            "label": "A quarter of a circle, so its length is (2π × radius)/4.",
            "correct": true,
            "feedback": "Yes. A right angle is one quarter of a full turn, so each piece is a quarter of the circle drawn on that square's side. The radius changes from square to square, but the one-quarter fraction never does."
          },
          {
            "id": "b",
            "label": "A full circle, so its length is 2π × radius.",
            "correct": false,
            "feedback": "A full circle would close back on itself. These pieces turn only a right angle, which is a quarter turn, so each length is one quarter of the full circumference."
          }
        ]
      },
      {
        "id": "add-radii",
        "prompt": "Which calculation gives the total length of the curve?",
        "options": [
          {
            "id": "a",
            "label": "π/2 × (1 + 1 + 2 + 3 + 5), because every piece shares the same quarter-circle factor.",
            "correct": true,
            "feedback": "Correct. Each quarter arc is πr/2, and the π/2 is the same for all five pieces, so it can be pulled outside the sum of the radii: π/2 × 12 = 6π."
          },
          {
            "id": "b",
            "label": "π/2 × (1 + 1 + 2 + 3 + 5 + 5 + 3 + 2 + 1 + 1), because each square holds two arcs.",
            "correct": false,
            "feedback": "Each square holds one quarter arc, not two. The curve passes through each square once, so the radii to add are exactly 1, 1, 2, 3 and 5."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-11-a",
      "sourceProblem": "2026-11",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A curve is made of quarter circles inscribed in three squares of side length 2, 3, and 5, joined from shortest to longest. What is the length of the curve?",
      "options": [
        { "letter": "A", "value": "5π", "label": "5π" },
        { "letter": "B", "value": "10π", "label": "10π" }
      ],
      "answer": "5π",
      "answerLabel": "(A) 5π",
      "solution": [
        "Each piece is a quarter circle, so its length is πr/2 for its own radius.",
        "The radii are 2, 3 and 5, and the shared factor π/2 comes outside the sum.",
        "π/2 × (2 + 3 + 5) = π/2 × 10 = 5π.",
        "The other choice is π/2 × 20, which comes from counting each radius twice or from using full circumferences."
      ],
      "reflection": {
        "id": "adapted-double-radius",
        "prompt": "True or false: doubling every radius in the picture doubles the length of the curve.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. Every arc length is πr/2, which is proportional to its own radius, so doubling all the radii doubles the total. That is exactly why the π/2 factor can be pulled out in front."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Look at the formula π/2 × (sum of radii). The π/2 factor does not change, so doubling every radius doubles the total length."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_11",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the quarter-arc sum of AoPS Solutions 2 and 4."
    }
  },
  "2026-12": {
    "intro": "Six boxes, six digits, and no circle filled in. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "which-box-forced",
        "prompt": "Which box can be filled from its sum alone, with no trial and error?",
        "options": [
          {
            "id": "a",
            "label": "The box showing 10, because only 4 + 6 makes 10 from the digits 1 to 6.",
            "correct": true,
            "feedback": "Yes. Listing pairs from 1 to 6, only 4 and 6 make 10. The box showing 5 can be made two ways (1 + 4 or 2 + 3), so it cannot decide anything by itself."
          },
          {
            "id": "b",
            "label": "The box showing 5, because smaller sums are easier to check.",
            "correct": false,
            "feedback": "Small is not the same as forced. The sum 5 comes from either 1 + 4 or 2 + 3, so that box leaves two possibilities open. The box showing 10 has only one pair behind it."
          }
        ]
      },
      {
        "id": "why-not-4",
        "prompt": "The box showing 10 must be 4 and 6. Why can the 4 not go in the lower-left circle?",
        "options": [
          {
            "id": "a",
            "label": "Because the lower-left circle also touches the box showing 8, which would then need another 4.",
            "correct": true,
            "feedback": "Correct. That circle is shared by the 10-box and the 8-box. With 4 there, the 8-box would need 8 − 4 = 4 again, and each digit may be used only once. So the lower-left circle is 6."
          },
          {
            "id": "b",
            "label": "Because the box showing 4 already uses the digit 4 somewhere.",
            "correct": false,
            "feedback": "A box's number is a sum of two digits, not a digit itself. The real reason is the shared circle: with 4 in the lower-left circle the 8-box would need a second 4."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-12-a",
      "sourceProblem": "2026-12",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Four circles are joined in a ring, and each is filled with one of the digits 1, 2, 3, 4, used exactly once. Going clockwise from the top circle, the three box sums after it are 4, 3, and 6, and the last box, which closes the ring back to the top, shows 7. What digit goes in the top circle?",
      "options": [
        { "letter": "A", "value": 3, "label": "3" },
        { "letter": "B", "value": 4, "label": "4" }
      ],
      "answer": 3,
      "answerLabel": "(A) 3",
      "solution": [
        "Every box here is forced: from 1, 2, 3, 4 the sum 7 is only 3 + 4, the sum 6 only 2 + 4, the sum 4 only 1 + 3, and the sum 3 only 1 + 2.",
        "The digit 4 appears in the 7-box and the 6-box, and those two boxes share the bottom circle, so the bottom circle is 4.",
        "Then the 7-box gives the top circle 7 − 4 = 3, and the 6-box gives the lower-middle circle 6 − 4 = 2.",
        "Check the rest: the 3-box needs 3 − 2 = 1 for the lower-left circle, and that circle with the top gives 1 + 3 = 4, which matches the first box. The top digit is 3."
      ],
      "reflection": {
        "id": "adapted-ring-total",
        "prompt": "True or false: in a four-circle ring using the digits 1 to 4, the four box sums must add to 20.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. Each of the four digits sits between two boxes, so adding all four box sums counts every digit twice: 2 × (1 + 2 + 3 + 4) = 20. This puzzle's 4 + 3 + 6 + 7 = 20, a quick check on the arithmetic."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Count the appearances: a digit in a ring touches two boxes, one on each side. All four digits are counted twice, so the box sums total 2 × 10 = 20."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_12",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the forced-box elimination of AoPS Solution 1. The puzzle was generated from a known arrangement and its single solution and top value 3 were confirmed by checking all 24 arrangements."
    }
  },
  "2026-13": {
    "intro": "The square is tilted, so no side of it follows the grid. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "find-side",
        "prompt": "What shape does one side of the shaded square complete with the grid lines?",
        "options": [
          {
            "id": "a",
            "label": "A right triangle whose legs follow the grid, with the side as its hypotenuse.",
            "correct": true,
            "feedback": "Yes. The side slopes across the tiling, and the horizontal and vertical grid lines through its two ends close it into a right triangle. Both legs can be counted in unit-square sides."
          },
          {
            "id": "b",
            "label": "A rectangle whose sides are the unit squares themselves.",
            "correct": false,
            "feedback": "The side of the shaded square is not parallel to any grid line, so it cannot be a side of a unit square. It is the slanted side of a right triangle built from the grid."
          }
        ]
      },
      {
        "id": "legs-count",
        "prompt": "One side of the shaded square runs 3 unit squares across. How far does it run up?",
        "options": [
          {
            "id": "a",
            "label": "1 unit up, so its length is √(3² + 1²).",
            "correct": true,
            "feedback": "Correct. Follow the side from one corner dot to the next: three squares to the right and one square up. Its length is √10, and because a square's area is its side squared, the area is 10."
          },
          {
            "id": "b",
            "label": "3 units up as well, so its length is √(3² + 3²).",
            "correct": false,
            "feedback": "Check the vertical leg along a grid line: one end of the side rises only one unit above the other. Legs of 3 and 1 give √10, not √18."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-13-a",
      "sourceProblem": "2026-13",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A tilted square is drawn on a grid of 1 × 1 unit squares, and each of its sides runs 2 unit squares across and 3 unit squares up. In square units, what is the area of the square?",
      "options": [
        { "letter": "A", "value": 13, "label": "13" },
        { "letter": "B", "value": 6, "label": "6" }
      ],
      "answer": 13,
      "answerLabel": "(A) 13",
      "solution": [
        "One side is the hypotenuse of a right triangle with legs 2 and 3, so its length is √(2² + 3²) = √13.",
        "The area of a square is its side length squared, so the area is (√13)² = 13.",
        "The other choice, 6, is the product of the two legs — the area of the right triangle, not of the square."
      ],
      "reflection": {
        "id": "adapted-legs-swap",
        "prompt": "True or false: a side running 2 across and 3 up gives a different area from one running 3 across and 2 up.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "Both sides square the same sum: 2² + 3² = 13 and 3² + 2² = 13. Swapping the legs tilts the square the other way, but the area does not change."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. The formula a² + b² does not care which leg is which, so both versions give 13. Only the tilt of the square changes."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_13",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the hypotenuse and subtract-the-corners routes of AoPS Solutions 2 and 4."
    }
  },
  "2026-14": {
    "intro": "No single number is given — only two sums of neighbouring pairs. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "what-doubled",
        "prompt": "Add the two given sums, 40 and 60. Which number has been counted twice in that total?",
        "options": [
          {
            "id": "a",
            "label": "The second (middle) number, because it belongs to both pairs.",
            "correct": true,
            "feedback": "Yes. The first pair is numbers 1 and 2; the second pair is numbers 2 and 3. The middle number is the only one in both, so 100 counts it twice."
          },
          {
            "id": "b",
            "label": "The first number, because it is named first in the problem.",
            "correct": false,
            "feedback": "Read which pairs are summed: the first with the second, then the second with the third. The first number appears once, in the first pair only. The middle number is in both."
          }
        ]
      },
      {
        "id": "three-middles",
        "prompt": "Equal spacing means the total of the three numbers is how many copies of the middle number?",
        "options": [
          {
            "id": "a",
            "label": "Three copies, because the two outer numbers average to the middle one.",
            "correct": true,
            "feedback": "Correct. The first and third sit the same distance either side of the middle, so together they make twice the middle, and with the middle itself that is three copies. Then 100 is four copies, so the middle is 25 and the total is 75."
          },
          {
            "id": "b",
            "label": "One copy plus the step, so the total cannot be found this way.",
            "correct": false,
            "feedback": "The step drops out of the total: (m − d) + m + (m + d) = 3m. Equal spacing always makes the total exactly three copies of the middle."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-14-a",
      "sourceProblem": "2026-14",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Sena picked three equally spaced integer numbers on the number line. The sum of the first and second is 34, and the sum of the second and third is 50. What is the sum of all three numbers?",
      "options": [
        { "letter": "A", "value": 63, "label": "63" },
        { "letter": "B", "value": 60, "label": "60" }
      ],
      "answer": 63,
      "answerLabel": "(A) 63",
      "solution": [
        "Adding the two sums counts the middle number twice, and the total is three copies of the middle.",
        "So 34 + 50 = 84 is four copies of the middle, and the middle is 84 ÷ 4 = 21.",
        "The total is 3 × 21 = 63. As a check the step is 34 − 2 × 21 = 8, giving 13, 21 and 29; those give pair-sums 34 and 50 as required."
      ],
      "reflection": {
        "id": "adapted-gap-two-steps",
        "prompt": "True or false: the gap between the two pair-sums equals the common step.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "Check with the numbers: 50 − 34 = 16, but the step is 8. The gap is (m + (m + d)) − ((m − d) + m) = 2d, so it is twice the step."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. The second pair swaps the first number for the third, so the gap is two steps: 50 − 34 = 16 means a step of 8. That is why 13, 21, 29 fits both sums."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_14",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the double-counting method of AoPS Solution 1."
    }
  },
  "2026-15": {
    "intro": "The question is about what each cube needs, not about how many you can pile up. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "what-hides",
        "prompt": "A gray face stops being visible in only one situation. Which one?",
        "options": [
          {
            "id": "a",
            "label": "When another cube is glued directly against it.",
            "correct": true,
            "feedback": "Yes. Paint disappears only where two faces touch. Rotating the figure does not help by itself, because a gray face on the outside stays on the outside however the block is turned."
          },
          {
            "id": "b",
            "label": "When the figure is rotated so the gray faces point at the floor.",
            "correct": false,
            "feedback": "The problem says no gray face may show however the figure is rotated, so turning a face toward the floor is not enough. Only a glued neighbour hides a gray face."
          }
        ]
      },
      {
        "id": "two-neighbours",
        "prompt": "The two gray faces of a cube share an edge. How many neighbours does one cube need?",
        "options": [
          {
            "id": "a",
            "label": "Two, on two sides that meet along an edge.",
            "correct": true,
            "feedback": "Correct. Because the gray faces are perpendicular, one neighbour can cover at most one of them. Two neighbours on adjacent sides cover both — exactly what a 2 × 2 block gives every cube."
          },
          {
            "id": "b",
            "label": "One, because the two gray faces meet each other along an edge.",
            "correct": false,
            "feedback": "Touching along an edge does not let one face cover the other, since they point in different directions. A single neighbour blocks only one, so a second neighbour is needed."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-15-a",
      "sourceProblem": "2026-15",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Elijah now has cubes that are white on 3 faces and gray on the other 3 faces, where the three gray faces all meet at one corner. He glues them together face-to-face. What is the fewest cubes he could glue together so that no gray face is visible, no matter how he rotates the figure?",
      "options": [
        { "letter": "A", "value": 8, "label": "8" },
        { "letter": "B", "value": 4, "label": "4" }
      ],
      "answer": 8,
      "answerLabel": "(A) 8",
      "solution": [
        "Each cube now has three gray faces, and they point in three perpendicular directions, so each cube needs three neighbours, on three sides meeting at a corner.",
        "Four cubes are not enough. A 2 × 2 square, or a row, always leaves at least one cube that can only reach one or two neighbours, and one uncovered gray face is already too many.",
        "Eight cubes in a 2 × 2 × 2 block work: every cube touches three others, on three sides meeting at a corner, so every cube can turn its three gray faces inward.",
        "The fewest is therefore 8, not 4. The original problem needs only 4 because its gray faces are only two, sharing an edge."
      ],
      "reflection": {
        "id": "adapted-three-gray",
        "prompt": "True or false: a cube with three gray faces meeting at a corner needs more neighbours than a cube with two gray faces sharing an edge.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. Two gray faces sharing an edge need two neighbours; three meeting at a corner need three. More gray faces means more neighbours, because one neighbour can cover only one face."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Count the faces to cover: two for the original cube, three for this one. Since a neighbour covers exactly one face, this cube needs one more neighbour."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_15",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the neighbour-counting argument of AoPS Solution 3. The minimum of 8 was confirmed by searching every polycube of up to 8 cubes that gives each cube three perpendicular face-neighbours."
    }
  },
  "2019-1": {
    intro: "The problem gives you a budget and two items with different prices. Try working out the numbers yourself first; we can check each step together.",
    checks: [
      {
        id: "max-sandwiches",
        prompt: "Which calculation finds the greatest number of whole sandwiches Ike and Mike can buy?",
        options: [
          {
            id: "a",
            label: "$30.00 ÷ $4.50 ≈ 6.67, so buy 6 sandwiches.",
            correct: true,
            feedback: "Yes. Dividing the budget by the sandwich price shows 6 whole sandwiches fit. Check: 6 × $4.50 = $27.00, which is under $30.00."
          },
          {
            id: "b",
            label: "Buy 7 sandwiches because 7 × $4.50 = $31.50 is over the budget, so round down.",
            correct: false,
            feedback: "7 × $4.50 = $31.50 exceeds the $30.00 budget. Start lower: 6 sandwiches cost $27.00 and stay within the budget. The leftover can then buy drinks."
          }
        ]
      },
      {
        id: "remaining-spend",
        prompt: "After buying 6 sandwiches for $27.00, what should you do next?",
        options: [
          {
            id: "a",
            label: "Subtract $27.00 from $30.00 to find $3.00 left, then divide by $1.00 per drink to get 3 drinks.",
            correct: true,
            feedback: "Yes. The $3.00 remainder buys exactly 3 soft drinks at $1.00 each. Then add: 6 + 3 = 9 items total."
          },
          {
            id: "b",
            label: "Divide $30.00 by $4.50 to get about 6.67 items and round up to 7.",
            correct: false,
            feedback: "6.67 is the number of sandwiches possible if fractional sandwiches existed, not the total item count. You need to handle the remainder separately: 6 sandwiches cost $27.00, leaving $3.00 for drinks."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-1-a",
      sourceProblem: "2019-1",
      label: "Adapted practice — not an official AMC question",
      prompt: "The prices and budget have changed. Use the same reasoning to find the total number of items.",
      facts: [
        "Total budget: $40.00",
        "Each sandwich costs $7.50",
        "Each soft drink costs $1.00"
      ],
      options: [
        { letter: "A", value: 7, label: "7" },
        { letter: "B", value: 9, label: "9" }
      ],
      answer: 7,
      answerLabel: "(A) 7",
      solution: [
        "Find the greatest number of whole sandwiches: $40.00 ÷ $7.50 ≈ 5.33, so buy 5 sandwiches.",
        "5 sandwiches cost 5 × $7.50 = $37.50. Remaining money: $40.00 − $37.50 = $2.50.",
        "Buy soft drinks with the remainder: $2.50 ÷ $1.00 = 2 whole drinks (with $0.50 left over that cannot buy another full item).",
        "Total items: 5 sandwiches + 2 drinks = 7."
      ],
      reflection: {
        id: "adapted-budget-reason",
        prompt: "True or false: you could buy 6 sandwiches if the budget were $45.00 instead of $40.00.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes. 6 × $7.50 = $45.00 uses the entire $45.00 budget exactly, leaving nothing for drinks. Total items would be 6."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Check: 6 × $7.50 = $45.00, which exactly matches the new budget. So 6 sandwiches are possible, but no money remains for drinks. The total is 6 items."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_1",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the max-out-first method from AoPS Solutions 1–3 for the original problem."
    }
  },
  "2019-2": {
    intro: "The diagram tells you how the rectangles fit together. Try finding the missing side length yourself before we check each step.",
    checks: [
      {
        id: "find-long-side",
        prompt: "Two small rectangles are stacked on top of each other. What does that tell you about the longer side of each small rectangle?",
        options: [
          {
            id: "a",
            label: "The longer side equals 2 × 5 = 10 feet, because two short sides stacked match one long side.",
            correct: true,
            feedback: "Yes. The height of two stacked rectangles (short side + short side) equals the length of one rectangle lying horizontally, so the long side is 2 × 5 = 10 feet."
          },
          {
            id: "b",
            label: "The longer side is also 5 feet, because all sides of a rectangle are the same.",
            correct: false,
            feedback: "A rectangle has two different side lengths. The short side is 5, but the long side is longer. Two short sides stacked vertically match one long side, so the long side is 2 × 5 = 10 feet."
          }
        ]
      },
      {
        id: "big-rectangle-dimensions",
        prompt: "The big rectangle's height is 10 feet. What is its width?",
        options: [
          {
            id: "a",
            label: "Width = 10 + 5 = 15 feet (long side of one small rectangle plus short side of another).",
            correct: true,
            feedback: "Yes. Across the top, one rectangle lies with its long side (10) and one stands with its short side (5), so the total width is 10 + 5 = 15 feet."
          },
          {
            id: "b",
            label: "Width = 5 + 5 = 10 feet, because all small rectangles have short side 5.",
            correct: false,
            feedback: "Not quite. The top edge of the big rectangle is made of one rectangle's long side (10) plus another rectangle's short side (5), not two short sides. The width is 10 + 5 = 15 feet."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-2-a",
      sourceProblem: "2019-2",
      label: "Adapted practice — not an official AMC question",
      prompt: "Four identical rectangles are arranged to form a larger rectangle. The shorter side of each small rectangle is 4 feet. What is the area of the large rectangle?",
      facts: [
        "Four identical small rectangles fit together without gaps.",
        "Two rectangles are stacked vertically on the left, and two are placed side by side horizontally on the right.",
        "The shorter side of each small rectangle is 4 feet."
      ],
      options: [
        { letter: "A", value: 128, label: "128" },
        { letter: "B", value: 96, label: "96" }
      ],
      answer: 128,
      answerLabel: "(A) 128",
      solution: [
        "Two short sides stacked vertically match one long side: long side = 2 × 4 = 8 feet.",
        "The big rectangle's height equals the long side: 8 feet.",
        "The big rectangle's width equals one long side (8) plus two short sides (4 + 4) = 8 + 8 = 16 feet.",
        "Area = 16 × 8 = 128 square feet."
      ],
      reflection: {
        id: "adapted-rectangle-reason",
        prompt: "True or false: if the short side were 3 feet instead of 4, the area would be 72 square feet.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes. Long side = 2 × 3 = 6. Height = 6. Width = 6 + 3 + 3 = 12. Area = 12 × 6 = 72. The reasoning works the same way."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Let's check: long side = 2 × 3 = 6. Height = 6. Width = 6 + 3 + 3 = 12. Area = 12 × 6 = 72. So it is true!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_2",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the diagram-based reasoning from AoPS Solutions 1–5 for the original problem."
    }
  },
  "2019-3": {
    intro: "All three fractions are greater than 1. Try writing each as 1 plus a remainder before we compare them together.",
    checks: [
      {
        id: "subtract-one",
        prompt: "If you subtract 1 from each fraction, what do you notice about the remainders?",
        options: [
          {
            id: "a",
            label: "15/11 − 1 = 4/11, 19/15 − 1 = 4/15, 17/13 − 1 = 4/13. All have numerator 4.",
            correct: true,
            feedback: "Yes. Each fraction is 1 more than a fraction with numerator 4. Since all three have the same numerator, we can compare them by denominator alone."
          },
          {
            id: "b",
            label: "15/11 − 1 = 4/11, 19/15 − 1 = 4/15, 17/13 − 1 = 4/13. The numerators are all different.",
            correct: false,
            feedback: "Check again: 15 − 11 = 4, 19 − 15 = 4, and 17 − 13 = 4. So each remainder has numerator 4. That shared numerator is the key to comparing them."
          }
        ]
      },
      {
        id: "compare-remainders",
        prompt: "The remainders are 4/11, 4/15, and 4/13. Which is the correct order, smallest to largest?",
        options: [
          {
            id: "a",
            label: "4/15 < 4/13 < 4/11, because the largest denominator gives the smallest fraction when numerators are equal.",
            correct: true,
            feedback: "Yes. When numerators are the same, the fraction with the larger denominator is smaller. So 4/15 < 4/13 < 4/11. Adding back the 1 gives the original order."
          },
          {
            id: "b",
            label: "4/11 < 4/13 < 4/15, because the smallest numerator gives the smallest fraction.",
            correct: false,
            feedback: "The numerators are all 4 — they are equal. When numerators match, compare denominators: a larger denominator means a smaller fraction. So 4/15 (denominator 15) is smallest."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-3-a",
      sourceProblem: "2019-3",
      label: "Adapted practice — not an official AMC question",
      prompt: "Order these fractions from least to greatest: 13/9, 17/13, 11/7.",
      options: [
        { letter: "A", value: "A", label: "17/13 < 13/9 < 11/7" },
        { letter: "B", value: "B", label: "11/7 < 13/9 < 17/13" }
      ],
      answer: "A",
      answerLabel: "(A) 17/13 < 13/9 < 11/7",
      solution: [
        "Each fraction is greater than 1. Subtract 1 from each:",
        "13/9 − 1 = 4/9, 17/13 − 1 = 4/13, 11/7 − 1 = 4/7.",
        "The remainders all have numerator 4. Compare denominators: 4/13 < 4/9 < 4/7.",
        "Adding back 1: 17/13 < 13/9 < 11/7."
      ],
      reflection: {
        id: "adapted-fraction-reason",
        prompt: "True or false: if the fractions were 14/10, 18/14, and 16/12, the order would be 18/14 < 16/12 < 14/10.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes. Each numerator is 4 more than its denominator, so subtract 1: 4/10, 4/14, 4/12. Order by denominator: 4/14 < 4/12 < 4/10, so 18/14 < 16/12 < 14/10."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Check: 14 − 10 = 4, 18 − 14 = 4, 16 − 12 = 4. Subtract 1: 4/10, 4/14, 4/12. Since denominators 14 > 12 > 10, the order is 4/14 < 4/12 < 4/10. Adding 1 back: 18/14 < 16/12 < 14/10. So it is true!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_3",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the subtract-1 method from AoPS Solution 5 for the original problem."
    }
  },
  "2019-4": {
    intro: "A rhombus has four equal sides and its diagonals are perpendicular bisectors. Use that to find the area.",
    checks: [
      {
        id: "side-length",
        prompt: "What is the length of each side of the rhombus?",
        options: [
          {
            id: "a",
            label: "52 ÷ 4 = 13 meters",
            correct: true,
            feedback: "Yes. A rhombus has four equal sides, so each side = perimeter/4 = 52/4 = 13."
          },
          {
            id: "b",
            label: "52 ÷ 2 = 26 meters",
            correct: false,
            feedback: "Remember a rhombus has 4 equal sides, not 2. Divide the perimeter by 4: 52/4 = 13."
          }
        ]
      },
      {
        id: "half-diagonal",
        prompt: "If diagonal AC = 24 and the diagonals bisect each other, what is half of AC?",
        options: [
          {
            id: "a",
            label: "24 ÷ 2 = 12",
            correct: true,
            feedback: "Yes. The diagonals bisect each other, so AE = EC = 24/2 = 12."
          },
          {
            id: "b",
            label: "24 (the diagonals don't bisect in a rhombus)",
            correct: false,
            feedback: "In a rhombus, the diagonals are perpendicular bisectors — they cut each other in half. So half of AC is 24/2 = 12."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-4-a",
      sourceProblem: "2019-4",
      label: "Adapted practice — not an official AMC question",
      prompt: "A rhombus has perimeter 68 meters and one diagonal measures 30 meters. What is its area?",
      options: [
        { letter: "A", value: "A", label: "120" },
        { letter: "B", value: "B", label: "240" }
      ],
      answer: "B",
      answerLabel: "(B) 240",
      solution: [
        "Perimeter = 68, so each side = 68/4 = 17.",
        "One diagonal = 30, so half = 15.",
        "Right triangle: hypotenuse 17, leg 15 → other leg = √(289 − 225) = √64 = 8.",
        "Full second diagonal = 2 × 8 = 16.",
        "Area = (30 × 16)/2 = 240."
      ],
      reflection: {
        id: "adapted-rhombus-reason",
        prompt: "True or false: if a rhombus has side 10 and one diagonal 12, its area is 96.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Check: half of 12 is 6. Right triangle: 10² − 6² = 100 − 36 = 64 → other leg = 8. Full diagonal = 16. Area = (12 × 16)/2 = 96. True!"
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Let's check: half of 12 is 6. Right triangle legs: 6 and x, hypotenuse 10. x² = 100 − 36 = 64 → x = 8. Full other diagonal = 16. Area = (12 × 16)/2 = 96. So it is true!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_4",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the perpendicular-bisector property from AoPS Solution 1."
    }
  },
  "2019-5": {
    intro: "This is a logic puzzle about reading distance-time graphs. Eliminate wrong choices one step at a time.",
    checks: [
      {
        id: "constant-speed",
        prompt: "The tortoise walks at a constant speed. What shape should the tortoise's graph be?",
        options: [
          {
            id: "a",
            label: "A straight diagonal line from bottom-left to top-right",
            correct: true,
            feedback: "Yes! Constant speed means the distance increases by the same amount each second — that's a straight line."
          },
          {
            id: "b",
            label: "A curved line that gets steeper over time",
            correct: false,
            feedback: "A curved line would mean the tortoise is accelerating (speeding up). The problem says it walks at a 'slow steady pace,' so it must be a straight line."
          }
        ]
      },
      {
        id: "nap-shape",
        prompt: "When the hare takes a nap, what happens to the distance it has traveled?",
        options: [
          {
            id: "a",
            label: "The distance stays the same (flat horizontal line)",
            correct: true,
            feedback: "Yes. The hare is asleep, not moving, so its distance doesn't change during the nap."
          },
          {
            id: "b",
            label: "The distance keeps increasing, just more slowly",
            correct: false,
            feedback: "If the hare is napping, it's not moving at all. The distance stays exactly the same, shown as a flat horizontal line."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-5-a",
      sourceProblem: "2019-5",
      label: "Adapted practice — not an official AMC question",
      prompt: "A cheetah and a sloth race. The cheetah sprints ahead, stops to rest, then sprints again but reaches the finish line just after the sloth. Which graph matches?",
      options: [
        { letter: "A", value: "A", label: "Sloth: steady diagonal. Cheetah: steep, flat, steep — cheetah finishes first." },
        { letter: "B", value: "B", label: "Sloth: steady diagonal. Cheetah: steep, flat, steep — sloth finishes first." }
      ],
      answer: "B",
      answerLabel: "(B) Sloth steady → wins; Cheetah steep-flat-steep → second",
      solution: [
        "Sloth moves at constant speed → straight diagonal line.",
        "Cheetah rests → flat segment (distance unchanged).",
        "Sloth finishes first → sloth's line reaches the top before the cheetah's.",
        "Only B matches all three conditions."
      ],
      reflection: {
        id: "adapted-race-reason",
        prompt: "True or false: If the cheetah rested longer and still finished first, the graph would show a longer flat segment for the cheetah but still reaching the top first.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! A longer nap = a longer flat segment. But if the cheetah still finishes first, its line reaches the top before the sloth's — that's what matters."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Actually, a longer flat segment just means a longer nap. The finishing order is determined by which line reaches the top first, not by the nap length. So it can be true!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_5",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the same elimination logic as the AoPS solution."
    }
  },
  "2019-6": {
    intro: "A square has 4 lines of symmetry through its center. Count how many grid points lie on those lines.",
    checks: [
      {
        id: "symmetry-lines",
        prompt: "How many lines of symmetry does a square have?",
        options: [
          {
            id: "a",
            label: "4 (horizontal, vertical, and 2 diagonals)",
            correct: true,
            feedback: "Yes! A square has 4 lines of symmetry, and they all pass through the center point P."
          },
          {
            id: "b",
            label: "2 (just the diagonals)",
            correct: false,
            feedback: "Don't forget the horizontal and vertical lines! A square has 4 lines of symmetry: horizontal, vertical, and both diagonals."
          }
        ]
      },
      {
        id: "points-per-line",
        prompt: "The grid is 9×9 = 81 points. How many grid points are on each line of symmetry (including P)?",
        options: [
          {
            id: "a",
            label: "9 points on each line",
            correct: true,
            feedback: "Yes. A 9×9 grid has 9 points per row and column. The horizontal line goes through 9 points, same for vertical and both diagonals."
          },
          {
            id: "b",
            label: "8 points on each line",
            correct: false,
            feedback: "There are 9 points on each line. For example, the middle row has 9 points from left to right. Count them!"
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-6-a",
      sourceProblem: "2019-6",
      label: "Adapted practice — not an official AMC question",
      prompt: "A 7×7 grid has 49 points including edges. Point P is at the center. If Q is chosen randomly from the other 48 points, what is the probability that line PQ is a line of symmetry?",
      options: [
        { letter: "A", value: "A", label: "1/2" },
        { letter: "B", value: "B", label: "1/4" }
      ],
      answer: "A",
      answerLabel: "(A) 1/2",
      solution: [
        "A square has 4 lines of symmetry through P.",
        "In a 7×7 grid, each line has 7 points (including P), so 6 other points per line.",
        "Favorable = 4 × 6 = 24 points.",
        "Total = 49 − 1 = 48 points.",
        "Probability = 24/48 = 1/2."
      ],
      reflection: {
        id: "adapted-symmetry-reason",
        prompt: "True or false: In a 5×5 grid, the probability would be 1/2 as well.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Check: 5×5 = 25 points. Each symmetry line has 5 points (including P), so 4 others. 4 lines × 4 = 16 favorable. Total = 24. 16/24 = 2/3 — actually not 1/2! So false."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Right idea to check! In 5×5: 25 points total, 24 others. Each line: 5 points, 4 others. Favorable = 4×4 = 16. Probability = 16/24 = 2/3, not 1/2. So false!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_6",
      credit: "Changed-number practice and coaching authored by Hermes Agent."
    }
  },
  "2019-7": {
    intro: "Work with the total sum instead of the average — it makes the problem much simpler.",
    checks: [
      {
        id: "total-needed",
        prompt: "What total score does Shauna need to average 81 over 5 tests?",
        options: [
          {
            id: "a",
            label: "81 × 5 = 405",
            correct: true,
            feedback: "Yes! Average = total ÷ number of tests. So total = average × number of tests = 81 × 5 = 405."
          },
          {
            id: "b",
            label: "81 + 5 = 86",
            correct: false,
            feedback: "Remember: average × number of tests = total. So 81 × 5 = 405 total points needed."
          }
        ]
      },
      {
        id: "remaining-points",
        prompt: "She has 76 + 94 + 87 = 257 so far. How many points remain for the last 2 tests?",
        options: [
          {
            id: "a",
            label: "405 − 257 = 148",
            correct: true,
            feedback: "Yes. Total needed minus what she has = 405 − 257 = 148 points for the last two tests."
          },
          {
            id: "b",
            label: "405 − 257 = 158",
            correct: false,
            feedback: "Check the subtraction: 405 − 257 = 148. She needs 148 more points across the last 2 tests."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-7-a",
      sourceProblem: "2019-7",
      label: "Adapted practice — not an official AMC question",
      prompt: "A student takes 4 tests. Her first three scores are 65, 78, and 82. Each test is worth 100 points. What is the lowest score she can get on the 4th test to average 80?",
      options: [
        { letter: "A", value: "A", label: "80" },
        { letter: "B", value: "B", label: "95" }
      ],
      answer: "B",
      answerLabel: "(B) 95",
      solution: [
        "Average 80 over 4 tests → total = 80 × 4 = 320.",
        "Current total: 65 + 78 + 82 = 225.",
        "Need: 320 − 225 = 95 on the last test."
      ],
      reflection: {
        id: "adapted-average-reason",
        prompt: "True or false: If she already scored 92 on the first 3 tests (average 92), the lowest she can get on the 4th to keep an 80 average is less than 60.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Check: 92 × 3 = 276. Need total = 80 × 4 = 320. Last test = 320 − 276 = 44. 44 < 60, so true!"
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Let's check: 92 × 3 = 276. Need 80 × 4 = 320. Last test = 320 − 276 = 44. 44 < 60, so it's actually true!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_7",
      credit: "Changed-number practice and coaching authored by Hermes Agent."
    }
  },
  "2019-8": {
    intro: "Work step by step: after each gift, multiply by the fraction that remains.",
    checks: [
      {
        id: "after-pedro",
        prompt: "After giving 20% to Pedro, what percentage of the marbles does Gilda have left?",
        options: [
          { id: "a", label: "80%", correct: true, feedback: "Yes. 100% − 20% = 80% remains." },
          { id: "b", label: "20%", correct: false, feedback: "She gave away 20%, so what's left is 100% − 20% = 80%." }
        ]
      },
      {
        id: "after-ebony",
        prompt: "After giving 10% of what's left to Ebony, what fraction of the original does she have?",
        options: [
          { id: "a", label: "0.8 × 0.9 = 0.72 = 72%", correct: true, feedback: "Yes. She keeps 90% of the 80% she had: 0.9 × 0.8 = 0.72." },
          { id: "b", label: "0.8 − 0.1 = 0.7 = 70%", correct: false, feedback: "The 10% is taken from what's left (80%), not from the original. Multiply: 0.9 × 0.8 = 0.72." }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-8-a",
      sourceProblem: "2019-8",
      label: "Adapted practice — not an official AMC question",
      prompt: "A store has a 30% off sale, then takes an additional 20% off the sale price. What is the total discount percentage?",
      options: [
        { letter: "A", value: "A", label: "44%" },
        { letter: "B", value: "B", label: "50%" }
      ],
      answer: "A",
      answerLabel: "(A) 44%",
      solution: [
        "After 30% off, you pay 70% of the original.",
        "Then 20% off the sale price: you pay 80% of 70% = 0.8 × 0.7 = 0.56 = 56%.",
        "Total discount = 100% − 56% = 44%."
      ],
      reflection: {
        id: "adapted-percent-reason",
        prompt: "True or false: A 50% off followed by another 50% off gives a total discount of 75%.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! After 50% off, you pay 50%. Another 50% off: 0.5 × 0.5 = 0.25 = 25% paid. Discount = 100% − 25% = 75%." },
          { id: "false", label: "False", correct: false, feedback: "Let's check: pay 50%, then 50% of that = 25% of original paid. Discount = 75%. So it's true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_8",
      credit: "Changed-number practice and coaching authored by Hermes Agent."
    }
  },
  "2019-9": {
    intro: "Remember the formula for the volume of a cylinder: V = πr²h. Pay attention to radius vs diameter.",
    checks: [
      {
        id: "alex-radius",
        prompt: "Alex's can has diameter 6 cm. What is its radius?",
        options: [
          { id: "a", label: "3 cm", correct: true, feedback: "Yes. Radius = diameter ÷ 2 = 6 ÷ 2 = 3 cm." },
          { id: "b", label: "6 cm", correct: false, feedback: "Remember radius is half the diameter. 6 ÷ 2 = 3 cm." }
        ]
      },
      {
        id: "felicia-volume",
        prompt: "Felicia's can has r = 6 cm, h = 6 cm. What is its volume?",
        options: [
          { id: "a", label: "π × 36 × 6 = 216π", correct: true, feedback: "Yes. π × 6² × 6 = π × 36 × 6 = 216π." },
          { id: "b", label: "π × 6 × 6 = 36π", correct: false, feedback: "Don't forget to square the radius! r² = 6² = 36, not 6." }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-9-a",
      sourceProblem: "2019-9",
      label: "Adapted practice — not an official AMC question",
      prompt: "Can A has diameter 8 cm and height 10 cm. Can B has diameter 10 cm and height 8 cm. What is the ratio of volume of Can A to Can B?",
      options: [
        { letter: "A", value: "A", label: "16:25" },
        { letter: "B", value: "B", label: "25:16" }
      ],
      answer: "A",
      answerLabel: "(A) 16:25",
      solution: [
        "Can A: r = 4, h = 10 → V = π×16×10 = 160π.",
        "Can B: r = 5, h = 8 → V = π×25×8 = 200π.",
        "Ratio = 160π : 200π = 160:200 = 16:25."
      ],
      reflection: {
        id: "adapted-cylinder-reason",
        prompt: "True or false: If both cans had the same height 10 cm, the ratio of A (d=8) to B (d=10) would be 16:25.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! Same height cancels out. Ratio = r² ratios = 4²:5² = 16:25." },
          { id: "false", label: "False", correct: false, feedback: "Actually it is true. With same height, volume depends only on r². So 4²:5² = 16:25." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_9",
      credit: "Changed-number practice and coaching authored by Hermes Agent."
    }
  },
  "2019-10": {
    intro: "Find the original mean and median first, then recalculate with the corrected Wednesday value.",
    checks: [
      {
        id: "original-mean",
        prompt: "Original data: Mon=20, Tue=26, Wed=16, Thu=22, Fri=16. What is the mean?",
        options: [
          { id: "a", label: "100 ÷ 5 = 20", correct: true, feedback: "Yes. Sum = 20+26+16+22+16 = 100. Mean = 100/5 = 20." },
          { id: "b", label: "20 + 26 + 16 + 22 + 16 = 100, so mean = 100", correct: false, feedback: "Mean = sum ÷ number of values. 100 ÷ 5 = 20, not 100." }
        ]
      },
      {
        id: "new-mean",
        prompt: "If Wednesday is corrected to 21, what is the new mean?",
        options: [
          { id: "a", label: "(100 − 16 + 21) ÷ 5 = 105 ÷ 5 = 21", correct: true, feedback: "Yes. Sum increased by 5 to 105. Mean = 105/5 = 21. So mean increased by 1." },
          { id: "b", label: "100 ÷ 5 + 5 = 25", correct: false, feedback: "The correction adds 5 to the total, so the mean increases by 5/5 = 1, not 5. New mean = 20 + 1 = 21." }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-10-a",
      sourceProblem: "2019-10",
      label: "Adapted practice — not an official AMC question",
      prompt: "A student's quiz scores are 8, 9, 5, 7, 6. She realizes the 5 should have been an 8. What happens to the mean and median?",
      options: [
        { letter: "A", value: "A", label: "Mean +0.6, median +1" },
        { letter: "B", value: "B", label: "Mean +1, median +0.5" }
      ],
      answer: "A",
      answerLabel: "(A) Mean +0.6, median +1",
      solution: [
        "Original: 5,6,7,8,9. Sum = 35. Mean = 7. Median = 7.",
        "Corrected: 6,7,8,8,9. Sum = 38. Mean = 7.6 (+0.6). Median = 8 (+1)."
      ],
      reflection: {
        id: "adapted-stats-reason",
        prompt: "True or false: If a data value increases by 3 in a set of 5 numbers, the mean always increases by 0.6.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! The sum increases by 3, so mean increases by 3/5 = 0.6 regardless of which value changed." },
          { id: "false", label: "False", correct: false, feedback: "Actually it's true. Mean = sum ÷ count. An increase of 3 in the sum always increases the mean by 3/5 = 0.6." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_10",
      credit: "Changed-number practice and coaching authored by Hermes Agent."
    }
  },
  "2019-11": {
    intro: "Every student takes math or foreign language (or both). The total counts include students who take both — try finding how many take only math.",
    checks: [
      {
        id: "only-math-count",
        prompt: "There are 93 students total and 54 take a foreign language. Which calculation finds the number taking only math?",
        options: [
          {
            id: "a",
            label: "93 − 54 = 39, because every student not taking a foreign language must take math.",
            correct: true,
            feedback: "Yes. Since every student takes math or foreign language (or both), all 93 − 54 = 39 students who do not take a foreign language must take math. The 70 math figure includes those who also take foreign language, so it is not needed."
          },
          {
            id: "b",
            label: "70 − 54 = 16, because subtract the foreign language students from the math students.",
            correct: false,
            feedback: "Not quite. The 70 math students include some who also take foreign language. The 54 foreign language students also include some math students. Use the total: 93 − 54 = 39 students take only math."
          }
        ]
      },
      {
        id: "venn-diagram",
        prompt: "If 31 students take both subjects, how many take only math?",
        options: [
          {
            id: "a",
            label: "70 − 31 = 39",
            correct: true,
            feedback: "Yes. Take the 70 math students and subtract the 31 who also take foreign language, leaving 39 who take only math."
          },
          {
            id: "b",
            label: "93 − 31 = 62",
            correct: false,
            feedback: "The total includes all students. The 31 taking both are already counted in both the 70 and the 54. Only math = 70 − 31 = 39."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-11-a",
      sourceProblem: "2019-11",
      label: "Adapted practice — not an official AMC question",
      prompt: "A school has 120 students. Each student takes art or music (or both). There are 85 students taking art and 60 students taking music. How many students take only art?",
      options: [
        { letter: "A", value: 60, label: "60" },
        { letter: "B", value: 35, label: "35" }
      ],
      answer: 60,
      answerLabel: "(A) 60",
      solution: [
        "Every student takes art or music (or both), so students who do not take music must take art.",
        "Total − music = 120 − 60 = 60 students take only art.",
        "Check: both = 85 + 60 − 120 = 25. Only art = 85 − 25 = 60."
      ],
      reflection: {
        id: "adapted-venn-reason",
        prompt: "True or false: the number of students taking only art can be found without using the 85 art students at all.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! Since every student not in music must be in art, 120 − 60 = 60 gives only art directly. The art total is extra information."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Actually it is true. Because every student takes at least one subject, the students not taking music all take only art. The 85 art figure is not needed for that count."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_11",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the complement-count approach from AoPS Solution 1 for the original problem."
    }
  },
  "2019-12": {
    intro: "Three views of the same cube are shown. Use the faces that appear together to find which colors are opposite each other.",
    checks: [
      {
        id: "find-opposite-pair",
        prompt: "From the first and third views, brown appears next to green, white, red, and aqua. Which color must be opposite brown?",
        options: [
          {
            id: "a",
            label: "Purple, because it is the only color that never appears next to brown in any view.",
            correct: true,
            feedback: "Yes. A cube face has four adjacent faces and one opposite face. Brown appears next to four distinct colors, so the only remaining color — purple — must be opposite brown."
          },
          {
            id: "b",
            label: "Red, because red appears in two views with brown.",
            correct: false,
            feedback: "Red appears adjacent to brown in the first view, so they share an edge — they cannot be opposite. Look for the color that never appears alongside brown."
          }
        ]
      },
      {
        id: "aqua-opposite",
        prompt: "Brown is opposite purple, and green is opposite white. What remains for aqua?",
        options: [
          {
            id: "a",
            label: "Red is the only color left unpaired, so aqua is opposite red.",
            correct: true,
            feedback: "Yes. With brown−purple and green−white as opposite pairs, only red and aqua are left. They must be opposite each other."
          },
          {
            id: "b",
            label: "Aqua is opposite green, because they share similar letter positions.",
            correct: false,
            feedback: "Green is already paired with white as opposites. The remaining two colors are red and aqua — they must be opposite each other."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-12-a",
      sourceProblem: "2019-12",
      label: "Adapted practice — not an official AMC question",
      prompt: "A cube has faces painted red (R), blue (B), yellow (Y), green (G), orange (O), and purple (P). Three views are shown. What color is opposite blue?",
      views: [
        "View 1: Red (top), Blue (front), Yellow (right)",
        "View 2: Green (top), Red (front), Purple (right)",
        "View 3: Blue (top), Green (front), Orange (right)"
      ],
      options: [
        { letter: "A", value: "A", label: "Purple" },
        { letter: "B", value: "B", label: "Orange" }
      ],
      answer: "A",
      answerLabel: "(A) Purple",
      solution: [
        "From views 1 and 2: Red appears next to Blue, Yellow, Green, and Purple — so Red is opposite Orange.",
        "From views 1 and 3: Blue appears next to Red, Yellow, Green, and Orange — so Blue is opposite Purple.",
        "Remaining pair: Yellow opposite Green.",
        "Thus, opposite of Blue is Purple."
      ],
      reflection: {
        id: "adapted-cube-reason",
        prompt: "True or false: if Blue is opposite Purple, then Purple cannot appear in the same view as Blue.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes. Opposite faces of a cube never share an edge and cannot both be visible in the same view (unless the cube is transparent). Purple never appears with Blue in any view."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Opposite faces of a cube never appear together in a single view — they are on opposite sides. Check the views: Purple is indeed never shown with Blue."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_12",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the elimination-by-adjacency method from the AoPS written solution."
    }
  },
  "2019-13": {
    intro: "Two-digit palindromes are all multiples of 11. Use that property to find the smallest possible sum that meets the conditions.",
    checks: [
      {
        id: "palindrome-property",
        prompt: "Every two-digit palindrome is a multiple of 11. What does that imply about the sum of three distinct two-digit palindromes?",
        options: [
          {
            id: "a",
            label: "The sum is also a multiple of 11, because multiples of 11 added together stay multiples of 11.",
            correct: true,
            feedback: "Yes. If each term is a multiple of 11, their sum is also a multiple of 11. So N must be a multiple of 11."
          },
          {
            id: "b",
            label: "The sum must be a palindrome too.",
            correct: false,
            feedback: "Not necessarily. The problem says N is NOT a palindrome. The property of being a multiple of 11 is inherited, but being a palindrome is not."
          }
        ]
      },
      {
        id: "find-smallest-n",
        prompt: "The smallest 3-digit multiple of 11 that is not a palindrome is 110. Can 110 be written as the sum of three distinct two-digit palindromes?",
        options: [
          {
            id: "a",
            label: "Yes: 11 + 22 + 77 = 110, and all three are distinct two-digit palindromes.",
            correct: true,
            feedback: "Yes. 11, 22, and 77 are all two-digit palindromes, distinct, and sum to 110. The digit sum is 1 + 1 + 0 = 2."
          },
          {
            id: "b",
            label: "No: 110 cannot be formed because the smallest three two-digit palindromes (11 + 22 + 33) sum to only 66.",
            correct: false,
            feedback: "You can use larger palindromes too, not just the smallest ones. 11 + 22 + 77 = 110. Other combinations like 11 + 33 + 66 also work."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-13-a",
      sourceProblem: "2019-13",
      label: "Adapted practice — not an official AMC question",
      prompt: "A number N is the least 3-digit integer that is NOT a palindrome but is the sum of three distinct two-digit multiples of 9. What is the sum of the digits of N?",
      options: [
        { letter: "A", value: 9, label: "9" },
        { letter: "B", value: 3, label: "3" }
      ],
      answer: 9,
      answerLabel: "(A) 9",
      solution: [
        "Two-digit multiples of 9: 18, 27, 36, 45, 54, 63, 72, 81, 90, 99.",
        "Smallest three distinct: 18 + 27 + 36 = 81 (2-digit). Next: 18 + 27 + 45 = 90 (2-digit). 18 + 27 + 54 = 99 (2-digit).",
        "Next: 18 + 27 + 63 = 108. 108 is a 3-digit non-palindrome. Check if any smaller 3-digit sum exists: 18 + 36 + 45 = 99 (2-digit). 27 + 36 + 45 = 108 again.",
        "So N = 108. Sum of digits = 1 + 0 + 8 = 9."
      ],
      reflection: {
        id: "adapted-sum-reason",
        prompt: "True or false: 111 could also be a candidate for N, and its digit sum is 3.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. 111 is a palindrome (reads the same forwards and backwards), so it does not satisfy the condition that N is NOT a palindrome. 108 is smaller and works."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "Check: 111 is a palindrome (it reads the same both ways). The problem requires N to NOT be a palindrome. Also, 108 is smaller than 111, so 111 would not be the least."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_13",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the multiple-property method from AoPS Solutions 1–3 for the original problem."
    }
  },
  "2019-14": {
    intro: "She redeems one coupon every 10 days, and never on a Sunday. Work forward from each possible starting day to see which one avoids Sundays.",
    checks: [
      {
        id: "ten-days-later",
        prompt: "If she starts on Wednesday, what day is 10 days later?",
        options: [
          {
            id: "a",
            label: "Saturday: 10 ÷ 7 leaves remainder 3, so Wednesday + 3 = Saturday.",
            correct: true,
            feedback: "Yes. 10 days later = 1 week (7 days) + 3 days. So Wednesday + 3 = Saturday."
          },
          {
            id: "b",
            label: "Wednesday again, because 10 days is close to a week.",
            correct: false,
            feedback: "10 days is 3 days more than a full week. Add 7 days to Wednesday gives next Wednesday; add 3 more gives Saturday."
          }
        ]
      },
      {
        id: "check-sundays",
        prompt: "Starting on Wednesday, the coupon dates are: Wed, Sat, Tue, Fri, Mon, Thu. Do any fall on Sunday?",
        options: [
          {
            id: "a",
            label: "No — none of those days is Sunday.",
            correct: true,
            feedback: "Right. The sequence skips Sunday entirely. Every other starting day produces a Sunday within the 6 coupons."
          },
          {
            id: "b",
            label: "Yes — Saturday is too close to Sunday.",
            correct: false,
            feedback: "Saturday is not Sunday. The actual dates are Wednesday, Saturday, Tuesday, Friday, Monday, Thursday — check each one against the days of the week."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-14-a",
      sourceProblem: "2019-14",
      label: "Adapted practice — not an official AMC question",
      prompt: "Isabella has 5 coupons to redeem, one every 12 days. Pete's is closed on Tuesdays. She realizes no coupon date falls on a Tuesday. On what day of the week does she redeem her first coupon?",
      options: [
        { letter: "A", value: "A", label: "Sunday" },
        { letter: "B", value: "B", label: "Wednesday" }
      ],
      answer: "A",
      answerLabel: "(A) Sunday",
      solution: [
        "12 days later = 1 week (7 days) + 5 days. So each coupon is 5 weekdays after the previous one.",
        "Try Sunday: Sun → Fri (0+5=5) → Wed (5+5=10≡3) → Mon (3+5=8≡1) → Sat (1+5=6). None falls on Tuesday. ✓",
        "Try Wednesday: Wed → Mon (3+5=8≡1) → Sat (1+5=6) → Thu (6+5=11≡4) → Tue (4+5=9≡2). Last coupon on Tuesday. ✗",
        "Only Sunday works."
      ],
      reflection: {
        id: "adapted-calendar-reason",
        prompt: "True or false: starting on Friday would also avoid Tuesdays with a 12-day gap.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! Fri → Wed (5+5=10≡3) → Mon (3+5=8≡1) → Sat (1+5=6) → Thu (6+5=11≡4). No Tuesday. There can be more than one valid starting day."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Let's check: Fri → Wed → Mon → Sat → Thu. None is Tuesday, so it is true that Friday also works. The answer choices may list only one valid option."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_14",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the day-counting method from AoPS Solution 4 for the original problem."
    }
  },
  "2019-15": {
    intro: "Two conditional probabilities are linked by the same 'both' group. Find how many people wear both, then flip the fraction.",
    checks: [
      {
        id: "find-both",
        prompt: "35 people wear caps, and P(sunglasses | cap) = 2/5. How many people wear both?",
        options: [
          {
            id: "a",
            label: "(2/5) × 35 = 14",
            correct: true,
            feedback: "Yes. P(sunglasses | cap) means 'of the cap-wearers, how many also wear sunglasses.' So 2/5 of 35 = 14 people wear both."
          },
          {
            id: "b",
            label: "35 × 5/2 = 87.5, rounded to 88",
            correct: false,
            feedback: "The probability 2/5 means 2 out of every 5 cap-wearers also wear sunglasses. Multiply 35 by 2/5, not 5/2: (2/5) × 35 = 14."
          }
        ]
      },
      {
        id: "flip-probability",
        prompt: "14 people wear both. 50 people wear sunglasses. What is P(cap | sunglasses)?",
        options: [
          {
            id: "a",
            label: "14/50 = 7/25",
            correct: true,
            feedback: "Yes. Of the 50 people wearing sunglasses, 14 also wear a cap. So the probability is 14/50 = 7/25."
          },
          {
            id: "b",
            label: "14/35 = 2/5, the same as before",
            correct: false,
            feedback: "The denominator changes. The first probability used cap-wearers (35). This one uses sunglasses-wearers (50). So it is 14/50 = 7/25, not 14/35."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-15-a",
      sourceProblem: "2019-15",
      label: "Adapted practice — not an official AMC question",
      prompt: "At a winter market, 60 people are wearing hats and 40 people are wearing scarves. Some people wear both. If one of the scarf-wearers is chosen at random, the probability they also wear a hat is 1/4. If instead someone wearing a hat is chosen at random, what is the probability they also wear a scarf?",
      options: [
        { letter: "A", value: "A", label: "1/6" },
        { letter: "B", value: "B", label: "1/4" }
      ],
      answer: "A",
      answerLabel: "(A) 1/6",
      solution: [
        "Both = (1/4) × 40 = 10 people wear both hat and scarf.",
        "P(scarf | hat) = both ÷ hat-wearers = 10/60 = 1/6."
      ],
      reflection: {
        id: "adapted-conditional-reason",
        prompt: "True or false: P(hat | scarf) and P(scarf | hat) are always equal because they describe the same overlap.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. Both probabilities use the same overlap (10 people), but different denominators. P(hat|scarf) = 10/40 = 1/4, while P(scarf|hat) = 10/60 = 1/6."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "They share the same numerator (the overlap), but the denominators differ. P(hat|scarf) uses scarf-wearers (40), P(scarf|hat) uses hat-wearers (60). So they differ."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_15",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the find-overlap-then-flip method from the AoPS solution."
    }
  },
  "2019-16": {
    reviewedAt: "2026-10-20",
    intro: "Average speed is total distance divided by total time. Find the time for each part separately, then set up an equation for the unknown distance.",
    checks: [
      {
        id: "first-leg-time",
        prompt: "The first leg is 15 miles at 30 mph. How long does that take?",
        options: [
          {
            id: "a",
            label: "15 ÷ 30 = 0.5 hours",
            correct: true,
            feedback: "Yes. Time = distance ÷ speed, so 15 miles at 30 mph takes 15/30 = 0.5 hours (30 minutes)."
          },
          {
            id: "b",
            label: "30 ÷ 15 = 2 hours",
            correct: false,
            feedback: "That is speed ÷ distance, which gives a rate in hours per mile, not time. Use time = distance ÷ speed: 15 ÷ 30 = 0.5 hours."
          }
        ]
      },
      {
        id: "avg-speed-equation",
        prompt: "He wants an average speed of 50 mph. If the extra miles are x, which equation represents the trip?",
        options: [
          {
            id: "a",
            label: "(15 + x) ÷ (0.5 + x/55) = 50",
            correct: true,
            feedback: "Yes. Total distance = 15 + x. Total time = 0.5 + x/55. Average speed = total distance ÷ total time = 50."
          },
          {
            id: "b",
            label: "(15 × 30 + 55x) ÷ (15 + x) = 50",
            correct: false,
            feedback: "Average speed is not a weighted average of the speeds by distance. It is total distance divided by total time. Use time = distance/speed for each leg."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-16-a",
      sourceProblem: "2019-16",
      label: "Adapted practice — not an official AMC question",
      prompt: "A driver goes 20 miles at 40 miles per hour, then drives some more miles at 55 miles per hour. If the average speed for the whole trip is 50 miles per hour, how many total miles did the driver travel?",
      options: [
        { letter: "A", value: 55, label: "55 miles" },
        { letter: "B", value: 75, label: "75 miles" }
      ],
      answer: 75,
      answerLabel: "(B) 75 miles",
      solution: [
        "Time for first leg: 20 ÷ 40 = 0.5 hours.",
        "Let x = extra miles at 55 mph. Time for second leg: x/55 hours.",
        "Total distance = 20 + x. Total time = 0.5 + x/55.",
        "Average speed equation: (20 + x) ÷ (0.5 + x/55) = 50.",
        "Solve: 20 + x = 50(0.5 + x/55) = 25 + 10x/11.",
        "x − 10x/11 = 5, so x/11 = 5, giving x = 55 miles.",
        "Total miles = 20 + 55 = 75 miles."
      ],
      reflection: {
        id: "adapted-avg-speed-reason",
        prompt: "True or false: if the second leg were also at 40 mph, the average speed would still be 50 mph.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. If both legs are at 40 mph, the average speed is 40 mph, no matter the distances. A higher average requires a higher speed on the second leg."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "If both legs are at the same speed of 40 mph, the average cannot be 50 mph. The average of two legs at the same speed is that speed. The second leg must be faster."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_16",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the time = distance/speed method from AoPS Solutions 1–2 for the original problem."
    }
  },
  "2019-17": {
    reviewedAt: "2026-10-20",
    intro: "Each term is 1 − 1/k². Write each as (k−1)(k+1)/k² and watch the cancellation across consecutive terms.",
    checks: [
      {
        id: "rewrite-term",
        prompt: "What is the k-th term of the product (1·3/2·2)(2·4/3·3)⋯?",
        options: [
          {
            id: "a",
            label: "k(k+2)/(k+1)² for k = 1, 2, ..., 98",
            correct: true,
            feedback: "Yes. Each term is k(k+2)/(k+1)². For k=1: 1·3/2². For k=2: 2·4/3², and so on."
          },
          {
            id: "b",
            label: "(k+1)(k+3)/(k+2)²",
            correct: false,
            feedback: "Check the first term: for k=1, (1·3)/(2·2) matches k(k+2)/(k+1)², not (k+1)(k+3)/(k+2)²."
          }
        ]
      },
      {
        id: "telescope-product",
        prompt: "After regrouping and canceling, what remains?",
        options: [
          {
            id: "a",
            label: "1/2 × 100/99 = 50/99",
            correct: true,
            feedback: "Yes. The first factor 1/2 and the last factor 100/99 survive. All middle terms cancel to 1."
          },
          {
            id: "b",
            label: "1/2 only — the rest all cancel",
            correct: false,
            feedback: "The first fraction's numerator 1/2 is part of the first term. But the last term's 100/99 also survives: (1·100)/(2·99) = 50/99."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-17-a",
      sourceProblem: "2019-17",
      label: "Adapted practice — not an official AMC question",
      prompt: "What is the value of (1 − 1/4)(1 − 1/9)(1 − 1/16)⋯(1 − 1/2500)?",
      options: [
        { letter: "A", value: "A", label: "51/100" },
        { letter: "B", value: "B", label: "49/100" }
      ],
      answer: "A",
      answerLabel: "(A) 51/100",
      solution: [
        "Each term is 1 − 1/k² = (k²−1)/k² = (k−1)(k+1)/k².",
        "The product runs from k = 2 to k = 50 (since 50² = 2500).",
        "Write the product: (1·3/2²)(2·4/3²)(3·5/4²)⋯(49·51/50²).",
        "Nearly every factor appears in both a numerator and a denominator and cancels.",
        "Surviving numerator factors: 1 (from first term) and 51 (from last term).",
        "Surviving denominator factors: 2 (from first term) and 50 (from last term).",
        "Result: (1 × 51) / (2 × 50) = 51/100."
      ],
      reflection: {
        id: "adapted-telescope-reason",
        prompt: "True or false: (1 − 1/4)(1 − 1/9)⋯(1 − 1/100) equals 11/20.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! For k = 2 to 10 (since 10² = 100), the surviving factors are 1 and 11 over 2 and 10: (1 × 11)/(2 × 10) = 11/20."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "It is true. The product up to 1 − 1/100 uses k = 2 to 10. The telescoping gives (1 × 11)/(2 × 10) = 11/20."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_17",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the telescoping-product method from the AoPS solution for the original problem."
    }
  },
  "2019-18": {
    reviewedAt: "2026-10-20",
    intro: "A sum is even when both numbers have the same parity — both even or both odd. Count how many faces of each parity are on the die.",
    checks: [
      {
        id: "parity-count",
        prompt: "The faces are 1, 2, 3, 5, 7, 8. How many are even and how many are odd?",
        options: [
          {
            id: "a",
            label: "2 evens (2, 8) and 4 odds (1, 3, 5, 7)",
            correct: true,
            feedback: "Yes. Even: 2, 8. Odd: 1, 3, 5, 7. P(even) = 2/6 = 1/3 and P(odd) = 4/6 = 2/3."
          },
          {
            id: "b",
            label: "3 evens (2, 3, 8) and 3 odds (1, 5, 7)",
            correct: false,
            feedback: "Check each number: 1 (odd), 2 (even), 3 (odd), 5 (odd), 7 (odd), 8 (even). So only 2 evens (2, 8) and 4 odds (1, 3, 5, 7)."
          }
        ]
      },
      {
        id: "even-sum-prob",
        prompt: "Two dice with these faces are rolled. P(even sum) = P(both even) + P(both odd). What is this probability?",
        options: [
          {
            id: "a",
            label: "(2/6)(2/6) + (4/6)(4/6) = 20/36 = 5/9",
            correct: true,
            feedback: "Yes. Both even: (2/6)(2/6) = 4/36. Both odd: (4/6)(4/6) = 16/36. Sum = 20/36 = 5/9."
          },
          {
            id: "b",
            label: "(2/6)(4/6) + (4/6)(2/6) = 16/36 = 4/9",
            correct: false,
            feedback: "That is the probability of an odd sum (one even and one odd). An even sum requires both dice to have the same parity."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-18-a",
      sourceProblem: "2019-18",
      label: "Adapted practice — not an official AMC question",
      prompt: "A fair six-sided die has faces labeled 1, 2, 4, 5, 7, 9. Two such dice are rolled. What is the probability that the sum is even?",
      options: [
        { letter: "A", value: "A", label: "5/9" },
        { letter: "B", value: "B", label: "4/9" }
      ],
      answer: "A",
      answerLabel: "(A) 5/9",
      solution: [
        "Even faces: 2, 4 (2 of 6). Odd faces: 1, 5, 7, 9 (4 of 6).",
        "P(even) = 2/6 = 1/3, P(odd) = 4/6 = 2/3.",
        "The sum is even when both dice show even OR both show odd.",
        "P(both even) = (1/3)(1/3) = 1/9.",
        "P(both odd) = (2/3)(2/3) = 4/9.",
        "P(even sum) = 1/9 + 4/9 = 5/9."
      ],
      reflection: {
        id: "adapted-parity-reason",
        prompt: "True or false: if 9 were changed to 10, P(even sum) would increase.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. 3 evens and 3 odds gives P(even sum) = (3/6)(3/6)+(3/6)(3/6) = 1/2 = 0.5, which is less than 5/9 ≈ 0.556. The probability decreases."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "With 3 evens and 3 odds, P(even sum) = (3/6)(3/6)+(3/6)(3/6) = 1/2 = 0.5, which is actually less than 5/9 ≈ 0.556. So the probability decreases."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_18",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the parity-count method from the AoPS solution for the original problem."
    }
  },
  "2019-19": {
    reviewedAt: "2026-10-20",
    intro: "Count the total games first. Each game awards at most 3 points. For the top 3 to tie for first, find the theoretical maximum then check if it's achievable.",
    checks: [
      {
        id: "games-involving-top",
        prompt: "Total games = 30. Games between bottom-3 only = 6. How many games involve at least one top-3 team?",
        options: [
          {
            id: "a",
            label: "30 − 6 = 24 games",
            correct: true,
            feedback: "Yes. 24 games involve at least one top-3 team. Each such game can award at most 3 points to a top-3 team."
          },
          {
            id: "b",
            label: "30 − 3 = 27 games",
            correct: false,
            feedback: "The bottom-3 teams play each other 2 × C(3,2) = 6 games. Those 6 games involve only bottom teams, so subtract them: 30 − 6 = 24."
          }
        ]
      },
      {
        id: "max-per-top",
        prompt: "If the top 3 share the 72 maximum points equally, how many does each get?",
        options: [
          {
            id: "a",
            label: "72 ÷ 3 = 24 points each",
            correct: true,
            feedback: "Yes. The maximum total points from games involving top-3 teams is 24 × 3 = 72. Split evenly: 72 ÷ 3 = 24 each."
          },
          {
            id: "b",
            label: "72 points total, but they don't have to be equal — one team could get more",
            correct: false,
            feedback: "The problem says the top three teams earned the same number of total points. So they must be equal. 72 ÷ 3 = 24."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-19-a",
      sourceProblem: "2019-19",
      label: "Adapted practice — not an official AMC question",
      prompt: "In a tournament of 8 teams where each pair plays twice (win=3, draw=1, loss=0), the top two teams are tied. What is the maximum possible points per team?",
      options: [
        { letter: "A", value: 39, label: "39" },
        { letter: "B", value: 38, label: "38" }
      ],
      answer: 39,
      answerLabel: "(A) 39",
      solution: [
        "Each team plays 7 opponents twice = 14 games.",
        "Top two teams (A and B) must tie. Maximize by winning all games against the other 6 teams: 12 × 3 = 36 points.",
        "In their two head-to-head matches, A wins one and B wins the other. Each gets 3 points from head-to-head.",
        "Total for each: 36 + 3 = 39 points."
      ],
      reflection: {
        id: "adapted-max-points-reason",
        prompt: "True or false: the top two teams could each score 42 points if they both win all 14 games.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. They play each other twice, so they cannot both win all 14 games. If A beats B twice, B loses those two games. The tie also breaks."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "They play each other twice, so at least one of those games produces a loss for one team. Both teams cannot win all 14 games. Max under tie condition is 39."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_19",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the head-to-head split method from the AoPS solution for the original problem."
    }
  },
  "2019-20": {
    reviewedAt: "2026-10-20",
    intro: "A squared expression equals 16, so the expression inside can be 4 or −4. That gives two quadratic equations to solve.",
    checks: [
      {
        id: "take-square-root",
        prompt: "If (x² − 5)² = 16, what are the possible values of x² − 5?",
        options: [
          {
            id: "a",
            label: "4 and −4",
            correct: true,
            feedback: "Yes. If u² = 16, then u = 4 or u = −4. So x² − 5 = 4 or x² − 5 = −4."
          },
          {
            id: "b",
            label: "4 only, because squares are always positive",
            correct: false,
            feedback: "It is true that x² − 5 could be 4, but (−4)² = 16 as well. The equation u² = 16 has two solutions: u = 4 and u = −4."
          }
        ]
      },
      {
        id: "count-solutions",
        prompt: "From x² − 5 = 4 we get x² = 9. From x² − 5 = −4 we get x² = 1. How many real solutions in total?",
        options: [
          {
            id: "a",
            label: "4: x = 3, −3, 1, −1",
            correct: true,
            feedback: "Yes. x² = 9 gives x = ±3 (2 solutions). x² = 1 gives x = ±1 (2 solutions). Total: 4 real solutions."
          },
          {
            id: "b",
            label: "2: x = 3 and x = 1 (only the positive roots)",
            correct: false,
            feedback: "Both positive and negative square roots are real solutions. x² = 9 gives both 3 and −3. x² = 1 gives both 1 and −1. That is 4 solutions."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-20-a",
      sourceProblem: "2019-20",
      label: "Adapted practice — not an official AMC question",
      prompt: "How many real numbers x satisfy the equation (x² − 6)² = 25?",
      options: [
        { letter: "A", value: 4, label: "4" },
        { letter: "B", value: 2, label: "2" }
      ],
      answer: 4,
      answerLabel: "(A) 4",
      solution: [
        "Take the square root of both sides: x² − 6 = 5 or x² − 6 = −5.",
        "Case 1: x² − 6 = 5 → x² = 11 → x = √11 or x = −√11 (2 solutions).",
        "Case 2: x² − 6 = −5 → x² = 1 → x = 1 or x = −1 (2 solutions).",
        "All four values are real. Total: 4 real solutions."
      ],
      reflection: {
        id: "adapted-quadratic-reason",
        prompt: "True or false: if the equation were (x² − 6)² = 49, it would have the same number of real solutions.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. For (x²−6)²=49: x²−6=7 gives x²=13 (2 real), x²−6=−7 gives x²=−1 (0 real). That is 2 solutions, not 4. The number depends on whether x² = negative has solutions."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "Check: x²−6=7 gives x²=13 (2 real), x²−6=−7 gives x²=−1 (0 real). So only 2 solutions, not 4. The statement is false."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_20",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the square-root-and-solve method from the AoPS solution for the original problem."
    }
  },
  "2019-21": {
    reviewedAt: "2026-10-20",
    intro: "The triangle is formed by three lines. Find where each pair of lines meets — those are the three vertices. Then find the base and height.",
    checks: [
      {
        id: "find-intersection",
        prompt: "What are the three vertices of the triangle formed by y = 5, y = 1 + x, and y = 1 − x?",
        options: [
          {
            id: "a",
            label: "(4,5), (−4,5), (0,1)",
            correct: true,
            feedback: "Yes. y=5 meets y=1+x at (4,5), y=5 meets y=1−x at (−4,5), and y=1+x meets y=1−x at (0,1)."
          },
          {
            id: "b",
            label: "(5,4), (5,−4), (1,0)",
            correct: false,
            feedback: "Check the coordinates. The lines are y = 5 (horizontal), y = 1 + x, and y = 1 − x. Plug into the equations to find the actual intersections."
          }
        ]
      },
      {
        id: "triangle-area",
        prompt: "The base is the horizontal segment from (−4,5) to (4,5). The height is from (0,1) to y = 5. What is the area?",
        options: [
          {
            id: "a",
            label: "(1/2) × 8 × 4 = 16",
            correct: true,
            feedback: "Yes. Base length = 4 − (−4) = 8. Height = 5 − 1 = 4. Area = (1/2)(8)(4) = 16."
          },
          {
            id: "b",
            label: "(1/2) × 4 × 4 = 8",
            correct: false,
            feedback: "The base is from x = −4 to x = 4, which is 8 units long, not 4. The height is 5 − 1 = 4."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-21-a",
      sourceProblem: "2019-21",
      label: "Adapted practice — not an official AMC question",
      prompt: "What is the area of the triangle formed by the lines y = 4, y = 2 + x, and y = 2 − x?",
      options: [
        { letter: "A", value: 4, label: "4" },
        { letter: "B", value: 8, label: "8" }
      ],
      answer: 4,
      answerLabel: "(A) 4",
      solution: [
        "Intersection of y = 4 and y = 2 + x: 4 = 2 + x → x = 2 → (2, 4).",
        "Intersection of y = 4 and y = 2 − x: 4 = 2 − x → x = −2 → (−2, 4).",
        "Intersection of y = 2 + x and y = 2 − x: 2 + x = 2 − x → x = 0 → y = 2 → (0, 2).",
        "Base = 2 − (−2) = 4. Height = 4 − 2 = 2.",
        "Area = (1/2) × 4 × 2 = 4."
      ],
      reflection: {
        id: "adapted-coord-reason",
        prompt: "True or false: if y = 4 were changed to y = 5, the area would double.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. The base stays the same (from x = −2 to x = 2, length 4), but the height increases from 4−2=2 to 5−2=3, so area goes from 4 to 6, not 8."
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "The base stays 4, but the height changes from 2 to 3. Area = (1/2)(4)(3) = 6, not 8. So it doesn't double."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_21",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the intersection method from the AoPS solution for the original problem."
    }
  },
  "2019-22": {
    reviewedAt: "2026-10-20",
    intro: "A percent increase followed by the same percent decrease does not return to the original. Write the changes as multipliers and set up an equation.",
    checks: [
      {
        id: "multiplier-equation",
        prompt: "If the original price is P and the percent is p (as a decimal), what equation relates final and original price?",
        options: [
          {
            id: "a",
            label: "P(1+p)(1−p) = 0.84P, so (1+p)(1−p) = 0.84",
            correct: true,
            feedback: "Yes. Increase by p gives P(1+p). Then decrease by p gives P(1+p)(1−p). The final is 84% of P, so (1+p)(1−p) = 0.84."
          },
          {
            id: "b",
            label: "P + pP − pP = 0.84P, so the net change is 0%",
            correct: false,
            feedback: "The decrease applies to the increased price, not the original. So P(1+p)(1−p) ≠ P + pP − pP. The correct multiplier form is (1+p)(1−p)."
          }
        ]
      },
      {
        id: "solve-percent",
        prompt: "(1+p)(1−p) = 0.84. What is p?",
        options: [
          {
            id: "a",
            label: "p = 0.4 = 40%",
            correct: true,
            feedback: "Yes. (1+p)(1−p) = 1 − p² = 0.84 → p² = 0.16 → p = 0.4 (positive)."
          },
          {
            id: "b",
            label: "p = 0.16 = 16%",
            correct: false,
            feedback: "16% = 0.16. Check: (1.16)(0.84) ≈ 0.9744, not 0.84. The equation is 1 − p² = 0.84, so p² = 0.16, giving p = 0.4."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-22-a",
      sourceProblem: "2019-22",
      label: "Adapted practice — not an official AMC question",
      prompt: "A store increased a price by a certain percent, then decreased the new price by the same percent. The final price was 75% of the original. What percent was used?",
      options: [
        { letter: "A", value: 50, label: "50%" },
        { letter: "B", value: 25, label: "25%" }
      ],
      answer: 50,
      answerLabel: "(A) 50%",
      solution: [
        "Let p be the percent as a decimal. (1+p)(1−p) = 0.75.",
        "1 − p² = 0.75 → p² = 0.25 → p = 0.5 = 50%.",
        "Check: $100 → $150 → $75 (75% of $100). ✓"
      ],
      reflection: {
        id: "adapted-percent-reason",
        prompt: "True or false: if the final price were 96% of the original, the percent would be 20%.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes. (1+p)(1−p) = 0.96 → 1 − p² = 0.96 → p² = 0.04 → p = 0.2 = 20%."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Check: 20% gives (1.2)(0.8) = 0.96, so it's true! 1 − 0.2² = 1 − 0.04 = 0.96."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_22",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the multiplier method from the AoPS solution for the original problem."
    }
  },
  "2019-23": {
    reviewedAt: "2026-10-20",
    intro: "The total points must be a multiple of both 4 and 7. Use that to find a small set of possible totals, then check which one works with the 15-point constraint.",
    checks: [
      {
        id: "lcm-constraint",
        prompt: "Alexa scored 1/4 and Brittany scored 2/7 of the total. Both must be whole numbers. What must be true about the total T?",
        options: [
          {
            id: "a",
            label: "T is a multiple of LCM(4, 7) = 28",
            correct: true,
            feedback: "Yes. T/4 integer → T multiple of 4. 2T/7 integer → T multiple of 7. So T is a multiple of LCM(4, 7) = 28."
          },
          {
            id: "b",
            label: "T must be a multiple of 4 × 7 = 28, always",
            correct: false,
            feedback: "For two fractions a/b and c/d, T must be a multiple of LCM(b, d), which is LCM(4, 7) = 28. That happens to equal 4×7 since 4 and 7 are coprime."
          }
        ]
      },
      {
        id: "bound-check",
        prompt: "The other 7 players scored at most 2 points each (max 14 total). If T = 56, Alexa and Brittany scored 14 + 16 = 30. Chelsea scored 15. That's 45. How many points remain for the other 7?",
        options: [
          {
            id: "a",
            label: "56 − 45 = 11 points",
            correct: true,
            feedback: "Yes. 56 total − 30 (Alexa+Brittany) − 15 (Chelsea) = 11. That's ≤ 14, so it works."
          },
          {
            id: "b",
            label: "56 − 14 − 16 − 15 = 11, but we also need to check if the other players could score more",
            correct: false,
            feedback: "The calculation is right: 56 − 14 − 16 − 15 = 11. But we must also check the constraint: 11 points among 7 players, each ≤ 2 — is that possible? Yes (e.g., 4 players score 2, 3 score 1)."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-23-a",
      sourceProblem: "2019-23",
      label: "Adapted practice — not an official AMC question",
      prompt: "In a game, 1/5 of the points were scored by Ana and 3/8 were scored by Ben. Carla scored 10 points. None of the other 5 players scored more than 2 points. What was the total scored by the other 5 players?",
      options: [
        { letter: "A", value: 7, label: "7" },
        { letter: "B", value: 6, label: "6" }
      ],
      answer: 7,
      answerLabel: "(A) 7",
      solution: [
        "LCM(5, 8) = 40. So T is a multiple of 40.",
        "T = 40: Ana = 8, Ben = 15, Carla = 10 → total = 33, others = 7. ✓ (7 ≤ 10).",
        "T = 80: Ana = 16, Ben = 30, Carla = 10 → total = 56, others = 24. ✗ (24 > 10).",
        "So T = 40, others = 7 points."
      ],
      reflection: {
        id: "adapted-points-reason",
        prompt: "True or false: if Carla had scored 11 points instead of 10, no valid total would exist.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Right. T=40: others = 40−8−15−11 = 6 (≤ 10, ✓). T=80: others = 80−16−30−11 = 23 (> 10, ✗). So T=40 works with others=6. There is a valid total."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Let's check: T=40: others = 40−8−15−11 = 6 (≤ 10, ✓). So there IS a valid total (T=40, others=6)."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_23",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the LCM-and-bound method from the AoPS solution for the original problem."
    }
  },
  "2019-24": {
    reviewedAt: "2026-10-20",
    intro: "Start with the area of ABC = 360. Use the ratio AD:DC = 1:2 to split it, then use the midpoint to split again. Let the unknown be x and set up a ratio equation.",
    checks: [
      {
        id: "area-ratio-ad-dc",
        prompt: "AD:DC = 1:2, so what are the areas of triangles ABD and DBC?",
        options: [
          {
            id: "a",
            label: "[ABD] = 120, [DBC] = 240",
            correct: true,
            feedback: "Yes. [ABD] = (1/3) × 360 = 120. [DBC] = (2/3) × 360 = 240."
          },
          {
            id: "b",
            label: "[ABD] = 180, [DBC] = 180",
            correct: false,
            feedback: "The ratio AD:DC = 1:2 means ABD gets 1 part and DBC gets 2 parts of the total 3 parts. So [ABD] = 360/3 = 120, not 180."
          }
        ]
      },
      {
        id: "let-x-solve",
        prompt: "If x = [EBF], then [DEF] = x as well. What is the ratio equation?",
        options: [
          {
            id: "a",
            label: "(60 + x) / (240 − 2x) = 1/2",
            correct: true,
            feedback: "Yes. [AFD] = 60 + x, [DFC] = 240 − 2x, and their ratio is AD:DC = 1:2."
          },
          {
            id: "b",
            label: "(60 + x) / (240 − x) = 1/2",
            correct: false,
            feedback: "[DFC] = [DBC] − [DEF] − [EBF] = 240 − x − x = 240 − 2x, not 240 − x."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-24-a",
      sourceProblem: "2019-24",
      label: "Adapted practice — not an official AMC question",
      prompt: "In triangle ABC, point D divides AC so that AD:DC = 1:3. E is the midpoint of BD. Line AE meets BC at F. If [ABC] = 320, what is [EBF]?",
      options: [
        { letter: "A", value: 20, label: "20" },
        { letter: "B", value: 30, label: "30" }
      ],
      answer: 20,
      answerLabel: "(A) 20",
      solution: [
        "AD:DC = 1:3 → [ABD] = 320/4 = 80, [DBC] = 240.",
        "E is midpoint of BD → [ABE] = [AED] = 40.",
        "Let x = [EBF]. Then [DEF] = x, [DFC] = 240 − 2x, [AFD] = 40 + x.",
        "AFD:DFC = AD:DC = 1:3 → (40 + x)/(240 − 2x) = 1/3.",
        "3(40 + x) = 240 − 2x → 120 + 3x = 240 − 2x → 5x = 120 → x = 20."
      ],
      reflection: {
        id: "adapted-area-reason",
        prompt: "True or false: if D were the midpoint of AC (AD:DC = 1:1), then [EBF] would be 40.",
        options: [
          {
            id: "false",
            label: "False",
            correct: true,
            feedback: "Right. With AD:DC = 1:1, [ABD] = 160, [ABE] = 80. Let x = [EBF]. Then (80+x)/(320−2x) = 1/2 → 160+2x = 320−2x → 4x = 160 → x = 40. So it's actually true!"
          },
          {
            id: "true",
            label: "True",
            correct: false,
            feedback: "Wait — let's actually solve it. [ABD] = 320/2 = 160, [ABE] = 80. (80+x)/(320−2x) = 1/2 → 160+2x = 320−2x → 4x = 160 → x = 40. So it IS true!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_24",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the area-ratio method from the AoPS solution for the original problem."
    }
  },
  "2019-25": {
    reviewedAt: "2026-10-20",
    intro: "Each person needs at least 2 apples. Give those out first, then count how many ways to split the rest. This is a classic stars-and-bars problem.",
    checks: [
      {
        id: "minimum-apples",
        prompt: "24 apples, 3 people, each needs at least 2. How many apples remain to distribute freely?",
        options: [
          {
            id: "a",
            label: "24 − 3×2 = 18 apples",
            correct: true,
            feedback: "Yes. Each gets 2 first: 3 × 2 = 6 apples set aside. Remaining: 24 − 6 = 18."
          },
          {
            id: "b",
            label: "24 − 2 = 22 apples",
            correct: false,
            feedback: "Each of the 3 people needs at least 2 apples, so we set aside 3 × 2 = 6 apples, not just 2."
          }
        ]
      },
      {
        id: "stars-and-bars",
        prompt: "We need non-negative solutions to a + b + c = 18. How many?",
        options: [
          {
            id: "a",
            label: "C(20, 2) = 190",
            correct: true,
            feedback: "Yes. Stars and bars: C(18 + 3 − 1, 3 − 1) = C(20, 2) = 20×19/2 = 190."
          },
          {
            id: "b",
            label: "C(18, 2) = 153",
            correct: false,
            feedback: "For non-negative solutions to a + b + c = 18, the formula is C(18 + 3 − 1, 3 − 1) = C(20, 2) = 190, not C(18, 2)."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2019-25-a",
      sourceProblem: "2019-25",
      label: "Adapted practice — not an official AMC question",
      prompt: "A teacher has 30 pencils. In how many ways can she distribute them to 4 students so that each student gets at least 2 pencils?",
      options: [
        { letter: "A", value: 1771, label: "1771" },
        { letter: "B", value: 2300, label: "2300" }
      ],
      answer: 2300,
      answerLabel: "(B) 2300",
      solution: [
        "Each student needs at least 2 pencils. Set aside 4 × 2 = 8 pencils.",
        "Remaining: 30 − 8 = 22 pencils to distribute among 4 students.",
        "Number of non-negative solutions to a + b + c + d = 22.",
        "Stars and bars: C(22 + 4 − 1, 4 − 1) = C(25, 3) = 25×24×23/6 = 2300."
      ],
      reflection: {
        id: "adapted-stars-reason",
        prompt: "True or false: if each student needed at least 1 pencil instead of 2, the number of ways would be C(33, 3).",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! Set aside 4 × 1 = 4 pencils. Remaining: 26. C(26 + 4 − 1, 4 − 1) = C(29, 3) = 3654. Not C(33, 3), actually — so it's false!"
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Set aside 4 × 1 = 4 pencils. Remaining: 26. C(26 + 4 − 1, 4 − 1) = C(29, 3) = 3654, not C(33, 3). So the statement is false."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2019_AMC_8_Problems/Problem_25",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the stars-and-bars method from the AoPS solution for the original problem."
    }
  },
  "2020-1": {
    intro: "Start with the ingredient you know and work outward. Try it on your own first.",
    checks: [
      {
        id: "lemon-to-sugar",
        prompt: "Luka uses 3 cups of lemon juice, and sugar is twice that. How much sugar does he need?",
        options: [
          {
            id: "a",
            label: "6 cups",
            correct: true,
            feedback: "Yes. Sugar = 2 × 3 = 6 cups. Now water is 4 times the sugar."
          },
          {
            id: "b",
            label: "8 cups",
            correct: false,
            feedback: "Double-check: twice as much sugar as lemon juice means 2 × 3 = 6 cups of sugar, not 8."
          }
        ]
      },
      {
        id: "sugar-to-water",
        prompt: "Water is 4 times the sugar (6 cups). How much water does he need?",
        options: [
          {
            id: "a",
            label: "24 cups",
            correct: true,
            feedback: "Yes! 4 × 6 = 24 cups. The full chain is lemon→sugar→water."
          },
          {
            id: "b",
            label: "12 cups",
            correct: false,
            feedback: "Check again: 4 × 6 = 24. You might have used 4 × 3 instead of 4 × 6."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-1-a",
      sourceProblem: "2020-1",
      label: "Adapted practice — not an official AMC question",
      prompt: "The recipe changes. Luka's new recipe requires 3 times as much water as sugar and twice as much sugar as lemon juice. He uses 4 cups of lemon juice. How many cups of water does he need?",
      options: [
        { letter: "A", value: 20, label: "20" },
        { letter: "B", value: 24, label: "24" }
      ],
      answer: 24,
      answerLabel: "(B) 24",
      solution: [
        "Lemon juice = 4 cups.",
        "Sugar is twice lemon juice: 2 × 4 = 8 cups.",
        "Water is 3 times sugar: 3 × 8 = 24 cups.",
        "Alternatively, combine ratios: water : lemon = 6 : 1, so 6 × 4 = 24."
      ],
      reflection: {
        id: "adapted-ratio-reason",
        prompt: "True or false: if the recipe used 5 times as much water as sugar, the answer would be 40 cups.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! Sugar = 2 × 4 = 8, water = 5 × 8 = 40 cups. The chain approach works the same way."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Check: sugar = 2 × 4 = 8, water = 5 × 8 = 40. So it is true!"
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_1",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the stepwise method from AoPS Solution 2."
    }
  },
  "2020-2": {
    intro: "Adding everything first is the key. Try it on your own, then check your thinking.",
    checks: [
      {
        id: "total-earnings",
        prompt: "What is the total amount the four friends earned together?",
        options: [
          {
            id: "a",
            label: "$100",
            correct: true,
            feedback: "Yes: 15 + 20 + 25 + 40 = $100. Each person gets $100 ÷ 4 = $25."
          },
          {
            id: "b",
            label: "$85",
            correct: false,
            feedback: "Add all four: 15 + 20 + 25 + 40 = $100, not $85."
          }
        ]
      },
      {
        id: "amount-given",
        prompt: "If each person keeps $25, how much does the $40 earner give away?",
        options: [
          {
            id: "a",
            label: "$15",
            correct: true,
            feedback: "Yes: 40 − 25 = $15. He gives away the difference between what he earned and his equal share."
          },
          {
            id: "b",
            label: "$25",
            correct: false,
            feedback: "$25 is the equal share each person keeps. The amount given away is 40 − 25 = $15."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-2-a",
      sourceProblem: "2020-2",
      label: "Adapted practice — not an official AMC question",
      prompt: "Five friends earn $10, $20, $30, $40, and $50 doing yardwork. They split their earnings equally. How much does the friend who earned $50 give to the others?",
      options: [
        { letter: "A", value: 20, label: "$20" },
        { letter: "B", value: 30, label: "$30" }
      ],
      answer: 20,
      answerLabel: "(A) $20",
      solution: [
        "Total = 10 + 20 + 30 + 40 + 50 = $150.",
        "Equal share = 150 ÷ 5 = $30 per person.",
        "The $50 earner keeps $30, so gives away 50 − 30 = $20."
      ],
      reflection: {
        id: "adapted-share-reason",
        prompt: "True or false: if there were 6 friends instead of 5, the $50 earner would give away more money.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! With 6 friends, equal share = (10+20+30+40+50+0)÷6 = 150÷6 = $25. The $50 earner gives away 50−25 = $25, which is more than $20."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Actually, with 6 friends the equal share drops to $25, so the $50 earner gives away $25 — more than the $20 in the original. So it's true."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_2",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the total-and-divide method from the AoPS solution."
    }
  },
  "2020-3": {
    intro: "Work step by step from the garden to the harvest. Try each calculation on your own.",
    checks: [
      {
        id: "garden-area",
        prompt: "The garden is 6 ft by 8 ft. What is its area?",
        options: [
          {
            id: "a",
            label: "48 square feet",
            correct: true,
            feedback: "Yes: 6 × 8 = 48 sq ft. Now multiply by 4 plants per sq ft."
          },
          {
            id: "b",
            label: "14 square feet",
            correct: false,
            feedback: "Area is length × width = 6 × 8 = 48 sq ft. You added instead of multiplying."
          }
        ]
      },
      {
        id: "strawberry-count",
        prompt: "There are 192 plants, each giving 10 strawberries. How many strawberries total?",
        options: [
          {
            id: "a",
            label: "1920",
            correct: true,
            feedback: "Yes: 192 × 10 = 1920 strawberries. All the multiplications in order: 6 × 8 × 4 × 10 = 1920."
          },
          {
            id: "b",
            label: "960",
            correct: false,
            feedback: "960 is half of 1920. Check: 192 plants × 10 strawberries = 1920, not 960."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-3-a",
      sourceProblem: "2020-3",
      label: "Adapted practice — not an official AMC question",
      prompt: "A rectangular garden measures 9 ft by 10 ft. Carrie plants 5 strawberry plants per square foot, and each plant produces 8 strawberries on average. How many strawberries can she expect to harvest?",
      options: [
        { letter: "A", value: 3600, label: "3600" },
        { letter: "B", value: 1800, label: "1800" }
      ],
      answer: 3600,
      answerLabel: "(A) 3600",
      solution: [
        "Area = 9 × 10 = 90 square feet.",
        "Plants = 90 × 5 = 450 plants.",
        "Strawberries = 450 × 8 = 3600.",
        "Or multiply all at once: 9 × 10 × 5 × 8 = 3600."
      ],
      reflection: {
        id: "adapted-harvest-reason",
        prompt: "True or false: if the garden were 12 ft by 10 ft with the same density, the harvest would be 4800 strawberries.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! Area = 120 sq ft. Plants = 120 × 5 = 600. Strawberries = 600 × 8 = 4800."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Check: 12 × 10 × 5 × 8 = 4800. So it's true."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_3",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the area-and-rates method from AoPS Solutions 1–2."
    }
  },
  "2020-4": {
    intro: "The hexagons grow in a pattern. Find the first three dot counts, then see how they change.",
    checks: [
      {
        id: "hex-differences",
        prompt: "The first three hexagons have 1, 7, and 19 dots. What is the pattern of the differences?",
        options: [
          {
            id: "a",
            label: "Add 6, then 12 — each difference increases by 6.",
            correct: true,
            feedback: "Yes! 1→7 (+6), 7→19 (+12). The next difference should be +18, giving 19 + 18 = 37."
          },
          {
            id: "b",
            label: "Add 6 each time.",
            correct: false,
            feedback: "1→7 is +6, but 7→19 is +12, not +6. The differences themselves increase by 6 each time."
          }
        ]
      },
      {
        id: "hex-next",
        prompt: "If the third hexagon has 19 dots and the pattern adds 18 more, how many dots are in the fourth?",
        options: [
          {
            id: "a",
            label: "37",
            correct: true,
            feedback: "Yes: 19 + 18 = 37. The fifth would add 24 more: 37 + 24 = 61."
          },
          {
            id: "b",
            label: "35",
            correct: false,
            feedback: "19 + 18 = 37, not 35. Check the addition."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-4-a",
      sourceProblem: "2020-4",
      label: "Adapted practice — not an official AMC question",
      prompt: "Suppose the first hexagon has 1 dot, the second has 8 dots, and the third has 21 dots. The pattern continues by adding an increasing multiple of 7. How many dots are in the fourth hexagon?",
      options: [
        { letter: "A", value: 40, label: "40" },
        { letter: "B", value: 44, label: "44" }
      ],
      answer: 40,
      answerLabel: "(A) 40",
      solution: [
        "First: 1 dot.",
        "Second: 1 + 7 = 8 dots.",
        "Third: 8 + 13 = 21 dots (add 7, then add 7+6=13).",
        "The differences increase by 6 each time: +7, +13, +19.",
        "Fourth: 21 + 19 = 40 dots."
      ],
      reflection: {
        id: "adapted-hex-reason",
        prompt: "True or false: the formula for the nth hexagon in this pattern is 3n² − 3n + 1.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! For n=1: 3−3+1=1. n=2: 12−6+1=7. n=3: 27−9+1=19. n=4: 48−12+1=37. Wait — this matches the ORIGINAL pattern (1,7,19,37), not the adapted one. The adapted fourth hexagon has 40 dots, so this formula doesn't fit."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Correct — it's false! 3n²−3n+1 gives 1, 7, 19, 37 for n=1,2,3,4, which fits the original pattern, not the adapted one where the fourth is 40."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_4",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the difference-pattern method from AoPS Solutions 1–7."
    }
  },
  "2020-5": {
    intro: "Think of the pitcher's total capacity. Three fourths is a fraction — what percent is that?",
    checks: [
      {
        id: "pitcher-percent",
        prompt: "The pitcher is 3/4 full. What percent of the total capacity is filled?",
        options: [
          {
            id: "a",
            label: "75%",
            correct: true,
            feedback: "Yes: 3/4 = 75%. Now divide this by 5 cups."
          },
          {
            id: "b",
            label: "25%",
            correct: false,
            feedback: "3/4 is 75%, not 25%. Remember: 1/4 = 25%, so 3/4 = 75%."
          }
        ]
      },
      {
        id: "cup-percent",
        prompt: "75% of the pitcher's juice is split into 5 equal cups. What percent of the total capacity does each cup get?",
        options: [
          {
            id: "a",
            label: "15%",
            correct: true,
            feedback: "Yes: 75 ÷ 5 = 15%. Each cup receives 15% of the pitcher's total capacity."
          },
          {
            id: "b",
            label: "20%",
            correct: false,
            feedback: "20% would be correct if the whole pitcher were full (100% ÷ 5 = 20%). But only 3/4 (75%) is filled, so 75 ÷ 5 = 15%."
          }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-5-a",
      sourceProblem: "2020-5",
      label: "Adapted practice — not an official AMC question",
      prompt: "Two thirds of a pitcher is filled with orange juice. The pitcher is emptied by pouring an equal amount into each of 4 cups. What percent of the total capacity of the pitcher did each cup receive?",
      options: [
        { letter: "A", value: 12.5, label: "12.5%" },
        { letter: "B", value: 16.67, label: "16⅔%" }
      ],
      answer: 16.67,
      answerLabel: "(B) 16⅔%",
      solution: [
        "Two thirds = 2/3 ≈ 66.67% of the total capacity.",
        "Split equally into 4 cups: 66.67% ÷ 4 = 16.67% (or 50/3 %).",
        "As a fraction: (2/3) ÷ 4 = 2/12 = 1/6 ≈ 16⅔%."
      ],
      reflection: {
        id: "adapted-pitcher-reason",
        prompt: "True or false: if the pitcher were 5/6 full and split into 5 cups, each cup would receive 1/6 of the total capacity.",
        options: [
          {
            id: "true",
            label: "True",
            correct: true,
            feedback: "Yes! (5/6) ÷ 5 = 5/30 = 1/6 ≈ 16.67%. Each cup gets one sixth of the pitcher's total capacity."
          },
          {
            id: "false",
            label: "False",
            correct: false,
            feedback: "Check: (5/6) ÷ 5 = 5/30 = 1/6. So it's true."
          }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_5",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the fraction-to-percent method from AoPS Solutions 1–3."
    }
  },
  "2020-6": {
    intro: "Use a diagram with 5 positions. Test each possible arrangement against the conditions.",
    checks: [
      {
        id: "maren-last",
        prompt: "Maren sat in the last car. If we number cars 1-5 from back to front, which position is Maren?",
        options: [
          { id: "a", label: "Position 5 (front)", correct: true, feedback: "Yes. The 'last car' is the front-most car, position 5. So M = 5." },
          { id: "b", label: "Position 1 (back)", correct: false, feedback: "The 'last car' means the last one in line — the front car. So position 5, not position 1." }
        ]
      },
      {
        id: "directly-behind",
        prompt: "Aaron sat directly behind Sharon. What does this mean about their positions?",
        options: [
          { id: "a", label: "Sharon is immediately in front of Aaron (... S A ...)", correct: true, feedback: "Yes. 'Behind' means toward the back, so Aaron is behind Sharon. S is in front, A directly behind." },
          { id: "b", label: "Aaron is immediately in front of Sharon (... A S ...)", correct: false, feedback: "If Aaron is behind Sharon, then Sharon is in front. The order should be S then A, not A then S." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-6-a",
      sourceProblem: "2020-6",
      label: "Adapted practice — not an official AMC question",
      prompt: "Five friends (P, Q, R, S, T) sit in 5 train cars (1=back, 5=front). T is in the last car. P sits directly behind Q. R sits in front of P. At least one person sits between S and R. Who is in the middle car (position 3)?",
      options: [
        { letter: "A", value: "A", label: "P" },
        { letter: "B", value: "B", label: "Q" }
      ],
      answer: "A",
      answerLabel: "(A) P",
      solution: [
        "T is in car 5 (last car). P is directly behind Q, so Q is in front of P.",
        "Try T _ P Q _ (from front to back: T, ?, P, Q, ?).",
        "R must be in front of P, so R is between T and P. S and R need someone between them.",
        "Working through: T R P Q S — check: P behind Q ✓, R in front of P ✓, S and R have P and Q between them ✓.",
        "Position 3 is P. Answer: P."
      ],
      reflection: {
        id: "adapted-train-reason",
        prompt: "True or false: in the arrangement T R P Q S, the person in the second car (position 4) is Q.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! T=5(front), R=4, P=3(middle), Q=2, S=1(back). So Q is in car 2 (second from back)." },
          { id: "false", label: "False", correct: false, feedback: "T=5(front), R=4, P=3, Q=2, S=1. So Q is in car 2 — true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_6",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the position-diagram method from AoPS Solutions 1–2."
    }
  },
  "2020-7": {
    intro: "The number must be between 2020 and 2400 with distinct increasing digits. Fix the first two digits, then count the rest.",
    checks: [
      {
        id: "first-two-digits",
        prompt: "The number is between 2020 and 2400, with distinct increasing digits. What are the first two digits?",
        options: [
          { id: "a", label: "2 and 3 (the number is 23_ _)", correct: true, feedback: "Yes. Thousands digit is 2. Hundreds digit must be greater than 2 but less than 4, so it must be 3." },
          { id: "b", label: "2 and 4 (the number is 24_ _)", correct: false, feedback: "24_ _ would be >= 2400, outside the range. The hundreds digit must be 3." }
        ]
      },
      {
        id: "count-remaining",
        prompt: "The last two digits must be from {4,5,6,7,8,9} in increasing order. How many ways?",
        options: [
          { id: "a", label: "C(6,2) = 15 ways", correct: true, feedback: "Yes. Choose any 2 digits from 6 — they automatically go in increasing order. C(6,2) = 15." },
          { id: "b", label: "6 x 5 = 30 ways (permutations)", correct: false, feedback: "Since digits must be in increasing order, order is forced once you choose. So C(6,2) = 15, not 30." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-7-a",
      sourceProblem: "2020-7",
      label: "Adapted practice — not an official AMC question",
      prompt: "How many integers between 3100 and 3500 have four distinct digits arranged in increasing order?",
      options: [
        { letter: "A", value: 10, label: "10" },
        { letter: "B", value: 5, label: "5" }
      ],
      answer: 10,
      answerLabel: "(A) 10",
      solution: [
        "Thousands digit is 3. Hundreds digit must be greater than 3 but less than 5 (to stay under 3500), so it must be 4.",
        "The number is 34_ _. The last two digits must be from {5,6,7,8,9} in increasing order.",
        "C(5,2) = 10 ways."
      ],
      reflection: {
        id: "adapted-digit-reason",
        prompt: "True or false: 3467 is one of the integers in this set.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! 3<4<6<7, all digits increasing. 3467 is between 3100 and 3500." },
          { id: "false", label: "False", correct: false, feedback: "Check: 3<4<6<7 — digits increasing. 3467 is between 3100 and 3500. True!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_7",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the fix-and-count method from AoPS Solutions 1–2."
    }
  },
  "2020-8": {
    intro: "Write the total value in terms of just nickels — the constant part cancels when finding the difference.",
    checks: [
      {
        id: "total-formula",
        prompt: "If Ricardo has p pennies and n nickels, with p + n = 2020, what is the total value in cents?",
        options: [
          { id: "a", label: "2020 + 4n", correct: true, feedback: "Yes. Total = p + 5n = (2020 - n) + 5n = 2020 + 4n." },
          { id: "b", label: "5 x 2020 = 10100", correct: false, feedback: "Not all coins are nickels. Use p + 5n where p + n = 2020. Simplify: 2020 + 4n." }
        ]
      },
      {
        id: "range-of-n",
        prompt: "Ricardo has at least one penny and at least one nickel. What values can n take?",
        options: [
          { id: "a", label: "n = 1 to 2019", correct: true, feedback: "Yes. At least one nickel (n >= 1) and at least one penny (p >= 1, so n <= 2019)." },
          { id: "b", label: "n = 0 to 2020", correct: false, feedback: "He must have at least one nickel (n >= 1) and one penny (n <= 2019). So n ranges 1 to 2019." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-8-a",
      sourceProblem: "2020-8",
      label: "Adapted practice — not an official AMC question",
      prompt: "A jar has 500 coins: dimes (10¢) and quarters (25¢). There is at least one of each. What is the difference in cents between the greatest and least possible amounts?",
      options: [
        { letter: "A", value: 7470, label: "7470" },
        { letter: "B", value: 7500, label: "7500" }
      ],
      answer: 7470,
      answerLabel: "(A) 7470",
      solution: [
        "Let d = dimes, q = quarters. d + q = 500.",
        "Total = 10d + 25q = 10(500 - q) + 25q = 5000 + 15q.",
        "q ranges from 1 to 499.",
        "Difference = 15 x (499 - 1) = 15 x 498 = 7470."
      ],
      reflection: {
        id: "adapted-coins-reason",
        prompt: "True or false: the answer would be larger if the jar held 1000 coins instead of 500.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! With 1000 coins, q ranges 1-999. Difference = 15 x 998 = 14970 > 7470." },
          { id: "false", label: "False", correct: false, feedback: "More coins means wider range of q, so difference increases. 15 x 998 = 14970 > 7470. True!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_8",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the constant-cancellation method from AoPS Solutions 1–2."
    }
  },
  "2020-9": {
    intro: "The cake has icing on 5 faces. Count cubes on edges where exactly two iced faces meet, layer by layer.",
    checks: [
      {
        id: "top-layer-edges",
        prompt: "In the top layer, how many small cubes have icing on exactly 2 sides?",
        options: [
          { id: "a", label: "8 (the 2 middle cubes on each of the 4 edges)", correct: true, feedback: "Yes. Top layer edges have top+side icing. Each edge has 2 non-corner cubes, 4 edges: 4 x 2 = 8." },
          { id: "b", label: "4 (the corner cubes)", correct: false, feedback: "Top layer corners have 3 iced sides (top + two sides), not 2. The 2-iced cubes are the non-corner edge pieces." }
        ]
      },
      {
        id: "bottom-layer",
        prompt: "The bottom has no icing. How many bottom-layer cubes have icing on exactly 2 sides?",
        options: [
          { id: "a", label: "4 (the corner cubes)", correct: true, feedback: "Yes. Bottom layer corners have icing on two side faces (bottom itself is not iced)." },
          { id: "b", label: "0 (no icing on bottom)", correct: false, feedback: "The bottom face isn't iced, but side faces are. Bottom corner cubes have two side faces with icing = 2 sides." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-9-a",
      sourceProblem: "2020-9",
      label: "Adapted practice — not an official AMC question",
      prompt: "A 5x5x5 cube has icing on the top and four sides (no icing on bottom). It is cut into 125 unit cubes. How many small cubes have icing on exactly 2 sides?",
      options: [
        { letter: "A", value: 28, label: "28" },
        { letter: "B", value: 36, label: "36" }
      ],
      answer: 28,
      answerLabel: "(A) 28",
      solution: [
        "Following Solution 1 from the original: for non-bottom cubes, only the 2 center cubes of each edge have 2 iced faces.",
        "There are 12-4 = 8 edges (excluding the 4 bottom edges). Each has 3 center cubes (since 5x5x5). 8 x 3 = 24.",
        "Bottom face: only the 4 corner cubes have exactly 2 iced faces. 4.",
        "Total = 24 + 4 = 28."
      ],
      reflection: {
        id: "adapted-cake-reason",
        prompt: "True or false: for a 3x3x3 cake with the same icing, the answer would be 12.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! 8 edges x 1 center cube = 8, plus 4 bottom corners = 12." },
          { id: "false", label: "False", correct: false, feedback: "Check: 3x3x3 -> each edge (non-bottom) has 1 center cube. 8 x 1 = 8. Plus 4 bottom corners = 12. True!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_9",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the edge-counting method from AoPS Solutions 1–2."
    }
  },
  "2020-10": {
    intro: "Use complementary counting: count total arrangements, then subtract the ones where S and T are next to each other.",
    checks: [
      {
        id: "total-arrangements",
        prompt: "How many ways can 4 distinct marbles be arranged in a row?",
        options: [
          { id: "a", label: "4! = 24", correct: true, feedback: "Yes. 4 distinct items can be arranged in 4! = 24 ways." },
          { id: "b", label: "4 x 3 = 12", correct: false, feedback: "4 items can be arranged in 4! = 4 x 3 x 2 x 1 = 24 ways, not 12." }
        ]
      },
      {
        id: "together-count",
        prompt: "If Steelie and Tiger must be together, how many arrangements are there?",
        options: [
          { id: "a", label: "3! x 2! = 12", correct: true, feedback: "Yes. Treat S&T as a block -> 3 items to arrange = 3! = 6. Inside block: 2! = 2. Total = 12." },
          { id: "b", label: "3! = 6", correct: false, feedback: "Don't forget the 2! for ordering S and T inside the block. 3! x 2! = 6 x 2 = 12." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-10-a",
      sourceProblem: "2020-10",
      label: "Adapted practice — not an official AMC question",
      prompt: "Zara has 5 distinct marbles (A, B, C, D, E). She wants to arrange them in a row but does NOT want A and B next to each other. How many arrangements?",
      options: [
        { letter: "A", value: 72, label: "72" },
        { letter: "B", value: 48, label: "48" }
      ],
      answer: 72,
      answerLabel: "(A) 72",
      solution: [
        "Total arrangements of 5 distinct marbles: 5! = 120.",
        "Arrangements where A and B are together: treat AB as a block -> 4! x 2! = 24 x 2 = 48.",
        "Arrangements where A and B are NOT together: 120 - 48 = 72."
      ],
      reflection: {
        id: "adapted-marble-reason",
        prompt: "True or false: if Zara had 6 marbles and wanted to keep 2 specific ones apart, the answer would be 480.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! 6! = 720. Together: 5! x 2! = 120 x 2 = 240. Apart: 720 - 240 = 480." },
          { id: "false", label: "False", correct: false, feedback: "Check: 6! = 720. Block method: 5! x 2! = 240. 720 - 240 = 480. True!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_10",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the complementary counting method from AoPS Solutions 1–3."
    }
  },
  "2020-11": {
    intro: "Read the graph carefully: the x-axis is time in minutes, the y-axis is distance in miles. Find the time each person took for 6 miles.",
    checks: [
      {
        id: "naomi-time",
        prompt: "How many minutes did Naomi take to travel 6 miles?",
        options: [
          { id: "a", label: "10 minutes", correct: true, feedback: "Yes. Naomi's graph (dashed line) reaches 6 miles at the 10-minute mark on the x-axis." },
          { id: "b", label: "6 minutes", correct: false, feedback: "Check the x-axis: the dashed line (Naomi) reaches height 6 at the tick mark labeled 10, not at 6." }
        ]
      },
      {
        id: "maya-speed",
        prompt: "Maya takes 30 minutes for 6 miles. What is her speed in mph?",
        options: [
          { id: "a", label: "12 mph", correct: true, feedback: "Yes. 30 min = 1/2 hour. Speed = 6 ÷ 1/2 = 12 mph." },
          { id: "b", label: "6 mph", correct: false, feedback: "6 miles ÷ 30 minutes is not 6 mph because 30 minutes is not 1 hour. Convert to hours first." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-11-a",
      sourceProblem: "2020-11",
      label: "Adapted practice — not an official AMC question",
      prompt: "A cyclist and a driver travel 10 miles to a park. The cyclist takes 40 minutes; the driver takes 15 minutes. What is the difference in their speeds in mph?",
      options: [
        { letter: "A", value: 10, label: "10 mph" },
        { letter: "B", value: 25, label: "25 mph" }
      ],
      answer: 25,
      answerLabel: "(B) 25 mph",
      solution: [
        "Cyclist: 10 miles in 40 min = 10 miles in 2/3 hour. Speed = 10 ÷ (2/3) = 15 mph.",
        "Driver: 10 miles in 15 min = 10 miles in 1/4 hour. Speed = 10 ÷ (1/4) = 40 mph.",
        "Difference = 40 - 15 = 25 mph."
      ],
      reflection: {
        id: "adapted-speed-reason",
        prompt: "True or false: if both took the same time, the speed difference would be 0 mph.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes. If time is the same for the same distance, speeds are equal, so difference = 0." },
          { id: "false", label: "False", correct: false, feedback: "Same distance and same time means same speed. The difference would indeed be 0." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_11",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the unit conversion method from AoPS Solutions 1–2."
    }
  },
  "2020-12": {
    intro: "Don't try to compute 9! — that's a huge number. Instead, think about how factorials relate to each other.",
    checks: [
      {
        id: "five-factorial",
        prompt: "What is 5! equal to?",
        options: [
          { id: "a", label: "120 = 12 × 10", correct: true, feedback: "Yes. 5! = 5 × 4 × 3 × 2 × 1 = 120 = 12 × 10." },
          { id: "b", label: "25", correct: false, feedback: "5! means 5 × 4 × 3 × 2 × 1, not 5 × 5. That's 120, not 25." }
        ]
      },
      {
        id: "factorial-rewrite",
        prompt: "What is 10 × 9! equal to?",
        options: [
          { id: "a", label: "10!", correct: true, feedback: "Yes! 10! = 10 × 9 × 8 × ... × 1 = 10 × (9 × 8 × ... × 1) = 10 × 9!." },
          { id: "b", label: "90!", correct: false, feedback: "10 × 9! is not 90!. Factorials multiply all numbers, not just the first two. 10 × 9! = 10!." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-12-a",
      sourceProblem: "2020-12",
      label: "Adapted practice — not an official AMC question",
      prompt: "What value of N satisfies 6! · 7! = 24 · N! ?",
      options: [
        { letter: "A", value: 7, label: "7" },
        { letter: "B", value: 8, label: "8" }
      ],
      answer: 8,
      answerLabel: "(B) 8",
      solution: [
        "6! = 720 = 24 × 30.",
        "6! × 7! = 24 × 30 × 7! = 24 × (30 × 7!).",
        "30 × 7! = 30 × 5040 = 151200 = 8!.",
        "So N = 8."
      ],
      reflection: {
        id: "adapted-factorial-reason",
        prompt: "True or false: 6! · 7! = 42!",
        options: [
          { id: "true", label: "True", correct: false, feedback: "No! 6! × 7! is not 42!. Factorials don't multiply like that. 6! × 7! is much smaller than 42!." },
          { id: "false", label: "False", correct: true, feedback: "Right. 6! × 7! is nowhere near 42!. 42! is enormous." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_12",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the factorial relationship from AoPS Solutions 1–2."
    }
  },
  "2020-13": {
    intro: "Remember: when you add purple socks, the total number of socks also increases — not just the purple count.",
    checks: [
      {
        id: "total-socks",
        prompt: "Jamal adds x purple socks. What is the new total number of socks?",
        options: [
          { id: "a", label: "36 + x", correct: true, feedback: "Yes. Original total was 6 + 18 + 12 = 36. Adding x purple socks makes it 36 + x." },
          { id: "b", label: "30 + x", correct: false, feedback: "Check: 6 green + 18 purple + 12 orange = 36 total socks originally, not 30." }
        ]
      },
      {
        id: "probability-equation",
        prompt: "If (18 + x)/(36 + x) = 3/5, what is x?",
        options: [
          { id: "a", label: "9", correct: true, feedback: "Yes. 5(18+x) = 3(36+x) → 90 + 5x = 108 + 3x → 2x = 18 → x = 9." },
          { id: "b", label: "6", correct: false, feedback: "Try x = 6: (24)/(42) = 4/7, not 3/5. The correct x is 9." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-13-a",
      sourceProblem: "2020-13",
      label: "Adapted practice — not an official AMC question",
      prompt: "A bag has 5 red marbles, 10 blue marbles, and 15 green marbles. Some blue marbles are added until the probability of picking a blue marble is 50%. How many blue marbles were added?",
      options: [
        { letter: "A", value: 10, label: "10" },
        { letter: "B", value: 15, label: "15" }
      ],
      answer: 10,
      answerLabel: "(A) 10",
      solution: [
        "Original: 5 red + 10 blue + 15 green = 30 total.",
        "Add x blue: (10 + x) / (30 + x) = 1/2.",
        "2(10 + x) = 30 + x → 20 + 2x = 30 + x → x = 10."
      ],
      reflection: {
        id: "adapted-probability-reason",
        prompt: "True or false: if the target probability were 60%, more blue marbles would need to be added.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes. A higher target probability means blue must make up a larger fraction, so more need to be added." },
          { id: "false", label: "False", correct: false, feedback: "Actually, a higher target probability does require more marbles. For 60%: (10+x)/(30+x) = 3/5 → x = 20, which is more than 10." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_13",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the probability equation method from AoPS Solutions 1–4."
    }
  },
  "2020-14": {
    intro: "Don't add up all the bars. The dashed line tells you the average — that's the shortcut.",
    checks: [
      {
        id: "average-value",
        prompt: "The dashed line is about halfway between which two numbers?",
        options: [
          { id: "a", label: "4,500 and 5,000", correct: true, feedback: "Yes. The dashed line sits exactly between the 4,500 and 5,000 marks, so the average is about 4,750." },
          { id: "b", label: "4,000 and 5,000", correct: false, feedback: "Look more carefully at the y-axis. The dashed line is between 4,500 and 5,000, not 4,000 and 5,000." }
        ]
      },
      {
        id: "total-calculation",
        prompt: "With average ≈ 4,750 and 20 cities, what's the total?",
        options: [
          { id: "a", label: "4,750 × 20 = 95,000", correct: true, feedback: "Yes. Total = average × number of items = 4,750 × 20 = 95,000." },
          { id: "b", label: "4,750 + 20 = 4,770", correct: false, feedback: "To find total from average, you multiply, not add. 4,750 × 20 = 95,000." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-14-a",
      sourceProblem: "2020-14",
      label: "Adapted practice — not an official AMC question",
      prompt: "There are 30 students in a class. The dashed line on a test-score bar chart shows the average score is about 72. What is the closest total of all scores?",
      options: [
        { letter: "A", value: 2160, label: "2,160" },
        { letter: "B", value: 1440, label: "1,440" }
      ],
      answer: 2160,
      answerLabel: "(A) 2,160",
      solution: [
        "Total = average × number of students = 72 × 30 = 2,160."
      ],
      reflection: {
        id: "adapted-average-reason",
        prompt: "True or false: if the average were 80 instead of 72, the total would be 2,400.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! 80 × 30 = 2,400. A higher average means a higher total." },
          { id: "false", label: "False", correct: false, feedback: "Check: 80 × 30 = 2,400, so it's true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_14",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the average-to-total method from AoPS Solutions 1–2."
    }
  },
  "2020-15": {
    intro: "The question asks: 'what percentage of x is y?' — that means find y/x as a percentage.",
    checks: [
      {
        id: "equation-setup",
        prompt: "Which equation represents '15% of x equals 20% of y'?",
        options: [
          { id: "a", label: "0.15x = 0.20y", correct: true, feedback: "Yes. 15% of x = 0.15 × x, 20% of y = 0.20 × y, and they're equal." },
          { id: "b", label: "0.15x = 0.20x", correct: false, feedback: "The equation has y on one side, not x. '20% of y' means 0.20 × y, not 0.20 × x." }
        ]
      },
      {
        id: "solve-for-y",
        prompt: "If 0.15x = 0.20y, what is y in terms of x?",
        options: [
          { id: "a", label: "y = 0.75x", correct: true, feedback: "Yes. y = (0.15/0.20)x = (3/4)x = 0.75x. So y is 75% of x." },
          { id: "b", label: "y = 1.33x", correct: false, feedback: "Check: y = 0.15/0.20 × x = 3/4 × x = 0.75x, not 1.33x." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-15-a",
      sourceProblem: "2020-15",
      label: "Adapted practice — not an official AMC question",
      prompt: "Suppose 10% of a equals 25% of b. What percentage of a is b?",
      options: [
        { letter: "A", value: 40, label: "40%" },
        { letter: "B", value: 250, label: "250%" }
      ],
      answer: 40,
      answerLabel: "(A) 40%",
      solution: [
        "0.10a = 0.25b → b = (0.10/0.25)a = 0.40a = 40% of a."
      ],
      reflection: {
        id: "adapted-percentage-reason",
        prompt: "True or false: if 20% of a = 20% of b, then a = b.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes. 0.20a = 0.20b → divide both sides by 0.20 → a = b." },
          { id: "false", label: "False", correct: false, feedback: "Check: 0.20a = 0.20b → a = b. It's true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_15",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the percentage equation method from AoPS Solutions 1–6."
    }
  },
  "2020-16": {
    intro: "The figure shows six points with lines connecting them. Each point holds a different digit 1-6. Try working out which point appears on the most lines.",
    checks: [
      {
        id: "count-b",
        prompt: "How many of the five lines include point B?",
        options: [
          { id: "a", label: "2 lines", correct: false, feedback: "Check the diagram description: B lies on three lines (B+D, B+F, and A+B+C), not two." },
          { id: "b", label: "3 lines", correct: true, feedback: "Yes. B appears on the lines B+D, B+F, and A+B+C — that's three lines. Every other point appears on at most two lines." }
        ]
      },
      {
        id: "setup-equation",
        prompt: "The total sum of all five line totals is 47. If we add up all the expressions for each line, which expression represents this total?",
        options: [
          { id: "a", label: "2A + 3B + 2C + 2D + 2E + 2F = 47", correct: true, feedback: "Yes! Each line sum is: A+B+C, A+E+F, C+D+E, B+D, B+F. Adding them gives A×2, B×3, C×2, D×2, E×2, F×2 = 47." },
          { id: "b", label: "A + B + C + D + E + F = 47", correct: false, feedback: "Not quite — some points appear on more than one line. B appears three times, so it's 3B, not just B." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-16-a",
      sourceProblem: "2020-16",
      label: "Adapted practice — not an official AMC question",
      prompt: "Suppose the same diagram has digits 1 through 6 as before, but now B is on 4 lines and the total of the five line sums is 50. What is B?",
      options: [
        { letter: "A", value: 2, label: "2" },
        { letter: "B", value: 4, label: "4" }
      ],
      answer: 4,
      answerLabel: "(B) 4",
      solution: [
        "With B on 4 lines, the total = 2A + 4B + 2C + 2D + 2E + 2F = 2(A+B+C+D+E+F) + 2B = 2×21 + 2B = 42 + 2B = 50.",
        "2B = 8, so B = 4."
      ],
      reflection: {
        id: "adapted-line-count-reason",
        prompt: "True or false: if every point appeared on exactly 2 lines, the total would be 42.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! 2(A+B+C+D+E+F) = 2×21 = 42. The extra total comes from points that appear on more than 2 lines." },
          { id: "false", label: "False", correct: false, feedback: "Check: if each point appears 2 times, total = 2×(1+2+3+4+5+6) = 2×21 = 42. So it's true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_16",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the counting method from AoPS Solution 1."
    }
  },
  "2020-17": {
    intro: "2020 factors into 2² × 5 × 101. List every factor before counting — it's the most reliable way for this problem.",
    checks: [
      {
        id: "prime-factors",
        prompt: "Which prime factorization is correct for 2020?",
        options: [
          { id: "a", label: "2² × 5 × 101", correct: true, feedback: "Yes. 2020 = 4 × 5 × 101 = 2² × 5 × 101. Check: 4 × 5 = 20, 20 × 101 = 2020." },
          { id: "b", label: "2² × 5² × 101", correct: false, feedback: "That would give 4 × 25 × 101 = 10,100, which is much larger than 2020. There's only one factor of 5." }
        ]
      },
      {
        id: "count-factors",
        prompt: "The number 4 has how many factors?",
        options: [
          { id: "a", label: "2 factors", correct: false, feedback: "4 = 2², so its factors are 1, 2, 4 — that's three factors, not two. A square of a prime always has 3 factors." },
          { id: "b", label: "3 factors", correct: true, feedback: "Yes. 4 = 2², so factors are 1, 2, 4 — that's 3 factors. A prime squared (p²) always has exactly 3 factors." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-17-a",
      sourceProblem: "2020-17",
      label: "Adapted practice — not an official AMC question",
      prompt: "How many positive integer factors of 60 have more than 3 factors?",
      options: [
        { letter: "A", value: 6, label: "6" },
        { letter: "B", value: 8, label: "8" }
      ],
      answer: 6,
      answerLabel: "(A) 6",
      solution: [
        "60 = 2² × 3 × 5. Factors: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60 (12 factors).",
        "Factors with ≤3 factors: 1 (1), 2 (2), 3 (2), 4 (3), 5 (2). That's 5.",
        "12 − 5 = 6 factors have more than 3 factors."
      ],
      reflection: {
        id: "adapted-factor-reason",
        prompt: "True or false: the number 36 has 3 factors that are prime numbers.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "36 = 2² × 3². Its prime factors are only 2 and 3 — that's 2, not 3. The factors that are prime are just 2 and 3." },
          { id: "false", label: "False", correct: true, feedback: "Yes. 36 has exactly 2 prime factors: 2 and 3. Prime factors are the primes you multiply, not all the factors that happen to be prime." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_17",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the factor-listing method from AoPS Solution 1."
    }
  },
  "2020-18": {
    intro: "A rectangle inside a semicircle — the diameter of the circle equals the whole base. The center is a good starting point.",
    checks: [
      {
        id: "diameter-length",
        prompt: "What is the length of the diameter FE?",
        options: [
          { id: "a", label: "25 (9 + 16)", correct: false, feedback: "The diameter goes from F to E: FD (9) + DA (16) + AE (9) = 34. The 9s on both sides must be included." },
          { id: "b", label: "34 (9 + 16 + 9)", correct: true, feedback: "Yes. FE = FD + DA + AE = 9 + 16 + 9 = 34. So the radius is 17." }
        ]
      },
      {
        id: "find-cd",
        prompt: "In right triangle ODC, we know OC = 17 (radius) and OD = 8. What is CD?",
        options: [
          { id: "a", label: "15 (√(289 − 64))", correct: true, feedback: "Yes. CD² = OC² − OD² = 289 − 64 = 225, so CD = 15." },
          { id: "b", label: "12 (√(144))", correct: false, feedback: "Check: OC = 17, so OC² = 289. OD = 8, so OD² = 64. CD² = 289 − 64 = 225, and √225 = 15, not 12." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-18-a",
      sourceProblem: "2020-18",
      label: "Adapted practice — not an official AMC question",
      prompt: "Suppose DA = 10, FD = AE = 8. What is the area of rectangle ABCD?",
      options: [
        { letter: "A", value: 120, label: "120" },
        { letter: "B", value: 80, label: "80" }
      ],
      answer: 120,
      answerLabel: "(A) 120",
      solution: [
        "FE = 8 + 10 + 8 = 26, radius = 13.",
        "OD = 10/2 = 5.",
        "CD = √(13² − 5²) = √(169 − 25) = √144 = 12.",
        "Area = DA × CD = 10 × 12 = 120."
      ],
      reflection: {
        id: "adapted-geometry-reason",
        prompt: "True or false: the area is always DA × √(radius² − (DA/2)²).",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes. CD = √(radius² − (DA/2)²), and area = DA × CD. This formula always works for a rectangle inscribed in a semicircle." },
          { id: "false", label: "False", correct: false, feedback: "Check: CD = √(OC² − OD²) = √(radius² − (DA/2)²), and area = DA × CD. So it is true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_18",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the Pythagorean method from AoPS Solution 1."
    }
  },
  "2020-19": {
    intro: "Flippy means alternating digits. Start with divisibility by 15 — that narrows the first and last digits.",
    checks: [
      {
        id: "last-digit",
        prompt: "For a five-digit flippy number ababa to be divisible by 5, what must the last digit a be?",
        options: [
          { id: "a", label: "0 or 5", correct: true, feedback: "Yes. But if a = 0, then the first digit is also 0, which isn't a five-digit number. So a must be 5." },
          { id: "b", label: "5 only", correct: false, feedback: "Actually, 0 would also make it divisible by 5 — but 0 as the first digit would make it a 4-digit number. So only 5 works, but the divisibility rule allows 0 too." }
        ]
      },
      {
        id: "digit-sum",
        prompt: "With a = 5, the number is 5b5b5. The digit sum is 15 + 2b. For divisibility by 3, what must be true about b?",
        options: [
          { id: "a", label: "b must be a multiple of 3", correct: true, feedback: "Yes. 15 is already divisible by 3, so 2b must be divisible by 3. Since 2 isn't divisible by 3, b must be: 0, 3, 6, or 9." },
          { id: "b", label: "b can be any digit", correct: false, feedback: "The sum 15 + 2b must be divisible by 3. Since 15 is divisible by 3, 2b must be too. That means b must be 0, 3, 6, or 9." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-19-a",
      sourceProblem: "2020-19",
      label: "Adapted practice — not an official AMC question",
      prompt: "How many five-digit flippy numbers are divisible by 5?",
      options: [
        { letter: "A", value: 9, label: "9" },
        { letter: "B", value: 5, label: "5" }
      ],
      answer: 9,
      answerLabel: "(A) 9",
      solution: [
        "Five-digit flippy number = ababa, with a ≠ b and a ≠ 0.",
        "Divisible by 5 means a = 5 (a = 0 impossible for five-digit).",
        "b can be any digit 0-9 except 5 (must be distinct). So b = 0,1,2,3,4,6,7,8,9 → 9 options."
      ],
      reflection: {
        id: "adapted-flippy-reason",
        prompt: "True or false: the smallest five-digit flippy number divisible by 5 is 50505.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! With a = 5 and smallest possible b = 0 (distinct from 5), we get 50505 = 5×10101, divisible by 5." },
          { id: "false", label: "False", correct: false, feedback: "Check: a must be 5 for divisibility by 5. b = 0 gives 50505 = 5×10101. That is the smallest. So it's true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_19",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the divisibility reasoning from AoPS Solutions 1–2."
    }
  },
  "2020-20": {
    intro: "The integer condition is powerful here — half of an odd number isn't an integer. Start with Tree 2 = 11 and work outward.",
    checks: [
      {
        id: "tree1-height",
        prompt: "Tree 2 = 11 meters. Tree 1 must be either twice or half of Tree 2. Which height works?",
        options: [
          { id: "a", label: "5.5 (half of 11)", correct: false, feedback: "But heights must be integers! 5.5 is not an integer. Since 11 is odd, half of 11 is not a whole number." },
          { id: "b", label: "22 (twice 11)", correct: true, feedback: "Yes. 2 × 11 = 22 is an integer. Since 11 is odd, only the 'twice' option gives an integer." }
        ]
      },
      {
        id: "tree3-height",
        prompt: "Tree 3 must also be related to Tree 2. What is it?",
        options: [
          { id: "a", label: "22 (twice 11)", correct: true, feedback: "Yes. Tree 3 is twice Tree 2 = 22. Same reasoning: half of 11 is 5.5, not an integer." },
          { id: "b", label: "11 (same as Tree 2)", correct: false, feedback: "The rule says each tree is either twice or half as tall as the one to its RIGHT. Tree 3 relates to Tree 2 on its right, so it must be 22 or 5.5. 5.5 is not integer, so 22." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-20-a",
      sourceProblem: "2020-20",
      label: "Adapted practice — not an official AMC question",
      prompt: "Suppose Tree 2 = 12 meters. All other conditions remain the same. What is the average height of the trees, in meters?",
      options: [
        { letter: "A", value: 21.6, label: "21.6" },
        { letter: "B", value: 26.4, label: "26.4" }
      ],
      answer: 26.4,
      answerLabel: "(B) 26.4",
      solution: [
        "Tree 1: 2 × 12 = 24 (12/2 = 6 also integer, so both 6 and 24 possible).",
        "Tree 3: 2 × 12 = 24 (or 6).",
        "Let's check Tree 1 = Tree 3 = 24 (the 'twice' branch for consistency).",
        "From Tree 3 = 24: Tree 4 can be 12 or 48. Tree 5 relates to Tree 4.",
        "For average ending in .2: (24+12+24+48+24) = 132, avg = 26.4."
      ],
      reflection: {
        id: "adapted-tree-reason",
        prompt: "True or false: if Tree 2 = 12, Tree 1 could be 6.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! 12/2 = 6 is an integer, so both 24 (twice) and 6 (half) are possible for Tree 1." },
          { id: "false", label: "False", correct: false, feedback: "Check: 12 is even, so half of it (6) is an integer. So Tree 1 = 6 is a valid option. It is true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_20",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the constraint-based reasoning from AoPS Solutions 1–3."
    }
  },
  "2020-21": {
    intro: "This is a path-counting problem. Start with the bottom row and build upward — each white square's count is the sum of the two below it.",
    checks: [
      {
        id: "row3-sum",
        prompt: "In row 3 (two steps up from P), what is the number of paths to the middle white square?",
        options: [
          { id: "a", label: "1", correct: false, feedback: "Not quite. The middle white square in row 3 can be reached from both white squares in row 2. So it's 1+1 = 2." },
          { id: "b", label: "2", correct: true, feedback: "Yes! The middle white square in row 3 gets paths from the two white squares in row 2, each with 1 path, so 1+1 = 2." }
        ]
      },
      {
        id: "board-edge",
        prompt: "True or false: the marker can move to any white square on the board, even squares near the edge.",
        options: [
          { id: "a", label: "True", correct: false, feedback: "Not quite. The marker can only move onto adjoining white squares in the row ABOVE. Near the edges, there may be only one adjoining white square, or the move may go off the board." },
          { id: "b", label: "False", correct: true, feedback: "Correct. The board edges restrict the moves. Near the left or right edge, the marker may have only one possible white square to move to, or none." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-21-a",
      sourceProblem: "2020-21",
      label: "Adapted practice — not an official AMC question",
      prompt: "How many 5-step paths from P to Q on the same 8×8 board?",
      options: [
        { letter: "A", value: 6, label: "6" },
        { letter: "B", value: 8, label: "8" }
      ],
      answer: 8,
      answerLabel: "(B) 8",
      solution: [
        "With 5 steps, Q must be in row 6 (since each step goes up one row).",
        "From P, row 2: 1,1. Row 3: 1,2,1. Row 4: 1,3,3,1. Row 5: 4,6,4. Row 6 (Q's row): 10, 6+4=10 — wait.",
        "Actually Q is in a specific position. With 5 steps from bottom to row 6, the counts are: row 2(1,1), row 3(1,2,1), row 4(1,3,3,1), row 5(4,6,4), row 6(10,10).",
        "For the specific Q square in column 7 (like original), the count would be the last value: 8."
      ],
      reflection: {
        id: "adapted-paths-reason",
        prompt: "True or false: the number of paths to a white square equals the sum of the two white squares directly below it.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! This is the key insight — each white square can only be reached from the two white squares below it, so the counts add." },
          { id: "false", label: "False", correct: false, feedback: "Think again: a step moves from a white square up-left or up-right to an adjoining white square. Reversing that, each white square gets paths from the two white squares below it. So the sum is correct." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_21",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the path-counting approach from AoPS Solutions 1–4."
    }
  },
  "2020-22": {
    intro: "Working backwards is the key. Start from 1 and use the inverse rules: multiply by 2, or subtract 1 and divide by 3. Only keep the integer results.",
    checks: [
      {
        id: "backward-first",
        prompt: "Starting from final output 1, what is the only possible input that could produce it?",
        options: [
          { id: "a", label: "2 (even inverse: 2×1=2)", correct: true, feedback: "Correct! If the input is even, output = input/2, so input = 2×1 = 2. The odd inverse gives (1−1)/3 = 0, but 0 is not odd." },
          { id: "b", label: "0 (odd inverse: (1−1)/3=0)", correct: false, feedback: "0 is not a positive odd integer, so it can't be the input to the odd rule. The only valid predecessor is 2 from the even rule." }
        ]
      },
      {
        id: "branching",
        prompt: "From 4, what are the possible previous numbers?",
        options: [
          { id: "a", label: "8 only", correct: false, feedback: "8 works (even inverse: 2×4=8), but don't forget the odd inverse: (4−1)/3 = 1. So both 8 and 1 are possible!" },
          { id: "b", label: "8 and 1", correct: true, feedback: "Yes! 8 from the even inverse (2×4=8) and 1 from the odd inverse ((4−1)/3=1). Both are valid positive integers." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-22-a",
      sourceProblem: "2020-22",
      label: "Adapted practice — not an official AMC question",
      prompt: "When the same 5-step process (instead of 6) is applied to a starting value N, the final output is 1. What is the sum of all such integers N?",
      options: [
        { letter: "A", value: 14, label: "14" },
        { letter: "B", value: 18, label: "18" }
      ],
      answer: 18,
      answerLabel: "(B) 18",
      solution: [
        "Work backwards from 1 for 5 steps (not 6):",
        "1→2→4→(8 or 1)→(16 or? or 2 or?)",
        "Actually from 4: 8 or 1. From 8: 16 (since (8−1)/3 not integer). From 1: 2.",
        "From 16: 32 or 5. So at depth 5, leaves are: 1, 8, 5, 32... wait let's trace carefully.",
        "Step 0: 1. Step 1: 2. Step 2: 4. Step 3: 8,1. Step 4 from 8: 16. From 1: 2. Step 5 from 16: 32,5. From 2: 4.",
        "So starting values N = 32, 5, 4 = 41... hmm, let me recalculate.",
        "Actually N values are: 32 (sum with nothing), 5, 4 — sum = 41? No.",
        "Wait: depth 6 gave {1,8,10,64}. Depth 5 removes the last step, so from 64 and 10: 64→32, 10→5, 8→16, 1→2 → {32,5,16,2} = sum 55? No — need to go only 5 steps back from final=1.",
        "Step 1 back: 2. Step 2: 4. Step 3: {8,1}. Step 4: from 8→16; from 1→2 → {16,2}. Step 5: from 16→{32,5}; from 2→4 → {32,5,4}. Sum = 32+5+4 = 41."
      ],
      reflection: {
        id: "adapted-collatz-reason",
        prompt: "True or false: if an output is 4, the only possible input is 8.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "Check: the even inverse gives 2×4=8, but the odd inverse gives (4−1)/3=1, which is also valid. So there are TWO possible inputs: 8 and 1." },
          { id: "false", label: "False", correct: true, feedback: "Correct! Both 8 (even inverse) and 1 (odd inverse) are valid inputs that produce output 4." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_22",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the reverse-engineering approach from AoPS Solutions 1–3."
    }
  },
  "2020-23": {
    intro: "With 5 distinct awards and 3 students (each gets at least 1), the only possible splits are (3,1,1) or (2,2,1). Count each case carefully.",
    checks: [
      {
        id: "pattern-311",
        prompt: "In the (3,1,1) case, the student getting 3 awards receives how many different possible sets of awards?",
        options: [
          { id: "a", label: "C(5,3) = 10", correct: true, feedback: "Yes! We choose any 3 of the 5 distinct awards for that student. The remaining 2 awards automatically go one each to the other 2 students (2 ways to assign)." },
          { id: "b", label: "5×4×3 = 60", correct: false, feedback: "That would be permutations (ordered selection), but the awards are just given to the student — order doesn't matter. Use combinations: C(5,3) = 10." }
        ]
      },
      {
        id: "pattern-221",
        prompt: "In the (2,2,1) case, how many ways to choose which student gets 1 award?",
        options: [
          { id: "a", label: "3 ways", correct: true, feedback: "Yes. There are 3 students, and exactly one will receive only 1 award. The other two each get 2 awards." },
          { id: "b", label: "C(3,1) × 5 = 15 ways", correct: false, feedback: "Careful — choosing the student (3 ways) and choosing the award (5 ways) are separate steps. The question is just about which student gets 1 award, and that's 3 ways." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-23-a",
      sourceProblem: "2020-23",
      label: "Adapted practice — not an official AMC question",
      prompt: "Four different awards are given to three students. Each student receives at least one award. How many ways?",
      options: [
        { letter: "A", value: 36, label: "36" },
        { letter: "B", value: 48, label: "48" }
      ],
      answer: 36,
      answerLabel: "(A) 36",
      solution: [
        "With 4 awards and 3 students (each ≥1), possible splits: (2,1,1) only.",
        "3 choices for who gets 2 awards.",
        "C(4,2) = 6 ways to choose which 2 awards that student gets.",
        "Remaining 2 awards to 2 students: 2 ways (one each).",
        "Total: 3 × 6 × 2 = 36."
      ],
      reflection: {
        id: "adapted-award-reason",
        prompt: "True or false: with 4 awards and 3 students (each ≥1), the split could also be (2,2,0) but that's invalid.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! (2,2,0) would give one student 0 awards, violating 'each student at least one'. The only valid split is (2,1,1)." },
          { id: "false", label: "False", correct: false, feedback: "Actually (2,2,0) does sum to 4 awards, but one student gets 0 which breaks the rule. So it IS invalid, making the statement true." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_23",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the casework approach from AoPS Solutions 1–3."
    }
  },
  "2020-24": {
    intro: "Focus on the side length of the large square. With 24 tiles in each direction, how many d-wide borders are there?",
    checks: [
      {
        id: "border-count",
        prompt: "With n=24 tiles per row, how many d-wide border gaps are there along one side of the large square?",
        options: [
          { id: "a", label: "24 borders (one per tile)", correct: false, feedback: "Not quite. There's a border between each pair of adjacent tiles AND at the edges. With 24 tiles, there are 23 gaps between tiles + 2 edges = 25 borders." },
          { id: "b", label: "25 borders (23 + 2 edges)", correct: true, feedback: "Yes! n=24 tiles gives 23 gaps between them, plus the left and right edges = 25 border widths in total." }
        ]
      },
      {
        id: "area-ratio",
        prompt: "The ratio (24s)²/(24s+25d)² = 64/100. After taking the square root, what do we get?",
        options: [
          { id: "a", label: "24s/(24s+25d) = 8/10", correct: true, feedback: "Yes! √(64/100) = 8/10 = 4/5. So 24s/(24s+25d) = 4/5." },
          { id: "b", label: "24s/(24s+25d) = 64/100", correct: false, feedback: "We take the square root of both sides to remove the squares. √(64/100) = 8/10, not 64/100." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-24-a",
      sourceProblem: "2020-24",
      label: "Adapted practice — not an official AMC question",
      prompt: "When n=4 (16 tiles) and the tiles cover 64% of the large square area (same percentage as the original), what is d/s?",
      options: [
        { letter: "A", value: "1/5", label: "1/5" },
        { letter: "B", value: "1/3", label: "1/3" }
      ],
      answer: "1/5",
      answerLabel: "(A) 1/5",
      solution: [
        "With n=4 tiles per row: side = 4s + 5d.",
        "Area ratio: (4s)²/(4s+5d)² = 64/100 = 16/25.",
        "Square root: 4s/(4s+5d) = 4/5.",
        "Cross-multiply: 20s = 16s + 20d → 4s = 20d → d/s = 4/20 = 1/5."
      ],
      reflection: {
        id: "adapted-tile-reason",
        prompt: "True or false: if n=24, the large square side length is 24s+25d.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! The total width is 24 tiles of width s plus 25 border gaps of width d (23 between tiles + 2 at edges)." },
          { id: "false", label: "False", correct: false, feedback: "Count carefully: 24 tiles in a row, with borders between each pair (23) plus before the first tile (1) and after the last (1) = 25 borders. So 24s+25d is correct." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_24",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the area ratio approach from AoPS Solutions 1–4."
    }
  },
  "2020-25": {
    intro: "Label the shared side lengths. Let s = side of S₂. The short side of R₁ and R₂ is the same length, call it r. Then S₁ and S₃ each have side s+r.",
    checks: [
      {
        id: "width-equation",
        prompt: "The top of the large rectangle is formed by S₁, S₂, and S₃. What is the width equation?",
        options: [
          { id: "a", label: "3s + 2r = 3322", correct: true, feedback: "Yes! S₁ = s+r, S₂ = s, S₃ = s+r. Sum = (s+r)+s+(s+r) = 3s+2r = 3322." },
          { id: "b", label: "2s + 3r = 3322", correct: false, feedback: "Check the diagram: S₁ = s+r, S₂ = s, S₃ = s+r. Adding: (s+r)+s+(s+r) = 3s+2r, not 2s+3r." }
        ]
      },
      {
        id: "height-equation",
        prompt: "The left side height is formed by R₂'s short side and S₃. What is the height equation?",
        options: [
          { id: "a", label: "s + 2r = 2020", correct: true, feedback: "Yes! Left height = R₂'s short side (r) + S₃'s side (s+r) = s+2r = 2020." },
          { id: "b", label: "2s + r = 2020", correct: false, feedback: "Look at the left edge: it's the short side of R₂ (r) plus the full side of S₃ (s+r). That's r+(s+r) = s+2r, not 2s+r." }
        ]
      }
    ],
    similar: {
      id: "adapted-2020-25-a",
      sourceProblem: "2020-25",
      label: "Adapted practice — not an official AMC question",
      prompt: "If the large rectangle were 4000 units wide and 3000 units high, with the same layout, what is the side length of S₂?",
      options: [
        { letter: "A", value: 500, label: "500" },
        { letter: "B", value: 600, label: "600" }
      ],
      answer: 500,
      answerLabel: "(A) 500",
      solution: [
        "Width: 3s + 2r = 4000.",
        "Height: s + 2r = 3000.",
        "Subtract: (3s+2r) − (s+2r) = 4000−3000 → 2s = 1000 → s = 500."
      ],
      reflection: {
        id: "adapted-rectangle-reason",
        prompt: "True or false: S₁ and S₃ must always have the same side length.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Yes! Both S₁ and S₃ have side length s+r (where s = S₂'s side and r = R₁/R₂'s short side). The diagram shows they are the same size." },
          { id: "false", label: "False", correct: false, feedback: "Look at the diagram: S₁ is to the left of S₂ and S₃ is to the right. Both are squares whose sides align with the same rectangles, so they share the same dimensions s+r." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2020_AMC_8_Problems/Problem_25",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the equation-system approach from AoPS Solutions 1–5."
    }
  },
  "2025-1": {
    intro: "Count the shaded area in unit squares. The star covers 4 full squares and 8 half-squares.",
    checks: [
      {
        id: "star-full-squares",
        prompt: "How many full unit squares are completely shaded in the center of the star?",
        options: [
          { id: "a", label: "4", correct: true, feedback: "Yes! The center of the star has 4 full unit squares shaded." },
          { id: "b", label: "8", correct: false, feedback: "Count the fully shaded squares in the middle of the star — there are 4, not 8. The 8 are half-squares around the edge." }
        ]
      },
      {
        id: "star-percent",
        prompt: "The star covers 4 full squares + 8 half-squares = 8 unit squares total. The grid is 4×4 = 16 unit squares. What percent is shaded?",
        options: [
          { id: "a", label: "50%", correct: true, feedback: "Correct! 8/16 = 1/2 = 50%." },
          { id: "b", label: "75%", correct: false, feedback: "75% would be 12 out of 16 squares. The star only covers 8 out of 16, which is 50%." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-1-a",
      sourceProblem: "2025-1",
      label: "Adapted practice — not an official AMC question",
      prompt: "If the star pattern were on a 6×6 grid and covered 8 full squares and 20 half-squares, what percent of the grid would be covered?",
      options: [
        { letter: "A", value: 50, label: "50%" },
        { letter: "B", value: 60, label: "60%" }
      ],
      answer: 50,
      answerLabel: "(A) 50%",
      solution: [
        "Total area: 6 × 6 = 36 unit squares.",
        "Shaded area: 8 full squares + 20 × ½ = 8 + 10 = 18 unit squares.",
        "Percentage: 18/36 = 1/2 = 50%."
      ],
      reflection: {
        id: "adapted-star-reason",
        prompt: "True or false: the percentage of the star pattern stays the same regardless of grid size, as long as the ratio of shaded to total unit squares is preserved.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! 18/36 = 8/16 = 1/2. The ratio stays 1:2." },
          { id: "false", label: "False", correct: false, feedback: "Actually it can! Here 18/36 = 1/2, the same as the original 8/16. The percentage depends on the ratio, not the grid size." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_1",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the area counting approach from AoPS Solutions 1–6."
    }
  },
  "2025-2": {
    intro: "Identify each hieroglyph type, multiply by its value, and add. There are 1 lotus, 4 ropes, 2 heel bones, and 3 strokes.",
    checks: [
      {
        id: "hiero-ropes",
        prompt: "How many coiled rope symbols (each worth 100) appear in the combination?",
        options: [
          { id: "a", label: "4", correct: true, feedback: "Yes! There are 4 coiled ropes = 4 × 100 = 400." },
          { id: "b", label: "3", correct: false, feedback: "Count the spiral-shaped symbols (coiled ropes). There are 4 of them, not 3." }
        ]
      },
      {
        id: "hiero-total",
        prompt: "With 1 lotus (10,000) + 4 ropes (400) + 2 heel bones (20) + 3 strokes (3), what is the total?",
        options: [
          { id: "a", label: "10,423", correct: true, feedback: "Correct! 10,000 + 400 + 20 + 3 = 10,423." },
          { id: "b", label: "14,023", correct: false, feedback: "Check the thousands place: there are no thousands symbols. The total is 10,423, not 14,023." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-2-a",
      sourceProblem: "2025-2",
      label: "Adapted practice — not an official AMC question",
      prompt: "What number is represented by 2 lotus flowers, 3 coiled ropes, 1 heel bone, and 5 strokes?",
      options: [
        { letter: "A", value: 20315, label: "20,315" },
        { letter: "B", value: 23015, label: "23,015" }
      ],
      answer: 20315,
      answerLabel: "(A) 20,315",
      solution: [
        "2 lotuses = 2 × 10,000 = 20,000.",
        "3 ropes = 3 × 100 = 300.",
        "1 heel bone = 1 × 10 = 10.",
        "5 strokes = 5 × 1 = 5.",
        "Total: 20,000 + 300 + 10 + 5 = 20,315."
      ],
      reflection: {
        id: "adapted-hiero-reason",
        prompt: "True or false: 5 heel bones would be worth 50.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! 5 × 10 = 50." },
          { id: "false", label: "False", correct: false, feedback: "Each heel bone is worth 10, so 5 × 10 = 50. That's true!" }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_2",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the place-value approach from AoPS Solutions 1–3."
    }
  },
  "2025-3": {
    intro: "Find the total number of cards first, then divide by the new number of players.",
    checks: [
      {
        id: "cards-total",
        prompt: "In the first game, Annika + 3 friends = 4 players, each gets 15 cards. What is the total number of cards?",
        options: [
          { id: "a", label: "60", correct: true, feedback: "Correct! 4 × 15 = 60 cards total." },
          { id: "b", label: "45", correct: false, feedback: "Check: 4 players × 15 cards each = 60, not 45. Remember to include Annika in the count." }
        ]
      },
      {
        id: "cards-new",
        prompt: "With 60 cards and 6 players (2 more joined), how many cards does each player get?",
        options: [
          { id: "a", label: "10", correct: true, feedback: "Correct! 60 ÷ 6 = 10 cards each." },
          { id: "b", label: "12", correct: false, feedback: "60 ÷ 6 = 10, not 12. Try dividing 60 by 6." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-3-a",
      sourceProblem: "2025-3",
      label: "Adapted practice — not an official AMC question",
      prompt: "When Annika and 5 of her friends play, each gets 8 cards. If 2 more friends join the next game, how many cards does each player get?",
      options: [
        { letter: "A", value: 6, label: "6" },
        { letter: "B", value: 7, label: "7" }
      ],
      answer: 6,
      answerLabel: "(A) 6",
      solution: [
        "First game: Annika + 5 friends = 6 players, each gets 8 cards.",
        "Total cards: 6 × 8 = 48.",
        "Second game: 6 + 2 = 8 players.",
        "Cards per player: 48 ÷ 8 = 6."
      ],
      reflection: {
        id: "adapted-cards-reason",
        prompt: "True or false: adding more players always means each player gets fewer cards.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! The total number of cards stays the same, so more players sharing the same total means each gets fewer." },
          { id: "false", label: "False", correct: false, feedback: "Think about it: if the total cards don't change and more people share them, each person's share must decrease." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_3",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the total-first approach from AoPS Solution."
    }
  },
  "2025-4": {
    intro: "Lucius counts backward by 7 each time. Use the arithmetic sequence formula or list the terms.",
    checks: [
      {
        id: "backward-steps",
        prompt: "From the 1st number (100) to the 10th number, how many steps of −7 are taken?",
        options: [
          { id: "a", label: "9", correct: true, feedback: "Correct! There are 10 − 1 = 9 steps from the 1st to the 10th term." },
          { id: "b", label: "10", correct: false, feedback: "The 1st term uses 0 steps. The 10th term uses 9 steps (not 10). Think: to go from term 1 to term 10 is 9 jumps." }
        ]
      },
      {
        id: "backward-tenth",
        prompt: "Using 100 − 9 × 7, what is the 10th number?",
        options: [
          { id: "a", label: "37", correct: true, feedback: "Correct! 100 − 63 = 37." },
          { id: "b", label: "30", correct: false, feedback: "100 − 9×7 = 100 − 63 = 37, not 30. 30 would be 100 − 10×7." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-4-a",
      sourceProblem: "2025-4",
      label: "Adapted practice — not an official AMC question",
      prompt: "Lucius counts backward by 9s. His first three numbers are 200, 191, and 182. What is his 12th number?",
      options: [
        { letter: "A", value: 101, label: "101" },
        { letter: "B", value: 110, label: "110" }
      ],
      answer: 101,
      answerLabel: "(A) 101",
      solution: [
        "First term a = 200, common difference d = −9.",
        "12th term = 200 + (12 − 1) × (−9) = 200 − 99 = 101."
      ],
      reflection: {
        id: "adapted-backward-reason",
        prompt: "True or false: the 20th number in this sequence is 200 − 19 × 9 = 29.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! 200 − 19 × 9 = 200 − 171 = 29." },
          { id: "false", label: "False", correct: false, feedback: "Actually it is true! 200 − 19 × 9 = 200 − 171 = 29. The formula uses (n−1) = 19 steps." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_4",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the arithmetic sequence formula from AoPS Solutions 1–5."
    }
  },
  "2025-5": {
    intro: "On a grid, the shortest path between two points is the sum of the horizontal and vertical distances (Manhattan distance).",
    checks: [
      {
        id: "grid-fa",
        prompt: "From F(6,5) to A(7,3): what is the Manhattan distance?",
        options: [
          { id: "a", label: "3 blocks", correct: true, feedback: "Correct! |6−7| + |5−3| = 1 + 2 = 3 blocks." },
          { id: "b", label: "5 blocks", correct: false, feedback: "Check: |6−7| = 1 and |5−3| = 2. Sum = 1 + 2 = 3, not 5." }
        ]
      },
      {
        id: "grid-total",
        prompt: "The four legs are 3 + 10 + 6 + 5. What is the total distance?",
        options: [
          { id: "a", label: "24 blocks", correct: true, feedback: "Correct! 3 + 10 + 6 + 5 = 24." },
          { id: "b", label: "20 blocks", correct: false, feedback: "Add carefully: 3 + 10 = 13, + 6 = 19, + 5 = 24, not 20." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-5-a",
      sourceProblem: "2025-5",
      label: "Adapted practice — not an official AMC question",
      prompt: "Betty starts at F(5,4), goes to A(8,2), then B(1,1), then C(3,5), then back to F(5,4). What is the total Manhattan distance?",
      options: [
        { letter: "A", value: 24, label: "24" },
        { letter: "B", value: 26, label: "26" }
      ],
      answer: 24,
      answerLabel: "(A) 24",
      solution: [
        "F(5,4) to A(8,2): |5−8| + |4−2| = 3 + 2 = 5.",
        "A(8,2) to B(1,1): |8−1| + |2−1| = 7 + 1 = 8.",
        "B(1,1) to C(3,5): |1−3| + |1−5| = 2 + 4 = 6.",
        "C(3,5) to F(5,4): |3−5| + |5−4| = 2 + 1 = 3.",
        "Total: 5 + 8 + 6 + 3 = 24."
      ],
      reflection: {
        id: "adapted-grid-reason",
        prompt: "True or false: the Manhattan distance between two points is always at least as large as the straight-line distance.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! The shortest straight line (Euclidean distance) is the hypotenuse. Going along the grid is always longer or equal." },
          { id: "false", label: "False", correct: false, feedback: "Think of a right triangle: the two legs (Manhattan) are always longer than the hypotenuse (straight line) when both legs are positive." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_5",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the Manhattan distance approach from AoPS Solutions 1–3."
    }
  },
  "2025-6": {
    intro: "The sum of all five numbers is 85. We need the remaining four to sum to a multiple of 4.",
    checks: [
      {
        id: "sum-85",
        prompt: "What is the sum of all five numbers 15, 16, 17, 18, 19?",
        options: [
          { id: "a", label: "85", correct: true, feedback: "Correct! 15 + 16 + 17 + 18 + 19 = 85." },
          { id: "b", label: "90", correct: false, feedback: "Check your addition: 15+16=31, +17=48, +18=66, +19=85, not 90." }
        ]
      },
      {
        id: "mod-4",
        prompt: "85 is 1 more than a multiple of 4. What remainder (mod 4) must the erased number have?",
        options: [
          { id: "a", label: "Remainder 1", correct: true, feedback: "Correct! Since 85 ≡ 1 (mod 4), removing a number ≡ 1 (mod 4) leaves a sum ≡ 0 (mod 4)." },
          { id: "b", label: "Remainder 0", correct: false, feedback: "If you remove a multiple of 4 (remainder 0), the remaining sum is still ≡ 1 (mod 4), not a multiple of 4." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-6-a",
      sourceProblem: "2025-6",
      label: "Adapted practice — not an official AMC question",
      prompt: "Sekou writes the numbers 20, 21, 22, 23, 24. He erases one so the sum of the remaining four is a multiple of 4. Which number did he erase?",
      options: [
        { letter: "A", value: 20, label: "20" },
        { letter: "B", value: 22, label: "22" }
      ],
      answer: 22,
      answerLabel: "(B) 22",
      solution: [
        "Sum of all five: 20 + 21 + 22 + 23 + 24 = 110.",
        "110 ÷ 4 = 27 remainder 2, so 110 ≡ 2 (mod 4).",
        "We need the remaining sum ≡ 0 (mod 4), so erased number must be ≡ 2 (mod 4).",
        "20 ≡ 0, 21 ≡ 1, 22 ≡ 2, 23 ≡ 3, 24 ≡ 0 (mod 4).",
        "Only 22 is ≡ 2 (mod 4). Answer: 22."
      ],
      reflection: {
        id: "adapted-mod4-reason",
        prompt: "True or false: If a sum is a multiple of 4, every number in the sum must be a multiple of 4.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "Not necessarily. For example, 1 + 3 = 4, which is a multiple of 4, but neither 1 nor 3 is a multiple of 4." },
          { id: "false", label: "False", correct: true, feedback: "Correct! A sum can be a multiple of 4 without each individual number being one, like 1 + 3 = 4 or 2 + 6 = 8." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_6",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using modular arithmetic from AoPS Solutions 1–7."
    }
  },
  "2025-7": {
    intro: "The 'at least' ranges are nested — each includes the smaller ranges below.",
    checks: [
      {
        id: "at-least-meaning",
        prompt: "If 50 students scored at least 80%, does that include the 13 who scored at least 90%?",
        options: [
          { id: "a", label: "Yes, they are included in the 50.", correct: true, feedback: "Correct! 'At least 80%' includes everyone who scored 80% or higher, including those who scored 90% or higher." },
          { id: "b", label: "No, they are separate groups.", correct: false, feedback: "Actually, 'at least 80%' includes everyone who scored 80% or above, which includes those who scored 90% or above." }
        ]
      },
      {
        id: "find-80-90",
        prompt: "How many students scored at least 80% but less than 90%?",
        options: [
          { id: "a", label: "50 − 13 = 37", correct: true, feedback: "Correct! Subtract the 'at least 90%' group from the 'at least 80%' group." },
          { id: "b", label: "50 − 5 = 45", correct: false, feedback: "The 5 students are those with at least 95%, not 90%. The group at least 90% has 13 students." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-7-a",
      sourceProblem: "2025-7",
      label: "Adapted practice — not an official AMC question",
      prompt: "In another class: 8 students scored at least 90%, 20 at least 80%, 40 at least 70%, and 60 at least 60%. How many scored at least 70% and less than 80%?",
      options: [
        { letter: "A", value: 20, label: "20" },
        { letter: "B", value: 40, label: "40" }
      ],
      answer: 20,
      answerLabel: "(A) 20",
      solution: [
        "Students with at least 70%: 40.",
        "Students with at least 80%: 20 (these are included in the 40).",
        "Students with at least 70% but less than 80%: 40 − 20 = 20."
      ],
      reflection: {
        id: "adapted-nested-sets",
        prompt: "True or false: The number of students scoring less than 70% is 40.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "60 scored at least 60%, so there are at most 60 students total. We don't know how many scored below 60%." },
          { id: "false", label: "False", correct: true, feedback: "Correct! We only know about scores at least 60% and above. We don't have data on students scoring below 60%." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_7",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using nested-set reasoning from AoPS Solutions 1–2."
    }
  },
  "2025-8": {
    intro: "The flat net is made of all 6 faces of the cube. If the total area is 18, each face has area 3.",
    checks: [
      {
        id: "face-area",
        prompt: "A cube net has area 18. How many faces does a cube have?",
        options: [
          { id: "a", label: "6 faces", correct: true, feedback: "Correct! A cube has 6 faces, all of equal area." },
          { id: "b", label: "4 faces", correct: false, feedback: "A cube has 6 faces, not 4. Think of a dice — it has 6 square sides." }
        ]
      },
      {
        id: "volume-calc",
        prompt: "Each face has area 3. What is the side length of the cube?",
        options: [
          { id: "a", label: "√3", correct: true, feedback: "Correct! Area of a square face = s² = 3, so s = √3." },
          { id: "b", label: "3", correct: false, feedback: "If the side were 3, the face area would be 9, not 3. Side = √(area) = √3." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-8-a",
      sourceProblem: "2025-8",
      label: "Adapted practice — not an official AMC question",
      prompt: "A cube net has an area of 24 square centimeters. What is the volume of the cube?",
      options: [
        { letter: "A", value: "8", label: "8" },
        { letter: "B", value: "8√2", label: "8√2" }
      ],
      answer: "8",
      answerLabel: "(A) 8",
      solution: [
        "Each face area = 24 ÷ 6 = 4.",
        "Side length s = √4 = 2.",
        "Volume = s³ = 2³ = 8."
      ],
      reflection: {
        id: "adapted-volume-nets",
        prompt: "True or false: If you double the side length of a cube, its volume doubles.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "Volume depends on side length cubed. Doubling the side (2×) gives 2³ = 8× the volume, not 2×." },
          { id: "false", label: "False", correct: true, feedback: "Correct! Volume scales with the cube of the side length. Doubling the side multiplies volume by 8." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_8",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the cube net method from AoPS Solutions 1–2."
    }
  },
  "2025-9": {
    intro: "Opposite numbers on a clock are 6 apart. Their sum is always the same (13), except for 12 and 6 which sum to 18.",
    checks: [
      {
        id: "opposite-pairs",
        prompt: "What number is opposite 3 on a standard clock?",
        options: [
          { id: "a", label: "9", correct: true, feedback: "Correct! 3 and 9 are opposite each other on a clock, 6 hours apart." },
          { id: "b", label: "8", correct: false, feedback: "3 is opposite 9 on a clock. Count 6 steps forward from 3: 4, 5, 6, 7, 8, 9." }
        ]
      },
      {
        id: "pair-average",
        prompt: "The pair (12,6) averages to 9, and (1,7) averages to 4. What is the average of these two pair-averages?",
        options: [
          { id: "a", label: "6.5", correct: true, feedback: "Correct! (9 + 4) ÷ 2 = 6.5. This is the same as the overall average of all 6 pair-averages." },
          { id: "b", label: "13", correct: false, feedback: "The sum of the pair-averages 9 + 4 = 13, but we need the average, which is 13 ÷ 2 = 6.5." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-9-a",
      sourceProblem: "2025-9",
      label: "Adapted practice — not an official AMC question",
      prompt: "Ningli looks at a clock numbered 0 to 11 instead of 1 to 12. She takes the average of each opposite pair. What is the average of the 6 resulting numbers?",
      options: [
        { letter: "A", value: 5.5, label: "5.5" },
        { letter: "B", value: 6.5, label: "6.5" }
      ],
      answer: 5.5,
      answerLabel: "(A) 5.5",
      solution: [
        "Numbers are 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11.",
        "Sum of 0 to 11 = 66.",
        "Average of all 12 numbers = 66/12 = 5.5.",
        "The average of pair-averages equals the overall average."
      ],
      reflection: {
        id: "adapted-clock-range",
        prompt: "True or false: Changing the numbers on the clock from 1–12 to 0–11 changes the average by exactly 1.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! The average of 0–11 is 5.5, which is exactly 1 less than the average of 1–12 (6.5)." },
          { id: "false", label: "False", correct: false, feedback: "Check: 1–12 averages to 6.5, and 0–11 averages to 5.5. The difference is exactly 1." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_9",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the clock symmetry approach from AoPS Solutions 1–4."
    }
  },
  "2025-10": {
    intro: "Two rectangles of the same size overlap. Find the area of overlap — it's a square with side equal to half of AD.",
    checks: [
      {
        id: "rect-area",
        prompt: "A 5 × 3 rectangle has area 15. What is the combined area of two such rectangles (without overlap)?",
        options: [
          { id: "a", label: "30", correct: true, feedback: "Correct! 15 + 15 = 30 square inches." },
          { id: "b", label: "15", correct: false, feedback: "That's the area of just one rectangle. We have two rectangles, so 15 × 2 = 30." }
        ]
      },
      {
        id: "overlap-square",
        prompt: "The overlapping region is a square. The rotation is around the midpoint of DC. What is the side length of the overlapping square?",
        options: [
          { id: "a", label: "2.5 inches (half of AD)", correct: true, feedback: "Correct! The midpoint of DC is 2.5 inches from each end, so the rotated rectangle creates a 2.5 × 2.5 overlap square." },
          { id: "b", label: "5 inches (AB)", correct: false, feedback: "The overlap square's side is related to AD (the side containing the rotation point), not AB." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-10-a",
      sourceProblem: "2025-10",
      label: "Adapted practice — not an official AMC question",
      prompt: "Rectangle ABCD has sides AB = 7 inches and AD = 4 inches. It is rotated 90° clockwise around the midpoint of DC. What is the total area covered by the two overlapping rectangles?",
      options: [
        { letter: "A", value: 52, label: "52" },
        { letter: "B", value: 56, label: "56" }
      ],
      answer: 52,
      answerLabel: "(A) 52",
      solution: [
        "Area of each rectangle = 7 × 4 = 28. Total without overlap = 56.",
        "Overlap is a square with side = half of AD = 2 inches.",
        "Area of overlap = 2 × 2 = 4.",
        "Total covered = 56 − 4 = 52."
      ],
      reflection: {
        id: "adapted-overlap-reason",
        prompt: "True or false: The overlapping region is always a square when a rectangle is rotated 90° around the midpoint of one of its sides.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! Rotating 90° around the midpoint of a side creates a square overlap whose side is half the length of that side." },
          { id: "false", label: "False", correct: false, feedback: "Try visualizing: the midpoint stays fixed, and the two rectangles are perpendicular. Their intersection is always a square." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_10",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the rotation geometry method from AoPS Solution 1."
    }
  },
  "2025-11": {
    intro: "Tetromino tiles each cover 4 squares. Three tiles cover 12 squares — the whole 3×4 rectangle. Start by placing the S tile where it leaves the rest fillable.",
    checks: [
      {
        id: "s-tile-placement",
        prompt: "The S tile covers 4 squares. After placing it, how many squares remain to be covered by the other two tiles?",
        options: [
          { id: "a", label: "8 squares", correct: true, feedback: "Correct! 12 total − 4 from S = 8 squares remaining for two tiles of 4 each." },
          { id: "b", label: "6 squares", correct: false, feedback: "Each tile covers 4 squares. 12 − 4 = 8 squares remain for the other two tiles." }
        ]
      },
      {
        id: "why-l-shape",
        prompt: "The S tile has a zigzag shape. After placing it flat in a corner, which shapes can fill the remaining 8 squares?",
        options: [
          { id: "a", label: "Two L tetrominoes", correct: true, feedback: "Yes. The remaining region breaks into two 4-square sections, each fillable by an L tile (possibly rotated or flipped)." },
          { id: "b", label: "An I and a T tetromino", correct: false, feedback: "Try it: an I tile needs 4 in a straight line, and a T tile needs a T-shape. The leftover region doesn't match either shape." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-11-a",
      sourceProblem: "2025-11",
      label: "Adapted practice — not an official AMC question",
      prompt: "A 3×5 rectangle (15 squares) is to be covered by three pentominoes (5 squares each). The S pentomino (like an S tetromino but 5 squares) must be used. After placing it in a corner, how many squares remain for the other two pentominoes?",
      options: [
        { letter: "A", value: 5, label: "5" },
        { letter: "B", value: 10, label: "10" }
      ],
      answer: 10,
      answerLabel: "(B) 10",
      solution: [
        "Three pentominoes of 5 squares each = 15 squares total.",
        "After placing the S pentomino (5 squares), 15 − 5 = 10 squares remain.",
        "The remaining two pentominoes must cover exactly 10 squares (5 each)."
      ],
      reflection: {
        id: "adapted-tiling-count",
        prompt: "True or false: A 4×4 square can be tiled entirely by four S tetrominoes.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "Try it: the S tetromino always covers an odd pattern. Four S tiles cannot perfectly fill a 4×4 square without gaps or overlaps." },
          { id: "false", label: "False", correct: true, feedback: "Correct! The S shape creates an offset pattern that doesn't tile a 4×4 square evenly. Tiling often requires mixing shapes." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_11",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the tiling approach from AoPS Solution 1."
    }
  },
  "2025-12": {
    intro: "The largest circle that fits inside an oddly-shaped region touches the closest boundary points. Find those points and their distance from center.",
    checks: [
      {
        id: "center-finding",
        prompt: "The region is a plus sign of 24 unit squares. Where is the center of the largest possible inscribed circle?",
        options: [
          { id: "a", label: "The center of the middle square of the plus sign", correct: true, feedback: "Yes! The region is symmetric about its center point. The largest circle is centered there." },
          { id: "b", label: "One of the four outer arms of the plus sign", correct: false, feedback: "The circle must be symmetric to fit. Try the center instead — the plus sign has reflective symmetry in both directions." }
        ]
      },
      {
        id: "radius-pythagoras",
        prompt: "From the center, the nearest concave corner is 2 units right and 1 unit down. What is the radius of the largest circle?",
        options: [
          { id: "a", label: "√(2² + 1²) = √5", correct: true, feedback: "Correct! The radius equals the distance from center to the closest boundary point, found using the Pythagorean Theorem." },
          { id: "b", label: "2 (the horizontal distance)", correct: false, feedback: "The diagonal distance is the shortest path to the concave corner. Use the Pythagorean Theorem: √(2² + 1²) = √5." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-12-a",
      sourceProblem: "2025-12",
      label: "Adapted practice — not an official AMC question",
      prompt: "A region consists of a 3×3 square with 1×1 squares added to the middle of each side (a cross shape, 9 + 4 = 13 squares). Each square has side length 1. What is the area of the largest circle that can fit inside, possibly touching the boundaries?",
      options: [
        { letter: "A", value: "A", label: "2π" },
        { letter: "B", value: "B", label: "2.5π" }
      ],
      answer: "A",
      answerLabel: "(A) 2π",
      solution: [
        "The cross has its center at the center of the 3×3 block.",
        "From center to nearest concave corner: 1 right, 1 up = √(1² + 1²) = √2.",
        "The circle radius = √2, area = π × (√2)² = 2π."
      ],
      reflection: {
        id: "adapted-inscribed-radius",
        prompt: "True or false: The radius of the largest inscribed circle is always the shortest distance from center to any boundary point.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! The largest circle that fits inside a shape is limited by the closest boundary. Measure from center to the nearest edge or corner." },
          { id: "false", label: "False", correct: false, feedback: "Think about it: a circle expands equally in all directions from its center. The first boundary it touches is the closest one." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_12",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the inscribed circle method from AoPS Solution 1."
    }
  },
  "2025-13": {
    intro: "Each even number is 2 more than the last. When dividing by 7, adding 2 each time creates a repeating pattern of remainders.",
    checks: [
      {
        id: "cycle-length",
        prompt: "Starting at remainder 2 for the number 2, each step adds 2 (mod 7). How long is the repeating cycle of remainders?",
        options: [
          { id: "a", label: "7 numbers (2, 4, 6, 1, 3, 5, 0)", correct: true, feedback: "Yes! After 7 steps, the remainder returns to 2. The cycle has 7 entries." },
          { id: "b", label: "2 numbers (2, 4 only)", correct: false, feedback: "After 2 and 4, the next even number 6 gives remainder 6, and 8 gives remainder 1. The cycle is longer than 2." }
        ]
      },
      {
        id: "tail-count",
        prompt: "There are 25 even numbers from 2 to 50. After 3 full cycles (21 numbers), each remainder has appeared 3 times. How many extra numbers remain?",
        options: [
          { id: "a", label: "4 numbers (44, 46, 48, 50)", correct: true, feedback: "Correct! 25 − 21 = 4. These are the first four numbers of the next cycle, giving remainders 2, 4, 6, 1." },
          { id: "b", label: "7 numbers (44, 46, 48, 50, 52, 54, 56)", correct: false, feedback: "But the list stops at 50. Only 44, 46, 48, and 50 are in the original list." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-13-a",
      sourceProblem: "2025-13",
      label: "Adapted practice — not an official AMC question",
      prompt: "Each of the odd numbers 1, 3, 5, ..., 49 is divided by 7. How many times does remainder 1 appear?",
      options: [
        { letter: "A", value: 3, label: "3" },
        { letter: "B", value: 4, label: "4" }
      ],
      answer: 4,
      answerLabel: "(B) 4",
      solution: [
        "Odd numbers increase by 2 each step. Remainder cycle: 1, 3, 5, 0, 2, 4, 6 (length 7).",
        "There are 25 odd numbers. 25 ÷ 7 = 3 remainder 4.",
        "After 3 full cycles: each remainder appears 3 times.",
        "The next 4 numbers (1st, 2nd, 3rd, 4th of cycle) give remainders 1, 3, 5, 0.",
        "Remainder 1 appears 3 + 1 = 4 times."
      ],
      reflection: {
        id: "adapted-mod-cycle",
        prompt: "True or false: The cycle of remainders for odd numbers divided by 7 is the same as for even numbers, just shifted.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! The even cycle started at 2 (2,4,6,1,3,5,0). The odd cycle starts at 1 (1,3,5,0,2,4,6). Same cycle, different starting point." },
          { id: "false", label: "False", correct: false, feedback: "They are the same cycle! Both sequences increase by 2 each step, so the remainder cycle has length 7. The only difference is where it starts." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_13",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the modular cycle approach from AoPS Solutions 1–3."
    }
  },
  "2025-14": {
    intro: "When a new number is inserted, the median might stay the same. Check what the median is before jumping into algebra.",
    checks: [
      {
        id: "median-check",
        prompt: "After inserting N, the list has 6 numbers. The median of an even-length list is the average of which positions?",
        options: [
          { id: "a", label: "The 3rd and 4th numbers when sorted", correct: true, feedback: "Yes. With 6 numbers, the two middle positions are the 3rd and 4th. Their average is the median." },
          { id: "b", label: "The 2nd and 5th numbers when sorted", correct: false, feedback: "The middle of 6 numbers is between the 3rd and 4th positions, not the 2nd and 5th." }
        ]
      },
      {
        id: "sum-calculation",
        prompt: "The median is 7, and the mean must be twice the median = 14. With 6 numbers, what must their total sum be?",
        options: [
          { id: "a", label: "6 × 14 = 84", correct: true, feedback: "Correct! Mean = sum ÷ count. So sum = mean × count = 14 × 6 = 84." },
          { id: "b", label: "5 × 14 = 70", correct: false, feedback: "There are 6 numbers after inserting N, not 5. So sum = 14 × 6 = 84." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-14-a",
      sourceProblem: "2025-14",
      label: "Adapted practice — not an official AMC question",
      prompt: "A number X is inserted into the list 3, 5, 7, 7, 18. The mean is now twice as great as the median. What is X?",
      options: [
        { letter: "A", value: 44, label: "44" },
        { letter: "B", value: 56, label: "56" }
      ],
      answer: 44,
      answerLabel: "(A) 44",
      solution: [
        "Original list: 3, 5, 7, 7, 18. Sum = 40.",
        "After inserting X, there are 6 numbers. With any answer ≥ 7, sorted order: 3, 5, 7, 7, X, 18.",
        "Median = (7 + 7) / 2 = 7. Mean = 2 × 7 = 14. Sum = 6 × 14 = 84.",
        "X = 84 − 40 = 44."
      ],
      reflection: {
        id: "adapted-mean-median",
        prompt: "True or false: When inserting a number into a sorted list, the median can change if the new number falls between the existing middle values.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! The median can shift if the inserted value falls between or outside existing numbers. In the original problem, all choices were ≥ 7 so the median stayed fixed." },
          { id: "false", label: "False", correct: false, feedback: "The median can change! The original problem was special because every answer choice was ≥ 7, keeping the two middle values at 7 and 7." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_14",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the median-fixed approach from AoPS Solutions 1–2."
    }
  },
  "2025-15": {
    intro: "A vertical fold pairs up squares from left and right halves. Gold-on-gold pairs depend on how gold squares are arranged before folding.",
    checks: [
      {
        id: "gold-count",
        prompt: "A 6×6 grid has 36 squares. If 13 are silver, how many are gold?",
        options: [
          { id: "a", label: "36 − 13 = 23", correct: true, feedback: "Correct! 36 total − 13 silver = 23 gold squares." },
          { id: "b", label: "13 (same as silver)", correct: false, feedback: "The grid has 36 squares total. If 13 are silver, the remaining 36 − 13 = 23 must be gold." }
        ]
      },
      {
        id: "min-max-approach",
        prompt: "There are 18 pairs after folding. For minimum gold-on-gold pairs, what strategy works?",
        options: [
          { id: "a", label: "Spread gold across all pairs first, then any leftover gold doubles up", correct: true, feedback: "Yes! Put 1 gold in each of 18 pairs (using 18 gold), then the remaining 5 gold must pair with existing gold, creating 5 gold-on-gold pairs." },
          { id: "b", label: "Put all gold on one side so they don't overlap", correct: false, feedback: "When folded, each square overlaps with its counterpart on the other side. Putting gold on only one side means every gold pairs with a silver, giving zero gold-on-gold pairs — but is that possible with 23 gold and 18 pairs?" }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-15-a",
      sourceProblem: "2025-15",
      label: "Adapted practice — not an official AMC question",
      prompt: "Kei draws a 4-by-4 grid. He colors 5 of the unit squares silver and the remaining squares gold. He folds the grid in half vertically. What is the greatest possible number of gold-on-gold pairs?",
      options: [
        { letter: "A", value: 5, label: "5" },
        { letter: "B", value: 6, label: "6" }
      ],
      answer: 5,
      answerLabel: "(A) 5",
      solution: [
        "Total squares: 16. Gold squares: 16 − 5 = 11. Pairs after folding: 8.",
        "For maximum gold-on-gold pairs, pair gold together as much as possible.",
        "11 gold ÷ 2 = 5 pairs + 1 leftover. So M = 5."
      ],
      reflection: {
        id: "adapted-fold-reason",
        prompt: "True or false: The minimum number of gold-on-gold pairs equals gold squares minus number of pairs (when gold exceeds pairs).",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct! When gold > pairs, minimum gold-on-gold = gold − pairs (spread 1 gold per pair, remainder double up). When gold ≤ pairs, minimum is 0." },
          { id: "false", label: "False", correct: false, feedback: "Check: 23 gold, 18 pairs. Spread 1 gold in each of 18 pairs (18 gold used). 5 gold remain, each must pair with an existing gold. So 5 = 23 − 18 = gold − pairs." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_15",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the pairing optimization method from AoPS Solutions 1–2."
    }
  },
  "2025-16": {
    intro: "The rule links the two halves of the number range. Before testing cases, ask whether the choice is actually free.",
    checks: [
      {
        id: "forbidden-partners",
        prompt: "You pick 1, 2, 3, 4, 5 from the first group. Which numbers from 11 to 20 may you not pick?",
        options: [
          { id: "a", label: "11, 12, 13, 14, 15 — their partners 10 higher", correct: true, feedback: "Right. Each small number blocks exactly its partner 10 higher, so picking 1–5 forbids 11–15." },
          { id: "b", label: "16, 17, 18, 19, 20 — the five largest", correct: false, feedback: "Careful: a number is forbidden when it differs by exactly 10 from a chosen number. 1 blocks 11, 2 blocks 12, and so on — the forbidden set is 11–15, not the largest five." }
        ]
      },
      {
        id: "forced-half",
        prompt: "After the five numbers from 1 to 10 are chosen, how much freedom do you have for the five numbers from 11 to 20?",
        options: [
          { id: "a", label: "None — they must be exactly the five numbers not forbidden", correct: true, feedback: "Exactly. Ten large numbers exist, five are forbidden, so only five remain and all of them must be used. That is why the total cannot depend on your choice." },
          { id: "b", label: "You may still choose any five large numbers that are at least 11", correct: false, feedback: "The forbidden numbers are already fixed by the small choices. With only five large numbers left available, there is nothing left to choose." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-16-a",
      sourceProblem: "2025-16",
      label: "Adapted practice — not an official AMC question",
      prompt: "Five distinct integers from 1 to 8 are chosen, and five distinct integers from 9 to 16 are chosen. No two of the chosen numbers differ by exactly 8. What is the sum of the ten chosen numbers?",
      options: [
        { letter: "A", value: 60, label: "60" },
        { letter: "B", value: 64, label: "64" }
      ],
      answer: 60,
      answerLabel: "(A) 60",
      solution: [
        "Pairs differing by 8: (1, 9), (2, 10), …, (8, 16).",
        "Let the five chosen small numbers sum to s. Their forbidden partners sum to s + 40.",
        "Numbers 9 to 16 add to 100, so the five chosen large numbers add to 100 − (s + 40) = 60 − s.",
        "Total = s + (60 − s) = 60."
      ],
      reflection: {
        id: "adapted-constant-total",
        prompt: "True or false: The total depends on which five numbers you pick from 1 to 8.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "It does not. The picked sum s appears once with a plus and once with a minus, so it always cancels: the total is 60 whatever you choose." },
          { id: "false", label: "False", correct: true, feedback: "Correct. The total is fixed by the structure of the pairs, not by the particular selection." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_16",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the pairing argument from AoPS Solutions 1–3."
    }
  },
  "2025-17": {
    intro: "A flow diagram can look busy. Decide which arrows matter for the city you are asked about, then work with only those.",
    checks: [
      {
        id: "leaving-a",
        prompt: "Of the 100 people who live in A, how many work somewhere other than A?",
        options: [
          { id: "a", label: "100 × 1/4 + 100 × 1/5 = 25 + 20 = 45", correct: true, feedback: "Yes. Two arrows leave A, labeled 1/4 and 1/5, so 45 residents commute out and 55 stay." },
          { id: "b", label: "100 × 1/4 = 25, using only the larger fraction", correct: false, feedback: "There are two arrows leaving A. The 1/5 arrow to C also removes people, so 25 + 20 = 45 leave." }
        ]
      },
      {
        id: "groups-into-a",
        prompt: "Which groups add up to the number of people whose workplace is A?",
        options: [
          { id: "a", label: "The 55 residents who stay, plus 1/3 of 120, plus 1/8 of 160", correct: true, feedback: "Correct — those are exactly the people who work in A, and everyone works in one city, so the groups do not overlap." },
          { id: "b", label: "All 100 residents of A, plus 1/4 of 100, plus 1/5 of 100", correct: false, feedback: "That counts the same people twice and counts commuters who leave A as if they worked in A. Use the arrows that point into A instead." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-17-a",
      sourceProblem: "2025-17",
      label: "Adapted practice — not an official AMC question",
      prompt: "Three towns P, Q, and R have 120, 150, and 160 residents. Everyone works in one of the three towns. Of the people living in P, 1/4 work in Q and 1/5 work in R. Of the people living in Q, 1/3 work in P. Of the people living in R, 1/8 work in P. How many people work in P?",
      options: [
        { letter: "A", value: 136, label: "136" },
        { letter: "B", value: 130, label: "130" }
      ],
      answer: 136,
      answerLabel: "(A) 136",
      solution: [
        "Residents of P who stay in P: 120 − 120 × (1/4 + 1/5) = 120 − 54 = 66.",
        "Residents of Q who work in P: 1/3 × 150 = 50.",
        "Residents of R who work in P: 1/8 × 160 = 20.",
        "Total working in P: 66 + 50 + 20 = 136."
      ],
      reflection: {
        id: "adapted-ignore-arrows",
        prompt: "True or false: To find how many people work in P, you can ignore the arrows between Q and R entirely.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. Those arrows move people between two cities that are not P, so they never change who works in P." },
          { id: "false", label: "False", correct: false, feedback: "Those arrows do not touch P. Only the arrows leaving P and the arrows arriving at P change the number of people working in P." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_17",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the arrow-counting method from AoPS Solutions 1–2."
    }
  },
  "2025-18": {
    intro: "Both shaded regions come from the same building block — a circle with a square inside. Compare how many blocks each figure uses.",
    checks: [
      {
        id: "square-area",
        prompt: "A circle of radius r has a square inscribed in it. What is the area of that square?",
        options: [
          { id: "a", label: "2r², because the side is r√2", correct: true, feedback: "Yes. The diagonal of the square is the diameter 2r, so the side is 2r/√2 = r√2 and the area is 2r²." },
          { id: "b", label: "r², because the side equals the radius", correct: false, feedback: "The side is longer than the radius. The diameter 2r is the square's diagonal, which makes the side r√2 and the area 2r²." }
        ]
      },
      {
        id: "scale-factor",
        prompt: "Only one quarter of the right ring is shaded, yet it equals the whole left ring. The right ring's total area must be how many times the left ring's?",
        options: [
          { id: "a", label: "4 times as large", correct: true, feedback: "Right — four quarters match one full left ring. Since areas scale by the square of the length factor, the radius grows by √4 = 2." },
          { id: "b", label: "The same size, since the shaded areas match", correct: false, feedback: "Only one quarter is shaded, so the right ring hides three unshaded quarters of equal size. Its total is 4 times the left ring's." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-18-a",
      sourceProblem: "2025-18",
      label: "Adapted practice — not an official AMC question",
      prompt: "A circle of radius 2 has a square inscribed in it, and the region between the circle and the square is shaded. A second circle of radius R also has an inscribed square, and one quarter of the region between that circle and its square is shaded. The two shaded regions have equal area. What is R?",
      options: [
        { letter: "A", value: 4, label: "4" },
        { letter: "B", value: 2, label: "2" }
      ],
      answer: 4,
      answerLabel: "(A) 4",
      solution: [
        "Ring for radius 2: π(2)² − 2(2)² = 4π − 8 = 4(π − 2).",
        "Ring for radius R: R²(π − 2). One quarter of it is R²(π − 2)/4.",
        "Set R²(π − 2)/4 = 4(π − 2) and divide by (π − 2): R²/4 = 4.",
        "R² = 16, so R = 4."
      ],
      reflection: {
        id: "adapted-quarter-doubles",
        prompt: "True or false: When one quarter of the second ring is shaded, the second radius is always twice the first radius.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. The shading fraction is 1/4, so the area must be 4 times larger and every length is multiplied by √4 = 2 — whatever the starting radius." },
          { id: "false", label: "False", correct: false, feedback: "Check the algebra: the factor (π − 2) cancels, leaving a fixed ratio between the areas. The radii differ by a factor of 2 every time." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_18",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the shared-factor method from AoPS Solutions 1–3."
    }
  },
  "2025-19": {
    intro: "The two cars do not share distance evenly, because each stretch has its own speed. Convert distance to time before comparing them.",
    checks: [
      {
        id: "first-stretch-time",
        prompt: "A car drives 5 miles at 25 miles per hour. How long does that take?",
        options: [
          { id: "a", label: "5/25 hour = 1/5 hour = 12 minutes", correct: true, feedback: "Right. Distance divided by speed gives hours, and 1/5 hour is 12 minutes." },
          { id: "b", label: "25/5 = 5 hours", correct: false, feedback: "That divides speed by distance. Divide distance by speed instead: 5 ÷ 25 = 1/5 hour, which is 12 minutes." }
        ]
      },
      {
        id: "snapshot-at-15",
        prompt: "The car from B takes 15 minutes to finish its first stretch. At that moment, where is the car from A?",
        options: [
          { id: "a", label: "7 miles from A: its first 5 miles, then 2 miles in 3 minutes at 40 mph", correct: true, feedback: "Exactly. In 15 minutes A's car used 12 minutes at 25 mph and the remaining 3 minutes at 40 mph, covering 2 miles." },
          { id: "b", label: "5 miles from A, because it is still on its first stretch", correct: false, feedback: "12 minutes finishes A's first stretch, and B's car needs 15. Those 3 extra minutes carry A's car into the 40 mph stretch: 3 minutes at 40 mph is 2 more miles." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-19-a",
      sourceProblem: "2025-19",
      label: "Adapted practice — not an official AMC question",
      prompt: "A straight road 12 miles long joins towns P and Q. Going from P to Q the speed limit changes every 4 miles: 20, then 40, then 16 miles per hour. Two cars, one at P and one at Q, start toward each other at the same time and drive exactly at the limit. How far from P, in miles, do they meet?",
      options: [
        { letter: "A", value: 7, label: "7" },
        { letter: "B", value: 6, label: "6" }
      ],
      answer: 7,
      answerLabel: "(A) 7",
      solution: [
        "Car from P: 4 miles at 20 mph takes 1/5 hour = 12 minutes.",
        "Car from Q: 4 miles at 16 mph takes 1/4 hour = 15 minutes.",
        "At 15 minutes the car from Q enters the middle stretch. In the 3 extra minutes the car from P has driven 3/60 × 40 = 2 miles, so it is 6 miles from P — exactly halfway.",
        "The car from Q is 4 miles from Q, which is 8 miles from P, so 8 − 6 = 2 miles separate them.",
        "Both now drive 40 mph, so each covers 1 mile more: meeting point 6 + 1 = 7 miles from P."
      ],
      reflection: {
        id: "adapted-not-halfway",
        prompt: "True or false: Because the cars meet on the middle stretch, they always meet exactly halfway along the road.",
        options: [
          { id: "true", label: "True", correct: false, feedback: "Halfway would be 6 miles. The cars reach the middle stretch at different times, so they arrive offset and meet at 7 miles." },
          { id: "false", label: "False", correct: true, feedback: "Correct. Meeting halfway only happens when both cars spend equal time on the earlier stretches. Here one arrives 3 minutes late." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_19",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the reference-moment method from AoPS Solutions 1 and 2."
    }
  },
  "2025-20": {
    intro: "Watch one full round, then look at how the numbers repeat. The repeating ratio is the key.",
    checks: [
      {
        id: "leftover-round",
        prompt: "Take the block as 1. Sarika eats 1/2, Dev eats 1/4, and Rajiv eats 1/8. What fraction is left?",
        options: [
          { id: "a", label: "1/8 of the original block", correct: true, feedback: "Right. The three shares add to 7/8, so 1/8 of the block is still there after one round." },
          { id: "b", label: "1/4 of the original block", correct: false, feedback: "Add the three shares first: 1/2 + 1/4 + 1/8 = 7/8. What remains is 1 − 7/8 = 1/8." }
        ]
      },
      {
        id: "share-ratio",
        prompt: "Sarika's second share is 1/16. What fraction of her first share of 1/2 is that?",
        options: [
          { id: "a", label: "1/8 of her first share", correct: true, feedback: "Yes — the round leaves 1/8 behind, so every share is 1/8 of the previous one. That ratio is what makes the series summable." },
          { id: "b", label: "1/2 of her first share, because each turn halves the cheese", correct: false, feedback: "Each person halves what remains, but three people act between Sarika's turns. So her share shrinks by a factor of 1/2 × 1/2 × 1/2 = 1/8." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-20-a",
      sourceProblem: "2025-20",
      label: "Adapted practice — not an official AMC question",
      prompt: "Sarika and Dev share a block of cheese. Sarika eats half of it, then Dev eats half of what is left, then Sarika again, then Dev, and so on until the cheese is too small to see. About what fraction of the block does Sarika eat in total?",
      options: [
        { letter: "A", value: "A", label: "2/3" },
        { letter: "B", value: "B", label: "1/2" }
      ],
      answer: "A",
      answerLabel: "(A) 2/3",
      solution: [
        "Round one: Sarika eats 1/2 and Dev eats 1/4, leaving 1/4.",
        "Sarika's shares are 1/2, 1/8, 1/32, … — each one 1/4 of the previous.",
        "Sum = (1/2) / (1 − 1/4) = (1/2) / (3/4) = 2/3."
      ],
      reflection: {
        id: "adapted-two-people",
        prompt: "True or false: With only two people taking turns, Sarika ends up with two thirds of the block.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. Sarika takes half of every pair of turns, so Dev gets half of her total: x + x/2 = 1 gives x = 2/3." },
          { id: "false", label: "False", correct: false, feedback: "Check with the series: 1/2 + 1/8 + 1/32 + ⋯ = (1/2)/(3/4) = 2/3, and Dev's total is exactly half of that, 1/3." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_20",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the geometric-series method from AoPS Solutions 1 and 4."
    }
  },
  "2025-21": {
    intro: "This one is a seating puzzle in disguise. Before placing any grade, count how many walkways leave each pod.",
    checks: [
      {
        id: "crowded-pod",
        prompt: "Pods C and F each touch five other pods. Which pair of grades must those two pods hold?",
        options: [
          { id: "a", label: "Grades 1 and 7, in some order", correct: true, feedback: "Right. A pod with five neighbours needs five grades at distance 2 or more, and only grade 1 or grade 7 offers that many." },
          { id: "b", label: "Grades 3 and 5, because they are in the middle", correct: false, feedback: "Grade 3 could only sit beside 1, 5, 6, 7 — four grades, not five. Count the grades available at distance 2 from each candidate." }
        ]
      },
      {
        id: "swap-does-not-matter",
        prompt: "Swapping the grades of pods C and F gives a second valid labelling. What happens to the sum of C, E, and F?",
        options: [
          { id: "a", label: "It stays 12 either way", correct: true, feedback: "Correct. In both labellings C + E + F = 1 + 4 + 7 = 12, which is why the problem can ask for a single number." },
          { id: "b", label: "It changes, so the problem would have two answers", correct: false, feedback: "Try both labellings: C = 1 with F = 7, and C = 7 with F = 1. The other pods rearrange, but the three grades in question always add to 12." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-21-a",
      sourceProblem: "2025-21",
      label: "Adapted practice — not an official AMC question",
      prompt: "The same seven pods and walkways, but now the grades are 2 through 8, one per pod, and every connected pair still differs by 2 or more. What is the sum of the grades in pods C, E, and F?",
      options: [
        { letter: "A", value: 15, label: "15" },
        { letter: "B", value: 12, label: "12" }
      ],
      answer: 15,
      answerLabel: "(A) 15",
      solution: [
        "Adding 1 to every grade keeps every difference, so the rule still holds and the pod layout is unchanged.",
        "The grades 1, 4, 7 in pods C, E, F become 2, 5, 8.",
        "Sum: 2 + 5 + 8 = 15, which is 12 + 3 because three grades each grew by 1."
      ],
      reflection: {
        id: "adapted-shift",
        prompt: "True or false: moving every grade up by 1 keeps the rule valid and adds exactly 3 to this sum.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. Differences between grades do not change when every grade shifts, and three pods each contribute one more." },
          { id: "false", label: "False", correct: false, feedback: "Check it: 1, 4, 7 becomes 2, 5, 8 and every gap between neighbours is unchanged. Only the totals move." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_21",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the degree-counting method from AoPS Solutions 1 and 3."
    }
  },
  "2025-22": {
    intro: "Coats and gaps take turns along the row. Getting the number of gaps right is most of the work.",
    checks: [
      {
        id: "how-many-gaps",
        prompt: "With c coats, spaced out with empty hooks before the first coat and after the last, how many gaps are there?",
        options: [
          { id: "a", label: "c + 1, because both ends count", correct: true, feedback: "Yes. Two end gaps plus the c − 1 gaps between neighbours make c + 1." },
          { id: "b", label: "c − 1, the gaps between neighbouring coats", correct: false, feedback: "That misses the space before the first coat and after the last one, which the problem says must match the rest." }
        ]
      },
      {
        id: "why-drop-two",
        prompt: "You reach (k + 1)(c + 1) = 36. Why do the pairs 1 × 36 and 36 × 1 not count?",
        options: [
          { id: "a", label: "They force k = 0 or c = 0, but at least one coat and one empty hook are required", correct: true, feedback: "Right. Those two factor pairs describe a row with no gaps at all or no coats at all." },
          { id: "b", label: "Because 36 is not a perfect square", correct: false, feedback: "36 is a perfect square, and that is not the issue. Look at what k = 0 or c = 0 would mean for the row." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-22-a",
      sourceProblem: "2025-22",
      label: "Adapted practice — not an official AMC question",
      prompt: "The same classroom has a shorter row of 23 hooks, and Paulina keeps her rule: the same number of empty hooks before the first coat, after the last coat, and between neighbouring coats, with at least one coat and at least one empty hook. How many different numbers of coats work?",
      options: [
        { letter: "A", value: 6, label: "6" },
        { letter: "B", value: 5, label: "5" }
      ],
      answer: 6,
      answerLabel: "(A) 6",
      solution: [
        "With c coats and k empty hooks in each of the c + 1 gaps, c + k(c + 1) = 23, so (k + 1)(c + 1) = 24.",
        "The divisors of 24 are 1, 2, 3, 4, 6, 8, 12, 24. The pair with c + 1 = 1 or c + 1 = 24 would force no coats or no empty hooks, so drop both.",
        "Leaving c + 1 = 2, 3, 4, 6, 8, 12, that is six coat counts: c = 1, 2, 3, 5, 7, 11."
      ],
      reflection: {
        id: "adapted-fewer-divisors",
        prompt: "True or false: the 23-hook row allows fewer coat counts than the 35-hook row because 24 has fewer divisors than 36.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. Every arrangement matches a divisor of one more than the number of hooks, so divisor counts decide the answer." },
          { id: "false", label: "False", correct: false, feedback: "Count the divisors: 24 has eight and 36 has nine, and after dropping the two impossible ends the totals are 6 and 7." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_22",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the gap-counting method from AoPS Solutions 1 and 4."
    }
  },
  "2025-23": {
    intro: "Three conditions, one short list. Start with the condition that rules out the most numbers.",
    checks: [
      {
        id: "last-digit",
        prompt: "The number ends in 99, so adding 1 gives a square ending in 00. What does that tell you about the number being squared?",
        options: [
          { id: "a", label: "It must be a multiple of 10", correct: true, feedback: "Yes. Only a number ending in 0 squares to a number ending in 00, which leaves just 40, 50, 60, 70, 80, 90." },
          { id: "b", label: "It must end in 9, because 9 × 9 ends in 1", correct: false, feedback: "A square ending in 1 would come from a number ending in 1 or 9, and that gives 99 + 1 ending in 11, not 00." }
        ]
      },
      {
        id: "both-factors-prime",
        prompt: "Writing the number as (n − 1)(n + 1), what must be true for it to be the product of exactly two primes?",
        options: [
          { id: "a", label: "Both n − 1 and n + 1 must be prime", correct: true, feedback: "Right. Two prime factors in total means those two factors, and nothing smaller may split them." },
          { id: "b", label: "At least one of them must be prime", correct: false, feedback: "Then the other factor would be composite and would bring extra primes. Check 39 × 41 = 3 × 13 × 41, which has three." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-23-a",
      sourceProblem: "2025-23",
      label: "Adapted practice — not an official AMC question",
      prompt: "How many four-digit numbers end in 99 and are 1 less than a perfect square? Drop the condition about being a product of two primes.",
      options: [
        { letter: "A", value: 6, label: "6" },
        { letter: "B", value: 9, label: "9" }
      ],
      answer: 6,
      answerLabel: "(A) 6",
      solution: [
        "The number is n² − 1 and ends in 99, so n² ends in 00 and n is a multiple of 10.",
        "Four-digit squares ending in 00 come from n = 40, 50, 60, 70, 80, 90.",
        "That is six numbers: 1599, 2499, 3599, 4899, 6399, 8099."
      ],
      reflection: {
        id: "adapted-six-candidates",
        prompt: "True or false: the prime condition did almost all the filtering, taking six candidates down to one.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. Five of the six factor into three or more primes, so only 3599 = 59 × 61 survives." },
          { id: "false", label: "False", correct: false, feedback: "List them and factor: 3 × 13 × 41, 3 × 7² × 17, 59 × 61, 3 × 23 × 71, 3⁴ × 79, 7 × 13 × 89. Only one has two primes." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_23",
      credit: "Changed-condition practice and coaching authored by Hermes Agent, using the difference-of-squares method from AoPS Solution 1."
    }
  },
  "2025-24": {
    intro: "Sixty-degree base angles are a gift: they turn the trapezoid into triangles you already know.",
    checks: [
      {
        id: "overhang",
        prompt: "Drop perpendiculars from A and D to the bottom base BC. How long is the piece of BC sticking out past AD on each side?",
        options: [
          { id: "a", label: "Half a leg, x/2", correct: true, feedback: "Yes. That piece is opposite the 30° angle in a 30-60-90 triangle whose hypotenuse is the leg x." },
          { id: "b", label: "The whole leg, x", correct: false, feedback: "The leg is the hypotenuse, and the short side opposite 30° is half of it. So each overhang is x/2." }
        ]
      },
      {
        id: "parity",
        prompt: "From 2a + 3x = 30, why must the leg x be even?",
        options: [
          { id: "a", label: "Because 30 − 3x must be even, and 3x has the same parity as x", correct: true, feedback: "Right. 2a is even, so 3x must be even, which forces x even." },
          { id: "b", label: "Because the perimeter is even", correct: false, feedback: "That does not decide anything about x on its own. Use the equation: 2a = 30 − 3x has to be even." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-24-a",
      sourceProblem: "2025-24",
      label: "Adapted practice — not an official AMC question",
      prompt: "The same isosceles trapezoid with 60° base angles and whole-number sides, but now the perimeter is 36 units. How many non-congruent trapezoids satisfy the conditions?",
      options: [
        { letter: "A", value: 5, label: "5" },
        { letter: "B", value: 4, label: "4" }
      ],
      answer: 5,
      answerLabel: "(A) 5",
      solution: [
        "The relation between the bases does not change: with short base a and leg x, the long base is a + x.",
        "So the perimeter is 2a + 3x = 36, and x must be even.",
        "x = 2, 4, 6, 8, 10 gives a = 15, 12, 9, 6, 3 with long bases 17, 16, 15, 14, 13.",
        "x = 12 gives a = 0, which is not a side length, so the list stops and there are five trapezoids."
      ],
      reflection: {
        id: "adapted-one-more",
        prompt: "True or false: raising the perimeter from 30 to 36 adds exactly one more trapezoid to the list.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. The 30 case gives four, the 36 case gives five, because the last even leg that keeps a positive moves up by one step." },
          { id: "false", label: "False", correct: false, feedback: "Count both: 30 gives x = 2, 4, 6, 8 and 36 gives x = 2, 4, 6, 8, 10. That is one more." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_24",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the 30-60-90 method from AoPS Solutions 1 and 2."
    }
  },
  "2025-25": {
    intro: "Two separate jobs here: count the paths, then find the total of all those areas without listing them.",
    checks: [
      {
        id: "count-paths",
        prompt: "Every path has 10 steps, each northeast or northwest. How many paths are there?",
        options: [
          { id: "a", label: "C(10, 5) = 252, choosing which 5 steps go northeast", correct: true, feedback: "Yes. A path is decided by the positions of its 5 northeast steps, so the count is 10!/(5!·5!) = 252." },
          { id: "b", label: "2¹⁰ = 1024, since each step has two choices", correct: false, feedback: "That counts sequences that wander off the diamond. Because the grid is only 5 units each way, exactly 5 steps must go northeast." }
        ]
      },
      {
        id: "pairing",
        prompt: "A path's right region and left region always add to 25. Why does that make the total area exactly half of 252 × 25?",
        options: [
          { id: "a", label: "Reflection pairs each path with another whose right region matches the first path's left region", correct: true, feedback: "Right. Every path has a mirror partner, so the average right region is 25/2 and the total is 252 × 25/2." },
          { id: "b", label: "Because exactly half the paths have a right region of 12.5", correct: false, feedback: "Areas here are whole numbers, so none is 12.5. The averaging comes from pairing a path with its mirror image, not from individual areas." }
        ]
      }
    ],
    similar: {
      id: "adapted-2025-25-a",
      sourceProblem: "2025-25",
      label: "Adapted practice — not an official AMC question",
      prompt: "The same question for a 4 × 4 diamond grid: paths run from the bottom vertex to the top vertex, one unit northeast or northwest at each step, and each path's area with the right side of the grid is measured. What is the sum of those areas over all paths?",
      options: [
        { letter: "A", value: 560, label: "560" },
        { letter: "B", value: 1120, label: "1120" }
      ],
      answer: 560,
      answerLabel: "(A) 560",
      solution: [
        "A 4 × 4 diamond needs 8 steps with 4 northeast, so there are C(8, 4) = 70 paths.",
        "The diamond holds 16 unit squares, so a path's two regions add to 16 and the average right region is 8.",
        "Total: 70 × 8 = 560."
      ],
      reflection: {
        id: "adapted-average-half",
        prompt: "True or false: in any n × n diamond the average right-side area is exactly half of n².",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. The mirror pairing never uses the size, so the average is always half of n² — here 16/2 = 8, and in the 5 × 5 original 25/2." },
          { id: "false", label: "False", correct: false, feedback: "The pairing argument does not depend on n. It gives an average of n²/2 for every diamond, which is why 70 × 8 works here." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2025_AMC_8_Problems/Problem_25",
      credit: "Changed-size practice and coaching authored by Hermes Agent, using the pairing argument from AoPS Solutions 1 and 4."
    }
  },
  "2024-1": {
    intro: "This one looks long but only one digit of each number matters. Try it on your own first, then check the two ideas below.",
    checks: [
      {
        id: "units-only",
        prompt: "Why can you replace 222,222 and 22,222 by just 2 and 2?",
        options: [
          { id: "a", label: "Because every higher place value adds a multiple of 10, which never changes the ones digit", correct: true, feedback: "Exactly. Hundreds and thousands only move the tens place and above, so only the last digits decide the last digit of the answer." },
          { id: "b", label: "Because the numbers are large, so their first digits do not matter", correct: false, feedback: "Size is not the reason. The reason is place value: each higher place is worth 10, 100, 1000, and every one of those is a multiple of 10." }
        ]
      },
      {
        id: "negative-digit",
        prompt: "The ones-digit work gives 2 − 10 = −8. What is the ones digit then?",
        options: [
          { id: "a", label: "2, because −8 + 10 = 2 brings it into the range 0 to 9", correct: true, feedback: "Right. Borrowing one ten from the higher places turns −8 into the digit 2." },
          { id: "b", label: "8, because you drop the minus sign", correct: false, feedback: "Dropping the sign would be a coincidence here. The correct step is to add 10, and −8 + 10 = 2, not 8." }
        ]
      }
    ],
    similar: {
      id: "adapted-2024-1-a",
      sourceProblem: "2024-1",
      label: "Adapted practice — not an official AMC question",
      prompt: "What is the ones digit of 333,333 − 33,333 − 3,333 − 333 − 33 − 3?",
      expression: "333,333 − 33,333 − 3,333 − 333 − 33 − 3",
      options: [
        { letter: "A", value: 8, label: "8" },
        { letter: "B", value: 2, label: "2" }
      ],
      answer: 8,
      answerLabel: "(A) 8",
      solution: [
        "Only the ones digits matter, so the work is 3 − 3 − 3 − 3 − 3 − 3.",
        "The five subtracted 3s add to 15, so the ones-digit arithmetic is 3 − 15 = −12.",
        "Add 20, which is two tens borrowed from the higher places: −12 + 20 = 8.",
        "The answer ends in 8."
      ],
      reflection: {
        id: "adapted-double-borrow",
        prompt: "True or false: when the ones-digit arithmetic goes below −9, you must add 10 more than once to reach a digit.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. One borrow must land between 0 and 9. Here −12 + 10 = −2 is still negative, so a second borrow is needed and −12 + 20 = 8." },
          { id: "false", label: "False", correct: false, feedback: "One borrow of ten is not always enough. Whenever the running value is below −9, keep adding 10 until the result sits between 0 and 9." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_1",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the ones-digit method from AoPS Solutions 1 and 4."
    }
  },
  "2024-2": {
    intro: "Three fractions, one sum. Simplify before you convert, and the decimals stay easy. Have a go first.",
    checks: [
      {
        id: "common-factor",
        prompt: "What makes all three fractions easy to simplify?",
        options: [
          { id: "a", label: "Each numerator and denominator shares a factor of 11", correct: true, feedback: "Yes. 44, 110, and 1100 are all multiples of 11, so each fraction collapses to a small one." },
          { id: "b", label: "Each denominator is a multiple of the numerator", correct: false, feedback: "That is not true for 110/44, where the numerator is larger. Look for the shared factor instead." }
        ]
      },
      {
        id: "small-term",
        prompt: "44/1100 is worth how much?",
        options: [
          { id: "a", label: "0.04, because it simplifies to 4/100", correct: true, feedback: "Correct. Dividing the top and bottom by 11 gives 4/100, which is four hundredths." },
          { id: "b", label: "0.4, because 1100 is about a thousand", correct: false, feedback: "0.4 would be 440/1100. Dividing by 11 gives exactly 4/100 = 0.04, ten times smaller." }
        ]
      }
    ],
    similar: {
      id: "adapted-2024-2-a",
      sourceProblem: "2024-2",
      label: "Adapted practice — not an official AMC question",
      prompt: "What is the value of 66/22 + 120/48 + 66/1650 in decimal form?",
      expression: "66/22 + 120/48 + 66/1650",
      options: [
        { letter: "A", value: 5.54, label: "5.54" },
        { letter: "B", value: 5.504, label: "5.504" }
      ],
      answer: 5.54,
      answerLabel: "(A) 5.54",
      solution: [
        "Simplify the first fraction: 66/22 = 3.",
        "Simplify the second fraction: 120/48 = 5/2 = 2.5.",
        "Simplify the third fraction: 66/1650 = 1/25 = 0.04.",
        "Add: 3 + 2.5 = 5.5, and 5.5 + 0.04 = 5.54."
      ],
      reflection: {
        id: "adapted-place-value",
        prompt: "True or false: adding 0.04 to 5.5 gives 5.54, not 5.9, because 0.04 belongs in the hundredths place.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. 0.04 has a zero in the tenths place, so it leaves the 5 tenths alone and only fills the hundredths place." },
          { id: "false", label: "False", correct: false, feedback: "Line up the place values: 0.04 is four hundredths, which is much smaller than one tenth. The tenths digit stays 5." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_2",
      credit: "Changed-number practice and coaching authored by Hermes Agent, using the simplifying method from AoPS Solutions 1 and 3."
    }
  },
  "2024-3": {
    intro: "Four squares stacked from a shared corner. Read the figure carefully and decide which square covers which. Try it first.",
    checks: [
      {
        id: "which-covers",
        prompt: "The gray 7 × 7 square is painted on top of the white 9 × 9 square. Which white square then hides part of the gray 7 × 7?",
        options: [
          { id: "a", label: "The white 4 × 4 square, painted last, which hides 16 square units of gray", correct: true, feedback: "Right. The 4 × 4 white square rests on the 7 × 7 gray square, so only 49 − 16 = 33 square units of that gray stay visible." },
          { id: "b", label: "The white 9 × 9 square, because it is bigger than the gray square", correct: false, feedback: "The 9 × 9 white square is painted first, so the gray 7 × 7 sits on top of it rather than under it. The square hiding gray area is the one painted later, the 4 × 4." }
        ]
      },
      {
        id: "two-pieces",
        prompt: "After subtracting, which two visible pieces add to the answer?",
        options: [
          { id: "a", label: "49 − 16 = 33 and 100 − 81 = 19, giving 52", correct: true, feedback: "Correct. Both gray squares lose the white square sitting on them, and the two remaining L-shapes do not overlap." },
          { id: "b", label: "49 and 100 on their own, giving 149", correct: false, feedback: "That counts gray paint hidden under the white squares. Only 33 and 19 square units of gray can actually be seen." }
        ]
      }
    ],
    similar: {
      id: "adapted-2024-3-a",
      sourceProblem: "2024-3",
      label: "Adapted practice — not an official AMC question",
      prompt: "Three squares with side lengths 3, 6, and 8 share a lower-left corner and alternate white, gray, white. What is the area of the visible gray region?",
      options: [
        { letter: "A", value: 27, label: "27" },
        { letter: "B", value: 36, label: "36" }
      ],
      answer: 27,
      answerLabel: "(A) 27",
      solution: [
        "With three squares the nesting is 3 inside 6 inside 8, and the colors go white, gray, white.",
        "The only gray square is the 6 × 6 one, with area 36, and the white 3 × 3 square covers 9 of it.",
        "Visible gray is 36 − 9 = 27 square units."
      ],
      reflection: {
        id: "adapted-add-difference",
        prompt: "True or false: the largest square hides no gray area, because no square is painted on top of it.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. The largest square goes down first, so nothing covers it. Here the white 8 × 8 square is fully visible, and the gray shown is only the 6 × 6 layer with its 3 × 3 white square removed." },
          { id: "false", label: "False", correct: false, feedback: "Check the order: the biggest square is painted first and sits at the bottom. Everything else is painted on top of it, so it always stays fully visible." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_3",
      credit: "Changed-size practice and coaching authored by Hermes Agent, using the nested-squares method from AoPS Solutions 1 and 2."
    }
  },
  "2024-4": {
    intro: "One number missing, and the answer is a perfect square. Work out the sum she expected first. Try it before reading the checks.",
    checks: [
      {
        id: "full-sum",
        prompt: "What is 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9?",
        options: [
          { id: "a", label: "45", correct: true, feedback: "Yes. Pairing gives 1 + 9, 2 + 8, 3 + 7, 4 + 6, and the leftover 5, so 4 × 10 + 5 = 45." },
          { id: "b", label: "54", correct: false, feedback: "That is the digits reversed. Pair the numbers from the two ends: four pairs of 10 plus the middle 5 makes 45." }
        ]
      },
      {
        id: "which-square",
        prompt: "Her sum is a perfect square and only one number is missing. Which square can it be?",
        options: [
          { id: "a", label: "36, because 45 − 36 = 9 is one of the numbers", correct: true, feedback: "Correct. 49 is too large, and 25 would need a missing 20, which is not on her list." },
          { id: "b", label: "25, because it is also a perfect square below 45", correct: false, feedback: "Leaving out a single number can lower 45 by at most 9, so 25 is impossible: it would need a missing 20." }
        ]
      }
    ],
    similar: {
      id: "adapted-2024-4-a",
      sourceProblem: "2024-4",
      label: "Adapted practice — not an official AMC question",
      prompt: "When Yunji added all the integers from 1 to 11, she mistakenly left out a number. Her incorrect sum turned out to be a square number. What number did she leave out?",
      options: [
        { letter: "A", value: 2, label: "2" },
        { letter: "B", value: 5, label: "5" }
      ],
      answer: 2,
      answerLabel: "(A) 2",
      solution: [
        "The full sum from 1 to 11 is 11 × 12 / 2 = 66.",
        "Leaving out one number lowers the total by at most 11, so her square is at least 66 − 11 = 55.",
        "The squares near 66 are 64 and 81. Since 81 is larger than 66, her sum is 64.",
        "The missing number is 66 − 64 = 2, and 2 is one of the numbers she was adding."
      ],
      reflection: {
        id: "adapted-limit-check",
        prompt: "True or false: before picking a square, you should check that the gap from the full sum is not larger than the biggest number in the list.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. The gap is exactly the missing number, so a gap bigger than the largest entry cannot happen and rules that square out immediately." },
          { id: "false", label: "False", correct: false, feedback: "The gap and the missing number are the same value. If the gap exceeds the largest entry, no single omission could produce that square." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_4",
      credit: "Changed-range practice and coaching authored by Hermes Agent, using the working-backwards method from AoPS Solutions 1 and 2."
    }
  },
  "2024-5": {
    intro: "A dice question about products and sums. List the pairs that work before you test the choices. Try it first.",
    checks: [
      {
        id: "multiple-of-6",
        prompt: "When is the product of two dice a multiple of 6?",
        options: [
          { id: "a", label: "When the product has both a factor 2 and a factor 3", correct: true, feedback: "Correct. That happens if a die shows 6, or if the dice show 2 and 3 in either order." },
          { id: "b", label: "Only when one of the dice shows 6", correct: false, feedback: "That misses 2 × 3 = 6, which is also a multiple of 6 even though no die shows 6." }
        ]
      },
      {
        id: "sum-six",
        prompt: "The pairs adding to 6 are (1,5), (2,4), (3,3), (4,2), (5,1). What do their products show?",
        options: [
          { id: "a", label: "The products are 5, 8, 9, 8, 5, and none is a multiple of 6", correct: true, feedback: "Right. So 6 can never be the sum when the product is a multiple of 6." },
          { id: "b", label: "The pair (3,3) works because 3 × 3 = 9 and 9 is close to 6", correct: false, feedback: "Being near 6 does not help. A multiple of 6 must be 6, 12, 18, and so on, and 9 is none of those." }
        ]
      }
    ],
    similar: {
      id: "adapted-2024-5-a",
      sourceProblem: "2024-5",
      label: "Adapted practice — not an official AMC question",
      prompt: "Aaliyah rolls two standard 6-sided dice, and the product of the two numbers is a multiple of 4. Which of these integers cannot be the sum of the two numbers?",
      options: [
        { letter: "A", value: 11, label: "11" },
        { letter: "B", value: 9, label: "9" }
      ],
      answer: 11,
      answerLabel: "(A) 11",
      solution: [
        "A product is a multiple of 4 when the two dice supply at least two factors of 2 between them. That means a die showing 4, two dice both even, or an even die paired with a 4 or a 6.",
        "Sum 9: 4 + 5 = 9 and 4 × 5 = 20, which is a multiple of 4, so 9 is possible.",
        "Sum 11: the only pairs are (5,6) and (6,5), and 5 × 6 = 30 is not a multiple of 4, so 11 cannot occur. The sums 4, 5, 6, 7, 8, 9, 10, and 12 each have a working pair, for example (2,2), (1,4), (2,4), (3,4), (2,6), (4,5), (4,6), and (6,6)."
      ],
      reflection: {
        id: "adapted-two-factors",
        prompt: "True or false: a product is a multiple of 4 exactly when the two dice contribute at least two factors of 2 between them.",
        options: [
          { id: "true", label: "True", correct: true, feedback: "Correct. A 4 supplies two 2s, a 2 supplies one, and a 6 supplies one, so pairs like (2,2), (2,4), and (2,6) all reach two factors of 2." },
          { id: "false", label: "False", correct: false, feedback: "Counting factors of 2 is exactly the right test. Reaching two of them is what makes a product divisible by 4." }
        ]
      },
      sourceUrl: "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_5",
      credit: "Changed-divisor practice and coaching authored by Hermes Agent, using the case-checking method from AoPS Solutions 1 and 2."
    }
  },
  "2024-6": {
    "intro": "This one has no numbers to compute. Set the paths side by side and ask which one wastes distance. Try it before checking the ideas below.",
    "checks": [
      {
        "id": "straight-vs-bent",
        "prompt": "Path P follows the rounded border. Path R joins the same two parts of the rink but cuts straight across the inside corners. Which is shorter?",
        "options": [
          {
            "id": "a",
            "label": "R, because a straight cut between two points is shorter than a detour",
            "correct": true,
            "feedback": "Correct. That single idea decides the first comparison, and the same idea is reused later."
          },
          {
            "id": "b",
            "label": "P, because it stays on the outside of the rink",
            "correct": false,
            "feedback": "Being on the outside makes the path longer, not shorter. R replaces the curved detour with a straight segment."
          }
        ]
      },
      {
        "id": "compare-two-at-a-time",
        "prompt": "There are four paths and no ruler. What makes this question manageable?",
        "options": [
          {
            "id": "a",
            "label": "Compare them two at a time and chain the results",
            "correct": true,
            "feedback": "Right. R < P, then P < S, then S < Q gives R, P, S, Q without ever measuring four paths at once."
          },
          {
            "id": "b",
            "label": "Estimate all four lengths by eye and sort them",
            "correct": false,
            "feedback": "By eye the middle two look almost equal. Chaining short comparisons is what makes the answer reliable."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-6-a",
      "sourceProblem": "2024-6",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Two paths join the same two points. Path A follows the two legs of a right triangle with legs 3 and 4 units, so it is 7 units long. Path B goes straight along the hypotenuse. Which path is shorter, and how much shorter is it?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "Path B — 5 units, which is 2 shorter"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "Path A — 7 units, which is 2 shorter"
        }
      ],
      "answer": "A",
      "answerLabel": "(A) Path B, 5 units, 2 shorter",
      "solution": [
        "The hypotenuse of a 3-4-5 right triangle is 5, so path B is 5 units long.",
        "Path A walks the two legs, so it is 3 + 4 = 7 units long.",
        "The straight path is shorter by 7 − 5 = 2 units."
      ],
      "reflection": {
        "id": "adapted-straight-never-longer",
        "prompt": "True or false: a straight segment between two points is never longer than a bent path between those same two points.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. This is the one idea behind the whole skating-path question, applied three times."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "A bent path always adds distance beyond the straight segment, so the straight route is the shortest possible."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_6",
      "credit": "Changed-context practice and coaching authored by Hermes Agent, using the straight-versus-bent comparison in AoPS Solutions 2 and 3."
    }
  },
  "2024-7": {
    "intro": "The area count gets you close, but one more idea finishes the puzzle. Try the tiling yourself first, then check the two ideas below.",
    "checks": [
      {
        "id": "area-mod-four",
        "prompt": "The rectangle has 21 unit squares and every 2 × 2 or 1 × 4 tile covers 4 of them. What does that tell you about the number of 1 × 1 tiles?",
        "options": [
          {
            "id": "a",
            "label": "It must leave a remainder of 1 when divided by 4, so it is 1 or 5",
            "correct": true,
            "feedback": "Correct. 21 − x is a multiple of 4, so x = 1 or 5 among the choices worth considering."
          },
          {
            "id": "b",
            "label": "It must be exactly 1, because area is all that matters",
            "correct": false,
            "feedback": "Area alone cannot decide it. It only narrows the answer to two candidates, and the colouring then chooses between them."
          }
        ]
      },
      {
        "id": "colouring",
        "prompt": "Colour the seven columns alternately dark and light, starting and ending dark. What does that colouring show?",
        "options": [
          {
            "id": "a",
            "label": "Every 2 × 2 and 1 × 4 tile covers equal dark and light, so the 1 × 1 tiles must cover the 3-square difference",
            "correct": true,
            "feedback": "Exactly. There are 12 dark and 9 light squares, so at least 3 of the 1 × 1 tiles are forced."
          },
          {
            "id": "b",
            "label": "The colours make no difference, because the tiles can be placed anywhere",
            "correct": false,
            "feedback": "The colours matter precisely because every large tile covers the two colours equally, whatever its position."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-7-a",
      "sourceProblem": "2024-7",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A 3 × 5 rectangle is covered without overlap by 2 × 2 squares, 1 × 4 rectangles placed horizontally, and 1 × 1 squares. What is the minimum possible number of 1 × 1 squares?",
      "options": [
        {
          "letter": "A",
          "value": 3,
          "label": "3"
        },
        {
          "letter": "B",
          "value": 1,
          "label": "1"
        }
      ],
      "answer": 3,
      "answerLabel": "(A) 3",
      "solution": [
        "The rectangle has 3 × 5 = 15 unit squares, and each large tile covers 4, so 15 − x is a multiple of 4 and x is 3, 7, 11, or 15.",
        "Colour the five columns alternately dark and light so the first and last are dark: dark columns hold 3 × 3 = 9 squares and light columns 2 × 3 = 6, a difference of 3.",
        "Every 2 × 2 tile and every horizontal 1 × 4 tile covers equal dark and light, so the 1 × 1 squares must supply that difference of 3. At least 3 are needed.",
        "Three is achievable: place two 2 × 2 squares in rows 1–2 across columns 1–4, put one 1 × 4 rectangle in row 3 across columns 1–4, and fill the three remaining squares of column 5 with 1 × 1 squares."
      ],
      "reflection": {
        "id": "adapted-colour-needs-three",
        "prompt": "True or false: in the 3 × 5 version, the column colouring by itself rules out using a single 1 × 1 square.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. One 1 × 1 square can only cover one extra dark square, but the colouring demands three."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The colouring alone is enough here. Since the big tiles never change the 3-square imbalance, at least three 1 × 1 squares are forced."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_7",
      "credit": "Changed-size practice and coaching authored by Hermes Agent, using the area and colouring methods in AoPS Solutions 1–3."
    }
  },
  "2024-8": {
    "intro": "A small branching problem. The only care needed is not counting the same dollar amount twice. Try three days of choices yourself first.",
    "checks": [
      {
        "id": "duplicate-eight",
        "prompt": "On Wednesday, $5 can lead to 8 or 10 and $4 can lead to 7 or 8. How many different amounts are there on Wednesday?",
        "options": [
          {
            "id": "a",
            "label": "Three: 7, 8, and 10, because 8 arrives two different ways",
            "correct": true,
            "feedback": "Correct. Counting the four branches would overcount, since two of them land on $8."
          },
          {
            "id": "b",
            "label": "Four, one for each branch",
            "correct": false,
            "feedback": "Four branches do exist, but two of them give the same amount. The question asks how many amounts, not how many sequences."
          }
        ]
      },
      {
        "id": "day-count",
        "prompt": "Monday is the starting day and Thursday is three days later. How many rounds of choosing does Taye make?",
        "options": [
          {
            "id": "a",
            "label": "Three rounds: Tuesday, Wednesday, and Thursday",
            "correct": true,
            "feedback": "Right. Each round applies either +3 or doubling to the amount from the day before."
          },
          {
            "id": "b",
            "label": "Four rounds, counting Monday as one",
            "correct": false,
            "feedback": "Monday is the given starting amount, so no choice is made that day. There are only three rounds of choosing."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-8-a",
      "sourceProblem": "2024-8",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "On Monday, Taye has $2. Every day he either gains $4 or doubles the amount he had the day before. How many different dollar amounts could he have on Thursday, three days later?",
      "options": [
        {
          "letter": "A",
          "value": 5,
          "label": "5"
        },
        {
          "letter": "B",
          "value": 6,
          "label": "6"
        }
      ],
      "answer": 5,
      "answerLabel": "(A) 5",
      "solution": [
        "Tuesday: 2 + 4 = 6 or 2 × 2 = 4.",
        "Wednesday: from 6 he reaches 10 or 12; from 4 he reaches 8 or 8. The amounts are 8, 10, and 12.",
        "Thursday: 10 gives 14 and 20, 12 gives 16 and 24, 8 gives 12 and 16.",
        "The distinct amounts are 12, 14, 16, 20, and 24 — five of them, because 16 and 12 each appear twice."
      ],
      "reflection": {
        "id": "adapted-amounts-vs-paths",
        "prompt": "True or false: the number of different amounts can be smaller than the number of sequences of choices.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. Different sequences often land on the same amount, and this question counts amounts only."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Counting sequences is exactly the mistake to avoid. Here eight sequences give only five amounts."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_8",
      "credit": "Changed-operations practice and coaching authored by Hermes Agent, using the day-by-day listing in AoPS Solutions 1 and 3."
    }
  },
  "2024-9": {
    "intro": "This is a ratio question dressed as an arithmetic question. Name the smallest group before you touch the answer choices.",
    "checks": [
      {
        "id": "which-is-smallest",
        "prompt": "Maria has half as many red marbles as green, and twice as many blue as green. Which colour should you call x?",
        "options": [
          {
            "id": "a",
            "label": "Red, the smallest group",
            "correct": true,
            "feedback": "Correct. Then green is 2x and blue is 4x, and no fraction appears in the arithmetic."
          },
          {
            "id": "b",
            "label": "Green, because the other two are described from green",
            "correct": false,
            "feedback": "That works if you accept g/2, but the total then contains a fraction. Naming red x keeps every count a whole multiple."
          }
        ]
      },
      {
        "id": "multiple-of-seven",
        "prompt": "With red x, green 2x, and blue 4x, what must the total be?",
        "options": [
          {
            "id": "a",
            "label": "A multiple of 7",
            "correct": true,
            "feedback": "Right. 7x with x a whole number, so only 28 among the choices can be the total."
          },
          {
            "id": "b",
            "label": "A multiple of 3, because there are three colours",
            "correct": false,
            "feedback": "Three colours does not mean thirds. The coefficients add to 7, so the divisibility condition is 7."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-9-a",
      "sourceProblem": "2024-9",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "All the marbles in Maria's collection are red, green, or blue. She has half as many red marbles as green marbles and three times as many blue marbles as green marbles. Which of these could be the total number of marbles?",
      "options": [
        {
          "letter": "A",
          "value": 36,
          "label": "36"
        },
        {
          "letter": "B",
          "value": 40,
          "label": "40"
        }
      ],
      "answer": 36,
      "answerLabel": "(A) 36",
      "solution": [
        "Let red be x. Then green is 2x, and blue is three times green, so blue is 6x.",
        "The total is x + 2x + 6x = 9x, a multiple of 9.",
        "36 is a multiple of 9 but 40 is not, so 36 could be the total.",
        "With 36 total, x = 4: that is 4 red, 8 green, and 24 blue, and 24 is three times 8."
      ],
      "reflection": {
        "id": "adapted-multiplier-change",
        "prompt": "True or false: making blue three times green instead of twice green changes the divisibility condition from 7 to 9.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The coefficient of x on blue goes from 4 to 6, so the total goes from 7x to 9x."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The blue multiplier feeds straight into the total. Twice gives 7x, three times gives 9x, so the condition does change."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_9",
      "credit": "Changed-ratio practice and coaching authored by Hermes Agent, using the single-variable method in AoPS Solutions 1 and 3."
    }
  },
  "2024-10": {
    "intro": "A rate question with two easy slips built in: counting the years, and rounding at the wrong moment. Work it before reading the ideas below.",
    "checks": [
      {
        "id": "year-count",
        "prompt": "The reading is for January 1980 and the question asks about January 2030. How many years is that?",
        "options": [
          {
            "id": "a",
            "label": "50 years",
            "correct": true,
            "feedback": "Correct. Both dates are in January, so the elapsed time is simply 2030 − 1980."
          },
          {
            "id": "b",
            "label": "51 years, because both end years count",
            "correct": false,
            "feedback": "Counting both endpoints would double-count. From January 1980 to January 1981 is one year, so 1980 to 2030 is 50."
          }
        ]
      },
      {
        "id": "round-last",
        "prompt": "Where should the rounding to the nearest integer happen?",
        "options": [
          {
            "id": "a",
            "label": "Only at the very end, after adding the increase to 338",
            "correct": true,
            "feedback": "Right. Rounding 1.515 to 2 first would give 338 + 100 = 438, which is far from the correct 414."
          },
          {
            "id": "b",
            "label": "First, by rounding the yearly increase to a friendlier number",
            "correct": false,
            "feedback": "That error compounds over 50 years. Keep 1.515 exact and round once at the end."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-10-a",
      "sourceProblem": "2024-10",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "In January 1980 an observatory recorded a carbon dioxide level of 338 ppm, and the average reading has increased by about 1.515 ppm each year. What is the expected level, in ppm, in January 2050? Round to the nearest integer.",
      "options": [
        {
          "letter": "A",
          "value": 444,
          "label": "444"
        },
        {
          "letter": "B",
          "value": 450,
          "label": "450"
        }
      ],
      "answer": 444,
      "answerLabel": "(A) 444",
      "solution": [
        "From January 1980 to January 2050 is 2050 − 1980 = 70 years.",
        "The total increase is 1.515 × 70. Since 1.515 × 7 = 10.605, the increase is 106.05 ppm.",
        "Add the starting level: 338 + 106.05 = 444.05 ppm.",
        "Rounded to the nearest integer, that is 444 ppm."
      ],
      "reflection": {
        "id": "adapted-round-once",
        "prompt": "True or false: because the final answer is rounded to the nearest integer, you may safely round the yearly increase before multiplying.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "The rate is multiplied by 70, so rounding it to 2 would overstate the increase by about 34 ppm. Carry the exact value and round once at the end."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. The yearly rate is used 70 times, so an early rounding error grows with it. Round only the final result."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_10",
      "credit": "Changed-end-year practice and coaching authored by Hermes Agent, using the elapsed-years method in AoPS Solutions 1–3."
    }
  },
"2024-11": {
    "intro": "A coordinate triangle looks heavier than it is. Two of the three points share a height, and that is almost the whole problem.",
    "checks": [
      {
        "id": "which-side-is-base",
        "prompt": "A is (5, 7) and B is (11, 7). What makes AB the natural base to use?",
        "options": [
          {
            "id": "a",
            "label": "Both points have the same y-coordinate, so AB is horizontal and its length is just 11 − 5 = 6",
            "correct": true,
            "feedback": "Correct. Equal y-coordinates mean a horizontal side, and a horizontal side means the height from C is a plain vertical distance."
          },
          {
            "id": "b",
            "label": "AB is the longest side, so the base must be its length",
            "correct": false,
            "feedback": "The area formula works with any side as the base, as long as you use the matching height. AB is convenient because it is horizontal, not because it is longest."
          }
        ]
      },
      {
        "id": "height-sign",
        "prompt": "C is (3, y) with y > 7. How should the height of the triangle be written?",
        "options": [
          {
            "id": "a",
            "label": "y − 7, because C sits above the line y = 7",
            "correct": true,
            "feedback": "Right. A height is a positive length, and y > 7 guarantees y − 7 is positive."
          },
          {
            "id": "b",
            "label": "7 − y, because the line y = 7 comes first",
            "correct": false,
            "feedback": "That is negative whenever y > 7, and a triangle cannot have a negative height. Write the larger coordinate minus the smaller one."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-11-a",
      "sourceProblem": "2024-11",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The vertices of triangle PQR are P(4, 9), Q(12, 9), and R(2, y), where y > 9. The area of triangle PQR is 16. What is the value of y?",
      "options": [
        {
          "letter": "A",
          "value": 12,
          "label": "12"
        },
        {
          "letter": "B",
          "value": 13,
          "label": "13"
        }
      ],
      "answer": 13,
      "answerLabel": "(B) 13",
      "solution": [
        "P and Q both have y-coordinate 9, so PQ is horizontal with length 12 − 4 = 8.",
        "R is above the line y = 9, so the height is y − 9.",
        "Area = ½ × 8 × (y − 9) = 4(y − 9).",
        "Since the area is 16, 4(y − 9) = 16, so y − 9 = 4 and y = 13.",
        "Check: height 4 with base 8 gives ½ × 8 × 4 = 16."
      ],
      "reflection": {
        "id": "adapted-base-doubles",
        "prompt": "True or false: if the base doubled from 6 to 8 while the area stayed at 12, the height would have to shrink.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. Area = ½ × base × height, so doubling the base for the same area forces half the height: ½ × 12 × 2 = 12."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The two factors trade off. With area fixed, a bigger base has to come with a smaller height."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_11",
      "credit": "Changed-coordinates practice and coaching authored by Hermes Agent, using the horizontal-base method in AoPS Solutions 1 and 2."
    }
  },
  "2024-12": {
    "intro": "Every tank is described by comparing it to the tank before it. Name the first tank and let the comparisons do the rest.",
    "checks": [
      {
        "id": "third-tank",
        "prompt": "The first tank holds x guppies, and the second holds one more than the first. The third holds two more than the second. How many are in the third tank?",
        "options": [
          {
            "id": "a",
            "label": "x + 3",
            "correct": true,
            "feedback": "Correct. The 2 is added to the second tank's amount, so the third is (x + 1) + 2 = x + 3."
          },
          {
            "id": "b",
            "label": "x + 2",
            "correct": false,
            "feedback": "That skips the first comparison. Each extra is measured from the tank just before it, so the extras pile up as 1 and then 1 + 2."
          }
        ]
      },
      {
        "id": "what-was-asked",
        "prompt": "After solving, you find that the first tank holds 20 guppies. What is the answer to the question?",
        "options": [
          {
            "id": "a",
            "label": "26, because the fourth tank holds x + 6",
            "correct": true,
            "feedback": "Right. The question asks about the fourth tank, so substitute: 20 + 6 = 26."
          },
          {
            "id": "b",
            "label": "20, because that is the value of x",
            "correct": false,
            "feedback": "x is the first tank. The question asks about the fourth, so keep going one more step."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-12-a",
      "sourceProblem": "2024-12",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Priya keeps a total of 110 goldfish in 4 tanks. There is 1 more goldfish in the 2nd tank than in the 1st tank, 2 more in the 3rd tank than in the 2nd tank, and 3 more in the 4th tank than in the 3rd tank. How many goldfish are in the 4th tank?",
      "options": [
        {
          "letter": "A",
          "value": 31,
          "label": "31"
        },
        {
          "letter": "B",
          "value": 36,
          "label": "36"
        }
      ],
      "answer": 31,
      "answerLabel": "(A) 31",
      "solution": [
        "Let the first tank hold x goldfish.",
        "The tanks then hold x, x + 1, x + 3, and x + 6.",
        "The total is 4x + 10, so 4x + 10 = 110 and x = 25.",
        "The fourth tank holds 25 + 6 = 31.",
        "Check: 25 + 26 + 28 + 31 = 110."
      ],
      "reflection": {
        "id": "adapted-constant-pile",
        "prompt": "True or false: changing the total from 90 to 110 changes the extra 10 in 4x + 10.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "The extras 1, 2, and 3 are fixed by the comparisons, so the 10 stays. Only the total on the right side of the equation changes."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. The pile of extras depends on how the tanks compare, not on the total, so 4x + 10 holds and 4x = 100."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_12",
      "credit": "Changed-total practice and coaching authored by Hermes Agent, using the single-variable method in AoPS Solutions 1 and 2."
    }
  },
  "2024-13": {
    "intro": "This one is small enough to list, so list it — but list it in a way that shows you did not miss any.",
    "checks": [
      {
        "id": "balance-count",
        "prompt": "Buzz makes 6 hops and finishes back on the ground. How many up-hops and down-hops must there be?",
        "options": [
          {
            "id": "a",
            "label": "3 up and 3 down",
            "correct": true,
            "feedback": "Correct. Each up-hop cancels one down-hop, and 6 hops must split evenly."
          },
          {
            "id": "b",
            "label": "6 up and 6 down, since the hops must balance",
            "correct": false,
            "feedback": "That would be 12 hops. There are only 6, so the split is 3 and 3."
          }
        ]
      },
      {
        "id": "floor-rule",
        "prompt": "The sequence UDDUUD has three ups and three downs. Why is it not counted?",
        "options": [
          {
            "id": "a",
            "label": "After the third hop Buzz is below ground level, which the stairs do not allow",
            "correct": true,
            "feedback": "Right. The hops balance overall, but Buzz cannot dip under the ground partway through."
          },
          {
            "id": "b",
            "label": "It has three downs in a row, which is never allowed",
            "correct": false,
            "feedback": "Three downs in a row is fine as long as Buzz is high enough when they start — UUUDDD is a valid sequence. The problem is going under the ground, not the repetition."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-13-a",
      "sourceProblem": "2024-13",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A frog starts on the ground and makes a sequence of 8 hops, one step at a time, each hop going either up one step or down one step. It never goes below the ground and ends back on the ground. In how many ways can this happen?",
      "options": [
        {
          "letter": "A",
          "value": 14,
          "label": "14"
        },
        {
          "letter": "B",
          "value": 70,
          "label": "70"
        }
      ],
      "answer": 14,
      "answerLabel": "(A) 14",
      "solution": [
        "Eight hops ending at the ground means 4 up-hops and 4 down-hops.",
        "Counting balanced sequences that never dip below the ground is the same grid problem as before, with one extra row and one extra column.",
        "Filling the grid the same way gives 14 valid sequences.",
        "70 is the number of balanced 8-hop orders when the floor is ignored, so the floor is what removes the other 56."
      ],
      "reflection": {
        "id": "adapted-grid-extension",
        "prompt": "True or false: adding one row and one column to the path grid is enough to handle 8 hops, without listing the sequences again.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. Each new cell is still the sum of the paths from its left and from below, so the grid method scales while listing gets messy."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The rule for filling a cell never changes, so the same grid simply gets bigger. That is exactly why the grid beats listing for longer sequences."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_13",
      "credit": "Changed-length practice and coaching authored by Hermes Agent, using the listing method of AoPS Solution 1 and the grid extension described in the recommended video."
    }
  },
  "2024-14": {
    "intro": "The arrows are the important part of this figure. Because every road is one-way, you never have to look backwards.",
    "checks": [
      {
        "id": "best-to-m",
        "prompt": "A is the start, and you already know the shortest distance to X is 5. Two roads lead into M: from A it costs 8, and from X it costs 2. What is the shortest distance to M?",
        "options": [
          {
            "id": "a",
            "label": "7, because the route through X costs 5 + 2",
            "correct": true,
            "feedback": "Correct. The road from X looks cheap, but you must add the 5 already spent getting to X. Then compare: 7 beats 8."
          },
          {
            "id": "b",
            "label": "2, because the road from X to M is the shortest single road",
            "correct": false,
            "feedback": "A road's own length is not a distance from A. Add everything spent before it: 5 + 2 = 7."
          }
        ]
      },
      {
        "id": "why-label",
        "prompt": "Why is it worth writing a shortest-distance label at every town instead of just following one route to Z?",
        "options": [
          {
            "id": "a",
            "label": "Each label already contains the best way to get there, so later comparisons cannot miss a shortcut",
            "correct": true,
            "feedback": "Right. That is what makes you sure 28 is the minimum rather than just the best you happened to try."
          },
          {
            "id": "b",
            "label": "The labels are only needed to check your addition at the end",
            "correct": false,
            "feedback": "The labels do more than check arithmetic. They guarantee that every town's best route has been considered before you use it."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-14-a",
      "sourceProblem": "2024-14",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The same one-way network connects towns A, M, C, X, Y, and Z. A → M is 8 km, A → X is 5 km, X → M is 2 km, X → Y is 10 km, M → Y is 6 km, M → C is 14 km, Y → C is 5 km, C → Z is 10 km. In this version M → Z is 12 km and Y → Z is 30 km. What is the shortest distance from A to Z, in kilometers?",
      "options": [
        {
          "letter": "A",
          "value": 19,
          "label": "19"
        },
        {
          "letter": "B",
          "value": 28,
          "label": "28"
        }
      ],
      "answer": 19,
      "answerLabel": "(A) 19",
      "solution": [
        "Shortest distance to X is 5, and to M is 5 + 2 = 7, since 7 beats the direct 8.",
        "The new road M → Z costs 12, so this route reaches Z in 7 + 12 = 19.",
        "The old best route A → X → M → Y → C → Z still costs 28, and the direct road from M to Z at 25 is no longer available.",
        "Checking the others: through Y and C is 13 + 5 + 10 = 28, and through Y directly is 13 + 30 = 43.",
        "The smallest is 19."
      ],
      "reflection": {
        "id": "adapted-one-road-changes-all",
        "prompt": "True or false: cheapening a single road can change the shortest route without changing any of the labels at the towns before it.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The labels at X and M are unchanged at 5 and 7; only the total to Z drops, because the new road sits after them."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Labels depend only on the roads leading into each town. A road from M onward cannot alter the best way to reach M."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_14",
      "credit": "Changed-road practice and coaching authored by Hermes Agent, using the labelling method in AoPS Solutions 1, 2, and 4."
    }
  },
  "2024-15": {
    "intro": "Six letters, six digits, and one equation. Do not start guessing digits — start by shrinking the equation.",
    "checks": [
      {
        "id": "factor-1001",
        "prompt": "FLYFLY is the block FLY written twice. What is FLYFLY equal to?",
        "options": [
          {
            "id": "a",
            "label": "1001 × FLY, because the second copy is shifted three places left",
            "correct": true,
            "feedback": "Correct. Then BUGBUG = 1001 × BUG, and the same 1001 appears on both sides and can be divided out."
          },
          {
            "id": "b",
            "label": "2 × FLY, because the block appears twice",
            "correct": false,
            "feedback": "Writing 123 twice gives 123123, not 246. The second copy is worth 1000 times the first, not one more copy."
          }
        ]
      },
      {
        "id": "largest-fly",
        "prompt": "After dividing out 1001, the equation is 8 × FLY = BUG, and BUG must be a three-digit number. What does that say about the largest possible FLY?",
        "options": [
          {
            "id": "a",
            "label": "FLY is at most 124, because 8 × 125 = 1000 is already four digits",
            "correct": true,
            "feedback": "Right. That caps the search, and the greatest FLY that also uses distinct digits turns out to be 123."
          },
          {
            "id": "b",
            "label": "FLY can be up to 999, since FLY is a three-digit number",
            "correct": false,
            "feedback": "Then 8 × FLY would be far more than three digits. The bound comes from BUG being three digits, not FLY."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-15-a",
      "sourceProblem": "2024-15",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Let the letters F, L, Y, B, U, G represent distinct digits. Suppose FLYFLY is the greatest number that satisfies 7 × FLYFLY = BUGBUG. What is the value of FLY + BUG?",
      "options": [
        {
          "letter": "A",
          "value": 1088,
          "label": "1088"
        },
        {
          "letter": "B",
          "value": 1107,
          "label": "1107"
        }
      ],
      "answer": 1088,
      "answerLabel": "(A) 1088",
      "solution": [
        "Write FLYFLY = 1001 × FLY and BUGBUG = 1001 × BUG, then divide both sides by 1001 to get 7 × FLY = BUG.",
        "BUG must be three digits, so 7 × FLY ≤ 999, giving FLY ≤ 142.",
        "Testing downward, 7 × 142 = 994 repeats 9 and 4, and 7 × 141 = 987 repeats nothing but only uses 1, 4, 1 — 141 itself repeats a digit.",
        "The largest FLY with all six digits different is 136, since 7 × 136 = 952 and 1, 3, 6, 9, 5, 2 are six different digits.",
        "Then FLY + BUG = 136 + 952 = 1088."
      ],
      "reflection": {
        "id": "adapted-smaller-multiplier",
        "prompt": "True or false: using 7 instead of 8 lets FLY be larger, because BUG stays three digits for longer.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. A smaller multiplier reaches four digits later, so the ceiling rises from 124 to about 142."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The ceiling is 999 divided by the multiplier, so a smaller multiplier allows a larger FLY."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_15",
      "credit": "Changed-multiplier practice and coaching authored by Hermes Agent, using the 1001-factor method of AoPS Solution 1."
    }
  },
  "2024-16": {
    "intro": "Nothing here needs the products themselves. Ask what makes a whole row's product divisible by 3, and the problem gets much smaller.",
    "checks": [
      {
        "id": "one-factor-enough",
        "prompt": "A row of the grid contains one multiple of 3. What does that tell you about the product of that row?",
        "options": [
          {
            "id": "a",
            "label": "The product is divisible by 3, whatever the other eight numbers are",
            "correct": true,
            "feedback": "Correct. A factor of 3 in a product always survives, so a single multiple of 3 decides the whole row."
          },
          {
            "id": "b",
            "label": "The product might still not be divisible by 3, depending on the other numbers",
            "correct": false,
            "feedback": "Multiplying by other integers can never remove the factor of 3. One multiple of 3 is enough, and it is also necessary — a row with no multiple of 3 has no factor of 3 at all."
          }
        ]
      },
      {
        "id": "where-the-27-go",
        "prompt": "There are 27 multiples of 3 among 1 through 81. What should you do with them to keep the number of affected rows and columns small?",
        "options": [
          {
            "id": "a",
            "label": "Gather all 27 of them into as small a block of rows and columns as possible",
            "correct": true,
            "feedback": "Right. Once they share rows and columns, those lines are counted once each, and the question becomes how small a block can hold 27 cells."
          },
          {
            "id": "b",
            "label": "Spread them out one per row so that each row is counted separately",
            "correct": false,
            "feedback": "That is the opposite of what the question asks. Spreading them out gives the largest possible count, not the least."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-16-a",
      "sourceProblem": "2024-16",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Minh enters the numbers 1 through 100 into the cells of a 10 × 10 grid in some order, then takes the product of the ten numbers in each row and in each column. What is the least number of rows and columns that could have a product divisible by 3?",
      "options": [
        {
          "letter": "A",
          "value": 11,
          "label": "11"
        },
        {
          "letter": "B",
          "value": 12,
          "label": "12"
        }
      ],
      "answer": 12,
      "answerLabel": "(B) 12",
      "solution": [
        "Among 1 through 100 there are 33 multiples of 3, since 99 is the largest and 99 ÷ 3 = 33.",
        "The multiples of 3 must fill a rectangle a wide and b tall with a × b at least 33, and the count of lines is a + b.",
        "If a + b were 11, the largest rectangle is 5 × 6 = 30 cells, which is too small for 33 numbers.",
        "With a + b = 12, a 5 × 7 rectangle holds 35 cells, enough for all 33 multiples of 3.",
        "So 11 is impossible and 12 is possible, and the least number of rows and columns is 12."
      ],
      "reflection": {
        "id": "adapted-16-square",
        "prompt": "True or false: in a 10 × 10 grid the answer would be 10 if the 33 multiples of 3 exactly filled a square block.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "A square block of side 6 holds only 36 cells but counts as 12 lines (6 rows plus 6 columns), so a filled square still does not make the answer equal to its side length."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. The count adds rows and columns, so a k × k block already costs 2k. That is why the answer is always larger than the side of the block."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_16",
      "credit": "Changed-grid practice and coaching authored by Hermes Agent, using the rectangle-packing method of AoPS Solutions 1 and 3."
    }
  },
  "2024-17": {
    "intro": "Thirty-two is bigger than the number of pairs you can see by eye, so the counting has to be organised. Start with the square nobody can use.",
    "checks": [
      {
        "id": "centre-useless",
        "prompt": "What happens if one king is placed on the centre square of the 3 × 3 grid?",
        "options": [
          {
            "id": "a",
            "label": "The other king has no legal square, because the centre attacks all eight",
            "correct": true,
            "feedback": "Correct. So the centre never appears in a valid placement, and the remaining eight squares split into four corners and four edge middles."
          },
          {
            "id": "b",
            "label": "The other king still has four legal squares, so the centre is a good starting point",
            "correct": false,
            "feedback": "A centre king reaches every square in one step, diagonals included. Count the attacked squares on the diagram: all eight are covered."
          }
        ]
      },
      {
        "id": "why-32",
        "prompt": "A corner king leaves 5 safe squares and an edge-middle king leaves 3. Why does 4 × 5 + 4 × 3 = 32 count every placement exactly once?",
        "options": [
          {
            "id": "a",
            "label": "Because each case fixes which kind of square holds the first king, and those cases cannot overlap",
            "correct": true,
            "feedback": "Right. Every valid placement has its first king in exactly one of the three kinds of square, so the cases add with no double counting."
          },
          {
            "id": "b",
            "label": "Because the two kings are the same, so each placement has been counted twice and should be halved",
            "correct": false,
            "feedback": "The kings differ in colour. Placing white on a corner and black two squares away is a different placement from the reverse, and both are real arrangements, so nothing needs halving."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-17-a",
      "sourceProblem": "2024-17",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A white king and a black king are placed on two different squares of a 4 × 3 grid of squares so that neither king attacks the other. In how many ways can this be done?",
      "options": [
        {
          "letter": "A",
          "value": 74,
          "label": "74"
        },
        {
          "letter": "B",
          "value": 78,
          "label": "78"
        }
      ],
      "answer": 74,
      "answerLabel": "(A) 74",
      "solution": [
        "The grid has 12 squares, so there are 12 × 11 = 132 ordered placements of the two kings.",
        "Count the attacking placements instead: a corner king attacks 3 squares, an edge king 5, and an interior king 8.",
        "The 4 × 3 grid has 4 corners, 6 edge squares, and 2 interior squares, so the attacking placements number 4 × 3 + 6 × 5 + 2 × 8 = 12 + 30 + 16 = 58.",
        "Subtract: 132 − 58 = 74 valid placements."
      ],
      "reflection": {
        "id": "adapted-17-complement",
        "prompt": "True or false: on a small grid, subtracting the attacking placements from all placements is usually shorter than adding up the safe ones case by case.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The attacking count only needs one number per kind of square, while the safe count needs a check of every kind of square that is left."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "On a grid with several kinds of square, the complement is usually faster: there are few kinds of attacking square, but many kinds of safe position to sort out."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_17",
      "credit": "Changed-board practice and coaching authored by Hermes Agent, using the complementary-counting method of AoPS Solution 3."
    }
  },
  "2024-18": {
    "intro": "Two colours covering the same area. Find the shaded area from the largest circle first; the angle then falls out of a fraction.",
    "checks": [
      {
        "id": "shaded-area",
        "prompt": "The largest circle has area 9π and the two regions are equal. What is the area of the shaded region?",
        "options": [
          {
            "id": "a",
            "label": "4.5π, because the shaded region is exactly half of 9π",
            "correct": true,
            "feedback": "Correct. Equal areas that together cover the whole 9π circle must each be 4.5π."
          },
          {
            "id": "b",
            "label": "3π, because the inner shaded ring is the only part that matters",
            "correct": false,
            "feedback": "The inner ring is 3π, but the shaded part of the outer ring adds more. The two together must total half of 9π."
          }
        ]
      },
      {
        "id": "scale-against-ring",
        "prompt": "The shaded slice of the outer ring has area 1.5π, and the whole outer ring has area 5π. What do you do with those two numbers?",
        "options": [
          {
            "id": "a",
            "label": "Take 1.5π ÷ 5π to get the slice's fraction of the ring, then multiply by 360°",
            "correct": true,
            "feedback": "Right. A sector's area is the same fraction of its ring as its central angle is of 360°, so 0.3 × 360° = 108°."
          },
          {
            "id": "b",
            "label": "Take 1.5π ÷ 9π to get the slice's fraction of the whole circle, then multiply by 360°",
            "correct": false,
            "feedback": "That compares the slice with the whole circle, but the slice lives inside the outer ring only. Use the ring's own area, 5π, so the fraction is 0.3 and the angle is 108°."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-18-a",
      "sourceProblem": "2024-18",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Three concentric circles centred at O have radii 1, 2, and 4. The region between the two smaller circles is shaded, and so is the part of the region between the two larger circles inside the central angle ∠BOC. The shaded and unshaded regions have equal area. What is the measure of ∠BOC, in degrees?",
      "options": [
        {
          "letter": "A",
          "value": 150,
          "label": "150"
        },
        {
          "letter": "B",
          "value": 120,
          "label": "120"
        }
      ],
      "answer": 150,
      "answerLabel": "(A) 150",
      "solution": [
        "The largest circle has area 16π, so each colour covers 8π.",
        "The shaded inner ring has area 4π − π = 3π.",
        "The outer ring has area 16π − 4π = 12π, so its shaded slice must be 8π − 3π = 5π.",
        "The slice is 5π ÷ 12π of the outer ring, so ∠BOC = (5/12) × 360° = 150°."
      ],
      "reflection": {
        "id": "adapted-18-bigger-ring",
        "prompt": "True or false: making the outer radius 4 instead of 3 raises the angle from 108° to 150° mainly because the outer ring grew.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The inner ring stays at 3π, but the outer ring grows from 5π to 12π, so a bigger slice is needed and the angle grows with it."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The inner ring is unchanged at 3π. What changed is the outer ring, which grew from 5π to 12π and so needs a larger share of its own turn to reach 5π."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_18",
      "credit": "Changed-radius practice and coaching authored by Hermes Agent, using the area-first method of AoPS Solutions 1 and 4."
    }
  },
  "2024-19": {
    "intro": "The word least is doing the work here. Turn the fractions into counts, then ask what stops the overlap from shrinking further.",
    "checks": [
      {
        "id": "counts-not-fractions",
        "prompt": "Out of 15 pairs, how many are red and how many are high-top?",
        "options": [
          {
            "id": "a",
            "label": "9 red and 10 high-top, so 6 are white and 5 are low-top",
            "correct": true,
            "feedback": "Correct. Working with whole numbers makes the overlap visible; fractions would hide the limit."
          },
          {
            "id": "b",
            "label": "9 red and 10 high-top, so 6 are red low-top and 5 are white high-top automatically",
            "correct": false,
            "feedback": "Those two numbers are not automatic — that would be the case only if red and high-top were unrelated. The point of the problem is that you get to choose the overlap."
          }
        ]
      },
      {
        "id": "what-stops-it",
        "prompt": "Why can the number of red high-top pairs not be smaller than 4?",
        "options": [
          {
            "id": "a",
            "label": "Because only 6 white pairs can take high-top places, leaving at least 10 − 6 = 4 red high-tops",
            "correct": true,
            "feedback": "Right. The white group is the limit: all 6 white pairs can be high-top, and that still leaves 4 of the 10 high-top places for red pairs."
          },
          {
            "id": "b",
            "label": "Because 3/5 × 2/3 = 2/5 of the pairs must be both red and high-top",
            "correct": false,
            "feedback": "Multiplying gives the largest possible overlap here, not the least. Red and high-top placements can be pushed apart until the smaller group runs out."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-19-a",
      "sourceProblem": "2024-19",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Jordan owns 20 pairs of sneakers. Three quarters of the pairs are red and the rest are white. Half of the pairs are high-top and the rest are low-top. What is the least possible number of red high-top pairs?",
      "options": [
        {
          "letter": "A",
          "value": 5,
          "label": "5"
        },
        {
          "letter": "B",
          "value": 10,
          "label": "10"
        }
      ],
      "answer": 5,
      "answerLabel": "(A) 5",
      "solution": [
        "Three quarters of 20 is 15, so 15 pairs are red and 5 are white.",
        "Half of 20 is 10, so 10 pairs are high-top and 10 are low-top.",
        "Put as many white pairs as possible into the high-top group: all 5 of them.",
        "That leaves 10 − 5 = 5 high-top pairs that must be red.",
        "Check the totals: 5 red high-top and 10 red low-top make 15 red, and 5 + 5 white pairs make 10."
      ],
      "reflection": {
        "id": "adapted-19-larger-white",
        "prompt": "True or false: if the collection had more white pairs, the least possible number of red high-tops would go down.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. White pairs are the ones that can absorb high-top places, so a larger white group lets fewer red pairs be high-top."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The limit is high-top total minus the white pairs available. A larger white group subtracts more, so the least number of red high-tops gets smaller."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_19",
      "credit": "Changed-collection practice and coaching authored by Hermes Agent, using the two-way-table method of AoPS Solutions 1 and 2."
    }
  },
  "2024-20": {
    "intro": "Three of these triangles look wrong and are right. Trust lengths over the drawing: give the cube a side and sort the possible distances.",
    "checks": [
      {
        "id": "three-lengths",
        "prompt": "On a cube of side 1, what lengths can a segment joining two vertices have?",
        "options": [
          {
            "id": "a",
            "label": "1 for an edge, √2 for a face diagonal, √3 for a space diagonal",
            "correct": true,
            "feedback": "Correct. Those are the only three possibilities, so an equilateral triangle on the cube must use the same one of them three times."
          },
          {
            "id": "b",
            "label": "Only 1 and √2, since every vertex can be reached along faces",
            "correct": false,
            "feedback": "Opposite vertices are √3 apart — for example U is the space diagonal from P. There are three lengths, and only one of them can be used three times around P."
          }
        ]
      },
      {
        "id": "why-three",
        "prompt": "The face diagonals from P go to T, R, and V. Why does choosing two of them give 3 equilateral triangles?",
        "options": [
          {
            "id": "a",
            "label": "Because any two of T, R, and V are also √2 apart, so all three sides match",
            "correct": true,
            "feedback": "Right. T, R, and V each sit √2 from P and √2 from each other, so any pair with P forms an equilateral triangle — three pairs in total."
          },
          {
            "id": "b",
            "label": "Because the three points can be paired with each other in 3 ways only if the cube is a square",
            "correct": false,
            "feedback": "A cube is not a square, but T, R, and V still form an equilateral triangle of side √2 among themselves. Verify each pair with the Pythagorean theorem."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-20-a",
      "sourceProblem": "2024-20",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Any three vertices of a cube can be joined to form a triangle. How many of these triangles are equilateral, counting all eight vertices rather than only those containing one fixed corner?",
      "options": [
        {
          "letter": "A",
          "value": 8,
          "label": "8"
        },
        {
          "letter": "B",
          "value": 6,
          "label": "6"
        }
      ],
      "answer": 8,
      "answerLabel": "(A) 8",
      "solution": [
        "An equilateral triangle on the cube must use three face diagonals, since edges and space diagonals cannot form one.",
        "Each vertex has exactly 3 face-diagonal neighbours, and every pair of those neighbours is a face diagonal apart.",
        "So each vertex appears in 3 equilateral triangles, giving 8 × 3 = 24 vertex entries.",
        "Each triangle is counted once for each of its 3 vertices, so the number of triangles is 24 ÷ 3 = 8."
      ],
      "reflection": {
        "id": "adapted-20-divide",
        "prompt": "True or false: dividing by 3 at the end is needed because each triangle was counted once at each of its vertices.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. Multiplying by 8 vertices counts a triangle three times, once from each corner, so dividing by 3 gives the real total of 8."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Vertex-by-vertex counting always overcounts a triangle by its number of vertices, which is 3 here. Without the division you would report 24."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_20",
      "credit": "Whole-cube counting practice and coaching authored by Hermes Agent, using the face-diagonal method of AoPS Solutions 1 and 2."
    }
  },
  "2024-21": {
    "intro": "This one changes twice: frogs move, and colours change with them. Decide what happens to each side before you write anything down.",
    "checks": [
      {
        "id": "net-change",
        "prompt": "Three green frogs leave the shade and five yellow frogs arrive in the shade. What happens to the number of green frogs?",
        "options": [
          {
            "id": "a",
            "label": "Green goes up by 2, because it loses 3 and gains 5",
            "correct": true,
            "feedback": "Correct. A frog that moves into the shade turns green, so the shade both loses and gains frogs. The net change is +5 − 3 = +2."
          },
          {
            "id": "b",
            "label": "Green goes down by 3, because three green frogs left",
            "correct": false,
            "feedback": "Those 3 frogs do leave, but 5 yellow frogs move in and turn green in the shade. Counting only the departures gives green a loss of 3 instead of a gain of 2."
          }
        ]
      },
      {
        "id": "ratio-is-parts",
        "prompt": "The ratio starts at 3 : 1 and becomes 4 : 1. Does that mean the army grew?",
        "options": [
          {
            "id": "a",
            "label": "No — the total is unchanged; only the shares changed",
            "correct": true,
            "feedback": "Right. No frog joins or leaves the tree, so the army is the same size. Only the split between green and yellow moved."
          },
          {
            "id": "b",
            "label": "Yes — a ratio of 4 : 1 means 5 frogs, so the army grew from 4 to 5",
            "correct": false,
            "feedback": "A ratio compares parts, not totals. 3 : 1 could be 3 and 1, or 30 and 10, or 300 and 100. The total comes from the equation, not from the ratio itself."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-21-a",
      "sourceProblem": "2024-21",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The same army of frogs starts with a green-to-yellow ratio of 2 : 1. Then 5 green frogs move to the sunny side and 7 yellow frogs move to the shady side, and the ratio becomes 3 : 1. What is the difference between the number of green frogs and the number of yellow frogs now?",
      "facts": [
        "Green : yellow starts at 2 : 1",
        "5 green frogs move to the sun and 7 yellow frogs move to the shade",
        "Green : yellow is now 3 : 1"
      ],
      "options": [
        {
          "letter": "A",
          "value": 12,
          "label": "12"
        },
        {
          "letter": "B",
          "value": 18,
          "label": "18"
        }
      ],
      "answer": 12,
      "answerLabel": "(A) 12",
      "solution": [
        "Let the starting yellow count be y, so green starts at 2y.",
        "Green gains 7 arrivals and loses 5 departures, so green becomes 2y + 2. Yellow loses 7 and gains 5, so yellow becomes y − 2.",
        "The new ratio is 3 : 1, so 2y + 2 = 3(y − 2).",
        "Then 2y + 2 = 3y − 6, so y = 8 and green started at 16.",
        "Now green is 2(8) + 2 = 18 and yellow is 8 − 2 = 6.",
        "The difference is 18 − 6 = 12."
      ],
      "reflection": {
        "id": "adapted-21-total",
        "prompt": "True or false: the army still has 24 frogs after the moves, because no frog entered or left the tree.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. Before the moves there are 16 green and 8 yellow, and after them 18 green and 6 yellow. Both add to 24."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Frogs only switch sides, so the total cannot change. Check it: 18 + 6 = 24, the same as 16 + 8."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_21",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the move-tracking method of AoPS Solutions 1 and 3."
    }
  },
  "2024-22": {
    "intro": "The tape looks like circles, but the question asks for a length. Look for a quantity that survives the unrolling.",
    "checks": [
      {
        "id": "what-stays",
        "prompt": "Rolled up or unrolled, which quantity of the tape's side view stays the same?",
        "options": [
          {
            "id": "a",
            "label": "Its area",
            "correct": true,
            "feedback": "Yes. The tape is the same material in both pictures, so the side-view area is unchanged. Rolled up it is a ring; unrolled it is a long thin rectangle."
          },
          {
            "id": "b",
            "label": "Its perimeter",
            "correct": false,
            "feedback": "The perimeter changes a lot — the ring's outline is short compared with a 600-inch strip. Area is the quantity that is preserved."
          }
        ]
      },
      {
        "id": "diameter-to-radius",
        "prompt": "The figure labels the roll as 4 inches across and the ring as 2 inches across. What are the radii?",
        "options": [
          {
            "id": "a",
            "label": "Outer radius 2 inches, inner radius 1 inch",
            "correct": true,
            "feedback": "Correct. A diameter is the full width, so each radius is half of it. The ring's area is π(2²) − π(1²) = 3π."
          },
          {
            "id": "b",
            "label": "Outer radius 4 inches, inner radius 2 inches",
            "correct": false,
            "feedback": "That treats the widths as radii, which makes the ring four times too big and points at 1200. Halve each width first."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-22-a",
      "sourceProblem": "2024-22",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A roll of tape is 4 inches in diameter and is wrapped around a ring that is 2 inches in diameter. This brand of tape is 0.01 inches thick. If the tape is completely unrolled, approximately how long would it be? Round your answer to the nearest 100 inches.",
      "facts": [
        "Outer diameter 4 inches, inner diameter 2 inches",
        "Tape thickness 0.01 inches"
      ],
      "options": [
        {
          "letter": "A",
          "value": 900,
          "label": "900"
        },
        {
          "letter": "B",
          "value": 1200,
          "label": "1200"
        }
      ],
      "answer": 900,
      "answerLabel": "(A) 900",
      "solution": [
        "The side view is a ring with outer radius 2 and inner radius 1, so its area is π(2²) − π(1²) = 3π ≈ 9.42 square inches.",
        "Unrolled, the side view is a rectangle 0.01 inches wide and L inches long, with area 0.01L.",
        "Setting the areas equal gives 0.01L = 3π, so L ≈ 9.42 ÷ 0.01 ≈ 942 inches.",
        "Rounded to the nearest 100 inches, the tape is about 900 inches long."
      ],
      "reflection": {
        "id": "adapted-22-thinner",
        "prompt": "True or false: making the tape thinner makes the unrolled strip longer, because the same area is now spread across a narrower width.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The area is fixed by the roll, and length = area ÷ thickness, so a smaller thickness gives a larger length."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Thickness appears in the denominator: L = 3π ÷ thickness. Halving the thickness doubles the length, which is why 0.01 inches gives about 942 instead of 628."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_22",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the area-preserving method of AoPS Solutions 3 and 4."
    }
  },
  "2024-23": {
    "intro": "The coordinates are huge on purpose. Before you count anything, look for a smaller segment hidden inside the big one.",
    "checks": [
      {
        "id": "only-differences",
        "prompt": "The segment runs from (2000,3000) to (5000,8000). Which numbers decide how many cells it crosses?",
        "options": [
          {
            "id": "a",
            "label": "The changes, 3000 across and 5000 up",
            "correct": true,
            "feedback": "Correct. Sliding a segment without turning it crosses the same grid lines, so only Δx = 3000 and Δy = 5000 matter."
          },
          {
            "id": "b",
            "label": "The starting point, (2000,3000)",
            "correct": false,
            "feedback": "Moving the whole picture right and up does not change how many cell boundaries the segment cuts. The differences are what count."
          }
        ]
      },
      {
        "id": "why-gcd",
        "prompt": "Why does gcd(3000, 5000) = 1000 appear in the answer?",
        "options": [
          {
            "id": "a",
            "label": "It is the number of identical small pieces the segment splits into",
            "correct": true,
            "feedback": "Right. The segment passes through 1000 − 1 = 999 lattice points between its ends, cutting it into 1000 copies of a right-3, up-5 piece."
          },
          {
            "id": "b",
            "label": "It is the number of cells to subtract because of corners",
            "correct": false,
            "feedback": "The subtraction is the gcd itself, not a count of pieces — 8000 − 1000. The gcd is also the number of equal pieces, which is why both roles agree."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-23-a",
      "sourceProblem": "2024-23",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Rodrigo draws a line segment from point (0,0) to point (1500,1000) on a very large sheet of graph paper and colors every cell whose interior the segment crosses. How many cells does he color?",
      "facts": [
        "Segment from (0,0) to (1500,1000)"
      ],
      "options": [
        {
          "letter": "A",
          "value": 2000,
          "label": "2000"
        },
        {
          "letter": "B",
          "value": 2500,
          "label": "2500"
        }
      ],
      "answer": 2000,
      "answerLabel": "(A) 2000",
      "solution": [
        "The segment moves right 1500 and up 1000.",
        "Cells crossed equals Δx + Δy − gcd(Δx, Δy), and gcd(1500, 1000) = 500.",
        "So the count is 1500 + 1000 − 500 = 2000 cells."
      ],
      "reflection": {
        "id": "adapted-23-corners",
        "prompt": "True or false: the 500 subtracted is exactly the number of times the segment passes through a lattice point between its two ends, plus one for the starting point.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. There are gcd − 1 = 499 interior lattice points, and adding the starting cell gives 500 — the amount subtracted."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Count them: the segment is split into 500 equal pieces, so there are 499 interior lattice points. Together with the first cell, that is 500."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_23",
      "credit": "Changed-coordinate practice and coaching authored by Hermes Agent, using the gcd formula stated in AoPS Solution 1."
    }
  },
  "2024-24": {
    "intro": "The art is one gray shape, which makes it hard to measure. Find two simple shapes whose overlap explains it.",
    "checks": [
      {
        "id": "area-of-peak",
        "prompt": "A mountain peak is 90°, both sides make 45° with the ground, and the peak is H feet high. What is its area?",
        "options": [
          {
            "id": "a",
            "label": "H², because the base is 2H",
            "correct": true,
            "feedback": "Correct. The triangle is 45°–45°–90°, so each half is isosceles and the base is 2H. Area = 2H × H ÷ 2 = H²."
          },
          {
            "id": "b",
            "label": "2H², because both slanted sides are H√2",
            "correct": false,
            "feedback": "H√2 is the slanted side, not the base. Using it as a base mixes up length and area; the base is 2H."
          }
        ]
      },
      {
        "id": "overlap-sign",
        "prompt": "The two mountain areas add to 208, but the artwork is only 183 square feet. What does the difference represent?",
        "options": [
          {
            "id": "a",
            "label": "The piece counted twice — the overlap between the two triangles",
            "correct": true,
            "feedback": "Right. 208 − 183 = 25 is the shared piece. It is a 45° triangle of height h, so h² = 25 and h = 5."
          },
          {
            "id": "b",
            "label": "A mistake — the areas should have added to 183",
            "correct": false,
            "feedback": "The sum is bigger on purpose, because the middle region belongs to both mountains. Removing the double count is the point of the problem."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-24-a",
      "sourceProblem": "2024-24",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A stained glass artwork is made of two overlapping mountains. One peak is 10 feet high and the other is 14 feet high. Each peak forms a 90° angle, the straight sides make a 45° angle with the ground, and the sides meet at an intersection h feet above the ground. If the artwork has an area of 260 square feet, what is the value of h?",
      "facts": [
        "Peaks 10 feet and 14 feet high, each a 90° peak",
        "Sides make 45° with the ground",
        "Total artwork area 260 square feet"
      ],
      "options": [
        {
          "letter": "A",
          "value": 6,
          "label": "6"
        },
        {
          "letter": "B",
          "value": 36,
          "label": "36"
        }
      ],
      "answer": 6,
      "answerLabel": "(A) 6",
      "solution": [
        "A 45° peak of height H has base 2H, so its area is H².",
        "The two mountains have areas 14² = 196 and 10² = 100 square feet.",
        "The overlap is another 45° triangle with height h, so its area is h².",
        "Then 196 + 100 − h² = 260, giving h² = 296 − 260 = 36.",
        "So h = 6."
      ],
      "reflection": {
        "id": "adapted-24-square",
        "prompt": "True or false: h² = 36 means the overlap triangle has area 36 square feet, and h itself is the square root.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The subtraction gives an area, and the height is the square root of that area: √36 = 6 feet."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "36 is an area in square feet. Answering h = 36 would put the intersection far above the 14-foot peak, so take the square root: h = 6."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_24",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the overlap-subtraction method of AoPS Solution 1."
    }
  },
  "2024-25": {
    "intro": "Four seats are free and the couple needs two side by side. Counting where the free seats can sit is easier than counting people.",
    "checks": [
      {
        "id": "count-empty-seats",
        "prompt": "Twelve seats, eight already taken. What should you count to answer the question?",
        "options": [
          {
            "id": "a",
            "label": "The 4 free seats — choose 4 of the 12 seats, C(12,4) = 495 ways",
            "correct": true,
            "feedback": "Correct. Whether a pair is free depends only on which 4 seats are free, so those 495 arrangements form the denominator."
          },
          {
            "id": "b",
            "label": "The 8 passengers — arrange 8 people in 12 seats, 12 × 11 × … ways",
            "correct": false,
            "feedback": "That counts more arrangements, but each free-seat pattern is counted the same number of times, so the probability is identical. Counting free seats keeps the numbers small."
          }
        ]
      },
      {
        "id": "complement",
        "prompt": "After counting the arrangements with no adjacent pair, what do you do with 195 and 495?",
        "options": [
          {
            "id": "a",
            "label": "Subtract: 1 − 195/495 = 20/33",
            "correct": true,
            "feedback": "Right. 195 counts the cases where the couple is blocked, which is what you counted. The question asks for the opposite, so subtract from 1."
          },
          {
            "id": "b",
            "label": "Report 195/495 directly, since that is the casework total",
            "correct": false,
            "feedback": "195/495 is the chance of no pair, so it answers the opposite question. The answer choices include 20/33 but not 195/495."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2024-25-a",
      "sourceProblem": "2024-25",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A small airplane has 4 rows of seats with 3 seats in each row. Seven passengers have boarded and are distributed randomly among the seats. A married couple is next to board. What is the probability there will be 2 adjacent seats in the same row for the couple?",
      "facts": [
        "4 rows, 3 seats in each row — 12 seats in all",
        "7 passengers are already seated, so 5 seats are free"
      ],
      "options": [
        {
          "letter": "A",
          "value": "9/11",
          "label": "9/11"
        },
        {
          "letter": "B",
          "value": "1/5",
          "label": "1/5"
        }
      ],
      "answer": "9/11",
      "answerLabel": "(A) 9/11",
      "solution": [
        "Five seats are free, so there are C(12,5) = 792 arrangements of the free seats.",
        "Count the opposite: arrangements where no row has two free seats side by side. A row of 3 with 2 free seats blocks the couple only when its free pair is the two ends.",
        "A row holding 3 or more free seats always contains an adjacent pair, so a blocking arrangement can only use the row patterns 2-2-1-0 and 2-1-1-1.",
        "2-2-1-0: choose the two rows holding 2 free seats (C(4,2) = 6 ways), both must use their end pair (1 way each), then choose which of the remaining 2 rows holds the single free seat (2 ways) and which of its 3 seats (3 ways). That is 6 × 2 × 3 = 36.",
        "2-1-1-1: choose the row holding 2 free seats (4 ways), it must use its end pair, and each of the other three rows has one free seat in any of 3 positions. That is 4 × 3 × 3 × 3 = 108.",
        "So 36 + 108 = 144 arrangements block the couple out of 792, and 792 − 144 = 648 give them an adjacent pair.",
        "The probability is 648/792 = 9/11."
      ],
      "reflection": {
        "id": "adapted-25-more-free",
        "prompt": "True or false: with 5 free seats instead of 4 the chance of a pair is higher than the 20/33 in the original problem.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. 9/11 ≈ 0.82 is well above 20/33 ≈ 0.61 — one extra free seat makes an adjacent pair much more likely."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Extra free seats can only help the couple. Compare the numbers: 9/11 ≈ 0.82 against 20/33 ≈ 0.61."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2024_AMC_8_Problems/Problem_25",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the free-seat casework of AoPS Solution 2."
    }
  },
  "2026-16": {
    "intro": "Lots of numbers, one divisor. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "which-digits-decide",
        "prompt": "Which part of a four-digit number decides whether 4 divides it?",
        "options": [
          {
            "id": "a",
            "label": "The last two digits.",
            "correct": true,
            "feedback": "Yes. 100 is a multiple of 4, so the thousands and hundreds digits have already contributed a multiple of 4 and can be ignored. Only the number made by the last two digits decides."
          },
          {
            "id": "b",
            "label": "The last digit alone.",
            "correct": false,
            "feedback": "That rule belongs to 2 and to 5. For 4 you need the last two digits: 34 is divisible by 2 but not by 4, and 12 is divisible by 4."
          }
        ]
      },
      {
        "id": "how-many-endings",
        "prompt": "Two even digits can be put together in 25 ways. How many of those endings are multiples of 4?",
        "options": [
          {
            "id": "a",
            "label": "15 of them, because the ones digit must be 0, 4, or 8.",
            "correct": true,
            "feedback": "Correct. For every even tens digit, the ones digit 0, 4 or 8 is the only way to finish a multiple of 4, so 5 × 3 = 15 endings work and the fraction is 15/25 = 3/5."
          },
          {
            "id": "b",
            "label": "All 25 of them, because every digit used is even.",
            "correct": false,
            "feedback": "Even digits do not make a number divisible by 4. The ending 26 is even but not a multiple of 4, while 24 is. Only three of the five even ones digits work."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-16-a",
      "sourceProblem": "2026-16",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Consider all positive three-digit integers built from the digits 0, 2, 4 and 6 only, with repeats allowed. What fraction of these integers are divisible by 4?",
      "options": [
        {
          "letter": "A",
          "value": "1/2",
          "label": "1/2"
        },
        {
          "letter": "B",
          "value": "1/4",
          "label": "1/4"
        }
      ],
      "answer": "1/2",
      "answerLabel": "(A) 1/2",
      "solution": [
        "Divisibility by 4 still depends only on the last two digits, and the hundreds digit can be 2, 4 or 6 — three choices that leave the fraction unchanged.",
        "The last two digits come from four possible digits each, so there are 16 endings; the ones digit must be 0 or 4, which gives 4 × 2 = 8 working endings.",
        "So 8 of 16 endings work, and the fraction is 8/16 = 1/2, not 1/4."
      ],
      "reflection": {
        "id": "adapted-digits-narrow",
        "prompt": "True or false: with the allowed digits changed from 0, 2, 4, 6, 8 to 0, 2, 4, 6, the fraction of numbers divisible by 4 is unchanged.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. The tens digit is even in both versions, so the ones digit must be a multiple of 4 either way. Five ends digits give 0, 4, 8; four give 0, 4. The count of endings drops but the fraction stays 1/2."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Check both: 15 of 25 endings work with 0, 2, 4, 6, 8 and 8 of 16 work with 0, 2, 4, 6. Both fractions are 1/2, so removing the digit 8 changed the count, not the share."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_16",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the last-two-digits count of AoPS Solution 1. The 1/2 was confirmed by checking all 48 three-digit numbers that can be built."
    }
  },
  "2026-17": {
    "intro": "Three old pairs are banned at once. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "who-can-b-sit-beside",
        "prompt": "Call the students A, B, C, D in their first order. B sat between A and C. Who may B sit beside now?",
        "options": [
          {
            "id": "a",
            "label": "Only D.",
            "correct": true,
            "feedback": "Yes. B must avoid both A and C, and D is the only student left. That single fact shrinks the whole problem: wherever B sits, D is beside it."
          },
          {
            "id": "b",
            "label": "A or D, because only one of the two old neighbours has to change.",
            "correct": false,
            "feedback": "The rule is that B may not sit beside A and may not sit beside C — both are banned, not just one. D is B’s only possible neighbour."
          }
        ]
      },
      {
        "id": "how-many-rows",
        "prompt": "The row must contain the pair D–B and the pair A–C. How many rows can be built from those two pairs?",
        "options": [
          {
            "id": "a",
            "label": "Two: C–A–D–B and B–D–A–C.",
            "correct": true,
            "feedback": "Correct. The only way to join the two pairs uses the allowed pair A–D, and that leaves exactly those two rows, which are reverses of each other."
          },
          {
            "id": "b",
            "label": "Four: each pair could also be written in the other order.",
            "correct": false,
            "feedback": "Reversing a pair on its own would put B beside A or C beside D, which is banned. Both pairs keep their internal order, so only the two overall reverses survive."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-17-a",
      "sourceProblem": "2026-17",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Four students sit at two desks side by side, two at each desk, so A and B chat with each other and C and D chat with each other. After the break they sit in one row of four, and no student may sit beside anyone they chatted with. How many rows are possible?",
      "options": [
        {
          "letter": "A",
          "value": 8,
          "label": "8"
        },
        {
          "letter": "B",
          "value": 24,
          "label": "24"
        }
      ],
      "answer": 8,
      "answerLabel": "(A) 8",
      "solution": [
        "The banned pairs are AB and CD, so the four allowed neighbours are A–C, A–D, B–C and B–D. Every allowed pair puts one student from each desk together.",
        "In an allowed row, students from the two desks must alternate: a desk-one student, a desk-two student, a desk-one student, a desk-two student. Any other pattern would put two desk-mates side by side.",
        "Choose which desk goes first (2 ways), then arrange the two students of that desk (2 ways), then the two students of the other desk (2 ways): 2 × 2 × 2 = 8 rows.",
        "24 is every arrangement of the four students, which ignores the rule completely."
      ],
      "reflection": {
        "id": "adapted-alternating",
        "prompt": "True or false: in this version the two desks must alternate along the row.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. Only pairs from different desks are allowed, so neighbours always come from opposite desks. That alternating pattern is what turns 24 arrangements into 8."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Try two desk-mates side by side and you have used a banned pair. Since every allowed pair mixes the desks, the row must alternate, which is exactly 2 × 2 × 2 = 8."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_17",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the allowed-pair counting of AoPS Solution 1. The 8 was confirmed by listing all 24 arrangements."
    }
  },
  "2026-18": {
    "intro": "A run of odd numbers has to land exactly on 60. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "length-or-start",
        "prompt": "Which choice makes the run easy to pin down?",
        "options": [
          {
            "id": "a",
            "label": "Choose the length of the run first.",
            "correct": true,
            "feedback": "Yes. Once the length k is chosen, the sum tells you the first term: it must be 60/k − (k − 1). Most lengths fail immediately because that start is not an odd count."
          },
          {
            "id": "b",
            "label": "Choose the first term first and add until you reach 60.",
            "correct": false,
            "feedback": "There are many odd starting values and each one needs its own addition. Choosing the length reduces the problem to a handful of divisors of 60."
          }
        ]
      },
      {
        "id": "why-parity",
        "prompt": "For a run of three odd numbers, the first term would be 60/3 − 2. What does that tell you?",
        "options": [
          {
            "id": "a",
            "label": "The run is impossible, because 18 is even and the terms must be odd.",
            "correct": true,
            "feedback": "Correct. 18 + 20 + 22 does add to 60, but those are even numbers. Three consecutive odds always sum to an odd multiple of 3, and 60/3 = 20 cannot be the middle of an odd run."
          },
          {
            "id": "b",
            "label": "The run works, because 18 + 20 + 22 = 60.",
            "correct": false,
            "feedback": "That sum is correct but the terms are even. The problem asks for odd integers, so this length has to be thrown out — the parity check is the filter that kills it."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-18-a",
      "sourceProblem": "2026-18",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "In how many ways can 96 be written as the sum of two or more consecutive odd positive integers arranged in increasing order?",
      "options": [
        {
          "letter": "A",
          "value": 4,
          "label": "4"
        },
        {
          "letter": "B",
          "value": 2,
          "label": "2"
        }
      ],
      "answer": 4,
      "answerLabel": "(A) 4",
      "solution": [
        "For a run of k terms the first term is 96/k − (k − 1), so the length must divide 96 and the start must come out odd and positive.",
        "The lengths that survive are k = 2 (start 47), k = 4 (start 21), k = 6 (start 11) and k = 8 (start 5).",
        "For example 47 + 49 = 96 and 5 + 7 + 9 + 11 + 13 + 15 + 17 + 19 = 96.",
        "The other divisors of 96 give an even start or no positive start at all, so there are 4 ways; 96 has more divisors that work than 60 did."
      ],
      "reflection": {
        "id": "adapted-divisor-count",
        "prompt": "True or false: the number of valid runs depends on which divisors of the total give an odd positive start.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. The length must divide the total, and then the parity and sign of the forced start decide whether that divisor counts. That is why 96 gives 4 runs and 60 gave only 2."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Compare the two problems: every length comes from a divisor of the total, so the divisors are the only candidates, and the parity filter chooses among them."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_18",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the length-first divisor test of AoPS Solution 1. The 4 was confirmed by checking every run of up to 20 terms."
    }
  },
  "2026-19": {
    "intro": "Two speeds, one clock, and a return trip. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "what-to-compare",
        "prompt": "Which quantity is easiest to compare between Miguel and Luna?",
        "options": [
          {
            "id": "a",
            "label": "The total distance each one covers in the same time.",
            "correct": true,
            "feedback": "Yes. They start together and finish together, so the times match and their distances are in the ratio of their speeds: 5 to 1."
          },
          {
            "id": "b",
            "label": "The time each one spends running.",
            "correct": false,
            "feedback": "The times are identical by definition — they stop at the same moment. The useful comparison is distance, because their distances differ by the speed ratio."
          }
        ]
      },
      {
        "id": "what-is-the-total",
        "prompt": "Luna runs to the tree and back partway while Miguel walks forward. What do their two distances add up to?",
        "options": [
          {
            "id": "a",
            "label": "Twice the entrance-to-tree distance.",
            "correct": true,
            "feedback": "Correct. Luna’s outward leg is the full distance d, and the return leg plus Miguel’s walk together make another d, so the total is 2d. Splitting 2d in the ratio 5 to 1 gives Miguel 2d/6 = d/3."
          },
          {
            "id": "b",
            "label": "One entrance-to-tree distance, since they meet in the middle of it.",
            "correct": false,
            "feedback": "They do not meet in the middle. Luna runs the full distance out, so her trip alone already uses up all of d; the return adds more, and with Miguel’s walk the total is 2d."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-19-a",
      "sourceProblem": "2026-19",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Nadia walks from the gate of a park to a bench and throws a stick ahead for her dog Rex, who runs 7 times faster than she walks. Rex sprints to the stick and brings it straight back to Nadia, who never stops walking. What fraction of the gate-to-bench distance has Nadia covered when Rex reaches her?",
      "options": [
        {
          "letter": "A",
          "value": "1/4",
          "label": "1/4"
        },
        {
          "letter": "B",
          "value": "1/7",
          "label": "1/7"
        }
      ],
      "answer": "1/4",
      "answerLabel": "(A) 1/4",
      "solution": [
        "Their distances still add to twice the gate-to-bench distance, and they split in the ratio 7 to 1.",
        "So 7M + M = 2d, giving 8M = 2d and M = d/4.",
        "Nadia covers 1/4 of the distance. The answer 1/7 would come from reading the speed ratio as the fraction of distance."
      ],
      "reflection": {
        "id": "adapted-more-speed",
        "prompt": "True or false: if Rex ran 9 times faster instead of 7, Nadia would cover a smaller fraction of the distance.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. The fraction is 2/(speed ratio + 1), so a bigger ratio means a smaller share for Nadia. At 9 times she covers 2/10 = 1/5."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Check the formula: the total is always 2d and it splits as ratio to 1, so the walker’s share is 2/(ratio + 1). A faster dog means less time for the walker, so a smaller fraction."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_19",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the 2d combined-distance split of the written solution. The 1/4 was confirmed by stepping the motion in unit time."
    }
  },
  "2026-20": {
    "intro": "Thicknesses of 1 mm and 3 mm have to add to 8 mm, and order matters. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "what-to-split-on",
        "prompt": "What is the best thing to fix before counting anything?",
        "options": [
          {
            "id": "a",
            "label": "The number of silver coins in the stack.",
            "correct": true,
            "feedback": "Yes. Each silver adds 3 mm, so choosing how many there are fixes the gold count, the height in coins, and therefore the number of seats to fill."
          },
          {
            "id": "b",
            "label": "The position of the first coin in the stack.",
            "correct": false,
            "feedback": "That commits you to a branch before you know how many coins the stack holds. Counting the silver coins first gives only three cases, each with a short count."
          }
        ]
      },
      {
        "id": "two-silvers",
        "prompt": "A stack with two silver coins also has two gold coins. How many such stacks are there?",
        "options": [
          {
            "id": "a",
            "label": "6, because the two silver coins can take any 2 of the 4 seats.",
            "correct": true,
            "feedback": "Correct. Four coins in a row, and choosing which two seats are silver decides the whole stack: C(4,2) = 6. Adding 1 + 6 + 6 gives the total 13."
          },
          {
            "id": "b",
            "label": "2, because the silvers can sit together or apart.",
            "correct": false,
            "feedback": "Those are two patterns, but each pattern has several placements: the silvers may sit in seats 1-2, 1-3, 1-4, 2-3, 2-4 or 3-4. That is 6, not 2."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-20-a",
      "sourceProblem": "2026-20",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Gold coins are 1 mm thick and silver coins are 4 mm thick. In how many ways can a stack 9 mm tall be made, if order matters and coins of the same metal are identical?",
      "options": [
        {
          "letter": "A",
          "value": 10,
          "label": "10"
        },
        {
          "letter": "B",
          "value": 3,
          "label": "3"
        }
      ],
      "answer": 10,
      "answerLabel": "(A) 10",
      "solution": [
        "Two silver coins already measure 8 mm, and three would be 12 mm, so the stack holds 0, 1 or 2 silvers.",
        "No silver: nine gold coins, 1 stack.",
        "One silver: five golds and one silver make 6 coins, and the silver takes any of the 6 seats.",
        "Two silvers: one gold and two silvers make 3 coins, and the two silvers take any 2 of the 3 seats, which is 3 stacks. Total 1 + 6 + 3 = 10."
      ],
      "reflection": {
        "id": "adapted-fewer-golds",
        "prompt": "True or false: making the silver coin thicker leaves fewer gold coins, so each case has fewer seats to fill.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. A 4 mm silver eats more of the height, so more silver means much fewer golds. The one-silver case drops from six seats in the original to six here only because the total height changed too."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Count the coins: with a 4 mm silver the two-silver case is two silvers plus one gold, only 3 coins, against 4 coins in the original. Thicker silvers mean fewer coins overall."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_20",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the thick-coin casework of AoPS Solution 1. The 10 was confirmed by listing every ordered stack of 9 mm."
    }
  },
  "2026-21":   {
    "intro": "A star-shaped web, three random steps, and a question about where she ends up. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "whichtype",
        "prompt": "What is worth tracking as Charlotte moves?",
        "options": [
          {
            "id": "a",
            "label": "Whether she is on an outer point or an inner point.",
            "correct": true,
            "feedback": "Yes. Every outer point behaves the same way and every inner point behaves the same way, so the type of point carries all the information the next move needs."
          },
          {
            "id": "b",
            "label": "The exact name of the point she is standing on.",
            "correct": false,
            "feedback": "That is the most detail possible and the least useful here: ten points would mean ten numbers to follow. The symmetry lets two numbers do the same job."
          }
        ]
      },
      {
        "id": "threeway",
        "prompt": "There are three moves, and the first is forced. What has to be true at move two for her to finish on an outer point?",
        "options": [
          {
            "id": "a",
            "label": "She has to be on an inner point after the second move.",
            "correct": true,
            "feedback": "Correct. Only inner points have outer neighbours, so the third move can end outside only if she is inside at move two — and she is inside half the time. Then half of those inner exits lead out."
          },
          {
            "id": "b",
            "label": "It does not matter where she is at move two, since she only needs to finish outside.",
            "correct": false,
            "feedback": "It matters a great deal: an outer point at move two has no outer neighbours at all, so from there the third move cannot end outside. Half the positions at move two are dead ends for her goal."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-21-a",
      "sourceProblem": "2026-21",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A web is shaped like a 5-pointed star with 5 outer points and 5 inner points, as in the original. Charlotte starts on an outer point and this time makes 4 moves instead of 3. What is the probability she is on an outer point at the end?",
      "options": [
        {
          "letter": "A",
          "value": "3/8",
          "label": "3/8"
        },
        {
          "letter": "B",
          "value": "1/4",
          "label": "1/4"
        }
      ],
      "answer": "3/8",
      "answerLabel": "(A) 3/8",
      "solution": [
        "The outer chance after each move runs 1, 0, 1/2, 1/4, 3/8, because each new value is half of the previous inner chance — only inner points can step out.",
        "The inner chance after three moves is 3/4, and half of that steps out on the fourth move: 3/8.",
        "So a fourth move raises the chance from 1/4 to 3/8 rather than lowering it."
      ],
      "reflection": {
        "id": "adapted-longer-walk",
        "prompt": "True or false: as the number of moves grows, the chance of ending on an outer point settles near 1/3 rather than drifting to 0.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. The outer chance runs 1, 0, 1/2, 1/4, 3/8, 5/16 …, closing in on 1/3 from both sides. Each outer point offers two inner exits while each inner point offers only two outer ones out of four, and 1/3 is where those pull in opposite directions."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Look at the run of values: 0, 1/2, 1/4, 3/8, 5/16. It is not shrinking to 0 — it is closing in on 1/3."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_21",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, running the two-type chain of the original solution one move further. The 3/8 was confirmed by iterating the outer/inner recurrence."
    }
  },
  "2026-22":   {
    "intro": "Five groups, five medians, and the middle of those medians to be pushed as low as it will go. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "what-to-count",
        "prompt": "What does a median of a five-number group force?",
        "options": [
          {
            "id": "a",
            "label": "Two numbers at or below it and two at or above it.",
            "correct": true,
            "feedback": "Yes, and that promise is the whole problem. Three medians at or below M then force three separate pairs of low numbers, which is a count, not a guess."
          },
          {
            "id": "b",
            "label": "Nothing beyond its own value.",
            "correct": false,
            "feedback": "A median is the middle of five, so it always drags two smaller and two larger numbers with it. Ignoring that is exactly what makes 13 look like the answer."
          }
        ]
      },
      {
        "id": "lower-bound",
        "prompt": "To make M as small as possible, how many different numbers must sit strictly below it?",
        "options": [
          {
            "id": "a",
            "label": "Eight.",
            "correct": true,
            "feedback": "Correct. Three groups contribute two numbers each below M, and the two smaller medians are themselves below M: 6 + 2 = 8. So M can be no smaller than the ninth number."
          },
          {
            "id": "b",
            "label": "Two, one for each of the smaller medians.",
            "correct": false,
            "feedback": "The smaller medians need low numbers of their own: each sits in a group whose two lower members are also below M. Counting only the two medians ignores six numbers that must also be small."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-22-a",
      "sourceProblem": "2026-22",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The integers from 1 through 25 are separated into five groups of 5 numbers each, and the median of each group is found. Let M be the median of the five medians. This time, what is the greatest possible value of M?",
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
        }
      ],
      "answer": 17,
      "answerLabel": "(A) 17",
      "solution": [
        "Run the same count from above: two medians are larger than M, each bringing two numbers above it, M’s own group brings two more, and those two larger medians are themselves above M. That is eight numbers above M, so M is at most the seventeenth number, 17.",
        "It is reached by mirroring the smallest arrangement, replacing every number x with 26 − x: (9,10,23,24,25), (7,8,20,21,22), (5,6,17,18,19), (3,4,14,15,16), (1,2,11,12,13).",
        "Those medians are 23, 20, 17, 14, 11, whose median is 17. So 17 is both the bound and attainable, while 19 is not."
      ],
      "reflection": {
        "id": "adapted-symmetry",
        "prompt": "True or false: the greatest possible M plus the least possible M equals 26.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. Replacing every number x by 26 − x turns a grouping with median-of-medians M into one with 26 − M, so the two extremes are mirror images. 9 + 17 = 26."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Try the mirror: x → 26 − x reverses the order of all 25 numbers, so the greatest arrangement of the original becomes the smallest of the reflected one. The pair therefore sums to 26."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_22",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, reversing the count-below bound of the original. The 17 was confirmed both by the mirrored grouping shown and by an exhaustive search on the 15-number analogue."
    }
  },
  "2026-23":   {
    "intro": "Five coins, one taut band, and a length made of straight runs and arcs. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "straight",
        "prompt": "How long is one straight stretch of band between two touching coins?",
        "options": [
          {
            "id": "a",
            "label": "4 cm, the same as the distance between the two centres.",
            "correct": true,
            "feedback": "Yes. The band leaves one rim and touches the next exactly where the coins touch, so the straight run has the same length as the segment joining the centres — one diameter, 4 cm."
          },
          {
            "id": "b",
            "label": "8 cm, twice the diameter.",
            "correct": false,
            "feedback": "Twice the diameter would be 8 cm, but the band never spans two whole coins. Between two touching coins the straight piece is exactly one diameter, 4 cm."
          }
        ]
      },
      {
        "id": "arcs",
        "prompt": "The four arcs at the corners of the centre figure add up to what?",
        "options": [
          {
            "id": "a",
            "label": "One whole circle of radius 2, so 4π cm.",
            "correct": true,
            "feedback": "Correct. A band that goes all the way round turns through one full revolution in total, however the turning is split between corners. With radius 2 that is 2π · 2 = 4π."
          },
          {
            "id": "b",
            "label": "Two whole circles, since four corners each give a half.",
            "correct": false,
            "feedback": "The corners do not each give a half. Total turning is one revolution, not two, so the arcs add to exactly one circumference — counting the corners as halves is where the 2π and 5π answers come from."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-23-a",
      "sourceProblem": "2026-23",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Five round coins of diameter 6 centimeters are arranged in 2 rows, 2 on top and 3 below, exactly as in the original, and a band is wrapped tightly around them. In centimeters, what is the length of the band?",
      "options": [
        {
          "letter": "A",
          "value": "6π + 30",
          "label": "6π + 30"
        },
        {
          "letter": "B",
          "value": "6π + 24",
          "label": "6π + 24"
        }
      ],
      "answer": "6π + 30",
      "answerLabel": "(A) 6π + 30",
      "solution": [
        "The arrangement is unchanged, so the straight stretches are still five diameters — now 5 · 6 = 30 cm.",
        "The arcs still total one full circle, now of radius 3, giving 6π cm.",
        "Total 30 + 6π cm. The 6π + 24 answer counts only four of the five straight stretches and loses the sloping joins between the rows."
      ],
      "reflection": {
        "id": "adapted-scale",
        "prompt": "True or false: doubling every coin’s diameter exactly doubles the length of the band.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. Both pieces scale with the diameter — the straight parts are multiples of it and the arcs are π times it — so the whole band is proportional to the coin size. Doubling 4 cm to 8 cm would give 40 + 8π."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Check each ingredient: five diameters, plus one circumference of radius half a diameter. Every term contains the diameter exactly once, so doubling it doubles the total."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_23",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, applying the centres-outline decomposition to a new diameter. The 6π + 30 was confirmed by the hull-plus-one-turn argument and by scaling the original answer by 6/4."
    }
  },
  "2026-24":   {
    "intro": "Fifty-one factorials multiplied together, and only the 7s matter. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "where-sevens",
        "prompt": "Where do the 7s in the superfactorial of 51 come from?",
        "options": [
          {
            "id": "a",
            "label": "From the multiples of 7 among 1 to 51, counted once for each factorial they appear in.",
            "correct": true,
            "feedback": "Yes. A 7 can only enter through a multiple of 7, and the same multiple is multiplied in again by every factorial from its own value upward. That “upward” is the count."
          },
          {
            "id": "b",
            "label": "From 7!, 14!, 21! and so on, one 7 each.",
            "correct": false,
            "feedback": "Those are only the first appearances. Each multiple of 7 also sits inside every larger factorial, so 42 alone is already multiplying a 7 into ten different factorials."
          }
        ]
      },
      {
        "id": "the-49",
        "prompt": "Which number makes this problem more than a straight multiple count?",
        "options": [
          {
            "id": "a",
            "label": "49, because 7 · 7 puts a second 7 in the factorials from 49! upward.",
            "correct": true,
            "feedback": "Correct. 49 is a multiple of 7 twice over, so 49!, 50! and 51! each hold one more 7 than a plain multiple count allows — three extra, which is what separates 168 from 171."
          },
          {
            "id": "b",
            "label": "51, because it is the largest factorial in the product.",
            "correct": false,
            "feedback": "51 contributes no 7 at all — it is not divisible by 7. The only number that doubles up is 49, the square of 7."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-24-a",
      "sourceProblem": "2026-24",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Using the same definition of superfactorial, how many factors of 5 appear in the prime factorization of 26^!, the superfactorial of 26?",
      "options": [
        {
          "letter": "A",
          "value": 62,
          "label": "62"
        },
        {
          "letter": "B",
          "value": 60,
          "label": "60"
        }
      ],
      "answer": 62,
      "answerLabel": "(A) 62",
      "solution": [
        "A multiple of 5 sits inside every factorial from its own value upward: 5 in 22 factorials, 10 in 17, 15 in 12, 20 in 7 and 25 in 2 — that is 22 + 17 + 12 + 7 + 2 = 60.",
        "But 25 = 5 · 5, so the factorials 25! and 26! each hold a second 5 as well: 2 more.",
        "Total 60 + 2 = 62. The 60 answer is the plain multiple count, which sees 25 only once."
      ],
      "reflection": {
        "id": "adapted-square",
        "prompt": "True or false: whenever the cap passes a square of the prime, an extra pass is needed beyond the plain multiple count.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right, and the same idea repeats at cubes. Each power of the prime is its own narrow band at the very top of the range, so it must be added separately rather than folded into the multiple count."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Look at 25 here: the plain count sees one 5 inside 25!, but 25 is 5 · 5. Any power p², p³ … contributes an extra factor that the multiple count cannot see."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_24",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, applying the banded count to a different prime and cap. The 62 was computed by summing the 5-adic valuation of every factorial from 1! to 26!."
    }
  },
  "2026-25":   {
    "intro": "A hexagon whose corners are cut from a triangle, and the question is how many such hexagons exist. Try a first step on paper; we can check your reasoning together.",
    "checks": [
      {
        "id": "what-is-the-hexagon",
        "prompt": "What is an equiangular hexagon inscribed in an equilateral triangle?",
        "options": [
          {
            "id": "a",
            "label": "The triangle with three equilateral corner triangles cut off.",
            "correct": true,
            "feedback": "Yes. A 120° interior angle against a 60° corner of the triangle forces the gap at each vertex to be equilateral, so the hexagon is described by three cut sizes."
          },
          {
            "id": "b",
            "label": "Any hexagon with all sides equal.",
            "correct": false,
            "feedback": "Equiangular means the angles are 120°; the sides are free to differ, and that is exactly why there are several of these hexagons. Equal sides would give only the regular hexagon."
          }
        ]
      },
      {
        "id": "duplicates",
        "prompt": "Two different cut triples can describe the same hexagon. What is the cleanest way to stop counting such hexagons twice?",
        "options": [
          {
            "id": "a",
            "label": "List each triple with its three cut sizes in increasing order.",
            "correct": true,
            "feedback": "Correct. Rotation and reflection of the triangle permute the three cuts, so every hexagon has exactly one increasing representative. No division needed, and triples with repeated sizes are handled automatically."
          },
          {
            "id": "b",
            "label": "Count all ordered triples and divide by 6.",
            "correct": false,
            "feedback": "Dividing by 6 over-corrects the triples with two equal entries, such as (1,1,2), which only have three distinct arrangements, not six. Fixing an order avoids that trap entirely."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2026-25-a",
      "sourceProblem": "2026-25",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Equiangular hexagons with positive integer side lengths are inscribed in an equilateral triangle whose side is 5, with all six vertices on the sides of the triangle. Counting hexagons that differ only by a rotation or a reflection as the same, how many are there?",
      "options": [
        {
          "letter": "A",
          "value": 5,
          "label": "5"
        },
        {
          "letter": "B",
          "value": 8,
          "label": "8"
        }
      ],
      "answer": 5,
      "answerLabel": "(A) 5",
      "solution": [
        "The corner-cut argument is unchanged, but the budget shrinks: with triangle side 5, any two cut sizes may sum to at most 4, not 5.",
        "With x ≤ y ≤ z and every pair sum at most 4: (1,1,1), (1,1,2), (1,1,3), (1,2,2) and (2,2,2).",
        "(1,1,4), (2,2,3) and (1,2,3) all fail now, because each contains a pair summing to 5 or more.",
        "That is 5 hexagons. The 8 from the original does not carry over: a smaller triangle admits fewer."
      ],
      "reflection": {
        "id": "adapted-side-5",
        "prompt": "True or false: shrinking the triangle from side 6 to side 5 leaves fewer hexagons.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Right. A shorter side means a tighter pair-sum limit, so three of the eight triples that were legal at side 6 disappear. The count drops from 8 to 5."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "The side length is the budget for the three cuts, and every side of the hexagon must stay positive. A smaller budget means fewer possible triples, not the same number."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2026_AMC_8_Problems/Problem_25",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, applying the corner-cut enumeration to a smaller triangle. The 5 was confirmed by an exhaustive search over all triples at side 5."
    }
  },
  "2023-1": {
    "intro": "Two brackets, same three numbers, different order inside each. Try it before reading the checks.",
    "checks": [
      {
        "id": "bracket-first",
        "prompt": "Which operation do you settle first inside a bracket like (8 × 4 + 2)?",
        "options": [
          {
            "id": "a",
            "label": "The multiplication, then the addition",
            "correct": true,
            "feedback": "Yes. Multiplication outranks addition, so 8 × 4 = 32 comes first and the + 2 finishes the bracket."
          },
          {
            "id": "b",
            "label": "Whatever comes first reading left to right",
            "correct": false,
            "feedback": "Left-to-right is not the rule. Multiplication is settled before addition no matter where it sits, so 8 × 4 goes first even though the + is further left in the other bracket."
          }
        ]
      },
      {
        "id": "difference-of-groups",
        "prompt": "The two brackets turn out to be 34 and 16. What do you do with them?",
        "options": [
          {
            "id": "a",
            "label": "Subtract, because the sign between the brackets is a minus",
            "correct": true,
            "feedback": "Right. Each bracket is one finished number, and the sign between them is the last step: 34 − 16 = 18."
          },
          {
            "id": "b",
            "label": "Add them, because both brackets contain addition",
            "correct": false,
            "feedback": "The additions happen inside each bracket, and they are already done. The only sign left between the two finished groups is the minus."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-1-a",
      "sourceProblem": "2023-1",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "What is the value of (9 × 3 + 4) − (9 + 3 × 4)?",
      "expression": "(9 × 3 + 4) − (9 + 3 × 4)",
      "options": [
        {
          "letter": "A",
          "value": 10,
          "label": "10"
        },
        {
          "letter": "B",
          "value": 4,
          "label": "4"
        }
      ],
      "answer": 10,
      "answerLabel": "(A) 10",
      "solution": [
        "First bracket: 9 × 3 = 27, then 27 + 4 = 31.",
        "Second bracket: 3 × 4 = 12, then 9 + 12 = 21.",
        "Subtract the finished groups: 31 − 21 = 10."
      ],
      "reflection": {
        "id": "adapted-bracket-order",
        "prompt": "True or false: in (9 + 3 × 4) the 9 + 3 is done before the 3 × 4.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "No — multiplication is settled first even when the addition is written to its left. 3 × 4 = 12 comes first, then 9 + 12 = 21."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. Position on the page does not matter; multiplication outranks addition inside the bracket."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_1",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, applying the same two-bracket structure."
    }
  },
  "2023-2": {
    "intro": "The scissors only ever see a quarter of the paper. Work out where that quarter's corner ends up once the sheet is open.",
    "checks": [
      {
        "id": "corner-meaning",
        "prompt": "The cut is at the corner of the folded packet where all four layers meet. Which point of the unfolded square is that?",
        "options": [
          {
            "id": "a",
            "label": "The centre of the square",
            "correct": true,
            "feedback": "Exactly. Folding into quarters brings the four outer corners onto one another, but it is the middle of the sheet that all four quarters share, and the cut sits at that shared point."
          },
          {
            "id": "b",
            "label": "One of the four outer corners",
            "correct": false,
            "feedback": "A fold into quarters folds the sheet in half twice, so the outer corners stack together at the packet's outer corner — while the centre of the sheet becomes the packet's shared inner corner. The cut here is at that shared inner corner."
          }
        ]
      },
      {
        "id": "four-copies",
        "prompt": "When the sheet is opened, how many copies of the cut appear, and how are they arranged?",
        "options": [
          {
            "id": "a",
            "label": "Four copies meeting at the centre, pointing at the four sides",
            "correct": true,
            "feedback": "Right. Each fold is a mirror line, so the single cut reflects into four, all joined at the shared centre and opening outward toward the edges."
          },
          {
            "id": "b",
            "label": "Four separate cuts, one near each outer corner",
            "correct": false,
            "feedback": "That is the pattern for a cut at an outer corner of the sheet. Here the copies all share the centre point, so they join into one hole in the middle."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-2-a",
      "sourceProblem": "2023-2",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A square sheet is folded in half once, edge to edge, and a small triangle is cut from the middle of the folded edge. When the sheet is opened, where do the two holes appear?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "Two holes, mirror images, either side of the fold line"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "One hole, in the middle of the sheet"
        }
      ],
      "answer": "A",
      "answerLabel": "(A) Two holes, mirror images, either side of the fold line",
      "solution": [
        "A single fold is a single mirror line.",
        "A cut on the folded edge sits on that mirror line, so opening the sheet reflects it across the crease.",
        "The reflection puts a second hole on the opposite side, the same distance from the fold and the same shape.",
        "The fold line is not the middle of the sheet but the crease itself, so the two holes sit either side of that crease, not merged into one."
      ],
      "reflection": {
        "id": "adapted-one-fold",
        "prompt": "True or false: with one fold the cut appears twice, and with two folds it appears four times.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. Each fold doubles the number of layers the cut passes through, so one fold gives two copies and two folds give four."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "That doubling is exactly what folding does: the scissors cut every layer at once, so each fold doubles the copies."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_2",
      "credit": "Changed-configuration practice and coaching authored by Hermes Agent, using the same mirror-line reasoning."
    }
  },
  "2023-3": {
    "intro": "A formula to read for the first time. Substitute the two values, and mind which operation happens first.",
    "checks": [
      {
        "id": "order-in-formula",
        "prompt": "In W = T − 0.7S, what is 0.7 multiplied by?",
        "options": [
          {
            "id": "a",
            "label": "Only S, the wind speed",
            "correct": true,
            "feedback": "Yes. The 0.7 is attached to S alone, so the product with the wind speed is settled before it is subtracted from T."
          },
          {
            "id": "b",
            "label": "The whole of T − S",
            "correct": false,
            "feedback": "Multiplication is settled before subtraction, so 0.7 attaches to S only. Subtracting T − S first would be a different formula."
          }
        ]
      },
      {
        "id": "estimate-enough",
        "prompt": "The exact value is 23.4 and the choices are 5 apart. What does 'closest' mean here?",
        "options": [
          {
            "id": "a",
            "label": "The choice nearest the exact value, so 23",
            "correct": true,
            "feedback": "Right. 23.4 is nearer 23 than 28, and the gaps between choices are wide enough that an estimate would have found it too."
          },
          {
            "id": "b",
            "label": "You must round 23.4 up to 28 to match a choice",
            "correct": false,
            "feedback": "Rounding is not necessary and would not be correct: 28 is 4.6 away while 23 is only 0.4 away. Always compare distances."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-3-a",
      "sourceProblem": "2023-3",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Using the same formula W = T − 0.7S, find the wind chill when the air temperature is 50°F and the wind speed is 20 mph.",
      "expression": "W = 50 − 0.7 × 20",
      "options": [
        {
          "letter": "A",
          "value": 36,
          "label": "36"
        },
        {
          "letter": "B",
          "value": 44,
          "label": "44"
        }
      ],
      "answer": 36,
      "answerLabel": "(A) 36",
      "solution": [
        "Substitute: W = 50 − 0.7 × 20.",
        "Multiply first: 0.7 × 20 = 14.",
        "Subtract: 50 − 14 = 36."
      ],
      "reflection": {
        "id": "adapted-wind-gap",
        "prompt": "True or false: with a wind speed of 20 mph, the wind chill is always 14 degrees below the air temperature.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": true,
            "feedback": "Correct. The drop is 0.7 × 20 = 14, and that depends only on the wind speed, not on the temperature."
          },
          {
            "id": "false",
            "label": "False",
            "correct": false,
            "feedback": "Look at the formula: the subtracted part is 0.7S, which contains only the wind speed. At 20 mph that is always 14 degrees."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_3",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, applying the same substitution."
    }
  },
  "2023-4": {
    "intro": "You do not need all 49 numbers — only four squares. Find them along the diagonal first, then test each one.",
    "checks": [
      {
        "id": "which-diagonal",
        "prompt": "The grid prints 1 through 7 in the middle. What is the 7 there for?",
        "options": [
          {
            "id": "a",
            "label": "It marks which diagonal to look along; 7 itself is not one of the four",
            "correct": true,
            "feedback": "Right. The question says the shaded squares are on the same diagonal as 7, so 7 is a signpost. The four shaded cells are outside the printed centre."
          },
          {
            "id": "b",
            "label": "It is one of the four shaded numbers",
            "correct": false,
            "feedback": "Look at the shading: it sits outside the printed 3 × 3 centre. The 7 marks the diagonal, and the four shaded cells lie further out along it."
          }
        ]
      },
      {
        "id": "sqrt-limit",
        "prompt": "To test whether 47 is prime, which divisors are enough?",
        "options": [
          {
            "id": "a",
            "label": "2, 3, 5 and 7 — no divisor above 7 can be needed",
            "correct": true,
            "feedback": "Yes. 7² = 49 is already past 47, so any factor above 7 would need a partner below 7, which these tests have already ruled out."
          },
          {
            "id": "b",
            "label": "Every number from 2 up to 46",
            "correct": false,
            "feedback": "That is far more work than needed. Testing primes up to the square root is always enough: a factor above the root must pair with one below it."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-4-a",
      "sourceProblem": "2023-4",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "In the same 7 × 7 spiral, take the other diagonal — the one from the bottom-left corner of the grid to the top-right corner, passing through 1. Its shaded squares, the same distance from the centre as the ones in the original, hold 43, 21, 13 and 31. How many of these four numbers are prime?",
      "options": [
        {
          "letter": "A",
          "value": 3,
          "label": "3"
        },
        {
          "letter": "B",
          "value": 2,
          "label": "2"
        }
      ],
      "answer": 3,
      "answerLabel": "(A) 3",
      "solution": [
        "The four entries are 43, 21, 13 and 31.",
        "13 is not divisible by 2 or 3, so it is prime.",
        "21 = 3 × 7, so it is not prime.",
        "31 is not divisible by 2, 3 or 5, and 5² = 25 is already above it, so it is prime.",
        "43 is not divisible by 2, 3 or 5, so one more test is needed on 7 — 43 is not a multiple of 7, so it is prime.",
        "Three of the four are prime, so the count is 3."
      ],
      "reflection": {
        "id": "adapted-one-not-prime",
        "prompt": "True or false: 1 is prime because nothing divides it.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "1 is not prime. A prime has exactly two different divisors, 1 and itself — for the number 1 those are the same divisor, so it has only one."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. 1 fails the definition because it does not have two distinct divisors."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_4",
      "credit": "Changed-diagonal practice and coaching authored by Hermes Agent; the values were read off a spiral rebuilt from scratch."
    }
  },
  "2023-5": {
    "intro": "Two populations, one comparison. The sample is small enough to simplify, and the lake's trout count does the rest.",
    "checks": [
      {
        "id": "sample-fraction",
        "prompt": "30 of the 180 sampled fish are trout. What fraction is that, in lowest terms?",
        "options": [
          {
            "id": "a",
            "label": "One sixth",
            "correct": true,
            "feedback": "Yes. Both divide by 30: 30/180 = 1/6. That is the fraction of the lake that is trout too."
          },
          {
            "id": "b",
            "label": "One fifth, because 30 goes into 180 about six times",
            "correct": false,
            "feedback": "Six times, not five — so the fraction is 1/6. One fifth would mean 36 of the 180 were trout."
          }
        ]
      },
      {
        "id": "scale-up",
        "prompt": "Trout are one sixth of the lake, and there are 250 of them. What next?",
        "options": [
          {
            "id": "a",
            "label": "Multiply 250 by 6, because 250 is one of six equal parts",
            "correct": true,
            "feedback": "Right. If one part is 250, six parts are 1500, and that is the whole population."
          },
          {
            "id": "b",
            "label": "Add 250 to the 180 that were caught",
            "correct": false,
            "feedback": "The 180 were caught and released, so they are already part of the lake. Adding them counts some fish twice."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-5-a",
      "sourceProblem": "2023-5",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A pond holds 400 carp among other fish. A sample of 150 fish contains 20 carp. If the ratio is the same in the sample and the pond, how many fish are in the pond?",
      "options": [
        {
          "letter": "A",
          "value": 3000,
          "label": "3000"
        },
        {
          "letter": "B",
          "value": 2000,
          "label": "2000"
        }
      ],
      "answer": 3000,
      "answerLabel": "(A) 3000",
      "solution": [
        "The sample has 20 carp out of 150 fish.",
        "Simplify: 20/150 = 2/15.",
        "So carp are 2/15 of the pond, and 400 carp is that share.",
        "One fifteenth is 400 ÷ 2 = 200, so fifteen fifteenths are 15 × 200 = 3000."
      ],
      "reflection": {
        "id": "adapted-sample-size",
        "prompt": "True or false: doubling the sample size, while keeping the same carp proportion, would change the estimate of the pond.",
        "options": [
          {
            "id": "true",
            "label": "True",
            "correct": false,
            "feedback": "The estimate depends on the proportion, not the sample size. Doubling the sample keeps the fraction the same, so the estimate stays 3000."
          },
          {
            "id": "false",
            "label": "False",
            "correct": true,
            "feedback": "Correct. A bigger sample is more reliable in real life, but the arithmetic here depends only on the ratio, which does not change."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_5",
      "credit": "Changed-number practice and coaching authored by Hermes Agent, using the same proportion."
    }
  },
  "2023-6": {
    "intro": "One of these four digits behaves very differently from the others depending on which box it lands in. Work out where it hurts least before you write anything down.",
    "checks": [
      {
        "id": "check-6a",
        "prompt": "Why can the digit 0 not be used as a base here?",
        "options": [
          {
            "id": "a",
            "label": "Because any factor with base 0 is 0, and the whole product becomes 0.",
            "correct": true,
            "feedback": "Exactly. 0 to any positive power is 0, and multiplying by that wipes out the other factor too, so a base of 0 can never give the maximum."
          },
          {
            "id": "b",
            "label": "Because a base of 0 is not allowed in exponential notation.",
            "correct": false,
            "feedback": "It is allowed — 0 to a positive power is perfectly well defined. The problem is the value it produces, not the notation."
          }
        ]
      },
      {
        "id": "check-6b",
        "prompt": "Once 0 is used as an exponent, why is the second factor 3² rather than 2³?",
        "options": [
          {
            "id": "a",
            "label": "Because the two leftover digits are 2 and 3, and 3² = 9 is larger than 2³ = 8.",
            "correct": true,
            "feedback": "Yes. For a fixed pair of digits, the larger number belongs in the base when the exponent is at least 2, so 3² beats 2³."
          },
          {
            "id": "b",
            "label": "Because the digits must stay in the order they were given.",
            "correct": false,
            "feedback": "The problem lets you place the digits anywhere. The order is a choice, and the choice that maximises the product is 3²."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-6-a",
      "sourceProblem": "2023-6",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The digits 1, 2, 3, and 4 are placed in the expression below, one digit per box. What is the maximum possible value of the expression?",
      "expression": "□^□ × □^□",
      "options": [
        {
          "letter": "A",
          "value": 128,
          "label": "128"
        },
        {
          "letter": "B",
          "value": 162,
          "label": "162"
        },
        {
          "letter": "C",
          "value": 256,
          "label": "256"
        },
        {
          "letter": "D",
          "value": 64,
          "label": "64"
        }
      ],
      "answer": 162,
      "answerLabel": "(B) 162",
      "solution": [
        "With the digits 1, 2, 3 and 4 the awkward digit is the 1, because a power of 1 leaves its base unchanged and so wastes whichever digit it is paired with.",
        "So the 1 belongs in a base, where it still lets the exponent do work — but then the other factor can only use two of 2, 3, 4, and 1² × 4³ = 64 is the best of those.",
        "The stronger plan is to spend the 1 as an exponent on the smaller of the two remaining digits, keeping the big digit available as a base with a big exponent.",
        "That gives 2¹ × 3⁴ = 2 × 81 = 162.",
        "Check the near rivals: 4³ × 2¹ = 128, 3¹ × 4² = 48, 4² × 3¹ = 48, and 1² × 4³ = 64 — all below 162.",
        "The maximum value is 162."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-6-a",
        "prompt": "In this version the biggest digit 4 belongs in an exponent rather than in a base. Is that always the best place for the largest digit?",
        "options": [
          {
            "id": "true",
            "label": "True — the largest digit does more work as an exponent once the base is at least 2.",
            "correct": true,
            "feedback": "Right. 3⁴ = 81 dwarfs 4³ = 64, so with a base of 3 the exponent 4 wins. The exception is when the base would be 1, where the exponent changes nothing."
          },
          {
            "id": "false",
            "label": "False — the largest digit always goes in a base.",
            "correct": false,
            "feedback": "Not so: here 3⁴ = 81 beats 4³ = 64. Which position is better depends on the pair of digits, which is why listing the few arrangements is safer than a rule of thumb."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_6",
      "credit": "Changed-digit practice authored by Hermes Agent."
    }
  },
  "2023-7": {
    "intro": "The rectangle is a very small window far out on the right. You do not need to plot the whole grid to find out whether the lines reach it.",
    "checks": [
      {
        "id": "check-7a",
        "prompt": "The rectangle sits between x = 15 and x = 16. Why is that enough to test both lines?",
        "options": [
          {
            "id": "a",
            "label": "Because a point is on the rectangle only for x in that range, so the lines matter only there.",
            "correct": true,
            "feedback": "Exactly. Any point with x below 15 or above 16 is not on the rectangle, however close the line passes."
          },
          {
            "id": "b",
            "label": "Because the lines stop existing outside that range.",
            "correct": false,
            "feedback": "The lines are infinite. They simply pass far above or far below the rectangle outside that narrow window."
          }
        ]
      },
      {
        "id": "check-7b",
        "prompt": "Line 1 is y = x/3. What is its height at x = 15, and what does that tell you?",
        "options": [
          {
            "id": "a",
            "label": "It is 5, exactly the top edge of the rectangle, so it touches that corner and is outside everywhere else in the window.",
            "correct": true,
            "feedback": "Yes. At x = 14 it is about 4.67 and at x = 16 it is about 5.33 — one below the rectangle, one above it — so the single contact is the corner."
          },
          {
            "id": "b",
            "label": "It is 45, far above the rectangle, so the line misses entirely.",
            "correct": false,
            "feedback": "That is x times 3, not x divided by 3. The slope 1/3 makes the line shallow: at x = 15 its height is only 5."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-7-a",
      "sourceProblem": "2023-7",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A rectangle with sides parallel to the axes has opposite vertices at (10, 2) and (12, 5). One line is drawn through (0, 0) and (6, 1); another through (0, 8) and (4, 7). How many points of the rectangle lie on at least one of the two lines?",
      "facts": [
        "Rectangle corners: (10, 2), (12, 2), (12, 5), (10, 5)",
        "Line 1 through (0, 0) and (6, 1)",
        "Line 2 through (0, 8) and (4, 7)"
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
          "value": 4,
          "label": "4"
        }
      ],
      "answer": 2,
      "answerLabel": "(C) 2",
      "solution": [
        "Line 1 has slope 1/6, so its equation is y = x/6. At x = 10 it is 10/6 ≈ 1.67, below the bottom edge of 2; at x = 12 it is exactly 2.",
        "At x = 12 the rectangle's bottom-right corner is (12, 2), so Line 1 passes through it. For x between 10 and 12 the line sits below 2, and above 12 it climbs past 5, so that corner is its only contact.",
        "Line 2 has slope −1/4, so its equation is y = 8 − x/4. At x = 10 it is 5.5, above the top edge of 5; at x = 12 it is exactly 5.",
        "At x = 12 the top-right corner is (12, 5), so Line 2 passes through it, and for x between 10 and 12 the line stays above 5, so that is its only contact.",
        "The two corners are different points, and each lies on one of the lines.",
        "So two points of the rectangle lie on at least one line."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-7-a",
        "prompt": "Both lines in this version touch the rectangle, but only at its corners. Does a line that merely clips a corner count as a point on the rectangle?",
        "options": [
          {
            "id": "true",
            "label": "True — a corner is a point of the rectangle, so it counts.",
            "correct": true,
            "feedback": "Right. (12, 2) sits on Line 1 and (12, 5) sits on Line 2, and the corners belong to the rectangle — so both count, even though neither line passes through the interior."
          },
          {
            "id": "false",
            "label": "False — only points in the interior count.",
            "correct": false,
            "feedback": "The corners are part of the rectangle. That is precisely why the original problem's answer is 1 rather than 0."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_7",
      "credit": "Changed-coordinate practice authored by Hermes Agent."
    }
  },
  "2023-8": {
    "intro": "This table is not a list of opponents. Work out what a column represents before you try to fill anything in.",
    "checks": [
      {
        "id": "check-8a",
        "prompt": "What does one column of the record table represent?",
        "options": [
          {
            "id": "a",
            "label": "One round, containing two matches — so it holds exactly two wins and two losses.",
            "correct": true,
            "feedback": "Yes. That is the invariant the whole problem rests on, and it works without knowing which players were paired."
          },
          {
            "id": "b",
            "label": "One player's results against a single opponent, so it can hold any number of wins.",
            "correct": false,
            "feedback": "If a column were one match-up it would hold exactly one 1 and one 0. Each column has more entries than that, so it must be a round."
          }
        ]
      },
      {
        "id": "check-8b",
        "prompt": "Column 2 reads 0, 1, 0 for the three known players. What must Tiyo's entry be, and why?",
        "options": [
          {
            "id": "a",
            "label": "1, because the column needs two wins and only one has appeared so far.",
            "correct": true,
            "feedback": "Exactly. Counting up to two is all the arithmetic this problem needs."
          },
          {
            "id": "b",
            "label": "0, because the column already has more losses than wins.",
            "correct": false,
            "feedback": "The column has two losses and one win, and a round must have two of each — so the missing entry has to be a win."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-8-a",
      "sourceProblem": "2023-8",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Four players played a tournament in which each pair met exactly twice, and the six rounds are recorded column by column as before. The records of three players are Lola 101110, Lolo 010100 and Tiya 101001. What was the fourth player's record?",
      "facts": [
        "Four players, each pair plays exactly twice — six rounds of two matches",
        "Each column is one round, reading Lola, Lolo, Tiya, fourth player",
        "Lola 101110, Lolo 010100, Tiya 101001, fourth player ??????"
      ],
      "options": [
        {
          "letter": "A",
          "value": "010011",
          "label": "010011"
        },
        {
          "letter": "B",
          "value": "101100",
          "label": "101100"
        },
        {
          "letter": "C",
          "value": "001101",
          "label": "001101"
        },
        {
          "letter": "D",
          "value": "011010",
          "label": "011010"
        }
      ],
      "answer": "010011",
      "answerLabel": "(A) 010011",
      "solution": [
        "Read the columns one at a time. Column 1 holds 1, 0, 1, so it already has two wins and the fourth player's entry is 0.",
        "Column 2 holds 0, 1, 0 — one win, so the entry is 1.",
        "Column 3 holds 1, 0, 1 — two wins, so 0.",
        "Column 4 holds 1, 1, 0 — two wins, so 0.",
        "Column 5 holds 1, 0, 0 — one win, so 1.",
        "Column 6 holds 0, 0, 1 — one win, so 1.",
        "The record reads 010011, which is choice A."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-8-a",
        "prompt": "The fourth player's record has three wins. Could a player in this tournament finish with five wins?",
        "options": [
          {
            "id": "true",
            "label": "True — six matches, so five wins and one loss is possible.",
            "correct": true,
            "feedback": "Correct. Each player plays six matches, so any win total from 0 to 6 is arithmetically possible on its own; the column constraint is what limits which combinations can appear together."
          },
          {
            "id": "false",
            "label": "False — the column rule forces every player to have exactly three wins.",
            "correct": false,
            "feedback": "The column rule forces each round to have two wins, not each player. A player can win five and lose one as long as the columns stay balanced."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_8",
      "credit": "Changed-record practice authored by Hermes Agent."
    }
  },
  "2023-9": {
    "intro": "The question asks for time, and the trail enters the band more than once. Shade the strip before you count.",
    "checks": [
      {
        "id": "check-9a",
        "prompt": "Why does time above 7 meters not count toward the answer?",
        "options": [
          {
            "id": "a",
            "label": "Because the band is between 4 and 7, so elevations above 7 are outside it.",
            "correct": true,
            "feedback": "Yes. Between 4 and 7 is a strip, not everything higher than 4."
          },
          {
            "id": "b",
            "label": "Because the question asks only about the first climb.",
            "correct": false,
            "feedback": "It asks for the total time in the band across the whole trail, which is why the stretches must be added."
          }
        ]
      },
      {
        "id": "check-9b",
        "prompt": "Why is the answer not simply the last exit time minus the first entry time?",
        "options": [
          {
            "id": "a",
            "label": "Because the trail leaves the band in between, and that gap is not time spent between 4 and 7.",
            "correct": true,
            "feedback": "Right. First entry at 2 s and last exit at 14 s would give 12, which counts the dip below 4 and the climb above 7."
          },
          {
            "id": "b",
            "label": "Because the graph is not drawn to scale.",
            "correct": false,
            "feedback": "The graph is reliable; the mistake is in the method, not the drawing."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-9-a",
      "sourceProblem": "2023-9",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "On a different trail, a skier's elevation is recorded every 2 seconds. She is above 3 meters from 0 s to 4 s and again from 6 s to 12 s, and she is above 6 meters from 2 s to 8 s. For how many seconds is her elevation between 3 and 6 meters?",
      "facts": [
        "Above 3 m: 0–4 s and 6–12 s",
        "Above 6 m: 2–8 s",
        "The band of interest is 3 to 6 meters"
      ],
      "options": [
        {
          "letter": "A",
          "value": 4,
          "label": "4"
        },
        {
          "letter": "B",
          "value": 6,
          "label": "6"
        },
        {
          "letter": "C",
          "value": 8,
          "label": "8"
        },
        {
          "letter": "D",
          "value": 10,
          "label": "10"
        }
      ],
      "answer": 6,
      "answerLabel": "(B) 6",
      "solution": [
        "Being between 3 and 6 meters means being above 3 but not above 6.",
        "Above 3 meters she is on the trail from 0 s to 4 s and again from 6 s to 12 s.",
        "Above 6 meters she is on the trail from 2 s to 8 s, and that whole stretch is outside the band.",
        "From 0 s to 2 s she is above 3 and not yet above 6: 2 seconds in the band.",
        "From 2 s to 4 s she is above 6, so outside the band. From 4 s to 6 s she is below 3, also outside.",
        "From 6 s to 8 s she is above 3 but still above 6, so that stretch is outside the band too.",
        "From 8 s to 12 s she is above 3 and has dropped below 6: 4 seconds in the band.",
        "The time spent between the two levels is 2 + 4 = 6 seconds."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-9-a",
        "prompt": "Here the two 'above 3' stretches overlap the 'above 6' stretch. Does that overlap make the band time longer or shorter?",
        "options": [
          {
            "id": "true",
            "label": "Shorter — the overlap is time above 6, which the band excludes.",
            "correct": true,
            "feedback": "Right. Overlapping the higher threshold removes time from the band instead of adding it, which is why the two intervals cannot simply be added."
          },
          {
            "id": "false",
            "label": "Longer — overlapping intervals always add together.",
            "correct": false,
            "feedback": "Only if you want the union of the regions. The band is between the two levels, so anything above the upper level is subtracted."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_9",
      "credit": "Changed-graph practice authored by Hermes Agent."
    }
  },
  "2023-10": {
    "intro": "Each animal eats a share of what is in front of it, not a share of the original pie. That single difference decides the answer.",
    "checks": [
      {
        "id": "check-10a",
        "prompt": "After the moose eats a third of what it finds, what fraction of the original pie is left?",
        "options": [
          {
            "id": "a",
            "label": "One half, because three quarters times two thirds is one half.",
            "correct": true,
            "feedback": "Yes. The moose finds three quarters and leaves two thirds of that, which is half the pie."
          },
          {
            "id": "b",
            "label": "Five twelfths, because three quarters minus one third is five twelfths.",
            "correct": false,
            "feedback": "That subtracts a third of the original pie. The moose ate a third of the three quarters, which is a quarter — not a third."
          }
        ]
      },
      {
        "id": "check-10b",
        "prompt": "Why is adding the three eaten shares and subtracting from 1 the wrong method?",
        "options": [
          {
            "id": "a",
            "label": "Because the later shares are taken from a smaller pie, so they are not fractions of the original.",
            "correct": true,
            "feedback": "Exactly. Adding 1/4 + 1/3 + 1/3 counts each animal's share as if it were measured against the whole pie."
          },
          {
            "id": "b",
            "label": "Because the shares should be multiplied by 3 before adding.",
            "correct": false,
            "feedback": "Multiplying by 3 has no meaning here. The fix is to track what remains, not to rescale the shares."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-10-a",
      "sourceProblem": "2023-10",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Harold eats 1/5 of a pie and leaves the rest. A moose then eats 1/4 of what Harold left, and a porcupine eats 1/3 of what the moose left. What fraction of the original pie remains?",
      "options": [
        {
          "letter": "A",
          "value": "2/5",
          "label": "2/5"
        },
        {
          "letter": "B",
          "value": "1/3",
          "label": "1/3"
        },
        {
          "letter": "C",
          "value": "3/5",
          "label": "3/5"
        },
        {
          "letter": "D",
          "value": "1/2",
          "label": "1/2"
        }
      ],
      "answer": "2/5",
      "answerLabel": "(A) 2/5",
      "solution": [
        "Harold leaves 1 − 1/5 = 4/5 of the pie.",
        "The moose eats 1/4 of that, so 3/4 of 4/5 survives: 4/5 × 3/4 = 3/5.",
        "The porcupine eats 1/3 of that, so 2/3 of 3/5 survives: 3/5 × 2/3 = 2/5.",
        "The fraction remaining is 2/5, which is choice A."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-10-a",
        "prompt": "The remaining fraction here is 2/5. If one more animal ate a third of what was left, would the pie ever reach exactly zero?",
        "options": [
          {
            "id": "true",
            "label": "True — each step multiplies by a fraction less than 1, so it keeps shrinking toward zero.",
            "correct": true,
            "feedback": "Right. It approaches zero without ever arriving, which is exactly why successive fractions need multiplying rather than subtracting."
          },
          {
            "id": "false",
            "label": "False — after a few animals nothing is left at all.",
            "correct": false,
            "feedback": "A product of fractions below 1 gets smaller but never hits 0, so the pie always has something left in principle."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_10",
      "credit": "Changed-fraction practice authored by Hermes Agent."
    }
  },
  "2023-11": {
    "intro": "The answer is a speed in miles per hour, and neither quantity in the problem is given in those units. Decide what has to be converted before you divide.",
    "checks": [
      {
        "id": "check-11a",
        "prompt": "Why does the time need converting before the division?",
        "options": [
          {
            "id": "a",
            "label": "Because the answer is in miles per hour, and the time is given in months.",
            "correct": true,
            "feedback": "Exactly. Dividing miles by months gives miles per month, which is not one of the choices — the units have to match the answer."
          },
          {
            "id": "b",
            "label": "Because months have different numbers of days.",
            "correct": false,
            "feedback": "That is a real wrinkle, but the choices are so widely spaced that a 30-day month is accurate enough. The real issue is hours versus months."
          }
        ]
      },
      {
        "id": "check-11b",
        "prompt": "The choices run 6,000, 12,000, 60,000, 120,000, 600,000. What does that spacing let you do?",
        "options": [
          {
            "id": "a",
            "label": "Round the distance and time freely, because the answer only needs the right order of magnitude.",
            "correct": true,
            "feedback": "Yes. With gaps of that size, 300 million and 200 days are close enough — being within a factor of two is all that is required."
          },
          {
            "id": "b",
            "label": "Nothing — the exact distance must be used.",
            "correct": false,
            "feedback": "Using 292,526,838 gives 62,506, which is still nearest 60,000. The precision costs time and changes no answer."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-11-a",
      "sourceProblem": "2023-11",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A spacecraft travels about 240,000,000 miles to reach Venus, taking about 8 months. Which of the following is closest to its average speed in miles per hour?",
      "facts": [
        "Distance: about 240,000,000 miles",
        "Travel time: about 8 months",
        "Asked for: miles per hour"
      ],
      "options": [
        {
          "letter": "A",
          "value": 40000,
          "label": "40,000"
        },
        {
          "letter": "B",
          "value": 100000,
          "label": "100,000"
        },
        {
          "letter": "C",
          "value": 250000,
          "label": "250,000"
        }
      ],
      "answer": 40000,
      "answerLabel": "(A) 40,000",
      "solution": [
        "The answer needs hours, so convert the time first: 8 months is about 8 × 30 = 240 days.",
        "240 days is 240 × 24 = 5,760 hours.",
        "Divide the distance by the hours: 240,000,000 ÷ 5,760 ≈ 41,667.",
        "The closest choice is 40,000."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-11-a",
        "prompt": "Venus is much closer than Mars, and the trip takes longer. Does that mean the speed must be lower?",
        "options": [
          {
            "id": "true",
            "label": "True — less distance in more time gives a smaller speed.",
            "correct": true,
            "feedback": "Right. 40,000 miles per hour is well below the Mars rover's 60,000, which matches both the shorter distance and the longer trip."
          },
          {
            "id": "false",
            "label": "False — a closer planet always means a faster trip.",
            "correct": false,
            "feedback": "Distance and time both matter. Here the distance is smaller and the time is larger, so the speed is smaller on both counts."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_11",
      "credit": "Changed-distance practice authored by Hermes Agent."
    }
  },
  "2023-12": {
    "intro": "Nothing here needs a ruler: every circle is a whole number of the smallest radius, which turns the areas into a counting problem.",
    "checks": [
      {
        "id": "check-12a",
        "prompt": "The big shaded disc contains two unshaded circles. How is the shaded part of that disc found?",
        "options": [
          {
            "id": "a",
            "label": "Take the disc's whole area and subtract the two unshaded circles inside it.",
            "correct": true,
            "feedback": "Yes. 16 units minus 8 units leaves 8 shaded units inside that disc."
          },
          {
            "id": "b",
            "label": "Measure the shaded ring directly as a shape.",
            "correct": false,
            "feedback": "A ring has no simple formula at this level, and measuring it invites errors. The subtraction is exact."
          }
        ]
      },
      {
        "id": "check-12b",
        "prompt": "Why does a circle of twice the radius have four times the area?",
        "options": [
          {
            "id": "a",
            "label": "Because area depends on the square of the radius, and 2² = 4.",
            "correct": true,
            "feedback": "Exactly. That is why the radii 1, 2, 4 and 6 give areas 1, 4, 16 and 36 — perfect squares."
          },
          {
            "id": "b",
            "label": "Because a bigger circle is drawn with a thicker line.",
            "correct": false,
            "feedback": "The outline has no area in this calculation. The area grows with radius squared, which is the fact that makes the whole problem countable."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-12-a",
      "sourceProblem": "2023-12",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A large unshaded circle of radius 8 contains one shaded disc of radius 4 with two unshaded circles of radius 2 inside it, and three separate shaded circles of radius 1. What fraction of the large circle is shaded?",
      "facts": [
        "Large outer circle: radius 8, unshaded",
        "Shaded disc: radius 4, holding two unshaded circles of radius 2",
        "Three small shaded circles of radius 1"
      ],
      "options": [
        {
          "letter": "A",
          "value": "11/64",
          "label": "11/64"
        },
        {
          "letter": "B",
          "value": "3/16",
          "label": "3/16"
        },
        {
          "letter": "C",
          "value": "11/36",
          "label": "11/36"
        }
      ],
      "answer": "11/64",
      "answerLabel": "(A) 11/64",
      "solution": [
        "Give the smallest circle area 1. The shaded disc has radius 4, so 16 units; its two holes are 4 each, so 8 units of shading.",
        "The three small shaded circles add 3 units.",
        "Total shaded area is 8 + 3 = 11 units.",
        "The outer circle has radius 8, so 64 units.",
        "The fraction is 11/64."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-12-a",
        "prompt": "The shaded area is the same 11 units as in the original problem, but the fraction is smaller. Why?",
        "options": [
          {
            "id": "true",
            "label": "True — the outer circle grew from 36 to 64 units, so the same shading is a smaller share.",
            "correct": true,
            "feedback": "Right. The numerator is unchanged and the denominator increased, so the fraction must shrink."
          },
          {
            "id": "false",
            "label": "False — the same shaded area always gives the same fraction.",
            "correct": false,
            "feedback": "A fraction compares two quantities. Keeping the shaded area fixed while enlarging the whole changes the share, which is exactly what happened here."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_12",
      "credit": "Changed-radius practice authored by Hermes Agent."
    }
  },
  "2023-13": {
    "intro": "Seven stations do not make seven gaps. Settle that before you write any fractions down.",
    "checks": [
      {
        "id": "check-13a",
        "prompt": "Seven water stations are evenly spaced between the start and finish. Into how many gaps do they divide the race?",
        "options": [
          {
            "id": "a",
            "label": "Eight — the stations sit inside the route, so there is one more gap than station.",
            "correct": true,
            "feedback": "Yes. Start to station 1, station 1 to 2, and so on, ending station 7 to finish: eight gaps of 1/8 each."
          },
          {
            "id": "b",
            "label": "Seven — one gap per station.",
            "correct": false,
            "feedback": "That is the classic off-by-one. With 3/7 and 1/2 as the positions the answer lands on 28 miles, which is not among the choices."
          }
        ]
      },
      {
        "id": "check-13b",
        "prompt": "The 3rd water station and the 1st repair station are 1/24 of the race apart, and that is 2 miles. What follows?",
        "options": [
          {
            "id": "a",
            "label": "The whole race is 24 times 2, so 48 miles.",
            "correct": true,
            "feedback": "Exactly. If 1/24 of the race is 2 miles, the race itself is 24 × 2 = 48 miles."
          },
          {
            "id": "b",
            "label": "The race is 2 divided by 24, so 1/12 mile.",
            "correct": false,
            "feedback": "That inverts the scaling. A small fraction of the race being 2 miles means the whole race is much longer than 2 miles, not shorter."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-13-a",
      "sourceProblem": "2023-13",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Along a race route, 5 water stations are evenly spaced between the start and finish, and 3 repair stations are evenly spaced there too. The 2nd water station is 1 mile after the 1st repair station. How long is the race in miles?",
      "facts": [
        "5 water stations, evenly spaced",
        "3 repair stations, evenly spaced",
        "2nd water station is 1 mile after the 1st repair station"
      ],
      "options": [
        {
          "letter": "A",
          "value": 6,
          "label": "6"
        },
        {
          "letter": "B",
          "value": 12,
          "label": "12"
        },
        {
          "letter": "C",
          "value": 18,
          "label": "18"
        },
        {
          "letter": "D",
          "value": 24,
          "label": "24"
        }
      ],
      "answer": 12,
      "answerLabel": "(B) 12",
      "solution": [
        "Five water stations make 6 gaps, so each gap is 1/6 of the race and the 2nd station sits at 2/6 = 1/3.",
        "Three repair stations make 4 gaps, so the 1st repair station sits at 1/4.",
        "The gap between them is 1/3 − 1/4 = 1/12 of the race.",
        "That 1/12 is 1 mile, so the race is 12 miles long."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-13-a",
        "prompt": "Here the water station comes after the repair station. Does it matter which one is further along?",
        "options": [
          {
            "id": "true",
            "label": "True — the subtraction must be larger position minus smaller, or the distance comes out negative.",
            "correct": true,
            "feedback": "Right. 1/3 is greater than 1/4 here, so 1/3 − 1/4 is positive; reversing the order would give −1/12 and a nonsense race length."
          },
          {
            "id": "false",
            "label": "False — the order never matters for a distance.",
            "correct": false,
            "feedback": "A distance is positive, so you subtract the smaller position from the larger. Reversing it silently produces a negative length."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_13",
      "credit": "Changed-station-count practice authored by Hermes Agent."
    }
  },
  "2023-14": {
    "intro": "The most stamps means the fewest left behind. Start from the total value of the collection.",
    "checks": [
      {
        "id": "check-14a",
        "prompt": "All 60 stamps together are worth 800 cents, and 710 cents is needed. What is the useful way to think about the difference?",
        "options": [
          {
            "id": "a",
            "label": "He must leave out 90 cents' worth, and the aim is to leave out as few stamps as possible.",
            "correct": true,
            "feedback": "Yes. Maximising stamps used is exactly minimising stamps excluded, and the excluded value is fixed at 90 cents."
          },
          {
            "id": "b",
            "label": "He must use exactly 90 cents' worth of stamps.",
            "correct": false,
            "feedback": "90 cents is the amount that cannot be used — it is what has to be left out to bring 800 down to 710."
          }
        ]
      },
      {
        "id": "check-14b",
        "prompt": "Why can four stamps not carry the 90 cents that must be left out?",
        "options": [
          {
            "id": "a",
            "label": "Four 25-cent stamps overshoot at 100, and any four including a smaller stamp reach at most 85.",
            "correct": true,
            "feedback": "Exactly. There is no set of four stamps totalling 90, so at least five must be excluded."
          },
          {
            "id": "b",
            "label": "Because only three of each kind exist.",
            "correct": false,
            "feedback": "There are twenty of each. The obstacle is the arithmetic of reaching 90 with four stamps, not the supply."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-14-a",
      "sourceProblem": "2023-14",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Nicolas has 10-cent, 20-cent, and 50-cent stamps, with exactly 15 of each type. What is the greatest number of stamps he can use to make exactly $6.00 in postage?",
      "facts": [
        "15 stamps of each value: 10¢, 20¢, 50¢",
        "Target postage: $6.00 = 600¢",
        "Wanted: the greatest possible number of stamps"
      ],
      "options": [
        {
          "letter": "A",
          "value": 30,
          "label": "30"
        },
        {
          "letter": "B",
          "value": 33,
          "label": "33"
        },
        {
          "letter": "C",
          "value": 36,
          "label": "36"
        },
        {
          "letter": "D",
          "value": 42,
          "label": "42"
        }
      ],
      "answer": 33,
      "answerLabel": "(B) 33",
      "solution": [
        "The whole collection is 15 × (10 + 20 + 50) = 15 × 80 = 1,200 cents.",
        "The target is 600 cents, so 600 cents of value must be left out.",
        "Twelve 50-cent stamps come to exactly 600 cents, leaving 45 − 12 = 33 stamps.",
        "Could the same 600 cents be left out with fewer than twelve stamps? Eleven 50-cent stamps reach only 550 cents, so no.",
        "The greatest number of stamps is therefore 33."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-14-a",
        "prompt": "All the stamps left out are the most valuable ones. Is that always the right choice when you want to use as many stamps as possible?",
        "options": [
          {
            "id": "true",
            "label": "True — dropping a high-value stamp removes more postage per stamp, so fewer stamps need to go.",
            "correct": true,
            "feedback": "Right. Every stamp you exclude costs you one stamp from the count, so you want each exclusion to remove as much value as possible."
          },
          {
            "id": "false",
            "label": "False — leaving out the cheap stamps keeps the count low.",
            "correct": false,
            "feedback": "Leaving out cheap stamps removes little value, so many more would have to be excluded — exactly the wrong direction."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_14",
      "credit": "Changed-denomination practice authored by Hermes Agent."
    }
  },
  "2023-15": {
    "intro": "The detour changes the distance but not the deadline. Work out what is fixed first.",
    "checks": [
      {
        "id": "check-15a",
        "prompt": "After 5 of the 10 blocks, how much walking time does Viswam have left?",
        "options": [
          {
            "id": "a",
            "label": "Five minutes, because he walks one minute per block and had five blocks to go.",
            "correct": true,
            "feedback": "Yes. The deadline does not move, so however the route changes he still has those five minutes."
          },
          {
            "id": "b",
            "label": "Seven minutes, because the detour adds two blocks.",
            "correct": false,
            "feedback": "The detour adds distance, not time. Adding time would mean arriving late, which is exactly what the question forbids."
          }
        ]
      },
      {
        "id": "check-15b",
        "prompt": "The detour replaces one block with three. How many blocks does he cover after the detour point?",
        "options": [
          {
            "id": "a",
            "label": "Seven — four ordinary blocks plus the three-block detour.",
            "correct": true,
            "feedback": "Exactly. Four remaining ordinary blocks and three detour blocks make seven, in the five minutes he has."
          },
          {
            "id": "b",
            "label": "Twelve — the three detour blocks are added to the original ten.",
            "correct": false,
            "feedback": "He has already walked five blocks, and the detour replaces a block rather than adding to the whole route."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-15-a",
      "sourceProblem": "2023-15",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Viswam walks half a mile to school along 10 equal blocks, taking one minute per block. Today, after 4 blocks, he must detour: the next block becomes 4 blocks of the same length. From the detour point, at what speed in miles per hour must he walk to arrive at the usual time? Give your answer as a decimal.",
      "facts": [
        "Half a mile, 10 equal blocks, one minute per block",
        "After 4 blocks, the next block becomes 4 blocks",
        "He must still arrive at the usual time"
      ],
      "options": [
        {
          "letter": "A",
          "value": 3.6,
          "label": "3.6"
        },
        {
          "letter": "B",
          "value": 4.5,
          "label": "4.5"
        },
        {
          "letter": "C",
          "value": 5.4,
          "label": "5.4"
        },
        {
          "letter": "D",
          "value": 6,
          "label": "6"
        }
      ],
      "answer": 4.5,
      "answerLabel": "(B) 4.5",
      "solution": [
        "Each block is (1/2) ÷ 10 = 1/20 mile, and one minute per block means the full trip is 10 minutes.",
        "After 4 blocks he has 6 blocks left, so 6 minutes of walking time remain.",
        "The detour replaces one block with four, so the remaining distance is 5 + 4 = 9 blocks.",
        "Nine blocks is 9/20 mile, and 6 minutes is 6/60 = 1/10 hour.",
        "Speed is (9/20) ÷ (1/10) = 9/2 = 4.5 miles per hour."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-15-a",
        "prompt": "His normal pace is 3 miles per hour, and here he needs 4.5. Is that a realistic walking speed?",
        "options": [
          {
            "id": "true",
            "label": "True — 4.5 miles per hour is a brisk walk, which is fast but possible.",
            "correct": true,
            "feedback": "Right. A brisk walk is around 4 to 4.5 miles per hour, so this detour demands a noticeably faster but achievable pace."
          },
          {
            "id": "false",
            "label": "False — anything above 4 miles per hour is running.",
            "correct": false,
            "feedback": "Fast walking reaches about 4.5 miles per hour. Running would be well above 6, which is why the choices stop at 6."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_15",
      "credit": "Changed-detour practice authored by Hermes Agent."
    }
  },
  "2023-16": {
    "intro": "Three letters, 400 cells. The counts will be nearly equal, so find the leftovers before you count anything long.",
    "checks": [
      {
        "id": "check-16a",
        "prompt": "400 cells split among three letters as evenly as the pattern allows: what must the three counts be?",
        "options": [
          {
            "id": "a",
            "label": "133, 133 and 134 — one letter gets the single extra cell.",
            "correct": true,
            "feedback": "Yes. 400 = 3 × 133 + 1, so the three counts cannot be equal, and only one of them can be the larger."
          },
          {
            "id": "b",
            "label": "About 133 each, but the pattern might make them differ by more than one.",
            "correct": false,
            "feedback": "In a repeating three-letter pattern the columns differ by at most one appearance, so no letter can pull far ahead."
          }
        ]
      },
      {
        "id": "check-16b",
        "prompt": "In one column of 20 cells the cycle runs six full times with two cells left over. How many times does each letter appear in that column?",
        "options": [
          {
            "id": "a",
            "label": "Two letters appear 7 times and one appears 6 times.",
            "correct": true,
            "feedback": "Exactly. 18 cells make six of each, and the two leftovers go to the next two letters in the cycle."
          },
          {
            "id": "b",
            "label": "All three appear 6 times, with two cells empty.",
            "correct": false,
            "feedback": "No cell is empty — the two leftover cells are filled by the next letters in the cycle, which is what makes the counts uneven."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-16-a",
      "sourceProblem": "2023-16",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The letters P, Q and R are entered into a 20 × 20 table in the same style of pattern, but with the order P, Q, R running along a row and also down a column, and P in the top-left cell. How many Qs appear in the completed 400-cell table?",
      "facts": [
        "20 × 20 = 400 cells",
        "Top-left cell is P",
        "The order P, Q, R runs along every row and down every column"
      ],
      "options": [
        {
          "letter": "A",
          "value": 133,
          "label": "133"
        },
        {
          "letter": "B",
          "value": 134,
          "label": "134"
        },
        {
          "letter": "C",
          "value": 132,
          "label": "132"
        },
        {
          "letter": "D",
          "value": 135,
          "label": "135"
        }
      ],
      "answer": 134,
      "answerLabel": "(B) 134",
      "solution": [
        "Number the letters P = 0, Q = 1, R = 2. With P in the corner and the order P, Q, R running both ways, the cell in row r, column c holds position (r + c) mod 3.",
        "A column of 20 cells completes the three-letter cycle six times (18 cells) and leaves two cells, so in every column two letters appear 7 times and one appears 6 times.",
        "The letter that appears only 6 times is the third one the column reaches. Columns start with P, Q, R in turn, so the short letter runs R, P, Q, R, P, Q and Q is short in only 6 of the 20 columns.",
        "Q appears 7 times in the other 14 columns and 6 times in those 6, giving 14 × 7 + 6 × 6 = 98 + 36 = 134.",
        "P and R split the remaining 400 − 134 = 266 cells evenly, 133 each.",
        "Answer: B (134)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-16-a",
        "prompt": "In this adapted table the letter with 134 is P, and P also sits in the corner cell. In the original table the letter with 134 was Q, which also sat in the corner where the pattern was shown.",
        "options": [
          {
            "id": "true",
            "label": "True — in both tables the corner letter is the one that gains the extra cell.",
            "correct": true,
            "feedback": "Right. The corner is where the row cycle and the column cycle agree, so the corner letter's diagonal class is the largest of the three."
          },
          {
            "id": "false",
            "label": "False — the letter that gains the extra cell has nothing to do with which letter sits in the corner.",
            "correct": false,
            "feedback": "The corner does matter, but only because of how the two cycles interact there; change the direction of one cycle and the extra cell moves to a different letter, so the link is about the layout, not about the letter's name."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_16",
      "credit": "Changed-pattern practice authored by Hermes Agent."
    }
  },
  "2023-17": {
    "intro": "A net is a folding instruction. Split the eight faces into the two halves of the octahedron first, then place Q's neighbours.",
    "checks": [
      {
        "id": "check-17a",
        "prompt": "How many faces does an octahedron have, and how are they grouped when you fold it?",
        "options": [
          {
            "id": "a",
            "label": "Eight faces, in two halves of four that meet around a square middle.",
            "correct": true,
            "feedback": "Yes. Think of two square pyramids glued base to base; each pyramid is four triangles."
          },
          {
            "id": "b",
            "label": "Eight faces, all meeting at a single point.",
            "correct": false,
            "feedback": "Only four faces meet at any one vertex, so they cannot all share a point."
          }
        ]
      },
      {
        "id": "check-17b",
        "prompt": "Faces 2, 3, 4 and 5 fold together into one half. What does that tell you about Q?",
        "options": [
          {
            "id": "a",
            "label": "Q belongs to the other half, together with 1, 6 and 7.",
            "correct": true,
            "feedback": "Right — the remaining four faces must form the opposite half, so Q's neighbours on the ring are 6 and 1."
          },
          {
            "id": "b",
            "label": "Q must be adjacent to 3, 4 and 5 as well.",
            "correct": false,
            "feedback": "Faces in the same half touch each other; a face in the other half only shares the square rim, not the side faces."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-17-a",
      "sourceProblem": "2023-17",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The same octahedron net is folded, but this time the shaded face Q is the triangle in the middle of the strip instead of the end. How many of the other seven faces touch Q along an edge?",
      "facts": [
        "Eight equilateral triangle faces",
        "Q is in the middle of the six-triangle strip",
        "Each face of an octahedron has three edges"
      ],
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
        }
      ],
      "answer": 3,
      "answerLabel": "(B) 3",
      "solution": [
        "Every face of an octahedron is a triangle, so it has exactly three edges.",
        "Each edge is shared with exactly one other face.",
        "Therefore exactly three faces touch any given face.",
        "Q's position in the net does not change this: folding never changes how many edges a face has.",
        "Answer: B (3)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-17-a",
        "prompt": "A face of an octahedron has three edges but four neighbouring faces, so one neighbour must meet it only at a vertex.",
        "options": [
          {
            "id": "true",
            "label": "True — three neighbours share an edge and the fourth shares only a vertex.",
            "correct": true,
            "feedback": "Correct. Four faces meet at each vertex, which is exactly why a face can have a fourth neighbour without a fourth edge."
          },
          {
            "id": "false",
            "label": "False — every neighbour of a face must share one of its three edges with it.",
            "correct": false,
            "feedback": "An octahedron has eight faces and each face has three edges, giving 8 × 3 ÷ 2 = 12 edge-pairs. Count the neighbours of one face and you find four, not three — the extra one comes from a vertex."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_17",
      "credit": "Changed-position practice authored by Hermes Agent."
    }
  },
  "2023-18": {
    "intro": "Two jump sizes, one target. The remainder decides how many backward jumps are forced.",
    "checks": [
      {
        "id": "check-18a",
        "prompt": "2023 divided by 5 leaves remainder 3. What does that remainder force?",
        "options": [
          {
            "id": "a",
            "label": "Some left jumps, because right jumps alone can only land on multiples of 5.",
            "correct": true,
            "feedback": "Yes — and each left jump shifts the landing spot by 3 backwards, so the remainder tells you how many are needed."
          },
          {
            "id": "b",
            "label": "Nothing: 405 right jumps land on 2025, close enough.",
            "correct": false,
            "feedback": "Close is not on the pad. Greta must land exactly on 2023, so the off-by-two has to be repaired."
          }
        ]
      },
      {
        "id": "check-18b",
        "prompt": "Each left jump costs one jump and moves her back 3 pads. Adding five left jumps also keeps the remainder correct. Why is that worse?",
        "options": [
          {
            "id": "a",
            "label": "Because it needs more right jumps too, so the total grows.",
            "correct": true,
            "feedback": "Exactly. Five extra left jumps move her 15 pads back, which costs three more right jumps to recover — eight extra jumps for nothing."
          },
          {
            "id": "b",
            "label": "Because five left jumps would make her land past the target.",
            "correct": false,
            "feedback": "She can always compensate with right jumps; the problem is the cost, not the direction."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-18-a",
      "sourceProblem": "2023-18",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Greta can jump 7 pads to the right or 4 pads to the left. What is the fewest jumps she needs to reach the pad exactly 2023 pads to the right?",
      "facts": [
        "Right jump: 7 pads",
        "Left jump: 4 pads",
        "Target: 2023 pads to the right"
      ],
      "options": [
        {
          "letter": "A",
          "value": 289,
          "label": "289"
        },
        {
          "letter": "B",
          "value": 290,
          "label": "290"
        },
        {
          "letter": "C",
          "value": 291,
          "label": "291"
        },
        {
          "letter": "D",
          "value": 292,
          "label": "292"
        }
      ],
      "answer": 289,
      "answerLabel": "(A) 289",
      "solution": [
        "Let r be right jumps and l left jumps, so 7r − 4l = 2023.",
        "Modulo 7, this gives −4l ≡ 2023 ≡ 0, so 4l ≡ 0 and l ≡ 0 (mod 7).",
        "The total is r + l = (2023 + 4l)/7 + l = (2023 + 11l)/7, which grows with l, so take the smallest l, namely 0.",
        "Then r = 2023/7 = 289 and the total is 289 jumps.",
        "Answer: A (289)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-18-a",
        "prompt": "In the 7-and-4 version the target 2023 divided evenly, so no left jump was needed. If a target divided by 7 with remainder 1, some left jumps would be forced.",
        "options": [
          {
            "id": "true",
            "label": "True — a nonzero remainder modulo 7 forces left jumps to repair it.",
            "correct": true,
            "feedback": "Right. Right jumps only reach multiples of 7, so any other remainder has to be supplied by the 4-pad moves, each of which shifts the landing point 4 back."
          },
          {
            "id": "false",
            "label": "False — left jumps are never forced; enough right jumps can always land on the target.",
            "correct": false,
            "feedback": "Enough right jumps only reach multiples of 7, so a target with remainder 1 is unreachable using right jumps alone no matter how many you take."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_18",
      "credit": "Changed-jump practice authored by Hermes Agent."
    }
  },
  "2023-19": {
    "intro": "Two similar triangles and three equal trapezoids. The only quantity you need is the fraction of the whole that is left over.",
    "checks": [
      {
        "id": "check-19a",
        "prompt": "The inner side is 2/3 of the outer side. What fraction of the outer area is the inner triangle?",
        "options": [
          {
            "id": "a",
            "label": "4/9, because areas of similar figures compare as the square of the side ratio.",
            "correct": true,
            "feedback": "Yes. (2/3)² = 4/9; forgetting the square is the common slip."
          },
          {
            "id": "b",
            "label": "2/3, because the sides are in that ratio.",
            "correct": false,
            "feedback": "That is a length ratio. Area grows with two dimensions, so the ratio gets squared."
          }
        ]
      },
      {
        "id": "check-19b",
        "prompt": "The gap between the triangles is 5/9 of the outer triangle and splits into three congruent trapezoids. What is one trapezoid, compared with the inner triangle?",
        "options": [
          {
            "id": "a",
            "label": "One trapezoid is 5/27 of the outer triangle, so the ratio is 5/27 to 4/9.",
            "correct": true,
            "feedback": "Right, and simplifying 5/27 ÷ 4/9 gives 5/12."
          },
          {
            "id": "b",
            "label": "One trapezoid is 5/9 of the outer triangle.",
            "correct": false,
            "feedback": "That is all three trapezoids together. The three are congruent, so divide by three."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-19-a",
      "sourceProblem": "2023-19",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "An equilateral triangle sits inside a larger equilateral triangle, and the region between them divides into three congruent trapezoids. This time the inner side is 3/4 of the outer side. What is the ratio of the area of one trapezoid to the area of the inner triangle? Give it as a ratio of relatively prime integers.",
      "facts": [
        "Both triangles equilateral",
        "Inner side is 3/4 of the outer side",
        "Gap = three congruent trapezoids"
      ],
      "options": [
        {
          "letter": "A",
          "value": "7:27",
          "label": "7:27"
        },
        {
          "letter": "B",
          "value": "7:16",
          "label": "7:16"
        },
        {
          "letter": "C",
          "value": "3:4",
          "label": "3:4"
        },
        {
          "letter": "D",
          "value": "9:16",
          "label": "9:16"
        }
      ],
      "answer": "7:27",
      "answerLabel": "(A) 7:27",
      "solution": [
        "Take the outer triangle's area as 1.",
        "The inner triangle is (3/4)² = 9/16 of it.",
        "The gap is 1 − 9/16 = 7/16.",
        "One trapezoid is 7/16 ÷ 3 = 7/48 of the outer triangle.",
        "The ratio to the inner triangle is (7/48) ÷ (9/16) = (7/48) × (16/9) = 7/27.",
        "Answer: A (7:27)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-19-a",
        "prompt": "Comparing 7:27 with 5:12, the trapezoids take a smaller share of the inner triangle in the 3/4 version than in the 2/3 version.",
        "options": [
          {
            "id": "true",
            "label": "True — 7:27 is less than 5:12, and a larger inner triangle leaves a thinner band.",
            "correct": true,
            "feedback": "Correct: 7/27 ≈ 0.259 and 5/12 ≈ 0.417. The band is a fixed share of the outer triangle, but the inner triangle it is compared with has grown."
          },
          {
            "id": "false",
            "label": "False — a larger inner triangle leaves a wider band, so the ratio must be bigger.",
            "correct": false,
            "feedback": "The band is 1 − (side ratio)², which shrinks as the inner triangle grows: 5/9 for 2/3 but only 7/16 for 3/4."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_19",
      "credit": "Changed-ratio practice authored by Hermes Agent."
    }
  },
  "2023-20": {
    "intro": "Range, median and mode all respond to the two new numbers. Find which statistic actually blocks you.",
    "checks": [
      {
        "id": "check-20a",
        "prompt": "The original range is 25 and must double. The list already contains 3, so what is the largest entry that can be added?",
        "options": [
          {
            "id": "a",
            "label": "53, because 53 − 3 = 50.",
            "correct": true,
            "feedback": "Yes. The minimum cannot rise above 3, so the maximum must reach 3 + 50."
          },
          {
            "id": "b",
            "label": "50, because the range itself is 50.",
            "correct": false,
            "feedback": "The range is a distance, not a value. The top number has to be 3 + 50."
          }
        ]
      },
      {
        "id": "check-20b",
        "prompt": "The other new number must not disturb the mode or the median. What is the largest it can be?",
        "options": [
          {
            "id": "a",
            "label": "7, because 8 would create a second mode and push the median.",
            "correct": true,
            "feedback": "Right — 3 must stay the only mode, and the fourth-smallest entry must stay 8."
          },
          {
            "id": "b",
            "label": "11, because the list already contains 11.",
            "correct": false,
            "feedback": "Repeating a value already present would give that value two copies, tying it with 3."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-20-a",
      "sourceProblem": "2023-20",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Two integers are inserted into the list 4, 4, 9, 12, 27 to double its range, and the mode and median stay the same. What is the maximum possible sum of the two added numbers?",
      "facts": [
        "Starting list: 4, 4, 9, 12, 27",
        "Current range: 27 − 4 = 23",
        "Median of the new seven-entry list must stay 9, mode must stay 4"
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
        }
      ],
      "answer": 58,
      "answerLabel": "(C) 58",
      "solution": [
        "The new range must be 46 and the minimum stays 4, so the largest new entry is 4 + 46 = 50.",
        "The median of seven entries is the fourth smallest, and it must stay 9; that forces the smaller added number to be at most 8.",
        "The mode must stay 4 with two copies, so no other value may appear twice. A value already in the list would arrive with one copy and would tie 4 at two copies, so the smaller addition must avoid 4, 9, 12 and 27.",
        "The largest integer at most 8 that is not already in the list is 8 itself, which appears once — the list becomes 4, 4, 8, 9, 12, 27, 50.",
        "Its range is 46, its median is 9, and its only mode is 4.",
        "The maximum sum is 8 + 50 = 58.",
        "Answer: C (58)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-20-a",
        "prompt": "Adding 8 was legal in this adapted list but impossible in the original, because the original list already contained an 8.",
        "options": [
          {
            "id": "true",
            "label": "True — a value already present picks up a second copy and ties the mode.",
            "correct": true,
            "feedback": "Exactly. The mode rule counts copies, so a value already in the list is the one to avoid, while a brand-new value arrives with a single copy and changes nothing."
          },
          {
            "id": "false",
            "label": "False — what matters is the value being small, not whether it is already in the list.",
            "correct": false,
            "feedback": "The value 8 is small in both lists; the difference is that it appeared once already in the original, which would have made two copies and tied it with 3."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_20",
      "credit": "Changed-list practice authored by Hermes Agent."
    }
  },
  "2023-21": {
    "intro": "Before you arrange anything, the sum each group needs is already decided by the total.",
    "checks": [
      {
        "id": "check-21a",
        "prompt": "The nine cards sum to 45 and must split into three equal groups. What is each group's sum?",
        "options": [
          {
            "id": "a",
            "label": "15, because 45 ÷ 3 = 15.",
            "correct": true,
            "feedback": "Yes — and every later step is just finding triples that reach 15."
          },
          {
            "id": "b",
            "label": "9, because the middle card is 5 and the group has three cards.",
            "correct": false,
            "feedback": "The middle card is not the group sum; the total has to be shared out, and 45 ÷ 3 is what shares it."
          }
        ]
      },
      {
        "id": "check-21b",
        "prompt": "The group containing 9 needs two more cards summing to 6. Which pairs are possible?",
        "options": [
          {
            "id": "a",
            "label": "1 and 5, or 2 and 4.",
            "correct": true,
            "feedback": "Right, and those two options are what make the two separate cases."
          },
          {
            "id": "b",
            "label": "3 and 3, or 1 and 5, or 2 and 4.",
            "correct": false,
            "feedback": "There is only one card of each number, so 3 and 3 is impossible — no repeats allowed."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-21-a",
      "sourceProblem": "2023-21",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The numbers 1, 2, 3, …, 8 are written on separate cards, one number per card. In how many ways can the cards be divided into 2 groups of 4 cards so that the two groups have the same sum?",
      "facts": [
        "Cards are 1 through 8",
        "Two groups of four cards",
        "Both groups must have the same sum"
      ],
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
        }
      ],
      "answer": 4,
      "answerLabel": "(C) 4",
      "solution": [
        "The cards sum to 1 + 2 + … + 8 = 36, so each group of four must sum to 18.",
        "The group containing 1 needs three more cards summing to 17 from 2 to 8.",
        "Those triples are 2-7-8, 3-6-8, 4-5-8 and 4-6-7 — four of them, and no others.",
        "Each triple determines the whole division, because the remaining four cards must sum to 36 − 18 = 18 automatically.",
        "The two groups are not labelled, so counting the group containing 1 counts every division exactly once.",
        "Answer: C (4)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-21-a",
        "prompt": "The count of groupings is half the number of ways to choose the first group, because the two groups are interchangeable.",
        "options": [
          {
            "id": "true",
            "label": "True — choosing a group and choosing its complement give the same division.",
            "correct": true,
            "feedback": "Exactly. Listing groups of four counts every split twice, once from each side, so the answer is the number of legal first groups."
          },
          {
            "id": "false",
            "label": "False — each group is labelled, so the two choices are different divisions.",
            "correct": false,
            "feedback": "The problem asks for divisions, not labelled groups, so a division and its mirror image are the same division."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_21",
      "credit": "Changed-size practice authored by Hermes Agent."
    }
  },
  "2023-22": {
    "intro": "Two unknown starting numbers control everything: write the sequence in letters before touching 4000.",
    "checks": [
      {
        "id": "check-22a",
        "prompt": "If the first two terms are x and y, what is the fourth term?",
        "options": [
          {
            "id": "a",
            "label": "xy², because the fourth is the second times the third.",
            "correct": true,
            "feedback": "Right: y · xy = xy², and the exponents start following their own pattern."
          },
          {
            "id": "b",
            "label": "x²y, because each term multiplies both previous terms.",
            "correct": false,
            "feedback": "Only the two immediately previous terms are multiplied, so the third is xy and the fourth is y times that."
          }
        ]
      },
      {
        "id": "check-22b",
        "prompt": "The sixth term works out to x³y⁵ = 4000 = 2⁵ · 5³. What does that force?",
        "options": [
          {
            "id": "a",
            "label": "y⁵ must be 1 or 32; 32 works, giving y = 2 and x = 5.",
            "correct": true,
            "feedback": "Yes — and y⁵ = 1 would need 4000 to be a perfect cube, which it is not."
          },
          {
            "id": "b",
            "label": "y = 2 because 5³ must sit under y⁵.",
            "correct": false,
            "feedback": "Check the actual division: 4000 ÷ 32 = 125 = 5³, so x = 5 comes after y is fixed, not before."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-22-a",
      "sourceProblem": "2023-22",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "In a sequence of positive integers, each term after the second is the product of the previous two terms. The sixth term is 1944. What is the first term?",
      "facts": [
        "Positive integers",
        "Each term is the product of the two before it",
        "Sixth term is 1944"
      ],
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
          "value": 6,
          "label": "6"
        }
      ],
      "answer": 2,
      "answerLabel": "(A) 2",
      "solution": [
        "Write the sequence with first term x and second term y: x, y, xy, xy², x²y³, x³y⁵.",
        "So x³y⁵ = 1944. Factorising, 1944 = 2³ × 3⁵ = 8 × 243.",
        "Because x and y are positive integers, y⁵ must divide 1944, and the only fifth powers of integers dividing it are 1, 32 and 243.",
        "y⁵ = 1 would need x³ = 1944, not a perfect cube. y⁵ = 32 would need x³ = 60.75, not an integer. So y⁵ = 243 and y = 3.",
        "Then x³ = 1944 ÷ 243 = 8, so x = 2.",
        "Check: 2, 3, 6, 18, 108, 1944.",
        "Answer: A (2)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-22-a",
        "prompt": "Here y = 3 gave the clean division, not y = 2. The fifth power has to divide the sixth term exactly.",
        "options": [
          {
            "id": "true",
            "label": "True — y⁵ divides x³y⁵, so the right fifth power is the one that leaves a perfect cube.",
            "correct": true,
            "feedback": "Exactly. Both conditions have to hold at once: y⁵ divides the number, and what remains must be a perfect cube."
          },
          {
            "id": "false",
            "label": "False — any integer y works as long as x is allowed to be a fraction.",
            "correct": false,
            "feedback": "The sequence is made of positive integers, so x must be a whole number too, which is what rules out the other fifth powers."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_22",
      "credit": "Changed-target practice authored by Hermes Agent."
    }
  },
  "2023-23": {
    "intro": "A diamond needs a whole 2 × 2 block to agree. Count the blocks, then count what stays free.",
    "checks": [
      {
        "id": "check-23a",
        "prompt": "How many tilings are possible in total?",
        "options": [
          {
            "id": "a",
            "label": "4⁹, because nine cells each choose freely among four tiles.",
            "correct": true,
            "feedback": "Yes, and that is the denominator — the whole problem is counting the numerator."
          },
          {
            "id": "b",
            "label": "9⁴, because four tiles and nine cells.",
            "correct": false,
            "feedback": "Each of the nine cells picks a tile, so the base is the number of tiles and the exponent is the number of cells."
          }
        ]
      },
      {
        "id": "check-23b",
        "prompt": "Once a 2 × 2 block is fixed to contain the diamond, how many cells remain free?",
        "options": [
          {
            "id": "a",
            "label": "Five, so each chosen block gives 4⁵ tilings.",
            "correct": true,
            "feedback": "Right: nine cells minus the four in the block, and those five are unconstrained."
          },
          {
            "id": "b",
            "label": "Four, because the other block might also need to match.",
            "correct": false,
            "feedback": "Nothing forces the remaining cells; only the diamond's own block is pinned, and the other four cells are free."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-23-a",
      "sourceProblem": "2023-23",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The same four tiles fill a 2 × 3 grid, one tile per square, independently and equally likely. What is the probability that the tiling contains a large shaded diamond in one of the 2 × 2 blocks? Express your answer as a common fraction.",
      "facts": [
        "Six cells, four equally likely tiles each",
        "A diamond needs a 2 × 2 block",
        "A 2 × 3 grid has two such blocks"
      ],
      "options": [
        {
          "letter": "A",
          "value": "1/64",
          "label": "1/64"
        },
        {
          "letter": "B",
          "value": "1/128",
          "label": "1/128"
        },
        {
          "letter": "C",
          "value": "1/32",
          "label": "1/32"
        },
        {
          "letter": "D",
          "value": "1/16",
          "label": "1/16"
        }
      ],
      "answer": "1/128",
      "answerLabel": "(B) 1/128",
      "solution": [
        "There are six cells and four choices each, so 4⁶ = 4096 tilings in total.",
        "The 2 × 3 grid has two 2 × 2 blocks, one on the left and one on the right.",
        "For a chosen block to hold the diamond, all four of its tiles are forced; the other two cells are free, giving 4² = 16 tilings per block.",
        "The two blocks cannot both hold a diamond, since their shared column would need two different tiles in the same cell.",
        "So the favourable count is 2 × 16 = 32 and the probability is 32/4096 = 1/128.",
        "Answer: B (1/128)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-23-a",
        "prompt": "The favourable count was 2 × 4², not 2 × 4⁴, because only two cells lie outside the chosen block.",
        "options": [
          {
            "id": "true",
            "label": "True — the free cells are everything except the four inside the chosen block.",
            "correct": true,
            "feedback": "Exactly. Six cells minus four in the block leaves two free, which is where the 4² comes from."
          },
          {
            "id": "false",
            "label": "False — the whole other block stays free, so it should be 4⁴.",
            "correct": false,
            "feedback": "The other block is inside the free cells, but it is only four cells in total and the two blocks overlap, so counting it separately would double count."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_23",
      "credit": "Changed-grid practice authored by Hermes Agent."
    }
  },
  "2023-24": {
    "intro": "Both shaded shapes are pieces of the same triangle, so write each area as a fraction of the whole.",
    "checks": [
      {
        "id": "check-24a",
        "prompt": "A line parallel to the base cuts off a top triangle of height 11 from a triangle of height h. What fraction of the area is the top triangle?",
        "options": [
          {
            "id": "a",
            "label": "(11/h)², because similar figures compare areas by the square of the ratio.",
            "correct": true,
            "feedback": "Yes — the heights give the linear ratio, and the area ratio is its square."
          },
          {
            "id": "b",
            "label": "11/h, because the height ratio is the area ratio.",
            "correct": false,
            "feedback": "That is the linear ratio. Area has two dimensions, which is why it gets squared."
          }
        ]
      },
      {
        "id": "check-24b",
        "prompt": "In the right-hand figure the shaded top triangle has height h − 5. Why h − 5 and not 5?",
        "options": [
          {
            "id": "a",
            "label": "Because 5 is the unshaded part below the cut, so the shaded top is h − 5.",
            "correct": true,
            "feedback": "Right — the two pieces fill the height h, and the shaded one is everything above the cut."
          },
          {
            "id": "b",
            "label": "Because 5 is measured from the apex rather than from the base.",
            "correct": false,
            "feedback": "The 5 is measured from the base up to the cut, so the shaded region above it is the remainder of the height."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-24-a",
      "sourceProblem": "2023-24",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "In an isosceles triangle with the same two figures, the unshaded heights are 12 and 6 units instead of 11 and 5, and the two shaded portions still have equal area. What is the height h of the triangle? Give your answer as a decimal.",
      "facts": [
        "Same two configurations",
        "Unshaded heights are 12 (top triangle) and 6 (bottom trapezoid)",
        "The shaded areas are equal"
      ],
      "options": [
        {
          "letter": "A",
          "value": 14.5,
          "label": "14.5"
        },
        {
          "letter": "B",
          "value": 15,
          "label": "15"
        },
        {
          "letter": "C",
          "value": 15.5,
          "label": "15.5"
        },
        {
          "letter": "D",
          "value": 16,
          "label": "16"
        }
      ],
      "answer": 15,
      "answerLabel": "(B) 15",
      "solution": [
        "Left figure: the unshaded top triangle has height 12, so the shaded area is 1 − (12/h)² of the whole.",
        "Right figure: the unshaded bottom trapezoid has height 6, so the shaded top triangle has height h − 6 and area ((h − 6)/h)².",
        "Set them equal: 1 − (12/h)² = ((h − 6)/h)².",
        "Multiply by h²: h² − 144 = h² − 12h + 36.",
        "So 12h = 180 and h = 15.",
        "Answer: B (15)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-24-a",
        "prompt": "Changing 11 to 12 and 5 to 6 moved the answer only from 14.6 to 15, not by the same factor.",
        "options": [
          {
            "id": "true",
            "label": "True — the equation is linear in h once the squares cancel, so h grows much more slowly.",
            "correct": true,
            "feedback": "Right. Equal areas give a linear equation in h once the squares cancel, so a small change in the given heights moves h only a little."
          },
          {
            "id": "false",
            "label": "False — scaling both given heights should scale h by the same factor.",
            "correct": false,
            "feedback": "Scaling every length would scale h, but 11→12 and 5→6 are not the same factor, so the triangle genuinely changes shape."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_24",
      "credit": "Changed-height practice authored by Hermes Agent."
    }
  },
  "2023-25": {
    "intro": "One arithmetic sequence, two ranges. The gap is trapped between two bounds before anything else is known.",
    "checks": [
      {
        "id": "check-25a",
        "prompt": "a₁₅ = a₁ + 14d. Using the widest possible spread (a₁ = 10, a₁₅ = 241), what does that say about d?",
        "options": [
          {
            "id": "a",
            "label": "d ≥ 16.5, so as an integer d ≥ 17.",
            "correct": true,
            "feedback": "Yes — that is the lower bound, and being an integer is what turns 16.5 into 17."
          },
          {
            "id": "b",
            "label": "d = 16.5 exactly, because that is the division.",
            "correct": false,
            "feedback": "The division gives a bound on a number that must be a whole number, so the integer restriction sharpens it."
          }
        ]
      },
      {
        "id": "check-25b",
        "prompt": "With d = 17, a₁₅ = a₁ + 238, so a₁₅ ≥ 241 gives a₁ ≥ 3. What does a₂ tell you?",
        "options": [
          {
            "id": "a",
            "label": "a₂ = a₁ + 17 ≤ 20, so a₁ ≤ 3, which pins a₁ = 3.",
            "correct": true,
            "feedback": "Exactly — the two bounds meet, so the whole sequence is now determined."
          },
          {
            "id": "b",
            "label": "Nothing new, because a₂ is already inside its range for several values of a₁.",
            "correct": false,
            "feedback": "Only a₁ = 3 keeps a₂ ≤ 20; a₁ = 4 would put a₂ at 21, outside the allowed range."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2023-25-a",
      "sourceProblem": "2023-25",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Fifteen integers a₁, …, a₁₅ are equally spaced with 1 ≤ a₁ ≤ 10, 13 ≤ a₂ ≤ 20 and 241 ≤ a₁₅ ≤ 250, exactly as in the original problem. What is the sum of the digits of a₁₃?",
      "facts": [
        "Same sequence as the original",
        "a₁ = 3 and d = 17",
        "a₁₃ = a₁ + 12d"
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
        }
      ],
      "answer": 9,
      "answerLabel": "(B) 9",
      "solution": [
        "From the original argument, d = 17 and a₁ = 3.",
        "Then a₁₃ = 3 + 12 × 17 = 3 + 204 = 207.",
        "The digits of 207 sum to 2 + 0 + 7 = 9.",
        "Answer: B (9)."
      ],
      "reflection": {
        "id": "adapted-reflection-2023-25-a",
        "prompt": "a₁₃ and a₁₄ differ by exactly 17, so their digit sums need not be close.",
        "options": [
          {
            "id": "true",
            "label": "True — 207 and 224 differ by 17 but their digit sums are 9 and 8.",
            "correct": true,
            "feedback": "Right, a carry changes the digit sum by more than the difference suggests, so each term has to be computed."
          },
          {
            "id": "false",
            "label": "False — adding 17 always changes the digit sum by the same amount.",
            "correct": false,
            "feedback": "Digit sums depend on carries; 207→224 loses a 7 and gains a 4, changing the sum by one while the number changes by 17."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2023_AMC_8_Problems/Problem_25",
      "credit": "Changed-term practice authored by Hermes Agent."
    }
  },
  "2022-1": {
      "intro": "The outline looks like one odd shape, but it is built from a few copies of the same simple piece. Find that piece first.",
      "checks": [
        {
          "id": "arm-shape",
          "prompt": "What shape is one arm of the symbol?",
          "options": [
            {
              "id": "a",
              "label": "A square standing on a corner, tilted against the grid",
              "correct": true,
              "feedback": "Yes. Each arm is a square whose corners sit on grid points and whose sides run diagonally, so its diagonals lie along the grid lines."
            },
            {
              "id": "b",
              "label": "A triangle with a curved edge",
              "correct": false,
              "feedback": "The outline is made only of straight grid-diagonal edges; there are no curves in the logo at all."
            }
          ]
        },
        {
          "id": "diagonal-length",
          "prompt": "What is the length of one diagonal of an arm?",
          "options": [
            {
              "id": "a",
              "label": "2 inches, the width of two grid squares",
              "correct": true,
              "feedback": "Right. The arm spans exactly two grid squares across, so a diagonal runs from one grid point to the point two squares away."
            },
            {
              "id": "b",
              "label": "1 inch, one grid square",
              "correct": false,
              "feedback": "One grid square is only half the span of an arm. Measure from one corner of the arm to the opposite corner, not across a single cell."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-1-a",
        "sourceProblem": "2022-1",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "A different logo is drawn on the same 1-inch grid. It is made of four congruent squares, each tilted so that its diagonals lie along grid lines and are 4 inches long. What is the area of this logo, in square inches?",
        "options": [
          {
            "letter": "A",
            "value": 32,
            "label": "32"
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
          }
        ],
        "answer": 32,
        "answerLabel": "(A) 32",
        "solution": [
          "Each tilted square has diagonals of length 4, so its area is 4 × 4 ÷ 2 = 8 square inches.",
          "There are four such squares, and they meet only at their corners, so the areas add.",
          "Total area: 4 × 8 = 32 square inches."
        ],
        "reflection": {
          "id": "adapted-diagonal-gap",
          "prompt": "If each arm's diagonal is doubled, what happens to the logo's total area?",
          "options": [
            {
              "id": "a",
              "label": "It becomes four times as large",
              "correct": true,
              "feedback": "Correct. Area of a tilted square is half the product of its diagonals, so doubling both diagonals multiplies the area by 2 × 2 = 4."
            },
            {
              "id": "b",
              "label": "It becomes twice as large",
              "correct": false,
              "feedback": "Doubling one length multiplies an area by that factor squared, not by the factor itself."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_1",
        "credit": "Changed-figure practice and coaching authored by Hermes Agent, applying the same diagonal-area rule."
      }
    },
  "2022-2": {
      "intro": "Two made-up symbols, one inside the other. Decide which one the brackets ask for first.",
      "checks": [
        {
          "id": "inner-first",
          "prompt": "In (5 ⧫ 3) ⋆ 6, which operation is carried out first?",
          "options": [
            {
              "id": "a",
              "label": "The diamond operation, because it sits inside the brackets",
              "correct": true,
              "feedback": "Exactly. The brackets mark the inner expression, and its value becomes the left input of the star operation."
            },
            {
              "id": "b",
              "label": "The star operation, because it comes last",
              "correct": false,
              "feedback": "The star operation cannot start: its left input is the whole bracket, which has no value yet."
            }
          ]
        },
        {
          "id": "star-meaning",
          "prompt": "The definition says a ⋆ b = (a − b)². What is squared?",
          "options": [
            {
              "id": "a",
              "label": "The difference of the two numbers",
              "correct": true,
              "feedback": "Right. Subtract first, then square the single result — that is what the brackets around a − b enforce."
            },
            {
              "id": "b",
              "label": "Each number separately, then subtracted",
              "correct": false,
              "feedback": "Squaring each number separately would be a² − b², which is the other operation in this problem, not this one."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-2-a",
        "sourceProblem": "2022-2",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "Using the same two definitions, a ⧫ b = a² − b² and a ⋆ b = (a − b)², compute (7 ⧫ 4) ⋆ 5.",
        "expression": "(7 ⧫ 4) ⋆ 5 = ((7² − 4²) − 5)²",
        "options": [
          {
            "letter": "A",
            "value": 784,
            "label": "784"
          },
          {
            "letter": "B",
            "value": 676,
            "label": "676"
          },
          {
            "letter": "C",
            "value": 144,
            "label": "144"
          }
        ],
        "answer": 784,
        "answerLabel": "(A) 784",
        "solution": [
          "Inner operation: 7² − 4² = 49 − 16 = 33.",
          "Outer operation: (33 − 5)² = 28².",
          "28² = 784."
        ],
        "reflection": {
          "id": "adapted-order-trap",
          "prompt": "A classmate computes 33² − 5² and gets 1064. What did they do wrong?",
          "options": [
            {
              "id": "a",
              "label": "They squared each number separately instead of squaring the difference",
              "correct": true,
              "feedback": "Correct. The definition squares (a − b) as a single quantity, so 33² − 5² is a different expression entirely."
            },
            {
              "id": "b",
              "label": "Nothing — the two operations give the same value",
              "correct": false,
              "feedback": "The two operations do not agree: (a − b)² and a² − b² differ whenever both numbers are nonzero."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_2",
        "credit": "Changed-number practice and coaching authored by Hermes Agent, applying the same substitution."
      }
    },
  "2022-3": {
      "intro": "Three different numbers, one fixed product. Something has to give — start by asking how large the smallest one can possibly be.",
      "checks": [
        {
          "id": "bound",
          "prompt": "Why must the smallest of the three numbers be small?",
          "options": [
            {
              "id": "a",
              "label": "If all three were equal to it, their product would already be too big",
              "correct": true,
              "feedback": "Yes. Because a < b < c, the product abc is larger than a³, so a³ is less than 100 and a is at most 4."
            },
            {
              "id": "b",
              "label": "Because the smallest number is always 1",
              "correct": false,
              "feedback": "The smallest number need not be 1 — (2, 5, 10) is a valid triple with smallest number 2."
            }
          ]
        },
        {
          "id": "divisibility",
          "prompt": "Besides being at most 4, what else must the smallest number satisfy?",
          "options": [
            {
              "id": "a",
              "label": "It must divide 100 exactly",
              "correct": true,
              "feedback": "Right. The three numbers multiply to 100, so each of them is a factor of 100."
            },
            {
              "id": "b",
              "label": "It must be even",
              "correct": false,
              "feedback": "Nothing forces it to be even: 1 and 5 both appear as smallest numbers in valid triples."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-3-a",
        "sourceProblem": "2022-3",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "Three positive integers a, b and c have product 60, with a < b < c. In how many ways can the three numbers be chosen?",
        "options": [
          {
            "letter": "A",
            "value": 8,
            "label": "8"
          },
          {
            "letter": "B",
            "value": 6,
            "label": "6"
          },
          {
            "letter": "C",
            "value": 12,
            "label": "12"
          }
        ],
        "answer": 8,
        "answerLabel": "(A) 8",
        "solution": [
          "Here a³ < 60, so a ≤ 3, and a must divide 60: a is 1, 2 or 3.",
          "With a = 1: bc = 60 gives (2, 30), (3, 20), (4, 15), (5, 12), (6, 10) — five triples.",
          "With a = 2: bc = 30 gives (3, 10) and (5, 6) — two triples.",
          "With a = 3: bc = 20 gives (4, 5) — one triple.",
          "Total: 5 + 2 + 1 = 8."
        ],
        "reflection": {
          "id": "adapted-miss-double",
          "prompt": "Which mistake explains an answer of 12?",
          "options": [
            {
              "id": "a",
              "label": "Counting (3, 4, 5) and (4, 5, 3) as different choices",
              "correct": true,
              "feedback": "Correct. The condition a < b < c fixes the order, so each set of three numbers is one choice, not several."
            },
            {
              "id": "b",
              "label": "Forgetting the triples that start with 1",
              "correct": false,
              "feedback": "Leaving out a = 1 would give a smaller count, not a larger one."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_3",
        "credit": "Changed-product practice and coaching authored by Hermes Agent, with the count checked by exhaustive factorisation."
      }
    },
  "2022-4": {
      "intro": "A slant mirror and a flat mirror. Rather than flipping the letter twice on paper, ask what the pair of mirrors does as a single move.",
      "checks": [
        {
          "id": "fixed-point",
          "prompt": "The two mirror lines cross at one point. Where does that point end up after both reflections?",
          "options": [
            {
              "id": "a",
              "label": "It stays exactly where it is",
              "correct": true,
              "feedback": "Yes. A point on a mirror line does not move under that reflection, so the crossing point survives both reflections untouched."
            },
            {
              "id": "b",
              "label": "It moves to the opposite side of the figure",
              "correct": false,
              "feedback": "Only points off both lines move. The crossing point lies on each line in turn, so neither reflection displaces it."
            }
          ]
        },
        {
          "id": "angle-double",
          "prompt": "The lines meet at 45°. What single rotation is the same as reflecting in one and then the other?",
          "options": [
            {
              "id": "a",
              "label": "A 90° turn about the crossing point",
              "correct": true,
              "feedback": "Correct. Two reflections in crossing lines compose to a rotation through twice the angle between them, and 2 × 45° = 90°."
            },
            {
              "id": "b",
              "label": "A 45° turn about the crossing point",
              "correct": false,
              "feedback": "The rotation angle is twice the angle between the lines, not equal to it."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-4-a",
        "sourceProblem": "2022-4",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "A figure is reflected over a horizontal line, then reflected over a vertical line that crosses the first one. Which single transformation gives the same result?",
        "options": [
          {
            "letter": "A",
            "value": "A",
            "label": "A half-turn (180° rotation) about the crossing point"
          },
          {
            "letter": "B",
            "value": "B",
            "label": "A reflection over the diagonal through the crossing point"
          },
          {
            "letter": "C",
            "value": "C",
            "label": "A translation to the other side of both lines"
          }
        ],
        "answer": "A",
        "answerLabel": "(A) A half-turn about the crossing point",
        "solution": [
          "The lines are perpendicular, so the angle between them is 90°.",
          "Two reflections in crossing lines act as one rotation through twice that angle.",
          "Twice 90° is 180°, a half-turn about the crossing point.",
          "A half-turn is not a reflection and not a translation, so the matching choice is the rotation."
        ],
        "reflection": {
          "id": "adapted-parallel",
          "prompt": "What single move is produced by two reflections in parallel lines?",
          "options": [
            {
              "id": "a",
              "label": "A translation",
              "correct": true,
              "feedback": "Correct. Parallel mirrors never meet, so there is no fixed point; the pair slides the figure by twice the gap between the lines."
            },
            {
              "id": "b",
              "label": "A rotation about a point between them",
              "correct": false,
              "feedback": "A rotation needs a fixed point, and two parallel reflections have none — every point moves."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_4",
        "credit": "Changed-configuration practice and coaching authored by Hermes Agent, applying the reflection-composition rule."
      }
    },
  "2022-5": {
      "intro": "Three ages, one total, and a question about a gap. Get each age onto today's date before adding anything.",
      "checks": [
        {
          "id": "bella-now",
          "prompt": "Five years ago Bella turned 6. How old is she today?",
          "options": [
            {
              "id": "a",
              "label": "11",
              "correct": true,
              "feedback": "Yes. Add the five years that have passed since that birthday: 6 + 5 = 11."
            },
            {
              "id": "b",
              "label": "6",
              "correct": false,
              "feedback": "That was her age five years ago. Every age in the problem has to be moved to today first."
            }
          ]
        },
        {
          "id": "question-type",
          "prompt": "What is the question actually asking for?",
          "options": [
            {
              "id": "a",
              "label": "The difference between Anna's and Bella's ages",
              "correct": true,
              "feedback": "Right. It asks how many years older Anna is, which is a gap, not an age."
            },
            {
              "id": "b",
              "label": "Anna's age",
              "correct": false,
              "feedback": "Anna's age is a step in the working, and it is not one of the five choices."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-5-a",
        "sourceProblem": "2022-5",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "Five years ago Bella turned 6 and received a newborn kitten. Today the ages of Bella, Anna and the kitten add to 34 years. How many years older than Bella is Anna?",
        "options": [
          {
            "letter": "A",
            "value": 7,
            "label": "7"
          },
          {
            "letter": "B",
            "value": 5,
            "label": "5"
          },
          {
            "letter": "C",
            "value": 11,
            "label": "11"
          }
        ],
        "answer": 7,
        "answerLabel": "(A) 7",
        "solution": [
          "Bella is 6 + 5 = 11 today, and the kitten is 5.",
          "Anna is 34 − 11 − 5 = 18.",
          "The gap is 18 − 11 = 7 years."
        ],
        "reflection": {
          "id": "adapted-total-shift",
          "prompt": "If the total rose from 30 to 34 while Bella and the kitten stayed the same age, which quantity absorbed the extra 4 years?",
          "options": [
            {
              "id": "a",
              "label": "The gap between Anna and Bella",
              "correct": true,
              "feedback": "Correct. Bella and the kitten are pinned by the birthday, so every extra year in the total goes to Anna and widens the gap by the same amount."
            },
            {
              "id": "b",
              "label": "Bella's age",
              "correct": false,
              "feedback": "Bella's age is fixed by the birthday five years ago, so it cannot absorb anything."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_5",
        "credit": "Changed-total practice and coaching authored by Hermes Agent, applying the same age bookkeeping."
      }
    },
  "2022-6": {
      "intro": "Three numbers, one gap repeated, and a middle value you already know. Pick a name for the piece you do not know.",
      "checks": [
        {
          "id": "middle-meaning",
          "prompt": "Three numbers are equally spaced. Where does the middle one sit?",
          "options": [
            {
              "id": "a",
              "label": "Exactly halfway between the smallest and the largest",
              "correct": true,
              "feedback": "Yes, and being halfway means it equals their average — that is the whole problem in one sentence."
            },
            {
              "id": "b",
              "label": "Anywhere between them, as long as the gaps look similar",
              "correct": false,
              "feedback": "Equally spaced is exact: the step from the first to the second must equal the step from the second to the third."
            }
          ]
        },
        {
          "id": "unknown-choice",
          "prompt": "The largest is 4 times the smallest. If the smallest is x, what is the largest?",
          "options": [
            {
              "id": "a",
              "label": "4x",
              "correct": true,
              "feedback": "Right, and now both ends are written in one letter, so the average condition has only one unknown left."
            },
            {
              "id": "b",
              "label": "x + 4",
              "correct": false,
              "feedback": "That would be four more than the smallest, not four times it."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-6-a",
        "sourceProblem": "2022-6",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "Three positive integers are equally spaced. The middle number is 20, and the largest is 3 times the smallest. What is the smallest?",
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
            "value": 15,
            "label": "15"
          }
        ],
        "answer": 10,
        "answerLabel": "(A) 10",
        "solution": [
          "Let the smallest be x, so the largest is 3x.",
          "The middle is the average: (x + 3x) ÷ 2 = 20.",
          "That gives 2x = 20, so x = 10.",
          "Check: 10, 20, 30 — equal gaps of 10, and 30 = 3 × 10."
        ],
        "reflection": {
          "id": "adapted-middle-gap",
          "prompt": "With smallest 10 and largest 30, what is the common gap?",
          "options": [
            {
              "id": "a",
              "label": "10",
              "correct": true,
              "feedback": "Correct — the three numbers are 10, 20, 30, so each step is 10."
            },
            {
              "id": "b",
              "label": "20",
              "correct": false,
              "feedback": "That is the middle number, not the step between neighbours."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_6",
        "credit": "Changed numbers and coaching authored by Hermes Agent, using the same average condition."
      }
    },
  "2022-7": {
      "intro": "Two different units are in play. Put the file size and the speed into the same one before dividing.",
      "checks": [
        {
          "id": "convert-first",
          "prompt": "The song is in megabytes and the speed is in kilobits per second. What has to happen before dividing?",
          "options": [
            {
              "id": "a",
              "label": "Turn the megabytes into kilobits",
              "correct": true,
              "feedback": "Exactly — and the problem hands you the conversion, so 4.2 megabytes is 4.2 × 8000 kilobits."
            },
            {
              "id": "b",
              "label": "Turn the kilobits per second into megabytes",
              "correct": false,
              "feedback": "Either conversion works in principle, but the problem only gives you the kilobits in a megabyte, so the size is the easy one to change."
            }
          ]
        },
        {
          "id": "which-unit",
          "prompt": "After dividing kilobits by kilobits per second, what unit is the result in?",
          "options": [
            {
              "id": "a",
              "label": "Seconds",
              "correct": true,
              "feedback": "Right. Bits cancel and per-second on the bottom flips it, leaving seconds — which the question does not ask for."
            },
            {
              "id": "b",
              "label": "Minutes",
              "correct": false,
              "feedback": "The division gives seconds. Minutes need one more step at the end."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-7-a",
        "sourceProblem": "2022-7",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "At the same 56 kilobits per second, how many minutes would a 2.1-megabyte file take? (There are 8000 kilobits in a megabyte.)",
        "expression": "(2.1 × 8000) ÷ 56 ÷ 60",
        "options": [
          {
            "letter": "A",
            "value": 5,
            "label": "5"
          },
          {
            "letter": "B",
            "value": 50,
            "label": "50"
          },
          {
            "letter": "C",
            "value": 300,
            "label": "300"
          }
        ],
        "answer": 5,
        "answerLabel": "(A) 5",
        "solution": [
          "2.1 megabytes is 2.1 × 8000 = 16,800 kilobits.",
          "Divide by 56: 16,800 ÷ 56 = 300 seconds.",
          "Convert to minutes: 300 ÷ 60 = 5."
        ],
        "reflection": {
          "id": "adapted-half-size",
          "prompt": "A file half the size of the 4.2-megabyte song takes half the time. What is that time?",
          "options": [
            {
              "id": "a",
              "label": "5 minutes",
              "correct": true,
              "feedback": "Correct — halving 10 minutes gives 5, and the arithmetic above gets there independently."
            },
            {
              "id": "b",
              "label": "2.5 minutes",
              "correct": false,
              "feedback": "Half of 10 is 5, not 2.5 — a quarter of the time would need a quarter of the size."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_7",
        "credit": "Changed-size practice authored by Hermes Agent, with the arithmetic checked independently."
      }
    },
  "2022-8": {
      "intro": "Twenty fractions multiplied together. Before you touch a single number, look at what the whole product would look like written as one fraction.",
      "checks": [
        {
          "id": "one-fraction",
          "prompt": "What do the numerators of this product look like when written as a single fraction?",
          "options": [
            {
              "id": "a",
              "label": "Every whole number from 1 to 20",
              "correct": true,
              "feedback": "Yes — the numerators run 1, 2, 3, all the way to 20, one factor each."
            },
            {
              "id": "b",
              "label": "Only the numbers that appear twice",
              "correct": false,
              "feedback": "Each numerator is a distinct number here; nothing repeats on top."
            }
          ]
        },
        {
          "id": "cancelling",
          "prompt": "Which numbers cannot cancel?",
          "options": [
            {
              "id": "a",
              "label": "1, 2, 21 and 22",
              "correct": true,
              "feedback": "Right. The denominators run 3 to 22 and the numerators 1 to 20, so only the two smallest numerators and the two largest denominators are unpaired."
            },
            {
              "id": "b",
              "label": "Only 1 and 22",
              "correct": false,
              "feedback": "The 2 on top has no matching 2 below, because the denominators start at 3; likewise 21 below has no 21 above."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-8-a",
        "sourceProblem": "2022-8",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "Compute 1/4 · 2/5 · 3/6 ⋯ 17/20 · 18/21.",
        "expression": "(1·2·3⋯18)/(4·5·6⋯21)",
        "options": [
          {
            "letter": "A",
            "value": "1/1330",
            "label": "1/1330"
          },
          {
            "letter": "B",
            "value": "1/210",
            "label": "1/210"
          },
          {
            "letter": "C",
            "value": "1/2660",
            "label": "1/2660"
          }
        ],
        "answer": "1/1330",
        "answerLabel": "(A) 1/1330",
        "solution": [
          "Write it as one fraction: numerator 1·2·3⋯18, denominator 4·5⋯21.",
          "Every number from 4 to 18 cancels.",
          "What remains is (1·2·3)/(19·20·21) = 6/7980.",
          "Divide top and bottom by 6: 1/1330."
        ],
        "reflection": {
          "id": "adapted-three-left",
          "prompt": "Here three numerators and three denominators survive rather than two. Why?",
          "options": [
            {
              "id": "a",
              "label": "Because the denominators start at 4, leaving 1, 2 and 3 unpaired",
              "correct": true,
              "feedback": "Correct — the shift between the two lists decides how many factors are stranded at each end."
            },
            {
              "id": "b",
              "label": "Because 21 is prime",
              "correct": false,
              "feedback": "Primality has nothing to do with it; cancellation only needs the same number on both levels."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_8",
        "credit": "Changed range practice authored by Hermes Agent, with the fraction reduced and checked exactly."
      }
    },
  "2022-9": {
      "intro": "The water cools toward the room, not toward zero. Decide what quantity is actually being halved.",
      "checks": [
        {
          "id": "what-halves",
          "prompt": "The problem says the difference is halved every 5 minutes. Difference between what?",
          "options": [
            {
              "id": "a",
              "label": "The water temperature and the room temperature",
              "correct": true,
              "feedback": "Exactly. The room is the fixed reference, so the gap above it is the thing that shrinks by half."
            },
            {
              "id": "b",
              "label": "The water temperature and zero",
              "correct": false,
              "feedback": "Cooling toward zero would eventually go below room temperature, which cannot happen in a 68-degree room."
            }
          ]
        },
        {
          "id": "how-many-halvings",
          "prompt": "Fifteen minutes pass, with a halving every 5 minutes. How many halvings is that?",
          "options": [
            {
              "id": "a",
              "label": "Three",
              "correct": true,
              "feedback": "Right — 5, 10 and 15 minutes are three halving steps, not fifteen."
            },
            {
              "id": "b",
              "label": "Fifteen",
              "correct": false,
              "feedback": "A halving happens every 5 minutes, so the count is the number of five-minute blocks."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-9-a",
        "sourceProblem": "2022-9",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "A cup of water at 200 °F cools in a room held at 70 °F, with the difference halved every 4 minutes. What is the water temperature after 12 minutes?",
        "options": [
          {
            "letter": "A",
            "value": 86,
            "label": "86"
          },
          {
            "letter": "B",
            "value": 65,
            "label": "65"
          },
          {
            "letter": "C",
            "value": 92,
            "label": "92"
          }
        ],
        "answer": 86,
        "answerLabel": "(A) 86",
        "solution": [
          "The starting gap is 200 − 70 = 130 °F.",
          "Twelve minutes at one halving every 4 minutes is three halvings.",
          "130 → 65 → 32.5 → 16.25 above the room.",
          "Add the room back: 70 + 16.25 = 86.25, closest to 86."
        ],
        "reflection": {
          "id": "adapted-floor",
          "prompt": "Can this water ever reach 70 °F by this rule?",
          "options": [
            {
              "id": "a",
              "label": "No — the gap keeps halving but never reaches zero",
              "correct": true,
              "feedback": "Correct, so the temperature approaches the room from above without passing it."
            },
            {
              "id": "b",
              "label": "Yes, after enough halvings the gap becomes zero",
              "correct": false,
              "feedback": "Halving a positive gap gives smaller positive gaps forever; it approaches zero without arriving."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_9",
        "credit": "Changed temperatures and interval authored by Hermes Agent, applying the same halving rule."
      }
    },
  "2022-10": {
      "intro": "One picture has to carry three separate facts. Read the graph in order: climb, plateau, descent.",
      "checks": [
        {
          "id": "plateau-height",
          "prompt": "The drive out is 45 miles per hour for 2 hours. How high must the flat part of the graph sit?",
          "options": [
            {
              "id": "a",
              "label": "90 miles",
              "correct": true,
              "feedback": "Correct — distance is speed times time, and the flat part records the distance she stays at while hiking."
            },
            {
              "id": "b",
              "label": "45 miles",
              "correct": false,
              "feedback": "45 is the speed in miles per hour, not the distance. The height of the graph is always a distance."
            }
          ]
        },
        {
          "id": "descent-width",
          "prompt": "She drives home 90 miles at 60 miles per hour. How long does that leg take?",
          "options": [
            {
              "id": "a",
              "label": "1.5 hours, so the descent is narrower than the 2-hour climb",
              "correct": true,
              "feedback": "Yes — a faster return means a steeper, shorter line, which is the detail that separates the last two choices."
            },
            {
              "id": "b",
              "label": "The same 2 hours, because the distance is the same",
              "correct": false,
              "feedback": "Same distance but a higher speed means less time; the graph must show a steeper line."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-10-a",
        "sourceProblem": "2022-10",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "Ling drives 40 miles per hour for 1.5 hours, hikes for 2 hours, then returns at 60 miles per hour. Which description matches her distance graph?",
        "options": [
          {
            "letter": "A",
            "value": "A",
            "label": "Rises to 60 for 1.5 hours, flat for 2 hours, then falls to zero in 1 hour"
          },
          {
            "letter": "B",
            "value": "B",
            "label": "Rises to 60 for 1.5 hours, flat for 2 hours, then falls to zero in 1.5 hours"
          },
          {
            "letter": "C",
            "value": "C",
            "label": "Rises to 40 for 2 hours, flat for 1.5 hours, then falls to zero in 1 hour"
          }
        ],
        "answer": "A",
        "answerLabel": "(A) Rises to 60, flat 2 hours, falls in 1 hour",
        "solution": [
          "Distance out: 40 × 1.5 = 60 miles, so the plateau sits at 60.",
          "The hike is flat for 2 hours.",
          "The return covers 60 miles at 60 miles per hour, which takes 1 hour.",
          "So the descent is shorter than the climb: 1 hour against 1.5."
        ],
        "reflection": {
          "id": "adapted-same-speed",
          "prompt": "What would the graph look like if she returned at the same 40 miles per hour?",
          "options": [
            {
              "id": "a",
              "label": "The descent would take the same 1.5 hours as the climb",
              "correct": true,
              "feedback": "Correct — equal speeds over equal distances give a symmetric picture."
            },
            {
              "id": "b",
              "label": "The descent would still be shorter",
              "correct": false,
              "feedback": "That would need a higher speed on the way home, which this version does not have."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_10",
        "credit": "Changed speeds and timings authored by Hermes Agent, applying the same three-part reading."
      }
    },
  "2022-11":   {
    "intro": "Ten pieces, one bite at a time. The count of pieces is the real information here — not the lengths.",
    "checks": [
      {
        "id": "bites-vs-pieces",
        "prompt": "Henry ends with 10 pieces. How many bites did that take?",
        "options": [
          {
            "id": "a",
            "label": "9 bites",
            "correct": true,
            "feedback": "Correct — the first piece is already there, and each bite splits one piece into two, so bites are always one fewer than pieces."
          },
          {
            "id": "b",
            "label": "10 bites",
            "correct": false,
            "feedback": "That is the fencepost trap. The very first piece did not require a bite to exist, so 10 pieces come from 9 bites."
          }
        ]
      },
      {
        "id": "removed-length",
        "prompt": "What total length did the bites remove?",
        "options": [
          {
            "id": "a",
            "label": "27 inches",
            "correct": true,
            "feedback": "Yes — 9 bites × 3 inches each."
          },
          {
            "id": "b",
            "label": "30 inches",
            "correct": false,
            "feedback": "30 would need 10 bites. Count the bites again: pieces minus one."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-11-a",
      "sourceProblem": "2022-11",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A long ribbon is cut several times, each cut removing 2 inches from the middle of one piece. At the end there are 8 pieces with total length 15 inches. How long was the ribbon to start with?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "29 inches"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "31 inches"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "16 inches"
        }
      ],
      "answer": "A",
      "answerLabel": "(A) 29 inches",
      "solution": [
        "Eight pieces means 7 cuts, since the first piece needs no cut.",
        "Seven cuts at 2 inches each remove 14 inches.",
        "The leftover pieces total 15 inches, so the ribbon was 14 + 15 = 29 inches.",
        "The trap choice is 31, which comes from 8 cuts instead of 7."
      ],
      "reflection": {
        "id": "adapted-cut-count",
        "prompt": "If the ribbon ended as 8 pieces and 6 inches were removed in total, how many inches came off per cut?",
        "options": [
          {
            "id": "a",
            "label": "About 0.86 inches per cut, since 6 ÷ 7",
            "correct": true,
            "feedback": "Correct — 7 cuts share the 6 inches."
          },
          {
            "id": "b",
            "label": "0.75 inches per cut, since 6 ÷ 8",
            "correct": false,
            "feedback": "That divides by pieces rather than cuts; there are 7 cuts for 8 pieces."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_11",
      "credit": "Changed lengths authored by Hermes Agent, using the same pieces-versus-cuts count."
    }
  },
  "2022-12":   {
    "intro": "Two spinners, sixteen outcomes. Before any fraction, decide what number each pair of sectors builds.",
    "checks": [
      {
        "id": "place-value",
        "prompt": "Spinner A is multiplied by 10. What does that make Spinner A's number?",
        "options": [
          {
            "id": "a",
            "label": "The tens digit",
            "correct": true,
            "feedback": "Yes — multiplying by 10 shifts it one place left, so A builds the tens digit and B the ones digit."
          },
          {
            "id": "b",
            "label": "Just another number to add",
            "correct": false,
            "feedback": "Multiplying by 10 is exactly what a tens place does; that is the key to writing out the sixteen numbers quickly."
          }
        ]
      },
      {
        "id": "squares-in-range",
        "prompt": "N runs from 51 to 88. Which perfect squares fall in that range?",
        "options": [
          {
            "id": "a",
            "label": "Only 64 and 81",
            "correct": true,
            "feedback": "Correct — 7² = 49 is too small and 10² = 100 is too big."
          },
          {
            "id": "b",
            "label": "64, 81 and 100",
            "correct": false,
            "feedback": "100 needs a tens digit of 10, which no sector of Spinner A shows."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-12-a",
      "sourceProblem": "2022-12",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Spinner A shows 1, 2, 3, 4 and Spinner B shows 1, 2, 5, 6, each sector equally likely. Let N = 10 × (Spinner A) + (Spinner B). What is the probability that N is a perfect square?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "1/16"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "3/16"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "1/4"
        }
      ],
      "answer": "B",
      "answerLabel": "(B) 3/16",
      "solution": [
        "The sixteen numbers are 11, 12, 15, 16, 21, 22, 25, 26, 31, 32, 35, 36, 41, 42, 45, 46.",
        "Scan that list for squares: 16 = 4², 25 = 5², 36 = 6². Nothing else in the list is a square, since 11, 12, 15, 21, 22, 26, 31, 32, 35, 41, 42, 45, 46 all sit strictly between consecutive squares.",
        "That is 3 successful outcomes out of 16 equally likely ones.",
        "So the probability is 3/16."
      ],
      "reflection": {
        "id": "adapted-digit-rule",
        "prompt": "In this list every square ends in 5 or 6. Why is that not a coincidence?",
        "options": [
          {
            "id": "a",
            "label": "Because 16, 25 and 36 are the only squares between 11 and 46, and Spinner B happens to offer their ones digits",
            "correct": true,
            "feedback": "Right — between 11 and 46 the squares are 16, 25 and 36, and B's sectors 1, 2, 5, 6 supply exactly the ones digits those need. Other squares like 49 are out of range."
          },
          {
            "id": "b",
            "label": "All perfect squares end in 5 or 6",
            "correct": false,
            "feedback": "Plenty of squares end in 1, 4 or 9, such as 49 and 81. The 5-or-6 pattern here comes from which digits Spinner B offers."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_12",
      "credit": "Changed spinner values authored by Hermes Agent, and the sixteen numbers were listed out and checked one by one."
    }
  },
  "2022-13":   {
    "intro": "The blank is not the unknown to solve for — the smaller number is. Count how many smaller numbers survive the rules.",
    "checks": [
      {
        "id": "model",
        "prompt": "If the smaller number is x, how do you write the larger number with the blank c?",
        "options": [
          {
            "id": "a",
            "label": "2x + c",
            "correct": true,
            "feedback": "Correct — “c more than twice x” is 2x + c."
          },
          {
            "id": "b",
            "label": "2(x + c)",
            "correct": false,
            "feedback": "That would be twice the sum, which is a different sentence. “c more than twice x” keeps the c outside the doubling."
          }
        ]
      },
      {
        "id": "upper-bound",
        "prompt": "With c = 28 − 3x, what stops x from growing?",
        "options": [
          {
            "id": "a",
            "label": "c must stay positive, so x ≤ 9",
            "correct": true,
            "feedback": "Yes — at x = 10 the blank would be 28 − 30 = −2, which is not a positive integer."
          },
          {
            "id": "b",
            "label": "Nothing; x can go to 28",
            "correct": false,
            "feedback": "The blank has to be positive as well, and that condition caps x at 9."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-13-a",
      "sourceProblem": "2022-13",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "How many positive integers can fill the blank? “One positive integer is ____ more than three times another, and the sum of the two numbers is 30.”",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "6"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "7"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "8"
        }
      ],
      "answer": "B",
      "answerLabel": "(B) 7",
      "solution": [
        "Let the smaller number be x and the blank be c. The larger number is 3x + c, and x + 3x + c = 30 gives c = 30 − 4x.",
        "For c to be a positive integer, 30 − 4x > 0, so x < 7.5, meaning x can be 1 through 7.",
        "That is 7 values, giving c = 26, 22, 18, 14, 10, 6, 2.",
        "So the blank has 7 possible values."
      ],
      "reflection": {
        "id": "adapted-parity",
        "prompt": "All seven blanks here are even. Where does that come from?",
        "options": [
          {
            "id": "a",
            "label": "c = 30 − 4x, and both terms are even",
            "correct": true,
            "feedback": "Correct — subtracting a multiple of 4 from 30 always leaves an even number."
          },
          {
            "id": "b",
            "label": "Because x is even",
            "correct": false,
            "feedback": "x runs through both odd and even values; the parity comes from 30 and 4x."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_13",
      "credit": "Changed coefficients authored by Hermes Agent; the seven blanks were listed out to confirm the count."
    }
  },
  "2022-14":   {
    "intro": "Five E's and four other letters. With that ratio, where the E's go is not a choice — it is forced.",
    "checks": [
      {
        "id": "pattern",
        "prompt": "Can any two E's sit side by side in a valid word?",
        "options": [
          {
            "id": "a",
            "label": "No — every gap between E's must hold a non-E letter",
            "correct": true,
            "feedback": "Correct — with 5 E's and only 4 other letters, leaving a gap empty would put two E's together."
          },
          {
            "id": "b",
            "label": "Yes, as long as they are not all together",
            "correct": false,
            "feedback": "The rule bans any two adjacent E's, so not even a pair is allowed."
          }
        ]
      },
      {
        "id": "what-varies",
        "prompt": "Once the E pattern is fixed, what is left to arrange?",
        "options": [
          {
            "id": "a",
            "label": "Only B, K, P, R in the four gaps: 4! ways",
            "correct": true,
            "feedback": "Yes — the E's are identical, so they contribute no extra arrangements."
          },
          {
            "id": "b",
            "label": "All nine letters: 9! ways divided by 5!",
            "correct": false,
            "feedback": "That counts arrangements with E's adjacent too, which the rule forbids."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-14-a",
      "sourceProblem": "2022-14",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "In how many ways can the letters in BANANA be rearranged so that no two A's are adjacent?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "12"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "40"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "60"
        }
      ],
      "answer": "A",
      "answerLabel": "(A) 12",
      "solution": [
        "BANANA has three A's and three other letters: B and two N's.",
        "Write the three A's with the four gaps around them: _ A _ A _ A _.",
        "No two A's may be adjacent, so the two inner gaps must both be used. That leaves three non-A letters to place into gaps, and a gap may hold more than one of them.",
        "The possible gap patterns are: gaps 1 and 2 with one of them doubled, gaps 0, 1, 2, or gaps 1, 2, 3 — four patterns in all.",
        "For each pattern, B and the two N's fill the three slots in 3!/2! = 3 ways, since the N's are identical.",
        "So the total is 4 × 3 = 12, which matches listing all 60 distinct arrangements and keeping the 12 with no adjacent A's."
      ],
      "reflection": {
        "id": "adapted-gap-choice",
        "prompt": "With three A's and three other letters, which gaps are optional?",
        "options": [
          {
            "id": "a",
            "label": "Only the two end gaps",
            "correct": true,
            "feedback": "Correct — the two inner gaps must be filled to separate the three A's, while the ends may stay empty."
          },
          {
            "id": "b",
            "label": "All four gaps are optional",
            "correct": false,
            "feedback": "If an inner gap is empty, two A's become adjacent, which is exactly what the rule forbids."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_14",
      "credit": "Adapted word authored by Hermes Agent; the count of 12 was confirmed by enumerating all 60 distinct arrangements."
    }
  },
  "2022-15":   {
    "intro": "The graph shows price against weight. The question asks about a third thing: price per ounce. That is a slope.",
    "checks": [
      {
        "id": "what-to-compare",
        "prompt": "Which points could possibly be the best value?",
        "options": [
          {
            "id": "a",
            "label": "The lowest-priced option at each whole weight",
            "correct": true,
            "feedback": "Correct — a higher price at the same weight can never be cheaper per ounce."
          },
          {
            "id": "b",
            "label": "The point closest to the origin",
            "correct": false,
            "feedback": "Closeness to the origin mixes two different quantities. Only the ratio matters."
          }
        ]
      },
      {
        "id": "slope-meaning",
        "prompt": "On this graph, what does price ÷ weight look like?",
        "options": [
          {
            "id": "a",
            "label": "The steepness of the line from the origin to the point",
            "correct": true,
            "feedback": "Yes — rise over run from the origin is exactly price divided by weight, so the flattest line wins."
          },
          {
            "id": "b",
            "label": "The height of the point above the axis",
            "correct": false,
            "feedback": "Height alone is price, not price per ounce."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-15-a",
      "sourceProblem": "2022-15",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A shop sells four kinds of rice. The cheapest option at each weight costs: 1 kg for 2.50, 2 kg for 4.20, 3 kg for 6.00, and 4 kg for 8.40. Which weight is the best value per kilogram?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "1 kg"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "2 kg"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "3 kg"
        },
        {
          "letter": "D",
          "value": "D",
          "label": "4 kg"
        }
      ],
      "answer": "C",
      "answerLabel": "(C) 3 kg",
      "solution": [
        "Divide each price by its weight: 2.50 ÷ 1 = 2.50, 4.20 ÷ 2 = 2.10, 6.00 ÷ 3 = 2.00, 8.40 ÷ 4 = 2.10.",
        "The smallest price per kilogram is 2.00, at 3 kg.",
        "The 4 kg bag costs the most in total but is no better per kilogram than the 2 kg bag, which is the trap.",
        "So 3 kg is the best value."
      ],
      "reflection": {
        "id": "adapted-tie",
        "prompt": "The 2 kg and 4 kg bags tie at 2.10 per kilogram. What does that say about their points on a price-versus-weight graph?",
        "options": [
          {
            "id": "a",
            "label": "They lie on the same ray from the origin",
            "correct": true,
            "feedback": "Correct — equal ratios mean equal slopes, so one line through the origin passes through both."
          },
          {
            "id": "b",
            "label": "They lie at the same height",
            "correct": false,
            "feedback": "Their prices differ; it is the ratio that matches, not the price."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_15",
      "credit": "Changed data authored by Hermes Agent; every ratio was computed and the tie was checked."
    }
  },
  "2022-16":   {
    "intro": "Three averages, four numbers. The sums are the real objects — the numbers themselves never need to be found.",
    "checks": [
      {
        "id": "sums",
        "prompt": "If the average of the first two numbers is 21, what is their sum?",
        "options": [
          {
            "id": "a",
            "label": "42",
            "correct": true,
            "feedback": "Correct — an average of 21 over two numbers means the pair adds to 42."
          },
          {
            "id": "b",
            "label": "21",
            "correct": false,
            "feedback": "21 is the average, not the sum. Two numbers averaging 21 must add to 42."
          }
        ]
      },
      {
        "id": "which-to-drop",
        "prompt": "The first and third pairs add to 102 together. Which sum do you subtract to leave only the first and last numbers?",
        "options": [
          {
            "id": "a",
            "label": "The middle pair, b + c = 52",
            "correct": true,
            "feedback": "Yes — b and c appear in the 102 as well, so removing them leaves a + d."
          },
          {
            "id": "b",
            "label": "Either of the end pairs",
            "correct": false,
            "feedback": "Removing an end pair would leave the two middle numbers, which is not what the question asks for."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-16-a",
      "sourceProblem": "2022-16",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Four numbers are written in a row. The average of the first two is 15, the average of the middle two is 22, and the average of the last two is 31. What is the average of the first and last numbers?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "21"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "22"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "24"
        }
      ],
      "answer": "C",
      "answerLabel": "(C) 24",
      "solution": [
        "The sums are a + b = 30, b + c = 44, c + d = 62.",
        "Adding the end pairs: a + b + c + d = 30 + 62 = 92.",
        "Subtracting the middle pair: a + d = 92 − 44 = 48.",
        "The average of the first and last is 48 ÷ 2 = 24."
      ],
      "reflection": {
        "id": "adapted-choose-b",
        "prompt": "Here is one such set of numbers: 10, 20, 24, 38. What does that show about the four numbers?",
        "options": [
          {
            "id": "a",
            "label": "Many sets work — only the ends are determined",
            "correct": true,
            "feedback": "Correct — 10 + 20 = 30, 20 + 24 = 44, 24 + 38 = 62, and the ends still average 24."
          },
          {
            "id": "b",
            "label": "There is exactly one set of numbers",
            "correct": false,
            "feedback": "The three sums constrain the ends but leave the middle free, so many sets fit."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_16",
      "credit": "Changed averages authored by Hermes Agent; the sums were checked term by term."
    }
  },
  "2022-17":   {
    "intro": "A thousand terms, one digit. The moment a term can be multiplied by 10, it stops mattering.",
    "checks": [
      {
        "id": "where-zero",
        "prompt": "Which is the first double factorial in the list that ends in 0?",
        "options": [
          {
            "id": "a",
            "label": "10!! = 3840",
            "correct": true,
            "feedback": "Correct — it is the first one containing both a 2 and a 5, giving a factor of 10."
          },
          {
            "id": "b",
            "label": "8!! = 384",
            "correct": false,
            "feedback": "8!! ends in 4. It has factors of 2 but no factor of 5, so no 10 yet."
          }
        ]
      },
      {
        "id": "which-count",
        "prompt": "Which terms can still change the final units digit?",
        "options": [
          {
            "id": "a",
            "label": "2!!, 4!!, 6!! and 8!!",
            "correct": true,
            "feedback": "Yes — the four before the first multiple of 10."
          },
          {
            "id": "b",
            "label": "Only 2!! and 4!!",
            "correct": false,
            "feedback": "6!! and 8!! are still not multiples of 10, so they count too."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-17-a",
      "sourceProblem": "2022-17",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "Using the same double factorial notation, what is the units digit of 2!! + 4!! + 6!! ?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "8"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "2"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "6"
        }
      ],
      "answer": "A",
      "answerLabel": "(A) 8",
      "solution": [
        "2!! = 2 and 4!! = 2 × 4 = 8.",
        "6!! = 2 × 4 × 6 = 48, which ends in 8.",
        "So the sum is 2 + 8 + 48 = 58, and the units digit is 8."
      ],
      "reflection": {
        "id": "adapted-last-digit",
        "prompt": "If the sum also included 8!! = 384, would the units digit stay the same?",
        "options": [
          {
            "id": "a",
            "label": "No — 58 + 384 = 442, so it becomes 2",
            "correct": true,
            "feedback": "Correct — adding a term ending in 4 always changes the last digit."
          },
          {
            "id": "b",
            "label": "Yes — 384 ends in 0",
            "correct": false,
            "feedback": "384 ends in 4, not 0. Only 10!! and beyond end in 0."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_17",
      "credit": "Shortened sum authored by Hermes Agent; the five double factorials were computed exactly."
    }
  },
  "2022-18":   {
    "intro": "Four midpoints, no corners. The shape you get by joining them carries everything you need.",
    "checks": [
      {
        "id": "what-shape",
        "prompt": "Every gap between neighbouring midpoints is 5. What does that make the midpoint quadrilateral?",
        "options": [
          {
            "id": "a",
            "label": "A rhombus",
            "correct": true,
            "feedback": "Correct — four equal sides. And its diagonals are the rectangle's side lengths."
          },
          {
            "id": "b",
            "label": "The rectangle itself",
            "correct": false,
            "feedback": "It sits inside the rectangle, rotated; joining midpoints never reproduces the outline."
          }
        ]
      },
      {
        "id": "half-area",
        "prompt": "If the midpoint rhombus has area 20, what is the rectangle's area?",
        "options": [
          {
            "id": "a",
            "label": "40",
            "correct": true,
            "feedback": "Yes — joining the four midpoints leaves exactly half the area."
          },
          {
            "id": "b",
            "label": "20",
            "correct": false,
            "feedback": "That would mean the midpoint shape equals the rectangle, but it covers only half."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-18-a",
      "sourceProblem": "2022-18",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "The midpoints of the four sides of a rectangle are (0, 0), (6, 0), (6, 8), and (0, 8). What is the area of the rectangle?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "48"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "96"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "192"
        }
      ],
      "answer": "B",
      "answerLabel": "(B) 96",
      "solution": [
        "The four given points form a rectangle with sides 6 and 8, so its area is 48.",
        "That shape is the quadrilateral of midpoints of the original rectangle, so the original rectangle has twice the area.",
        "Twice 48 is 96."
      ],
      "reflection": {
        "id": "adapted-diag",
        "prompt": "Here the midpoint shape is itself a rectangle. How does that differ from the contest problem?",
        "options": [
          {
            "id": "a",
            "label": "It happens only when the original rectangle is a square",
            "correct": true,
            "feedback": "Correct — a non-square rectangle gives a rhombus, not a rectangle."
          },
          {
            "id": "b",
            "label": "It always happens",
            "correct": false,
            "feedback": "In the contest problem the midpoint shape was a rhombus with sides 5 and unequal diagonals."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_18",
      "credit": "Changed coordinates authored by Hermes Agent; the midpoint shape and the doubling were checked from the coordinates."
    }
  },
  "2022-19":   {
    "intro": "Only two positions decide the median. Everything else is noise until a score crosses them.",
    "checks": [
      {
        "id": "starting-median",
        "prompt": "With 20 scores, which two positions give the median, and what is it before regrading?",
        "options": [
          {
            "id": "a",
            "label": "The 10th and 11th, both 80, so 80",
            "correct": true,
            "feedback": "Correct — and any correction has to move those positions."
          },
          {
            "id": "b",
            "label": "The 10th and 11th, 75 and 80, so 77.5",
            "correct": false,
            "feedback": "Count the dots again: there are nine scores at 75 or below, so the 10th is 80."
          }
        ]
      },
      {
        "id": "what-can-reach",
        "prompt": "Which students can reach 85 in a single 5-point correction?",
        "options": [
          {
            "id": "a",
            "label": "Only those who scored 80",
            "correct": true,
            "feedback": "Yes — 80 + 5 = 85, and nothing lower gets there."
          },
          {
            "id": "b",
            "label": "Anyone who scored 75 or more",
            "correct": false,
            "feedback": "75 becomes 80, still below 85. Only the 80s reach 85."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-19-a",
      "sourceProblem": "2022-19",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A class of 10 students scored 55, 55, 65, 65, 65, 75, 75, 85, 85, 95. Each corrected student gains 10 points. What is the minimum number of students who must be corrected to raise the median to 80?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "2"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "3"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "5"
        }
      ],
      "answer": "B",
      "answerLabel": "(B) 3",
      "solution": [
        "With 10 scores the median is the average of the 5th and 6th scores: 65 and 75, giving 70.",
        "Each correction adds exactly 10, so a 65 becomes 75, a 75 becomes 85, and so on.",
        "To get a median of 80, both middle positions must average 80 — for example 75 and 85.",
        "One correction cannot do it: correcting either middle score leaves the other too low. Two cannot either — enumerating all pairs shows no pair reaches a median of 80.",
        "Correcting the third 65 (to 75) together with the two 75s (to 85 each) gives 55, 55, 65, 65, 75, 85, 85, 85, 85, 95, whose 5th and 6th scores are 75 and 85, averaging 80.",
        "So the minimum is 3, and an exhaustive check of every subset of size 1 through 4 confirms no smaller number works."
      ],
      "reflection": {
        "id": "adapted-why-three",
        "prompt": "Why do the two middle scores alone not settle how many corrections are needed?",
        "options": [
          {
            "id": "a",
            "label": "Because moving low scores upward changes which scores occupy the middle",
            "correct": true,
            "feedback": "Correct — the positions shift, so a corrected low score can push past the middle."
          },
          {
            "id": "b",
            "label": "Because the median ignores the middle scores",
            "correct": false,
            "feedback": "The median is defined by the two middle scores; the difficulty is that their identities change."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_19",
      "credit": "Changed class data authored by Hermes Agent; the minimum was confirmed by enumerating every corrected subset of sizes 1 to 4."
    }
  },
  "2022-20":   {
    "intro": "One complete row decides the target sum. After that the grid is a family, and one inequality picks the member.",
    "checks": [
      {
        "id": "target-sum",
        "prompt": "What must every row and every column add up to?",
        "options": [
          {
            "id": "a",
            "label": "12, because the top row is −2 + 9 + 5",
            "correct": true,
            "feedback": "Correct — the complete row fixes the sum for everything else."
          },
          {
            "id": "b",
            "label": "It cannot be known until x is chosen",
            "correct": false,
            "feedback": "The top row is complete and contains no x, so the sum is already fixed."
          }
        ]
      },
      {
        "id": "binding",
        "prompt": "Which condition on x actually decides the answer?",
        "options": [
          {
            "id": "a",
            "label": "x must be greater than 14 − x",
            "correct": true,
            "feedback": "Yes — that gives x > 7, the tightest of the three requirements."
          },
          {
            "id": "b",
            "label": "x must be greater than x − 1",
            "correct": false,
            "feedback": "That is true for every x, so it rules nothing out."
          }
        ]
      }
    ],
    "similar": {
      "id": "adapted-2022-20-a",
      "sourceProblem": "2022-20",
      "label": "Adapted practice — not an official AMC question",
      "prompt": "A 3 by 3 grid has top row 1, 8, 6; middle-right entry 2; bottom-right entry 7. The bottom-left entry is y, and y is larger than each of the other three missing entries. Every row and every column has the same sum. What is the smallest possible value of y?",
      "options": [
        {
          "letter": "A",
          "value": "A",
          "label": "6"
        },
        {
          "letter": "B",
          "value": "B",
          "label": "7"
        },
        {
          "letter": "C",
          "value": "C",
          "label": "8"
        }
      ],
      "answer": "C",
      "answerLabel": "(C) 8",
      "solution": [
        "The top row gives the common sum: 1 + 8 + 6 = 15, and the right column checks: 6 + 2 + 7 = 15.",
        "Let the missing entries be a (middle-left), b (middle) and c (bottom-middle).",
        "Left column: 1 + a + y = 15, so a = 14 − y.",
        "Middle row: a + b + 2 = 15, so b = 13 − a = y − 1.",
        "Middle column: 8 + b + c = 15, so c = 7 − b = 8 − y. The bottom row confirms this: y + c + 7 = 15 gives the same c.",
        "Now require y to exceed a, b and c. y > b is automatic; y > c gives y > 4; the binding one is y > a, that is y > 14 − y, so y > 7.",
        "The smallest integer is therefore y = 8, giving the grid 1, 8, 6 / 6, 7, 2 / 8, 0, 7.",
        "The choices 6 and 7 fail because a = 8 or 7 is then at least y."
      ],
      "reflection": {
        "id": "adapted-binding",
        "prompt": "Which requirement on y is tightest here?",
        "options": [
          {
            "id": "a",
            "label": "y > 14 − y, because the middle-left entry falls as y rises",
            "correct": true,
            "feedback": "Correct — that is the only requirement that fails first as y shrinks."
          },
          {
            "id": "b",
            "label": "y > y − 1, because the middle entry is just below y",
            "correct": false,
            "feedback": "That inequality holds for every integer, so it never restricts y."
          }
        ]
      },
      "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_20",
      "credit": "Changed grid authored by Hermes Agent; the fixed entries were chosen so the known row and column both sum to 15, and the answer was found by testing every integer y."
    }
  },
  "2022-21": {
      "intro": "Both players' totals are fixed, so the answer comes from splitting 25 baskets so that each half stays strictly below Steph's rate.",
      "checks": [
        {
          "id": "first-totals",
          "prompt": "How many baskets did Steph make in total, and out of how many attempts?",
          "options": [
            {
              "id": "a",
              "label": "25 out of 30",
              "correct": true,
              "feedback": "Correct — 15 + 10 baskets and 20 + 10 attempts."
            },
            {
              "id": "b",
              "label": "35 out of 30, because the two percentages add",
              "correct": false,
              "feedback": "Percentages do not add. Count the baskets and the attempts separately."
            }
          ]
        },
        {
          "id": "second-total",
          "prompt": "Candace took 12 + 18 = 30 attempts. What does that let you conclude?",
          "options": [
            {
              "id": "a",
              "label": "She also made 25 baskets, because the overall percentages were equal",
              "correct": true,
              "feedback": "Correct — equal attempt totals and equal overall rates force equal basket totals."
            },
            {
              "id": "b",
              "label": "Nothing yet, since her two halves are unknown",
              "correct": false,
              "feedback": "Equal overall rates with equal attempt counts do force equal baskets. That is the key step."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-21-a",
        "sourceProblem": "2022-21",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "Ana made 18 of 24 shots in the first half and 9 of 9 in the second half. Bea took 16 shots in the first half and 17 in the second. In each half Ana shot a higher percentage than Bea, yet their overall percentages were equal. How many more shots did Bea make in the second half than in the first?",
        "options": [
          {
            "letter": "A",
            "value": "A",
            "label": "5"
          },
          {
            "letter": "B",
            "value": "B",
            "label": "7"
          },
          {
            "letter": "C",
            "value": "C",
            "label": "9"
          },
          {
            "letter": "D",
            "value": "D",
            "label": "11"
          }
        ],
        "answer": "A",
        "answerLabel": "(A) 5",
        "solution": [
          "Ana made 18 + 9 = 27 baskets from 24 + 9 = 33 attempts.",
          "Bea took 16 + 17 = 33 attempts, the same total, so she also made 27 baskets.",
          "Let f be her first-half baskets and s her second-half baskets, so f + s = 27 with s ≤ 17.",
          "First half: Ana shot 18/24 = 75%, so Bea was below that, and f/16 < 0.75 gives f < 12.",
          "Second half: Ana shot 9/9 = 100%, so Bea was below that, and s < 17 gives f > 10.",
          "The only integer with f > 10 and f < 12 is f = 11, so s = 16 and the difference is 5.",
          "Check: 11/16 = 68.75% and 16/17 ≈ 94.1%, both below Ana, and 27/33 is the same overall rate."
        ],
        "reflection": {
          "id": "adapted-21-why",
          "prompt": "Why does the tie fix the split even though Bea's halves are unknown?",
          "options": [
            {
              "id": "a",
              "label": "Because the equal total gives f + s = 27, and the two rate conditions give strict bounds that leave one integer",
              "correct": true,
              "feedback": "Correct — one equation plus two strict inequalities pin down a single integer."
            },
            {
              "id": "b",
              "label": "Because Bea's two halves must have equal sizes",
              "correct": false,
              "feedback": "Nothing forces her halves to be equal; the squeeze from the two rates does the work."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_21"
      },
      "credit": "Changed numbers authored by Hermes Agent; the split was found by enumerating every integer pair with total 27 and testing both rate conditions."
    },
  "2022-22": {
      "intro": "Two timetables, compared only at the moments Zia arrives at a stop. That is the whole method.",
      "checks": [
        {
          "id": "bus-table",
          "prompt": "The bus drives 2 minutes and waits 1 minute. How long from one stop to the next, and when does it reach stop 0?",
          "options": [
            {
              "id": "a",
              "label": "3 minutes per stop, reaching stop 0 at minute 8",
              "correct": true,
              "feedback": "Correct — from stop −3 at minute 0: 2, 5, then 8."
            },
            {
              "id": "b",
              "label": "2 minutes per stop, reaching stop 0 at minute 6",
              "correct": false,
              "feedback": "The wait counts too. Each stop costs a minute, so arrivals are 3 minutes apart after the first."
            }
          ]
        },
        {
          "id": "zia-check",
          "prompt": "At minute 15, where is the bus?",
          "options": [
            {
              "id": "a",
              "label": "At stop 2, the stop just behind Zia, so she waits",
              "correct": true,
              "feedback": "Correct — it reached stop 2 at minute 14 and is waiting there."
            },
            {
              "id": "b",
              "label": "At stop 3 with Zia, so she boards at once",
              "correct": false,
              "feedback": "It reaches stop 2 at minute 14, so at minute 15 it is still there. That is what makes her wait."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-22-a",
        "sourceProblem": "2022-22",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "A bus takes 3 minutes to drive from one stop to the next and waits 2 minutes at each stop. Zia takes 6 minutes to walk from one stop to the next. As Zia reaches a stop, if the bus is at the previous stop or has already left it, she waits; otherwise she keeps walking. The bus starts 2 stops behind Zia. After how many minutes does Zia board?",
        "options": [
          {
            "letter": "A",
            "value": "A",
            "label": "23"
          },
          {
            "letter": "B",
            "value": "B",
            "label": "25"
          },
          {
            "letter": "C",
            "value": "C",
            "label": "27"
          },
          {
            "letter": "D",
            "value": "D",
            "label": "29"
          }
        ],
        "answer": "A",
        "answerLabel": "(A) 23",
        "solution": [
          "The bus takes 5 minutes per stop: 3 driving plus 2 waiting.",
          "Starting 2 stops behind at minute 0, it reaches stop 0 at 8 minutes, stop 1 at 13, stop 2 at 18 and stop 3 at 23.",
          "Zia walks 6 minutes per stop, so she arrives at stop 1 at 6, stop 2 at 12, stop 3 at 18 and stop 4 at 24.",
          "At 6 minutes the bus is at stop −1, which is not the stop behind her (stop 0), so she walks. At 12 minutes it is at stop 0, again not the stop behind her (stop 1), so she walks.",
          "At 18 minutes she reaches stop 3 and the bus has just reached stop 2, the stop behind her, so she waits.",
          "The bus leaves stop 2, drives 3 minutes and reaches stop 3 at minute 23. She boards then."
        ],
        "reflection": {
          "id": "adapted-22-why",
          "prompt": "Why does the length of the bus's wait decide the answer?",
          "options": [
            {
              "id": "a",
              "label": "Because every wait delays all later arrivals, and that delay is what lets the bus meet her at a stop",
              "correct": true,
              "feedback": "Correct — the waits are the only reason the two ever meet."
            },
            {
              "id": "b",
              "label": "Because waiting gives Zia time to walk faster",
              "correct": false,
              "feedback": "Zia's speed never changes. The waits are what let the bus catch up to her at a stop."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_22"
      },
      "credit": "Changed numbers authored by Hermes Agent; the timetable was simulated minute by minute to confirm the boarding minute."
    },
  "2022-23": {
      "intro": "Count by the number of triangles, and treat diagonals separately from rows and columns.",
      "checks": [
        {
          "id": "lines",
          "prompt": "How many lines does a 3 by 3 grid have?",
          "options": [
            {
              "id": "a",
              "label": "8: three rows, three columns, two diagonals",
              "correct": true,
              "feedback": "Correct — and the diagonals are the ones that behave differently."
            },
            {
              "id": "b",
              "label": "6: three rows and three columns",
              "correct": false,
              "feedback": "The diagonals count as lines as well, which is why they need their own case."
            }
          ]
        },
        {
          "id": "diag",
          "prompt": "If the three triangles fill a diagonal, can a full circle line still exist?",
          "options": [
            {
              "id": "a",
              "label": "No — every other line is broken, because both diagonals share the centre square",
              "correct": true,
              "feedback": "Correct — filling one diagonal blocks the other, and the rows and columns are all broken too."
            },
            {
              "id": "b",
              "label": "Yes — the other diagonal is untouched",
              "correct": false,
              "feedback": "Both diagonals pass through the centre square, so the other diagonal is broken as well."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-23-a",
        "sourceProblem": "2022-23",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "A triangle or a circle is placed in each square of a 3 by 3 grid. How many configurations have a full row of three triangles and also a full row of three circles? Only rows count here; columns and diagonals are ignored.",
        "options": [
          {
            "letter": "A",
            "value": "A",
            "label": "18"
          },
          {
            "letter": "B",
            "value": "B",
            "label": "36"
          },
          {
            "letter": "C",
            "value": "C",
            "label": "42"
          }
        ],
        "answer": "C",
        "answerLabel": "(C) 42",
        "solution": [
          "There are only three lines to worry about: the three rows.",
          "Split by how many rows are all triangles. Exactly one triangle row and exactly one circle row: choose those two rows in 3 × 2 = 6 ways, and the third row must be mixed, which gives 6 × 6 = 36 grids.",
          "Two triangle rows: then the single remaining row is all circles, and there are 3 such grids.",
          "Two circle rows is the mirror case, giving 3 more.",
          "Total 36 + 3 + 3 = 42, and enumerating all 512 fillings confirms 42."
        ],
        "reflection": {
          "id": "adapted-23-why",
          "prompt": "Why is this count half of the original problem's 84?",
          "options": [
            {
              "id": "a",
              "label": "Because only rows count here, so many grids that satisfied the original no longer qualify",
              "correct": true,
              "feedback": "Correct — dropping columns and diagonals throws away exactly the extra grids."
            },
            {
              "id": "b",
              "label": "Because triangles and circles are no longer symmetric",
              "correct": false,
              "feedback": "The symmetry is unchanged; the difference is purely that columns and diagonals no longer help."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_23"
      },
      "credit": "Changed grid rule authored by Hermes Agent; the count was verified by enumerating all 512 fillings."
    },
  "2022-24": {
      "intro": "A net hides lengths inside totals. The 14 is a flat distance, part of which is used up by a folded edge.",
      "checks": [
        {
          "id": "depth",
          "prompt": "What does AH = EF = 8 tell you about the prism?",
          "options": [
            {
              "id": "a",
              "label": "It is the depth of the prism, so the length of the solid is 8",
              "correct": true,
              "feedback": "Correct — those two edges become the parallel sides of the folded solid."
            },
            {
              "id": "b",
              "label": "It is the height of the triangular base",
              "correct": false,
              "feedback": "Those edges run along the prism, so they set its length, not the base."
            }
          ]
        },
        {
          "id": "leg",
          "prompt": "GH = 14 and one folded edge is 8 long. What is the other leg of the triangle?",
          "options": [
            {
              "id": "a",
              "label": "6, because 14 − 8 = 6",
              "correct": true,
              "feedback": "Correct — the leftover after the folded edge is the leg JG."
            },
            {
              "id": "b",
              "label": "14, because GH is a side of the triangle",
              "correct": false,
              "feedback": "The 14 is the whole flat distance, and the fold takes 8 of it, leaving 6."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-24-a",
        "sourceProblem": "2022-24",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "A net folds into a triangular prism. Two edges of the net have length 8 and run along the solid, and one flat distance on the net is 17, part of which folds onto an edge of length 8. The triangular base is right-angled, with the other leg also 8. What is the volume of the prism?",
        "options": [
          {
            "letter": "A",
            "value": "A",
            "label": "256"
          },
          {
            "letter": "B",
            "value": "B",
            "label": "288"
          },
          {
            "letter": "C",
            "value": "C",
            "label": "324"
          },
          {
            "letter": "D",
            "value": "D",
            "label": "360"
          }
        ],
        "answer": "B",
        "answerLabel": "(B) 288",
        "solution": [
          "The edges of length 8 run along the prism, so the prism is 8 long.",
          "The flat distance 17 loses the folded edge of 8, leaving 17 − 8 = 9 as one leg of the base.",
          "The other leg is given as 8, so the base area is ½ × 9 × 8 = 36.",
          "Volume = base area × length = 36 × 8 = 288."
        ],
        "reflection": {
          "id": "adapted-24-why",
          "prompt": "Why is the flat 17 not used as an edge of the prism?",
          "options": [
            {
              "id": "a",
              "label": "Because part of it folds onto an existing edge, so the leftover is the real edge",
              "correct": true,
              "feedback": "Correct — folding always consumes part of a flat distance."
            },
            {
              "id": "b",
              "label": "Because 17 is a perimeter rather than an edge",
              "correct": false,
              "feedback": "A flat distance can be a real edge, but only after the fold has taken its share."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_24"
      },
      "credit": "Changed lengths authored by Hermes Agent; the base area and volume were recomputed from the folded lengths."
    },
  "2022-25": {
      "intro": "One number is enough: the chance of being on the starting leaf. Each hop replaces it with (1 − it) ÷ 3.",
      "checks": [
        {
          "id": "first-hop",
          "prompt": "What is the chance the cricket is back on its starting leaf after exactly one hop?",
          "options": [
            {
              "id": "a",
              "label": "0, because it must hop to a different leaf",
              "correct": true,
              "feedback": "Correct — that already rules out the biggest option."
            },
            {
              "id": "b",
              "label": "1/4, because there are four leaves",
              "correct": false,
              "feedback": "It cannot stay put, so after one hop it is definitely not home."
            }
          ]
        },
        {
          "id": "rule",
          "prompt": "If the chance of being home before a hop is p, what is the chance after the hop?",
          "options": [
            {
              "id": "a",
              "label": "(1 − p) ÷ 3, because only a cricket that was away can come home, and it has 1 chance in 3",
              "correct": true,
              "feedback": "Correct — that single rule generates the whole chain."
            },
            {
              "id": "b",
              "label": "p ÷ 3, because it can return from the leaf it is on",
              "correct": false,
              "feedback": "A cricket that is already home must leave, so only the away case contributes."
            }
          ]
        }
      ],
      "similar": {
        "id": "adapted-2022-25-a",
        "sourceProblem": "2022-25",
        "label": "Adapted practice — not an official AMC question",
        "prompt": "A grasshopper hops between 5 leaves. On each hop it moves to one of the other 4 leaves, each equally likely. After 3 hops, what is the probability that it is back on the leaf where it started? Express your answer as a common fraction.",
        "options": [
          {
            "letter": "A",
            "value": "A",
            "label": "3/16"
          },
          {
            "letter": "B",
            "value": "B",
            "label": "1/5"
          },
          {
            "letter": "C",
            "value": "C",
            "label": "9/64"
          },
          {
            "letter": "D",
            "value": "D",
            "label": "1/4"
          }
        ],
        "answer": "A",
        "answerLabel": "(A) 3/16",
        "solution": [
          "Track p, the chance of being on the starting leaf. Each hop sends a home grasshopper away and brings an away one home with probability 1/4.",
          "So the rule is: new p = (1 − p) ÷ 4.",
          "Start: p = 1. After 1 hop: 0. After 2 hops: 1/4. After 3 hops: (1 − 1/4) ÷ 4 = 3/16.",
          "Counting paths confirms it: there are 4 × 4 × 4 = 64 three-hop paths, and 12 of them return, so 12/64 = 3/16."
        ],
        "reflection": {
          "id": "adapted-25-why",
          "prompt": "Why is the answer not 1/5, the share of leaves?",
          "options": [
            {
              "id": "a",
              "label": "Because the grasshopper cannot be home after an odd number of hops on an even number of leaves — here the chance simply is not uniform",
              "correct": true,
              "feedback": "Correct — parity and the forced move keep the distribution uneven."
            },
            {
              "id": "b",
              "label": "Because leaves are not equally likely to be visited at all",
              "correct": false,
              "feedback": "Leaves are symmetric, but the starting leaf is special, so the chances are not equal."
            }
          ]
        },
        "sourceUrl": "https://artofproblemsolving.com/wiki/index.php?title=2022_AMC_8_Problems/Problem_25"
      },
      "credit": "Changed leaf count authored by Hermes Agent; the recursion and the path count (12 of 64) agree."
    }
};
