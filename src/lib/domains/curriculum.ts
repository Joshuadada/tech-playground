import type { ActiveDomainId, DomainLessonDefinition } from '../types/domain'
import { GUIDED_MODULES } from '../data/guided-curriculum'

export const PROGRAMMING_LESSONS: DomainLessonDefinition[] = [
  {
    id: 'prog-1-algorithms',
    domainId: 'programming',
    number: 1,
    shortTitle: 'Algorithms & Steps',
    title: 'What Is Programming? Algorithms & Step-by-Step Thinking',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    summary:
      'Discover how computers follow exact step-by-step instructions (algorithms) and why order matters.',
    objectives: [
      'Define an algorithm in plain language',
      'Trace how a computer executes instructions strictly one line at a time',
      'Debug an out-of-order sequence of steps',
    ],
    prerequisites: ['None - start right here!'],
    technicalDeepDive:
      'A computer processor (CPU) executes a fetch–decode–execute cycle using an instruction pointer (program counter). Programs are deterministic state machines: given the same starting state and ordered instructions, the CPU produces the exact same result every time.',
    mascotDialogue:
      'Computers are super fast, but they cannot guess what you mean! Let’s see how giving clear, ordered steps turns a big problem into a working algorithm.',
    whatYouWillLearn: {
      headline: 'Programming is writing clear, ordered instructions that a computer can execute.',
      analogy:
        'Writing a program is like writing a jollof rice recipe for a literal robot chef. If you write "serve rice" before "cook rice", the robot will serve raw grains! Every step must be unambiguous and in the right order.',
      whyItMatters:
        'Before learning any programming language syntax, algorithmic thinking teaches you how to break real-world tasks into logical steps.',
      keyTerms: [
        {
          term: 'Algorithm',
          plainMeaning: 'A clear, finite sequence of steps designed to solve a specific problem.',
        },
        {
          term: 'Sequence',
          plainMeaning: 'Running instructions in strict top-to-bottom order, one after another.',
        },
        {
          term: 'Execution Trace',
          plainMeaning: 'Watching each step run one by one and observing how outputs change.',
        },
        {
          term: 'Bug',
          plainMeaning: 'A mistake in logic or order that causes a program to behave unexpectedly.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Step through a real sequence of instructions in the live Programming Simulator below:',
      steps: [
        'Click "Step 1 Line" repeatedly to watch the highlighted instruction pointer move top to bottom.',
        'Watch the Output Console update only when an output instruction runs.',
        'Try reordering or changing a value, then click "Run All" to verify the new output.',
      ],
    },
    quickCheck: [
      {
        id: 'prog1-q1',
        question: 'Why does instruction order matter so much in an algorithm?',
        options: [
          'Computers execute instructions in sequence, so running a step too early uses the wrong or missing state.',
          'Computers always read instructions from bottom to top.',
          'Order only matters when writing AI models, not normal programs.',
        ],
        correctIndex: 0,
        explanation:
          'Computers follow instructions literally in sequence. If a value is printed before it is calculated, the program outputs the wrong result.',
      },
      {
        id: 'prog1-q2',
        question: 'Which of the following is the best description of an algorithm?',
        options: [
          'A type of computer screen.',
          'A clear, step-by-step set of instructions to solve a problem.',
          'A random guess made by a computer.',
        ],
        correctIndex: 1,
        explanation:
          'An algorithm is an unambiguous, finite sequence of steps that transforms inputs into a desired output.',
      },
    ],
    reflectPrompt:
      'Think of an everyday routine (like charging a phone or making tea). What step would break the routine if you swapped its order?',
  },
  {
    id: 'prog-2-variables',
    domainId: 'programming',
    number: 2,
    shortTitle: 'Variables & Types',
    title: 'Variables, Data Types & Live Memory',
    difficulty: 'beginner',
    estimatedMinutes: 10,
    summary:
      'See how programs store, update, and combine numbers, text strings, and true/false booleans in labelled memory boxes.',
    objectives: [
      'Create and update named variables in memory',
      'Distinguish between Numbers, Strings (text), and Booleans (true/false)',
      'Trace how reassigning a variable replaces its previous value',
    ],
    prerequisites: ['Algorithms & Steps'],
    technicalDeepDive:
      'In JavaScript and Python, variables bind human-readable identifiers to values in memory. Dynamic typing attaches the type (number, string, boolean) to the runtime value, while operators behave differently depending on type (e.g., numeric addition vs. string concatenation).',
    mascotDialogue:
      'Imagine a shelf of labelled storage boxes! Each variable has a name on the outside and a value inside - and you can swap what is inside at any moment.',
    whatYouWillLearn: {
      headline: 'Variables are labelled containers that hold data your program can read and change.',
      analogy:
        'A variable is like a scoreboard at a football match. The label says `homeScore`. At kickoff it holds `0`, after a goal it updates to `1`, and the label stays the same while the value changes.',
      whyItMatters:
        'Without variables, a program could never remember a user’s name, a shopping cart total, a game score, or a sensor reading.',
      keyTerms: [
        {
          term: 'Variable',
          plainMeaning: 'A named container in memory that stores a value.',
        },
        {
          term: 'Number',
          plainMeaning: 'A numeric value used for math, counts, prices, or scores (e.g., 42, 3.5).',
        },
        {
          term: 'String',
          plainMeaning: 'Text wrapped in quotes, such as "Lagos" or "Hello!".',
        },
        {
          term: 'Boolean',
          plainMeaning: 'A logical yes/no value that is strictly `true` or `false`.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Change variable values and watch the Live Memory Inspector update as each line runs:',
      steps: [
        'Inspect the initial values of `allowance`, `snackCost`, and `remaining` in the simulator.',
        'Change `allowance` from 1500 to 2500 and step line-by-line to watch memory update.',
        'Notice how `remaining = allowance - snackCost` computes a fresh value from existing variables.',
      ],
    },
    quickCheck: [
      {
        id: 'prog2-q1',
        question: 'If `score = 10` and the next line runs `score = score + 5`, what is `score` now?',
        options: ['10', '15', '5'],
        correctIndex: 1,
        explanation:
          'The computer evaluates the right side first (10 + 5 = 15) and stores 15 back into the `score` variable.',
      },
      {
        id: 'prog2-q2',
        question: 'Which data type best stores whether a student has completed a quiz (`true` or `false`)?',
        options: ['Boolean', 'Number', 'String'],
        correctIndex: 0,
        explanation:
          'Booleans represent binary truth values (`true` or `false`), making them ideal for yes/no states and conditions.',
      },
    ],
    reflectPrompt:
      'What 3 variables would you create to track a player in a simple mobile quiz game, and what data type would each use?',
  },
  {
    id: 'prog-3-conditions',
    domainId: 'programming',
    number: 3,
    shortTitle: 'Conditions (If / Else)',
    title: 'Making Decisions with Conditionals',
    difficulty: 'beginner',
    estimatedMinutes: 10,
    summary:
      'Teach programs to choose different paths using comparisons (`>`, `<`, `===`) and `if / else` branches.',
    objectives: [
      'Evaluate comparison expressions that produce `true` or `false`',
      'Trace which branch of an `if / else` block executes for a given input',
      'Handle boundary cases cleanly (e.g., `>=` vs `>`)',
    ],
    prerequisites: ['Variables & Types'],
    technicalDeepDive:
      'Conditional branching evaluates a boolean predicate expression and jumps the instruction pointer to either the consequent branch or the alternate branch - skipping the other path completely.',
    mascotDialogue:
      'Life is full of forks in the road! If it is raining, take an umbrella; else, wear sunglasses. Conditionals give programs that exact decision power.',
    whatYouWillLearn: {
      headline: 'Conditionals let a program test a question and run different instructions depending on the answer.',
      analogy:
        'An `if / else` statement works like an automated ticket gate: IF your card balance is at least ₦500, open the gate; ELSE display "Top up required".',
      whyItMatters:
        'Conditionals power login checks, exam grading, traffic lights, spam filters, and every interactive decision in software.',
      keyTerms: [
        {
          term: 'Condition',
          plainMeaning: 'A test expression (like `score >= 70`) that evaluates to `true` or `false`.',
        },
        {
          term: 'Branch',
          plainMeaning: 'A block of instructions that only runs when its condition matches.',
        },
        {
          term: 'Comparison Operator',
          plainMeaning: 'Symbols like `>`, `<`, `>=`, and `===` that compare two values.',
        },
        {
          term: 'Edge Case',
          plainMeaning: 'A boundary input (like scoring exactly 70) that tests whether `>` or `>=` is right.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Adjust the `score` slider in the Conditionals Simulator and watch the active path light up:',
      steps: [
        'Start with `score = 78` and step through to see which grade branch executes.',
        'Test the exact boundary `score = 70` and `score = 50` to verify `>=` behaviour.',
        'Drop `score` below 50 to watch the `else` fallback branch run.',
      ],
    },
    quickCheck: [
      {
        id: 'prog3-q1',
        question: 'If a check says `if (temp > 30)` and `temp` is `30`, does the `if` branch run?',
        options: [
          'Yes, because 30 is equal to 30.',
          'No, because `>` means strictly greater than 30 (use `>=` to include 30).',
          'It runs both the `if` and `else` branches.',
        ],
        correctIndex: 1,
        explanation:
          'Strictly greater (`>`) evaluates `30 > 30` as `false`. To include 30, you must use greater-than-or-equal (`>=`).',
      },
      {
        id: 'prog3-q2',
        question: 'In an `if / else` block, how many branches execute for one check?',
        options: ['Exactly one branch', 'Both branches always', 'Zero branches'],
        correctIndex: 0,
        explanation:
          'An `if / else` guarantees mutually exclusive execution: either the `if` path runs or the `else` path runs, never both.',
      },
    ],
    reflectPrompt:
      'Think of a real app you use daily. Describe one `if / else` decision that happens when you tap a button.',
  },
  {
    id: 'prog-4-loops',
    domainId: 'programming',
    number: 4,
    shortTitle: 'Loops & Repetition',
    title: 'Repeating Work Efficiently with Loops',
    difficulty: 'beginner',
    estimatedMinutes: 10,
    summary:
      'Watch a counter variable step through a loop, accumulate totals, and stop cleanly when the end condition is reached.',
    objectives: [
      'Understand why loops eliminate repetitive copy-paste instructions',
      'Trace a loop counter (`i`) and accumulator (`total`) across iterations',
      'Prevent infinite loops by ensuring the stop condition is eventually reached',
    ],
    prerequisites: ['Conditions (If / Else)'],
    technicalDeepDive:
      'Counted (`for`) and condition-controlled (`while`) loops evaluate a loop invariant and termination guard on every iteration. Accumulator patterns fold a sequence of values into a single summary state.',
    mascotDialogue:
      'Need to send 500 invitations or add up 30 days of rainfall? Never write the same line 500 times - let a loop repeat it cleanly!',
    whatYouWillLearn: {
      headline: 'Loops repeat a block of instructions automatically until a stopping rule is met.',
      analogy:
        'A loop is like running laps around a school track: start at `lap = 1`, keep running while `lap <= 4`, and add 1 to `lap` each time you cross the line.',
      whyItMatters:
        'Loops are how software processes lists of students, animates video frames, scans datasets, and trains machine learning epochs.',
      keyTerms: [
        {
          term: 'Iteration',
          plainMeaning: 'One single pass through the instructions inside a loop.',
        },
        {
          term: 'Loop Counter',
          plainMeaning: 'A variable (often `i` or `week`) that tracks which repetition you are on.',
        },
        {
          term: 'Accumulator',
          plainMeaning: 'A variable (like `total`) that builds up a running sum across iterations.',
        },
        {
          term: 'Stopping Condition',
          plainMeaning: 'The rule that tells the loop when to finish so it does not run forever.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Step through a savings loop iteration by iteration:',
      steps: [
        'Click "Step 1 Line" to watch `week` increment from 1 up to 5.',
        'Observe how `saved` accumulates `weeklyDeposit` on every pass.',
        'Change `weeks` to 8 and click "Run All" to see the loop scale effortlessly.',
      ],
    },
    quickCheck: [
      {
        id: 'prog4-q1',
        question: 'If a loop starts at `total = 0` and adds `200` on each of 5 iterations, what is `total` at the end?',
        options: ['200', '1000', '5'],
        correctIndex: 1,
        explanation: 'Adding 200 five times accumulates 200 × 5 = 1000.',
      },
      {
        id: 'prog4-q2',
        question: 'What causes an infinite loop?',
        options: [
          'Using a variable name longer than 5 letters.',
          'Writing a stopping condition that can never become false.',
          'Printing a message inside the loop.',
        ],
        correctIndex: 1,
        explanation:
          'If the loop variable never progresses toward the stopping condition, the loop repeats endlessly.',
      },
    ],
    reflectPrompt:
      'How is a `for` loop in programming similar to running training epochs in machine learning?',
  },
  {
    id: 'prog-5-functions',
    domainId: 'programming',
    number: 5,
    shortTitle: 'Functions & Reuse',
    title: 'Building Reusable Tools with Functions',
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    summary:
      'Package logic into named functions with inputs (parameters) and outputs (return values) so you can reuse code cleanly.',
    objectives: [
      'Understand parameters (inputs) and return values (outputs)',
      'Call the same function multiple times with different arguments',
      'See how functions make large programs easier to read, test, and fix',
    ],
    prerequisites: ['Loops & Repetition'],
    technicalDeepDive:
      'Functions encapsulate reusable subroutines with local lexical scope. Calling a function pushes a stack frame with bound argument values and pops it upon `return`, passing the computed value back to the caller.',
    mascotDialogue:
      'Once you invent a great recipe, give it a name! A function lets you call that mini-machine anytime with brand-new inputs.',
    whatYouWillLearn: {
      headline: 'A function is a named, reusable mini-program that takes inputs and returns a result.',
      analogy:
        'A blender is a function: you pass in ingredients (parameters like `mango` and `milk`), it runs its internal steps, and it returns a smoothie (return value) without you rebuilding the motor each time.',
      whyItMatters:
        'Real software has thousands of features. Functions let teams build, test, and reuse small reliable pieces instead of tangling everything together.',
      keyTerms: [
        {
          term: 'Function',
          plainMeaning: 'A named block of reusable instructions.',
        },
        {
          term: 'Parameter',
          plainMeaning: 'An input slot a function expects when you call it.',
        },
        {
          term: 'Return Value',
          plainMeaning: 'The final answer a function hands back to the line that called it.',
        },
        {
          term: 'Calling a Function',
          plainMeaning: 'Triggering the function to run with specific input values (arguments).',
        },
      ],
    },
    experimentGuide: {
      intro: 'Trace a reusable `applyDiscount(price, percent)` function called with two different items:',
      steps: [
        'Watch how calling `applyDiscount` jumps into the function body with the current inputs.',
        'Notice that the exact same function logic works for both a notebook and a backpack.',
        'Modify the discount percentage and observe both results update automatically.',
      ],
    },
    quickCheck: [
      {
        id: 'prog5-q1',
        question: 'Why do programmers group repeated logic into a function?',
        options: [
          'So you write and test the logic once, then reuse it cleanly with different inputs.',
          'Because variables do not work outside functions.',
          'To make the program run slower.',
        ],
        correctIndex: 0,
        explanation:
          'Functions prevent duplication: if you need to fix a formula, you fix it in one place and every caller benefits.',
      },
      {
        id: 'prog5-q2',
        question: 'What does a `return` statement do inside a function?',
        options: [
          'Deletes the function forever.',
          'Sends a computed output value back to whoever called the function.',
          'Restarts the entire browser.',
        ],
        correctIndex: 1,
        explanation:
          '`return` finishes the function call and hands its result back to the caller.',
      },
    ],
    reflectPrompt:
      'If you were building a school timetable app, what are two helpful functions you would name and what inputs would they take?',
  },
  {
    id: 'prog-6-problem-solving',
    domainId: 'programming',
    number: 6,
    shortTitle: 'Problem Solving & Code',
    title: 'From Visual Logic to Real JavaScript Code',
    difficulty: 'intermediate',
    estimatedMinutes: 12,
    summary:
      'Combine variables, conditionals, loops, and functions to solve real problems - and inspect the live JavaScript behind every visual step.',
    objectives: [
      'Translate a plain-English problem into structured steps',
      'Read equivalent JavaScript code side-by-side with visual instruction steps',
      'Debug logic using trace logs and test cases',
    ],
    prerequisites: ['Functions & Reuse'],
    technicalDeepDive:
      'Computational decomposition breaks a complex specification into input parsing, state transitions, edge-case guards, and verifiable test assertions - the exact foundation of software engineering.',
    mascotDialogue:
      'You have all four programming superpowers now: sequence, variables, conditions, and loops! Let’s combine them and peek at the real JavaScript code.',
    whatYouWillLearn: {
      headline: 'Every programming language expresses the same core building blocks with slightly different syntax.',
      analogy:
        'Whether you give directions in English, Yoruba, Hausa, Igbo, or French, the route to the market is identical. Visual blocks, Python, and JavaScript all express the same underlying logic.',
      whyItMatters:
        'Once you master concepts visually, switching to Python, JavaScript, or TypeScript becomes much faster and far less intimidating.',
      keyTerms: [
        {
          term: 'Decomposition',
          plainMeaning: 'Splitting a big challenge into small, testable sub-problems.',
        },
        {
          term: 'Syntax',
          plainMeaning: 'The exact punctuation and keywords a programming language expects.',
        },
        {
          term: 'Debugging',
          plainMeaning: 'Tracing state step by step to find and fix why a program gave the wrong output.',
        },
        {
          term: 'Test Case',
          plainMeaning: 'A known input and expected output used to prove your program works.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Toggle the "Real JavaScript View" in the Programming Playground to see how every visual instruction maps directly to real code:',
      steps: [
        'Load the "FizzBuzz / Pattern Detector" or "Savings Goal" preset.',
        'Switch on the side-by-side JavaScript code view and click "Step 1 Line".',
        'Launch the full Programming Playground to build and test your own custom mini-project.',
      ],
    },
    quickCheck: [
      {
        id: 'prog6-q1',
        question: 'What is the best first step when faced with a new programming problem?',
        options: [
          'Type random code as fast as possible.',
          'Break the problem into inputs, clear steps, and expected outputs before coding.',
          'Avoid testing until the whole program is finished.',
        ],
        correctIndex: 1,
        explanation:
          'Decomposing the problem into inputs, steps, and test cases makes implementation clearer and prevents logical bugs.',
      },
      {
        id: 'prog6-q2',
        question: 'How do visual programming steps relate to real languages like JavaScript or Python?',
        options: [
          'They are completely unrelated worlds.',
          'They express the exact same concepts (variables, conditions, loops, functions) using visual structure instead of punctuation.',
          'Real languages do not use variables or loops.',
        ],
        correctIndex: 1,
        explanation:
          'Visual blocks and text code share the exact same computational building blocks - learning the logic transfers across every language.',
      },
    ],
    reflectPrompt:
      'Which programming concept clicked most clearly for you, and what small tool or game would you love to build next?',
  },
]

export const DATA_LESSONS: DomainLessonDefinition[] = [
  {
    id: 'data-1-tables',
    domainId: 'data-science',
    number: 1,
    shortTitle: 'Tables & Statistics',
    title: 'Understanding Structured Data, Tables & Statistics',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    summary:
      'Explore how real-world observations are organised into rows, columns, data types, and summary statistics (mean, min, max).',
    objectives: [
      'Identify rows (records), columns (fields), and data types in a table',
      'Spot missing or messy values during data cleaning',
      'Interpret mean, minimum, maximum, and count',
    ],
    prerequisites: ['None - open to all beginners'],
    technicalDeepDive:
      'Tabular datasets represent relations R ⊆ D₁ × D₂ × … × Dₖ where each row is a tuple (observation) and each column has a consistent domain type (categorical, numeric, temporal). Summary statistics compress distributions into central tendency and spread.',
    mascotDialogue:
      'Every app, weather station, and sports league collects data! Let’s see how organising facts into rows and columns unlocks fast insights.',
    whatYouWillLearn: {
      headline: 'Structured tables turn messy real-world facts into organised rows and columns computers can analyse.',
      analogy:
        'A data table is like a class attendance register: every row is one student (a record), and every column is one fact about them (Name, Attendance %, Quiz Score).',
      whyItMatters:
        'Clean, well-structured data is the starting point for business dashboards, scientific research, and every machine learning model.',
      keyTerms: [
        {
          term: 'Row (Record)',
          plainMeaning: 'One complete item or observation in a table (e.g., one city or one student).',
        },
        {
          term: 'Column (Field)',
          plainMeaning: 'One specific attribute measured for every row (e.g., Temperature or Score).',
        },
        {
          term: 'Mean (Average)',
          plainMeaning: 'The sum of all values in a numeric column divided by how many values there are.',
        },
        {
          term: 'Data Cleaning',
          plainMeaning: 'Fixing typos, duplicates, or missing values before drawing conclusions.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Explore the live interactive dataset table below:',
      steps: [
        'Click any column header to sort rows from lowest to highest and back.',
        'Type a search filter (like "Nigeria" or "Kenya") and watch summary statistics recalculate instantly.',
        'Compare the Mean, Min, and Max cards as the filtered rows change.',
      ],
    },
    quickCheck: [
      {
        id: 'data1-q1',
        question: 'In a table of African cities with columns City, Country, and SolarHours, what does ONE row represent?',
        options: [
          'All solar hours combined across the world.',
          'One single city and all of its recorded attributes.',
          'Only the column titles.',
        ],
        correctIndex: 1,
        explanation: 'Each row is a single record (one city) containing one value for each column.',
      },
      {
        id: 'data1-q2',
        question: 'Why is data cleaning important before analysing a dataset?',
        options: [
          'Messy or missing values can skew averages and lead to misleading conclusions.',
          'Cleaning deletes all rows so the table is empty.',
          'Computers refuse to display tables unless every number is 0.',
        ],
        correctIndex: 0,
        explanation:
          'Even a single typo (like 999°C instead of 29°C) dramatically distorts the mean and charts.',
      },
    ],
    reflectPrompt:
      'If you recorded data about your favourite music playlist, what 4 columns would you include?',
  },
  {
    id: 'data-2-charts',
    domainId: 'data-science',
    number: 2,
    shortTitle: 'Data Visualisation',
    title: 'Seeing Patterns with Interactive Charts',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    summary:
      'Turn raw numbers into clear bar charts, compare categories visually, and learn how to spot outliers and trends.',
    objectives: [
      'Choose appropriate visual encodings (bar height, labels, sorting)',
      'Compare distributions across categories quickly',
      'Avoid misleading charts by checking axis scales and labels',
    ],
    prerequisites: ['Tables & Statistics'],
    technicalDeepDive:
      'Effective data visualisation maps quantitative variables onto perceptual channels (position along a common scale and bar length have the highest human decoding accuracy, per Cleveland & McGill).',
    mascotDialogue:
      'Staring at 50 numbers in a table takes effort, but a good chart lets your eyes spot the highest, lowest, and surprising outliers in one second!',
    whatYouWillLearn: {
      headline: 'Charts translate tables of numbers into visual shapes so patterns and outliers stand out immediately.',
      analogy:
        'A bar chart is like lining up stacks of coins side by side: you can tell which stack is tallest instantly without counting every single coin.',
      whyItMatters:
        'Good charts help scientists, engineers, and leaders communicate evidence clearly - and help you spot misleading graphs in the news.',
      keyTerms: [
        {
          term: 'Axis',
          plainMeaning: 'The labelled horizontal (x) or vertical (y) reference scale on a chart.',
        },
        {
          term: 'Outlier',
          plainMeaning: 'A value that stands far above or below the rest of the dataset.',
        },
        {
          term: 'Distribution',
          plainMeaning: 'How values are spread out across the range from lowest to highest.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Switch datasets and metrics in the live chart explorer below:',
      steps: [
        'Change the selected numeric metric (e.g., Avg Temp vs. Tech Hub Index) and watch bars rescale smoothly.',
        'Sort the table by that metric to make comparisons even clearer.',
        'Spot the highest and lowest bars and verify them against the exact numbers in the table.',
      ],
    },
    quickCheck: [
      {
        id: 'data2-q1',
        question: 'Why should bar charts normally start their numeric value axis at zero?',
        options: [
          'So bar lengths stay proportional to the actual values and do not exaggerate tiny differences.',
          'Because computers cannot draw bars above zero.',
          'To hide the labels on the chart.',
        ],
        correctIndex: 0,
        explanation:
          'Starting a bar chart axis above zero visually stretches small differences and can mislead readers.',
      },
    ],
    reflectPrompt:
      'Look at the live chart in Try It: what surprising pattern or outlier did you notice when switching metrics?',
  },
  {
    id: 'data-3-sql',
    domainId: 'data-science',
    number: 3,
    shortTitle: 'Intro to SQL Queries',
    title: 'Asking Databases Questions with SQL',
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    summary:
      'Write real, safe browser-based SQL queries (`SELECT`, `WHERE`, `ORDER BY`, `LIMIT`) to extract exact answers from tables.',
    objectives: [
      'Select specific columns with `SELECT`',
      'Filter records using `WHERE` conditions',
      'Sort and cap results with `ORDER BY` and `LIMIT`',
    ],
    prerequisites: ['Tables & Statistics'],
    technicalDeepDive:
      'SQL (Structured Query Language) is a declarative relational algebra language: you specify WHAT rows and columns you want, and the query engine plans how to filter, project, and sort the relation.',
    mascotDialogue:
      'Imagine asking a giant database a super-specific question in one clean sentence. That is what SQL does!',
    whatYouWillLearn: {
      headline: 'SQL lets you ask precise questions of a database table using readable keywords.',
      analogy:
        'A SQL query is like ordering at a library desk: "SELECT the title and author, FROM books, WHERE topic = Science, ORDER BY rating DESC, LIMIT 3."',
      whyItMatters:
        'SQL is one of the most widely used skills in software engineering, data science, finance, and backend web development worldwide.',
      keyTerms: [
        {
          term: 'SELECT',
          plainMeaning: 'Chooses which columns to display (or `*` for all columns).',
        },
        {
          term: 'WHERE',
          plainMeaning: 'Filters the table to keep only rows that match your condition.',
        },
        {
          term: 'ORDER BY',
          plainMeaning: 'Sorts matching rows ascending (`ASC`) or descending (`DESC`).',
        },
        {
          term: 'LIMIT',
          plainMeaning: 'Caps how many rows are returned (e.g., top 3 results).',
        },
      ],
    },
    experimentGuide: {
      intro: 'Run real SQL queries against the active table in the Data & SQL Playground below:',
      steps: [
        'Click one of the starter SQL query chips to see valid syntax in action.',
        'Edit the `WHERE` threshold (e.g., change `> 75` to `> 85`) and click "Run SQL Query".',
        'Try sorting with `ORDER BY ... DESC LIMIT 3` to find the top 3 records.',
      ],
    },
    quickCheck: [
      {
        id: 'data3-q1',
        question: 'Which SQL clause filters which rows are included in the result?',
        options: ['SELECT', 'WHERE', 'LIMIT'],
        correctIndex: 1,
        explanation: '`WHERE` tests a condition on each row and keeps only rows where the condition is true.',
      },
      {
        id: 'data3-q2',
        question: 'What does `ORDER BY score DESC LIMIT 3` return?',
        options: [
          'The 3 lowest scores.',
          'The 3 highest scores, sorted from highest to lowest.',
          'Every row in random order.',
        ],
        correctIndex: 1,
        explanation: '`DESC` sorts descending (largest first), and `LIMIT 3` keeps the top 3 rows.',
      },
    ],
    reflectPrompt:
      'Write a plain-English question you could answer with a single SQL `SELECT ... WHERE ... ORDER BY` query.',
  },
]

export const CYBER_LESSONS: DomainLessonDefinition[] = [
  {
    id: 'cyber-1-passwords',
    domainId: 'cybersecurity',
    number: 1,
    shortTitle: 'Passwords & Auth',
    title: 'Password Security, Entropy & Authentication',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    summary:
      'Learn why length beats tricky symbols alone, how entropy measures guessing difficulty, and how two-factor authentication protects accounts.',
    objectives: [
      'Measure password strength using character pool size and length (entropy)',
      'Understand why reused or dictionary passwords fail quickly',
      'Explain how Multi-Factor Authentication (MFA) adds a second lock',
    ],
    prerequisites: ['None - essential digital safety foundation'],
    technicalDeepDive:
      'Information entropy H = L · log₂(N) bits estimates brute-force search space size 2ᴴ, where L is password length and N is the character alphabet size. Modern systems store salted cryptographic hashes (e.g., Argon2id) rather than plaintext passwords.',
    mascotDialogue:
      'Think of your password like the lock on your front door. Let’s test safe sample passphrases to see what actually makes a lock hard to guess!',
    whatYouWillLearn: {
      headline: 'Long, unique passphrases paired with Multi-Factor Authentication are your strongest everyday defence.',
      analogy:
        'A short password like `P@ss1!` is like a 4-digit padlock - fast to try every combination. A 4-word passphrase like `mango-river-planet-kite` is like a vault with trillions of combinations, yet still easy for humans to remember.',
      whyItMatters:
        'Weak or reused passwords are one of the leading causes of compromised email, social media, and banking accounts.',
      keyTerms: [
        {
          term: 'Entropy (Bits)',
          plainMeaning: 'A mathematical measure of how unpredictable a password is to an automated guesser.',
        },
        {
          term: 'Passphrase',
          plainMeaning: 'A long password built from 3–4 unrelated random words.',
        },
        {
          term: 'Multi-Factor Auth (MFA)',
          plainMeaning: 'Requiring a second proof (like a one-time code) in addition to your password.',
        },
        {
          term: 'Password Reuse',
          plainMeaning: 'Using the same password on multiple sites - if one leaks, all are at risk.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Test ONLY sample/fake passwords (never your real password) in the Password Entropy Analyser below:',
      steps: [
        'Try typing a short password like `lagos123` and inspect its entropy score and warnings.',
        'Now try a 4-word sample passphrase like `river-mango-orbit-chalk` and compare the estimated search space.',
        'Notice how adding length multiplies security far faster than changing `a` to `@`.',
      ],
    },
    quickCheck: [
      {
        id: 'cyber1-q1',
        question: 'Which sample password is generally stronger against automated guessing?',
        options: [
          'P@ss123!',
          'copper-baobab-lantern-74',
          'qwerty2026',
        ],
        correctIndex: 1,
        explanation:
          'Long, unpredictable passphrases have far higher entropy than short passwords with predictable substitutions or keyboard patterns.',
      },
      {
        id: 'cyber1-q2',
        question: 'Why does Multi-Factor Authentication (MFA) significantly improve account safety?',
        options: [
          'Even if someone steals your password, they still lack your second verification factor.',
          'It lets you use "1234" as your password safely.',
          'It makes your internet connection faster.',
        ],
        correctIndex: 0,
        explanation:
          'MFA requires two independent proofs of identity, blocking most stolen-password attacks.',
      },
    ],
    reflectPrompt:
      'How would you explain to a younger sibling why reusing the same password across apps is risky?',
  },
  {
    id: 'cyber-2-phishing',
    domainId: 'cybersecurity',
    number: 2,
    shortTitle: 'Phishing & Scams',
    title: 'Spotting Phishing & Social Engineering',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    summary:
      'Practise inspecting suspicious messages, fake sender domains, urgency traps, and deceptive links in a safe sandbox.',
    objectives: [
      'Inspect sender domains carefully for look-alike spoofing',
      'Recognise artificial urgency and fear tactics',
      'Know the safe verification steps before clicking any link',
    ],
    prerequisites: ['None'],
    technicalDeepDive:
      'Phishing exploits human cognitive shortcuts (authority bias, scarcity/urgency, look-alike homoglyph or subdomain tricks such as `bank-verify.example-login.net` where the registrable domain is `example-login.net`).',
    mascotDialogue:
      'Attackers often try to trick people instead of hacking computers. Let’s put on our detective glasses and inspect mock messages safely!',
    whatYouWillLearn: {
      headline: 'Phishing messages disguise themselves as trusted organisations to rush you into clicking or sharing secrets.',
      analogy:
        'A phishing message is like a stranger wearing a fake delivery badge who demands your house key "in the next 2 minutes". Slowing down and checking official channels stops the trick immediately.',
      whyItMatters:
        'Knowing how to verify domains and resist urgency protects students, families, and organisations from fraud.',
      keyTerms: [
        {
          term: 'Phishing',
          plainMeaning: 'A deceptive email, SMS, or DM designed to steal passwords, codes, or money.',
        },
        {
          term: 'Look-Alike Domain',
          plainMeaning: 'A fake web address that mimics a real brand (e.g., `paypa1-support.net`).',
        },
        {
          term: 'Urgency Trap',
          plainMeaning: 'Threats like "Act in 10 minutes or lose your account!" meant to stop you from thinking.',
        },
        {
          term: 'Out-of-Band Check',
          plainMeaning: 'Closing the message and visiting the official app or website directly yourself.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Play the interactive Phishing Detective simulation below:',
      steps: [
        'Inspect each mock message’s sender address, link destination, and tone.',
        'Decide whether the message is Legitimate or Phishing and read the detailed red-flag breakdown.',
        'Try all scenarios to aim for 100% detection accuracy.',
      ],
    },
    quickCheck: [
      {
        id: 'cyber2-q1',
        question: 'You receive an urgent SMS saying your bank account will close in 15 minutes unless you tap a link and enter your PIN. What should you do?',
        options: [
          'Tap the link quickly so your account stays open.',
          'Do not tap the link; open your official bank app or call the official number on the back of your card.',
          'Reply to the SMS with your PIN to verify.',
        ],
        correctIndex: 1,
        explanation:
          'Legitimate banks never ask for your PIN via SMS links. Always verify independently through official channels.',
      },
    ],
    reflectPrompt:
      'What are the top 2 clues you now check first whenever an unexpected message asks you to log in?',
  },
  {
    id: 'cyber-3-encryption',
    domainId: 'cybersecurity',
    number: 3,
    shortTitle: 'Encryption Basics',
    title: 'How Encryption Protects Information',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    summary:
      'Transform readable plaintext into scrambled ciphertext using an interactive cipher key - and understand why modern HTTPS uses strong math.',
    objectives: [
      'Distinguish plaintext, ciphertext, and encryption keys',
      'Encrypt and decrypt messages using an interactive shift cipher',
      'Explain why tiny keyspaces (like 25 Caesar shifts) are educational only and why modern encryption uses huge keys',
    ],
    prerequisites: ['Passwords & Auth'],
    technicalDeepDive:
      'Symmetric encryption E_k(m) = c and decryption D_k(c) = m require a shared secret key k. While a Caesar cipher shifts letters mod 26 (easily broken by frequency analysis or trying all 25 keys), modern AES-256 uses a 2²⁵⁶ keyspace and TLS/HTTPS uses public-key exchange to agree on session keys safely.',
    mascotDialogue:
      'Whenever you send a message across Wi-Fi or the internet, encryption scrambles it so eavesdroppers only see gibberish - while your friend with the key reads it clearly!',
    whatYouWillLearn: {
      headline: 'Encryption uses a mathematical rule and a secret key to turn readable messages into unreadable ciphertext.',
      analogy:
        'Encryption is like putting a postcard inside a locked metal box before mailing it. Anyone carrying the mail can see the box move, but only the person with the matching key can read the note inside.',
      whyItMatters:
        'Encryption secures HTTPS websites, private messages, mobile banking, and software updates across the global internet.',
      keyTerms: [
        {
          term: 'Plaintext',
          plainMeaning: 'The original, human-readable message before encryption.',
        },
        {
          term: 'Ciphertext',
          plainMeaning: 'The scrambled, unreadable output produced by encryption.',
        },
        {
          term: 'Encryption Key',
          plainMeaning: 'The secret value (like a shift number or 256-bit key) needed to lock and unlock the message.',
        },
        {
          term: 'HTTPS / TLS',
          plainMeaning: 'The modern encrypted protocol that protects data travelling between your browser and a website.',
        },
      ],
    },
    experimentGuide: {
      intro: 'Experiment with the interactive Caesar Cipher tool below:',
      steps: [
        'Type a short message like "HELLO TECH" and slide the Shift Key from 0 to 13.',
        'Watch each letter shift forward around the A–Z alphabet wheel.',
        'Switch to Decrypt mode with the same key to verify the original message is restored - then try the wrong key!',
      ],
    },
    quickCheck: [
      {
        id: 'cyber3-q1',
        question: 'Why is a simple Caesar shift cipher NOT safe for real banking or private chats?',
        options: [
          'Because there are only 25 possible shift keys, so a computer can test every single one in a millisecond.',
          'Because Caesar ciphers cannot encrypt capital letters.',
          'Because encryption does not use keys.',
        ],
        correctIndex: 0,
        explanation:
          'Caesar ciphers are great for learning the idea of keys and ciphertext, but real security requires huge keyspaces like AES-256.',
      },
    ],
    reflectPrompt:
      'What happens when two people try to decrypt a message using different keys?',
  },
]

export function getDomainLessons(domainId: ActiveDomainId): DomainLessonDefinition[] {
  if (domainId === 'programming') return PROGRAMMING_LESSONS
  if (domainId === 'data-science') return DATA_LESSONS
  if (domainId === 'cybersecurity') return CYBER_LESSONS
  return []
}

export function getDomainLessonById(lessonId: string): DomainLessonDefinition | null {
  return (
    PROGRAMMING_LESSONS.find((l) => l.id === lessonId) ??
    DATA_LESSONS.find((l) => l.id === lessonId) ??
    CYBER_LESSONS.find((l) => l.id === lessonId) ??
    null
  )
}

export function getNextDomainLesson(
  domainId: ActiveDomainId,
  currentLessonId: string
): DomainLessonDefinition | null {
  const list = getDomainLessons(domainId)
  const idx = list.findIndex((l) => l.id === currentLessonId)
  if (idx < 0 || idx >= list.length - 1) return null
  return list[idx + 1] ?? null
}

export function getPreviousDomainLesson(
  domainId: ActiveDomainId,
  currentLessonId: string
): DomainLessonDefinition | null {
  const list = getDomainLessons(domainId)
  const idx = list.findIndex((l) => l.id === currentLessonId)
  if (idx <= 0) return null
  return list[idx - 1] ?? null
}

export function getTotalCurriculumLessonCount(): number {
  return (
    PROGRAMMING_LESSONS.length +
    GUIDED_MODULES.length +
    DATA_LESSONS.length +
    CYBER_LESSONS.length
  )
}

export function getAllDomainLessonIds(domainId: ActiveDomainId): string[] {
  if (domainId === 'ai-ml') return GUIDED_MODULES.map((m) => m.id)
  return getDomainLessons(domainId).map((l) => l.id)
}
