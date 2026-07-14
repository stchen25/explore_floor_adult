import type { CategoryFlow } from '../types';

// The Narrative flow (DATA_MODEL §17): six intro questions, then a day-in-the-life story in
// seven scenes. Scores ARM's three robotics roles — Technician (entry), Specialist (mid),
// Integrator (planning). Content from docs/reference/Narrative Quiz Structure Content Spec.md
// (three-role re-cut, Phase 5 / D-028), grounded in the role salaries + education in
// docs/reference/ARM Updated Role Structure - Source Content.md.
//
// Q0 (experience) is an unscored background question (routing parked for later).
// Education (Q1 "college?" + Q2 "how long?") and salary (Q3) nudge the score on the role
// tier ladder — one point each (D-023): no college / $45k → technician; 4+ years / $85k+ →
// specialist + integrator. "1-2 years" is deliberately UNSCORED — it sits between the entry
// Technician (HS/GED) and the degreed roles (Bachelor's), matching no role, which also keeps
// the three role ceilings equal at 11. Q2 "Whatever" stays unscored too. These tags are a
// parallel signal to the screener fit line (flows/screeners.ts), kept consistent with its
// levels but not merged. Q4 and Q5 each map one choice per role.

export const narrativeFlow: CategoryFlow = {
  id: 'narrative',
  kind: 'narrative',
  name: 'Narrative',
  landingCopy: {
    overline: 'RoboticsCareer.org',
    heading: 'Explore the Floor',
    description:
      "Walk through a day in your life, make some choices, and we'll match you to real robotics careers.",
    cta: 'Start the story',
  },
  steps: [
    {
      type: 'mc',
      id: 'n-q0',
      prompt: "Let's start with some basic questions...",
      question: 'Do you have any experience in this field?',
      choices: [
        { id: 'n-q0-yes', label: 'Yes', categories: [] },
        { id: 'n-q0-no', label: 'No', categories: [] },
      ],
    },
    {
      type: 'mc',
      id: 'n-q1',
      question: 'Are you planning on going to college?',
      choices: [
        { id: 'n-q1-yes', label: 'Yes', categories: [] }, // education defers to Q2
        { id: 'n-q1-no', label: 'No', categories: ['technician'], branchTo: 'n-q3' }, // level 0
      ],
    },
    {
      type: 'mc',
      id: 'n-q2',
      // Self-contained on purpose: "How long?" alone leaned on the previous question for meaning,
      // and the lead-in line is exactly what testers skip. The full question stands on its own.
      question: 'How long would you want to attend college?',
      choices: [
        // "1-2 years" matches no role (above HS, below Bachelor's) — unscored on purpose.
        { id: 'n-q2-short', label: 'Little as possible (1-2 years)', categories: [] },
        { id: 'n-q2-typical', label: 'Typical (4 years)', categories: ['specialist', 'integrator'] }, // level 2
        {
          id: 'n-q2-long',
          label: 'Long as possible (4+ years)',
          categories: ['specialist', 'integrator'],
        }, // level 2
        { id: 'n-q2-whatever', label: 'Whatever', categories: [] }, // noncommittal — unscored (D-023)
      ],
    },
    {
      type: 'mc',
      id: 'n-q3',
      // A factual qualifier, not a scenario — shown BELOW the question as a quiet reference line so
      // it reads as supporting detail and doesn't compete with the real scene scenarios up top.
      prompt: 'For reference, robotics roles run from about $46,000 to over $150,000.',
      promptPlacement: 'below',
      question: 'What is the lowest salary you would feel satisfied with?',
      choices: [
        { id: 'n-q3-45', label: '$45,000', categories: ['technician'] }, // Technician median $45,936
        { id: 'n-q3-85', label: '$85,000', categories: ['specialist', 'integrator'] }, // degreed floor
        {
          id: 'n-q3-105',
          label: '$105,000+',
          categories: ['specialist', 'integrator'],
        }, // degreed medians
      ],
    },
    {
      type: 'mc',
      id: 'n-q4',
      question: 'What would you be happy spending your day doing?',
      choices: [
        {
          id: 'n-q4-hands',
          label: 'Doing hands-on work to keep things running',
          chipLabel: 'Hands-on work',
          categories: ['technician'],
        },
        { id: 'n-q4-typing', label: 'Typing on a computer', categories: ['specialist'] },
        { id: 'n-q4-leading', label: 'Leading others', categories: ['integrator'] },
      ],
    },
    {
      type: 'mc',
      id: 'n-q5',
      prompt: 'Okay, one last thing.',
      question: 'What do you think will bring you the most happiness?',
      choices: [
        { id: 'n-q5-inspiring', label: 'Inspiring others', categories: ['integrator'] },
        {
          id: 'n-q5-building',
          label: 'Seeing something I built actually work',
          chipLabel: 'Seeing my build work',
          categories: ['technician'],
        },
        { id: 'n-q5-solving', label: 'Solving difficult problems', categories: ['specialist'] },
      ],
    },
    {
      type: 'scene',
      id: 'n-s1',
      prompt:
        "Your team has received a project brief for a new robotic system that will be integrated into a manufacturing process. ",
      question: 'What would be your primary focus at the start of the project?',
      choices: [
        {
          id: 'n-s1-integrator',
          label: 'Evaluating potential solutions to improve efficiency and reduce errors',
          chipLabel: 'Evaluating potential solutions',
          category: 'integrator',
        },
        {
          id: 'n-s1-technician',
          label: 'Review existing robotic systems and their capabilities',
          chipLabel: 'Reviewing existing systems',
          category: 'technician',
        },
        {
          id: 'n-s1-specialist',
          label: 'Identifying opportunities for new features and functionality',
          chipLabel: 'Identifying new opportunities',
          category: 'specialist',
        },
      ],
    },
    {
      type: 'scene',
      id: 'n-s2',
      prompt: 'The project is now in the design and planning phase. The team is defining how the new robotic system will be implemented.',
      question: 'What area are you most interested in contributing to?',
      choices: [
        {
          id: 'n-s2-technician',
          label: 'Evaluating the performance and functionality of different robotic components to compare design options',
          chipLabel: 'Evaluating different robotic components',
          category: 'technician',
        },
        { id: 'n-s2-specialist', label: 'Designing the end-to-end robot system, including software, materials, operational constraints, etc.', 
          chipLabel: 'Designing the end-to-end robot system',
          category: 'specialist' },
        {
          id: 'n-s2-integrator',
          label: 'Developing automation strategies and implementation plans to integrate the new system into existing workflows',
          chipLabel: 'Developing automation strategies and implementation plans',
          category: 'integrator',
        },
      ],
    },
    {
      type: 'scene',
      id: 'n-s3',
      prompt:
        'The team has entered the prototyping phase.',
      question: 'What are you most excited to work on?',
      choices: [
        {
          id: 'n-s3-integrator',
          label: 'Developing deployment plans to integrate prototype into system',
          chipLabel: 'Developing deployment plans',
          category: 'integrator',
        },
        { id: 'n-s3-technician', label: 'Assembling and testing prototype components', category: 'technician' },
        {
          id: 'n-s3-specialist',
          label: 'Programming and implementing software that controls the prototype',
          chipLabel: 'Programming and implementing software',
          category: 'specialist',
        },
      ],
    },
    {
      type: 'scene',
      id: 'n-s4',
      prompt: "During testing, a robotic arms begins behaving unexpectedly",
      question: 'How would you approach troubleshooting the issue?',
      choices: [
      {
          id: 'n-s3-technician',
          label: 'Running tests to isolate the source of the problem',
          chipLabel: 'Isolating the problem',
          category: 'technician',
        },
        { id: 'n-s3-specialist', label: "Reviewing and debugging the robot's software",
          chipLabel: 'Debugging the software',
           category: 'specialist' },
        {
          id: 'n-s3-integrator',
          label: 'Analyzing the overall workflow to identify which processes are affected by the issue',
          chipLabel: 'Analyzing the overall workflow',
          category: 'integrator',
        },
      ],
    },
    {
      type: 'scene',
      id: 'n-s5',
      prompt: 'The robotic system has been finalized and is preparing for deployment. ',
      question: 'How would you contribute to final preparations for production use',
      choices: [
        { id: 'n-s5-technician', label: 'Installing, assembling and configuring the robot to verify operational readiness', 
          chipLabel: 'Assembling the robot',
          category: 'technician' },
        { id: 'n-s5-specialist', label: 'Conducting safety checks, quality assurance checks, and final software testing/debugging', 
          chipLabel: 'Conducting safety checks, QA, and software testing',
          category: 'specialist' },
        {
          id: 'n-s5-integrator',
          label: "Running simulations to evaluate the system's performance and predict impact on production efficiency",
          chipLabel: 'Running simulations to evaluate performance and predict impact',
          category: 'integrator',
        },
      ],
    },
    {
      type: 'scene',
      id: 'n-s6',
      prompt: 'The new robot system has now been deployed and is fully operational.',
      question: 'What are you most likely doing as part of the ongoing operations',
      choices: [
        {
          id: 'n-s6-technician',
          label: 'Performing routine maintenance, minimizing downtime, and troubleshooting any issues that arise',
          chipLabel: 'Maintenance and troubleshooting',
          category: 'technician',
        },
        {
          id: 'n-s6-specialist',
          label: 'Diagnosing problems, debugging code as issues arise, and implementing improvements to optimize performance',
          chipLabel: 'Diagnosing problems, debugging code, implementing improvements',
          category: 'specialist',
        },
        { id: 'n-s6-integrator', label: 'Monitoring productivity metrics and workflow data to identify opportunities for improvement to stakeholders', 
          chipLabel: 'Monitoring metrics and analyzing workflow data',
          category: 'integrator' },
      ],
    },
    
  ],
  // technician: Q1(no-college) + Q3 + Q4 + Q5 + 7 scenes = 11. specialist/integrator:
  // Q2(4yr) + Q3 + Q4 + Q5 + 7 scenes = 11. "1-2 years" unscored keeps the three equal.
  // computeCategoryMax sums each step's per-role presence, so the Q1/Q2 branch split doesn't
  // change the ceiling.
  expectedCategoryMax: { technician: 11, specialist: 11, integrator: 11 },
  resultsCopy: {
    heading: 'Here’s how your interests match up',
    mapHint: 'Tap another role to bring it front and center, then tap a job title to learn more.',
    centerLabel: 'Your top match',
    retake: 'Retake quiz',
    cards: {
      matchLabels: ['Your top match', 'Your second closest match', 'Your third closest match'],
      stepLabel: '{index} of {total}',
      compareCta: 'Compare roles',
      mapCta: 'Skip to map',
      exploreCta: 'Explore careers',
      whyHeading: 'Why {role}?',
      collapsedLine:
        'Across the {total} moments of the quiz, {pointed} of your answers pointed toward {role}{moreThanAny}. That’s where your {pct}% comes from.',
      moreThanAny: ', more than any other role',
      seeBreakdown: 'See full breakdown',
      hideBreakdown: 'Hide breakdown',
      chosenLabel: 'What you chose',
      moreAnswers: '+{n} more answers',
      connectLabel: 'How they connected',
      openerNoun: 'opener',
      openersLabel: 'School & pay',
      momentNoun: 'moment',
      meaningLabel: 'What this all means',
      meaningText:
        'Across the {total} moments the quiz could read you, {pointed} pointed toward {role}{moreThanAny}. That’s your {pct}%. But your match is a tally, not a verdict. It’s there to help you see yourself in these roles, so keep exploring and decide what fits. Whatever you choose, RoboticsCareer.org will help you get there.',
      passedLabel: 'What you passed on',
      passedCountLabel: '{passed} of {total}',
      passedText:
        'On {passed} of the {total} moments, {role} was an option and you went another way{passedExamples}. That’s why it landed at {pct}% and not higher.',
      passedExample: ', like passing on {a} and {b}',
      roleTab: 'The role',
      skillsTab: 'Skills, path & next steps',
      descriptionHeading: 'Role description',
      dutiesHeading: 'What you’ll do',
      competenciesHeading: 'Competencies you’ll build',
      bridgeHeading: 'How to bridge the gap',
      bridgeSubtitle:
        'Training programs that get you the competencies and credentials for this path.',
      salaryLabel: 'Salary',
      educationLabel: 'Education',
      backToRole: 'Back to {role}',
      compareWithLabel: 'Compare with',
      recommendationLabel: 'Our take',
      recommendation: {
        clearWinner:
          'Your answers point more to {high}. {low} is still worth a look if it pulls at you.',
        closeLowerBarrier:
          '{lowBarrier} and {growToward} are close. {lowBarrier} is the easier place to start, since it needs less school to get going, and you can grow toward {growToward} from there.',
        closeEqualBarrier:
          'These two are close. {high} edges ahead, but either one is a solid place to start.',
      },
      backToMap: 'Back to the map',
      exploreRoleCta: 'Explore {role} careers',
      map: {
        title: 'Your Results',
        intro: 'Each path’s score is determined by how often your answers leaned toward it.',
        hint: 'Tap any circle to explore the path and the jobs inside it.',
      },
      explore: {
        jobsInPathHeading: 'Jobs in this path',
        jobsInPathCount: '{n} roles',
        roleOverviewCta: 'Role overview',
        allPathsBack: 'All paths',
        jobEyebrow: 'Job in {role}',
        jobOverviewCta: 'Job overview',
        responsibilitiesHeading: 'What you’ll do',
        overviewBack: 'Back to {role} careers',
        setTargetCta: 'Set as target role',
        overviewTabs: ['Job overview', 'Skills & competencies', 'How you fit'],
        jobSkillsHeading: 'Skills for this job',
        closeGapHeading: 'How to close the gap',
        closeGapSubtitle:
          'Training programs that build the skills and credentials this path asks for.',
        youAsHeading: 'You as a {noun}',
        trajectoryHeading: 'Where this can lead',
      },
    },
    sheet: {
      activities: 'Job activities',
      education: 'Education',
      titles: 'Common job titles',
      salary: 'Salary',
      fit: 'How you fit',
      addToProfile: 'Add this Role to your profile',
    },
  },
};
