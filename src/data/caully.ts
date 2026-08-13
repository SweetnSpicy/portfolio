import type { UserData } from './types';
import Latto from '@assets/images/Latto.png';

const caully: UserData = {
  id: 'caully',
  name: "Sweetn'Spicy",
  title: 'Software Developer',
  intro:
    'Fullstack developer with 5+ years of experience shipping web applications, and a part-time digital artist.',
  links: {
    github: 'https://github.com/sweetnspicy',
    linkedin: 'https://www.linkedin.com/in/cauldierremckay/',
    email: 'cauldierremckay@gmail.com'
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
      org: 'Career Break',
      role: '',
      dates: '2024 - Present'
    },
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
      role: '',
      dates: ''
    }, 
    {
      org: 'PAR Government Systems,',
      role: 'Quality Assurance / Stack Tester',
      dates: 'June 2017 - August 2017',
      location: 'Rome, NY',
      details: [
        'Executed security, operational, and verification testing on Air Force ATAK and Win-TAK tactical software to meet Department of Defense standards',
        'Validated real-time situational awareness and command-and-control applications across multiple simulated hardware setups',
        'Worked with software developers to reproduce bugs, resolve application defects, and refine UX workflows.'
      ]
    },
  ],
  projects: [
    {
      title: 'Project title',
      stack: ['skills', 'used'],
      description: 'Description of said project.',
      details: [
        'Placeholder: in-depth description shown when the post-it is peeled open.',
      ],
      image: Latto,
      link: 'https://github.com/sweetnspicy',
    },
  ],
  showArt: true,
};

export default caully;
