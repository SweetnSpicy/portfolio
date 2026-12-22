import type { UserData } from './types';
import LettuceCut from '@assets/images/LettuceCut.png';
import LettuceCut1 from '@assets/projimages/LettuceCut1.png';
import LettuceCut2 from '@assets/projimages/LettuceCut2.png';
import LettuceCut3 from '@assets/projimages/LettuceCut3.png';
import LettuceSleep from '@assets/images/LettuceSleep.png';
import LettuceSleep1 from '@assets/projimages/LettuceSleep1.png';
import LettuceSleep2 from '@assets/projimages/LettuceSleep2.png';
import LettuceSleep3 from '@assets/projimages/LettuceSleep3.png';
import LettuceTrack from '@assets/images/LettuceTrack.png';
import LettuceTrack1 from '@assets/projimages/LettuceTrack1.png';
import LettuceTrack2 from '@assets/projimages/LettuceTrack2.png';
import LettuceTrack3 from '@assets/projimages/LettuceTrack3.png';
import LettuceTrack4 from '@assets/projimages/LettuceTrack4.png';
import LettuceTrack5 from '@assets/projimages/LettuceTrack5.png';
import LettuceTrack6 from '@assets/projimages/LettuceTrack6.png';
import LettuceRelate from '@assets/images/LettuceRelate.png';
import LettuceRelate1 from '@assets/projimages/LettuceRelate1.png';
import LettuceRelate2 from '@assets/projimages/LettuceRelate2.png';
import LettuceRelate3 from '@assets/projimages/LettuceRelate3.png';
import LettuceRoast from '@assets/images/LettuceRoast.png';
import LettuceFindLove from '@assets/images/LettuceFindLove.png';

