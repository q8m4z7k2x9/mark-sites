export default {
  updated: 'December 2026',
  intro:
    'Ten subtests, a time limit on each one, and no calculator. Only four subtests decide the AFQT score that lets you enlist. This page puts the official facts, the score rules and a real study plan in one place.',
  sections: [
    {
      id: 'format',
      title: 'How the test is built',
      note:
        'The computer test has ten subtests. The paper test combines Auto and Shop into one subtest called AS. The school version does not give Assembling Objects.',
      table: {
        head: ['Subtest', 'Computer test', 'Paper test'],
        rows: [
          ['General Science (GS)', '15 questions, 12 min', '25 questions, 11 min'],
          ['Arithmetic Reasoning (AR)', '15 questions, 55 min', '30 questions, 36 min'],
          ['Word Knowledge (WK)', '15 questions, 9 min', '35 questions, 11 min'],
          ['Paragraph Comprehension (PC)', '10 questions, 27 min', '15 questions, 13 min'],
          ['Mathematics Knowledge (MK)', '15 questions, 31 min', '25 questions, 24 min'],
          ['Electronics Information (EI)', '15 questions, 10 min', '20 questions, 9 min'],
          ['Auto Information (AI)', '10 questions, 7 min', 'Part of AS, 11 min'],
          ['Shop Information (SI)', '10 questions, 6 min', 'Part of AS, 11 min'],
          ['Mechanical Comprehension (MC)', '15 questions, 22 min', '25 questions, 19 min'],
          ['Assembling Objects (AO)', '15 questions, 18 min', '25 questions, 15 min'],
          ['Whole test', '135 scored questions, about 2 hours', '225 questions, about 3 to 4 hours'],
        ],
      },
      list: [
        {
          t: 'Two versions, one test.',
          d: 'The computer test is adaptive. It picks each next question from your last answer, so it feels harder as you go. Scores match the paper test, so neither version is easier.',
        },
        {
          t: 'Tryout questions.',
          d: 'Two to four subtests add 15 extra questions that do not count. The clock gets extra time for them.',
        },
        {
          t: 'The order is fixed.',
          d: 'You finish one subtest, then start the next. On the computer test you cannot go back to an earlier answer.',
        },
      ],
    },
    {
      id: 'scores',
      title: 'Scores and the AFQT',
      list: [
        {
          t: 'AFQT formula.',
          d: 'AFQT = 2 x VE + AR + MK. VE is a verbal score built from Word Knowledge and Paragraph Comprehension. Verbal counts twice as much as either math test.',
        },
        {
          t: 'The 1 to 99 scale.',
          d: 'The AFQT is a percentile. A score of 50 means you beat half of the reference group of 18 to 23 year olds. Each service sets its own minimum.',
        },
        {
          t: 'AFQT categories.',
          d: 'I is 93 to 99, II is 65 to 92, IIIA is 50 to 64, IIIB is 31 to 49, IVA is 21 to 30, IVB is 16 to 20, IVC is 10 to 15, V is 1 to 9.',
        },
        {
          t: 'Subtest scores.',
          d: 'Each subtest is also reported on a standard score scale with an average of 50 and a standard deviation of 10.',
        },
        {
          t: 'Line scores pick your job.',
          d: 'Each service adds subtest scores to score job fields. Army GT is AR plus VE. Navy Mechanical 2 is AO plus AS plus MK. Ask your recruiter which one your job needs.',
        },
        {
          t: 'What does NOT count.',
          d: 'General Science, Electronics, Auto, Shop, Mechanical Comprehension and Assembling Objects do not change your AFQT. They only feed the job line scores.',
        },
        {
          t: 'How long a score lasts.',
          d: 'A score can be used for enlistment for up to 2 years. The most recent valid score is the one of record.',
        },
      ],
    },
    {
      id: 'rules',
      title: 'Test day rules',
      list: [
        {
          t: 'No calculator.',
          d: 'This is true on every version. You get scratch paper and a pencil at the test site. Practice all math by hand.',
        },
        {
          t: 'No going back.',
          d: 'On the computer test, one answer per question and no return. Answer as best you can before you move on.',
        },
        {
          t: 'Guessing is different on each version.',
          d: 'On the computer test, questions left blank at the end are scored as random guesses, so finish each item yourself. On paper, answer every question, because there is no penalty.',
        },
        {
          t: 'Bring photo ID.',
          d: 'A driver license, student ID, dependent ID or passport. Arrive on time. Late or no ID means you are turned away and must reschedule.',
        },
        {
          t: 'No phone.',
          d: 'Phones and other electronics stay out of the testing area. Leaving the room without permission can cancel your test.',
        },
        {
          t: 'Retest waits.',
          d: 'Wait 1 month after the first test, 1 month after the second, then 6 months between all later tests.',
        },
        {
          t: 'PiCAT, the at-home option.',
          d: 'No time limit per subtest, but you must finish within 48 hours. Then a short proctored check within 45 days confirms the score.',
        },
      ],
    },
    {
      id: 'plan',
      title: 'A study plan that fits this test',
      list: [
        {
          t: 'Pick the length.',
          d: 'Four weeks if you only need a refresh. Six to eight weeks if you must rebuild math or vocabulary.',
        },
        {
          t: 'Put 70 to 80 percent on four subtests.',
          d: 'AR, MK, WK and PC are the only ones that make the AFQT. Work on the technical subtests only for the job line score you need.',
        },
        {
          t: 'Use a 45 minute session.',
          d: '10 minutes of words, 30 minutes of timed questions, 5 minutes to write each miss in an error log.',
        },
        {
          t: 'Take one timed test a week.',
          d: 'Time each part to the real limit in the table above. Then spend as long reviewing as you spent testing.',
        },
        {
          t: 'Rework every miss.',
          d: 'Write why you missed it: did not know it, set it up wrong, misread it, or ran out of time. Fix that cause, not just the question.',
        },
        {
          t: 'Memorize the formulas.',
          d: 'Area, volume, percents, fractions and the Pythagorean theorem. With no calculator, speed comes from memory.',
        },
        {
          t: 'Build words every day.',
          d: 'Word Knowledge plus Paragraph Comprehension is the double weighted half of the AFQT. Ten new words a day is the cheapest score gain.',
        },
        {
          t: 'Stop new tests 2 or 3 days out.',
          d: 'Review your error log, sleep well, and arrive early.',
        },
      ],
    },
    {
      id: 'mistakes',
      title: 'Common mistakes',
      list: [
        {
          t: 'Thinking the computer test is harder.',
          d: 'It only feels harder because it aims at your level. The scores are comparable.',
        },
        {
          t: 'Filling random answers on the computer test.',
          d: 'Unfinished items are scored as random guesses. Work each question instead.',
        },
        {
          t: 'Not knowing which version you will take.',
          d: 'Ask your recruiter first. The guessing and pacing advice is different for each version.',
        },
        {
          t: 'Expecting a calculator.',
          d: 'Not allowed on any version, including the at-home PiCAT.',
        },
        {
          t: 'Studying the technical subtests first.',
          d: 'They do not raise the AFQT, which is the score that decides enlistment.',
        },
        {
          t: 'Buying "real" questions.',
          d: 'Test items are controlled material. Giving or receiving them carries heavy penalties, and the official program sells no full practice test.',
        },
        {
          t: 'Assuming one minimum score fits all.',
          d: 'Each service sets its own minimum and its own job scores. Ask for your target.',
        },
      ],
    },
    {
      id: 'official',
      title: 'Official free resources',
      links: [
        {
          name: 'Official sample questions, all 10 subtests',
          url: 'https://www.officialasvab.com/applicants/sample-questions',
          note: 'Real retired questions from the test maker.',
        },
        {
          name: 'Official page: preparing for the ASVAB',
          url: 'https://www.officialasvab.com/applicants/prepare',
          note: 'The only official study advice, with tips for each version.',
        },
        {
          name: 'Official page: what to expect on test day',
          url: 'https://www.officialasvab.com/applicants/what-to-expect/',
          note: 'Question counts, time limits, ID rules and PiCAT rules.',
        },
        {
          name: 'Official page: understanding scores',
          url: 'https://www.officialasvab.com/applicants/scores/',
          note: 'AFQT, categories and how scores are used.',
        },
        {
          name: 'Official ASVAB fact sheet (PDF)',
          url: 'https://www.officialasvab.com/wp-content/uploads/2026/10/ASVAB-Fact_Sheet.pdf',
          note: 'Test lengths, time limits and common questions.',
        },
        {
          name: 'ASVAB Career Exploration Program',
          url: 'https://www.asvabprogram.com/student',
          note: 'Free school version, sample questions and score report help.',
        },
        {
          name: 'U.S. Army ASVAB Challenge app',
          url: 'https://asvab.armygamestudio.com/',
          note: 'Free Army app for AR, MK, WK and PC under a timer.',
        },
        {
          name: 'March2Success',
          url: 'https://www.march2success.com/public/courses',
          note: 'Free Army course: diagnostic test, lessons, flashcards.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Other free practice',
      links: [
        {
          name: 'Union Test Prep',
          url: 'https://uniontestprep.com/asvab/practice-test',
          note: 'About 350 free questions with explanations, plus study guides.',
        },
        {
          name: 'Kaplan free ASVAB quizzes',
          url: 'https://www.kaptest.com/study/asvab/',
          note: 'Three free quizzes and strategy articles.',
        },
        {
          name: 'Test Ninjas free PDFs',
          url: 'https://test-ninjas.com/asvab-practice-tests',
          note: 'Full paper-style test and AFQT-only test, with answer keys.',
        },
      ],
    },
    {
      id: 'youtube',
      title: 'YouTube channels worth your time',
      links: [
        {
          name: 'Grammar Hero',
          url: 'https://youtube.com/@GrammarHero',
          note: 'Math and AFQT practice, plus full practice test playlists.',
        },
        {
          name: 'Mometrix Test Preparation',
          url: 'https://youtube.com/@MometrixTestPrep',
          note: 'Reviews for word knowledge, paragraph comprehension, mechanical and more.',
        },
        {
          name: 'Duran Learning',
          url: 'https://youtube.com/@DuranLearning',
          note: 'Tutor-led arithmetic, math knowledge, reading and word practice.',
        },
        {
          name: 'ColfaxMath',
          url: 'https://youtube.com/@ColfaxMath',
          note: 'Math practice, plus mechanical and shop information.',
        },
        {
          name: 'U.S. Military Test Prep',
          url: 'https://youtube.com/@USMilitaryTestPrep',
          note: 'Electronics and assembling objects walkthroughs.',
        },
        {
          name: 'Mometrix: Word Knowledge study guide',
          url: 'https://youtube.com/watch?v=jcnZpzGr8s4',
          note: 'One video on the words most often tested.',
        },
        {
          name: 'Grammar Hero: Mathematics Knowledge practice test',
          url: 'https://youtube.com/watch?v=46vea69r7wo',
          note: 'A full timed math set with worked answers.',
        },
        {
          name: 'Duran Learning: Arithmetic Reasoning word problems',
          url: 'https://youtube.com/watch?v=JsNDcbUPKEI',
          note: 'How to set up the word problems that cost the most points.',
        },
      ],
    },
  ],
};
