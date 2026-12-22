import type { UserData } from './types';
import FredLogo from '@assets/images/FredLogo.png';
import TypeCastingDuel from '@assets/images/TypeCastingDuel.png';
import TypeCastingDuel1 from '@assets/projimages/TypeCastingDuel1.png';
import TypeCastingDuel2 from '@assets/projimages/TypeCastingDuel2.png';
import TypeCastingDuel3 from '@assets/projimages/TypeCastingDuel3.png';
import TypeCastingDuel4 from '@assets/projimages/TypeCastingDuel4.png';


const fred: UserData = {
  id: 'fred',
  name: 'Frederson',
  title: 'CS Kid',
  intro:
    'Software Engineering co-op student at McGill University who likes building things for the web. Currently hunting for that first internship.',
  links: {
    github: 'https://github.com/Frederic-Yao',
    linkedin: 'https://www.linkedin.com/in/frederic-yao-814b45383/',
    email: 'mailto:fredericyao@outlook.com',
  },
  education: [
    {
      org: 'McGill University',
      role: 'B.Eng. in Software Engineering (Co-op)',
      dates: 'Expected May 2029',
      location: 'Montreal, QC',
    },
    {
      org: 'Cegep Heritage College',
      role: "DEC in Science — Diplôme d'Études Collégiales",
      dates: 'Aug. 2023 – May 2025',
      location: 'Gatineau, QC',
    },
  ],
  experience: [
    {
      org: 'Your company here',
      role: 'First co-op position',
      dates: '20XX',
      details: ['Placeholder: what you built and shipped there.'],
    },
  ],
  projects: [
    {
      title: 'Sage',
      stack: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Claude API'],
      description:
        'A patient-held health passport app: a conversational AI intake, prescription scanning, and drug-interaction checks, all stored locally on-device.',
      details: [
        'Sage helps people carry their full health history with them instead of repeating it at every visit. A Claude-powered chat interface extracts medical info naturally, an OCR camera flow scans and parses prescription labels, and new medications get checked against existing ones for interactions, allergies, and FDA warnings via OpenFDA data.',
        'Everything — conditions, medications, allergies, procedures, family history, injuries, appointments — lives in an 8-table SQLite database on the phone, privacy-first. Sharing is opt-in only: a PDF export or a 24-hour temporary link with a QR code, backed by Vercel serverless functions and Upstash Redis.',
      ],
      image: FredLogo,
      link: 'https://github.com/Frederic-Yao/Sage',
    },
    {
      title: 'JARVIS Voice Assistant',
      stack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Claude API'],
      description:
        'A voice assistant for Meta Ray-Ban glasses: say "Jarvis," ask a question, get a Claude-powered answer.',
      details: [
        'An offline wake-word detector (Picovoice Porcupine) listens for "Jarvis," then the app records audio and ships it to a Node/Express backend, where OpenAI Whisper transcribes it and Claude generates the response.',
        'The mobile client is React Native/Expo/TypeScript; the backend runs on a DigitalOcean VPS, with EAS Build handling the iOS build pipeline.',
      ],
      image: FredLogo,
      link: 'https://github.com/Frederic-Yao/JARVIS-voice-assistant',
    },
    {
      title: 'The Type Casting Duel',
      stack: ['HTML', 'CSS', 'JavaScript'],
      description:
        'A browser-based typing game that turns a typing test into a magical duel between the player and the computer.',
      details: [
        'Typing accuracy drives an animated spell-casting clash between two characters, with Easy/Medium/Hard difficulty tuning the computer opponent and separate common-vocabulary and fantasy-themed word sets.',
        'Built with vanilla HTML/CSS/JS — no frameworks or dependencies — with a custom font and video/GIF-based character animations for the menu, countdown, play, and results states.',
      ],
      image: TypeCastingDuel,
      images: [
        { src: TypeCastingDuel1, caption: 'Main Menu — choose difficulty and word set' },
        { src: TypeCastingDuel2, caption: 'Gameplay — typing the prompt word to cast a spell' },
        { src: TypeCastingDuel3, caption: 'Player wins — speed shown in WPM' },
        { src: TypeCastingDuel4, caption: 'Computer wins' },
      ],
      link: 'https://frederic-yao.github.io/The-Type-Casting-Duel/',
    },
    {
      title: 'Six-Eyes',
      stack: ['Python', 'pandas', 'NumPy', 'SciPy'],
      description:
        'An NBA player-props evaluation pipeline: rolling-average projections adjusted for matchups, compared against the betting line.',
      details: [
        'Six-Eyes pulls player and team game logs via nba_api, caching them locally as CSVs to dodge the API\'s rate limits, then builds prop projections from rolling averages adjusted for matchup context and back-to-back fatigue.',
        'Model probabilities get compared against implied odds to surface props with positive expected value — though full automation is capped by how aggressively the NBA stats API throttles high-volume requests.',
      ],
      image: FredLogo,
      link: 'https://github.com/Frederic-Yao/Six-Eyes',
    },
  ],
};

export default fred;