const caully: UserData = {
  id: 'caully',
  name: "Sweetn'Spicy",
  title: 'Software Developer',
  intro:
    'Fullstack developer with 5+ years of experience shipping web applications, and a part-time digital artist.',
  links: {
    github: 'https://github.com/sweetnspicy',
    linkedin: 'https://www.linkedin.com/in/cauldierremckay/',
    email: 'mailto:cauldierremckay@gmail.com'
  },
  education: [
    {
      org: 'Rochester Institute of Technology',
      role: 'Web and mobile Computing B.S.',
      dates: '',
    },
  ],
  experience: [
    {
      org: 'Publicis Sapient',
      role: 'Associate Software Developer',
      dates: '2019 – Present',
      location: 'Arlington VA',
      details: [
        'Full-stack application development using Java/Spring Boot and React.js on AWS.',
        'Engineered secure validation systems for government and higher-education clients enforcing strict data integrity and regulatory compliance',
        'Designed and developed, from initial concept to deployment, an AI powered document retrieval tool to systematically categorize and manage information',
        'Modernized the HRSA grant application portal by refactoring and migrating a legacy system to a microservices architecture using Java 17 and Spring Boot.',
        'Improved Marriott’s reservation booking API, increasing application performance by 15% in the process.'
      ]
    }, {
      org: 'Paychex',
      role: 'Test Automation Team',
      dates: 'January 2019 -June 2019',
      details: [
        'Architected a data-driven Python automation framework to modernize legacy Selenium test suites.',
        'Collaborated with developers and QA engineers to isolate complex edge cases, reproduce defects, and improve baseline software stability.',
        'Served as Scrum Master, leading Agile ceremonies, removing technical roadblocks, and coordinating delivery across development and QA.'
      ]
    },
    {
      org: 'PAR Government Systems,',
      role: 'Quality Assurance / Stack Tester',
      dates: 'June 2017 - August 2017',
      location: 'Rome, NY',
      details: [
        'Executed security, operational, and verification testing on Air Force ATAK and WinTAK tactical software to meet Department of Defense standards.',
        'Validated real-time situational-awareness and command-and-control applications across multiple simulated hardware environments.'
      ]
    },
  ],
  projects: [
    {
      title: 'LettuceSleep',
      stack: ['Ionic', 'Angular', 'TypeScript', 'Cordova'],
      description:
        'A mobile companion for polyphasic sleepers: schedule guides, a nap timer, a sleep journal, and sounds to drift off to.',
      details: [
        'LettuceSleep is a hybrid mobile app built with Ionic 3 and Angular, packaged for phones with Cordova. It helps people experimenting with polyphasic sleep — Uberman, Everyman, Dymaxion, Biphasic and more — with a card for each schedule that links out to further reading.',
        'A 30-minute nap timer with a radial progress ring handles Everyman-style naps, a sleep journal lets you log how rested (or groggy) you feel, and an AV tab plays bundled audio and opens YouTube videos in the native player via Cordova media and YouTube plugins.',
      ],
      image: LettuceSleep,
      images: [
        { src: LettuceSleep1, caption: 'Home — sleep method cards (Monophasic, Biphasic, Uberman, Everyman 3)' },
        { src: LettuceSleep2, caption: 'Nap timer — radial countdown with schedule picker' },
        { src: LettuceSleep3, caption: 'Sleep journal — dated entries logging how each sleep felt' },
      ],
      link: 'https://github.com/SweetnSpicy/LettuceSleep',
    },
    {
      title: 'Capstone Tracker',
      stack: ['PHP', 'MySQL', 'PDO', 'Bootstrap', 'jQuery', 'DataTables'],
      description:
        'A role-based web app for tracking senior projects from proposal through grading, built for a capstone course team project.',
      details: [
        'Capstone Tracker is a PHP/MySQL admin dashboard (built on the Bootstrap 4 "SB Admin" template) with three distinct role views driven by a single login: Grad students submit a capstone proposal and pick an advising faculty member, Faculty review incoming proposal requests and track the capstones they advise, and Staff get a program-wide view to update plagiarism scores, advance project status, and manage the capstone list.',
        'The backend uses a PDO data-access layer with prepared statements and bcrypt password hashing, with project status modeled as a timestamped history (pre-proposal → committee formed → proposal approved → in progress → completed) rather than a single mutable field. DataTables powers the sortable capstone listings, and faculty get an email notification when a student submits a new proposal.',
      ],
      image: LettuceTrack,
      images: [
        { src: LettuceTrack1, caption: 'Login screen' },
        { src: LettuceTrack2, caption: 'Grad student home — capstone info and status' },
        { src: LettuceTrack3, caption: 'Grad student — create a new capstone proposal' },
        { src: LettuceTrack4, caption: 'Faculty home — advising view with capstone details' },
        { src: LettuceTrack5, caption: 'Staff home — TurnItIn score, status, and delete actions' },
        { src: LettuceTrack6, caption: 'Staff — change project status' },
      ],
      link: 'https://github.com/sweetnspicy/capstonetracker',
    },
    {
      title: 'LettuceRelate',
      stack: ['Java Swing', 'SQL', 'XML', 'Apache Ant'],
      description:
        'A Java Swing tool that reads ER-diagram .edg files and turns them into runnable SQL DDL.',
      details: [
        'EdgeConvertGUI loads an .edg ER diagram and lists its entities under "All Tables." Selecting a table shows its fields, each editable as Varchar, Boolean, Integer, or Double, with checkboxes for Primary Key and Disallow Null, and a field for a default value.',
        'A "Define Relations" tab lets you wire up foreign-key relationships between tables, and "Create DDL" generates the corresponding SQL CREATE TABLE statements — turning a hand-drawn ER diagram into a schema ready to run against a database.',
      ],
      image: LettuceRelate,
      images: [
        { src: LettuceRelate1, caption: 'Define Tables — after loading Courses.edg' },
        { src: LettuceRelate2, caption: 'Define Tables — STUDENT table selected, showing its fields' },
        { src: LettuceRelate3, caption: 'Define Relations — tables with relations (FACULTY, COURSES)' },
      ],
      link: 'https://github.com/sweetnspicy/iste422',
    },
    {
      title: 'LettuceCut',
      stack: ['html', 'css', 'javascript'],
      description:
        'My very first mobile site',
      details: [
        'The site describes various lettuce types and pairings to better enhance your salad experience.',
        'The site is very ugly. I did not know what I was doing at the time, especially around the colors and fonts. I have since learned a lot about design and color theory, and this site will be redone in the future. Mainly for the meme',
      ],
      image: LettuceCut,
      images: [
        { src: LettuceCut1, caption: 'Lettuce Source home screen' },
        { src: LettuceCut2, caption: 'Browsing lettuce varieties — Speckled Radicchio' },
        { src: LettuceCut3, caption: 'Speckled Radicchio detail — description and pairing notes' },
      ],
      link: 'https://github.com/sweetnspicy/LettuceCut',
    },
    {
      title: 'LettuceRoast',
      stack: ['Swift', 'SwiftUI'],
      description:
        'An iOS app for sending friendly insults or compliments to your friends on a shared feed — "well done, every time."',
      details: [
        'Placeholder: in-depth description of the feed — posting a roast or a compliment to a friend, reactions, and how it all ties into the LettuceDrink universe.',
      ],
      image: LettuceRoast,
      link: 'https://github.com/SweetnSpicy/LettuceRoast'
    },
    {
      title: 'LettuceFindLove',
      stack: ['Swift'],
      description:
        'An iOS app built in a weekend for a hackathon: random compliments and flirty lines to help a person find their person.',
      details: [
        'Currently dead. No access to XCode for modernizing.',
      ],
      image: LettuceFindLove,
      link: 'https://github.com/SweetnSpicy/Applemint'
    },
  ],
  showArt: true,
};

export default caully;
