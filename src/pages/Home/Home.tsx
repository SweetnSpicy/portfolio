import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../contexts/UserContext';
import SplashCard from '../../components/SplashCard';
import { splashCards } from '../../data/splashCards';
import CaullyLogo from '../../assets/images/CaullyLogo.png';
import FredLogo from '../../assets/images/FredLogo.png';

import './Home.scss';

const PAN_MS = 750;

const Button = ({ label, onClick, className }: { label: string; onClick: () => void; className?: string }) => (
  <button onClick={onClick} className={`bg-terracotta text-cream px-6 py-3 rounded${className ? ` ${className}` : ''}`}>
    {label}
  </button>
);

const TAGLINE =
  'We just two guys working on this site so we can make big money pls and thank you hire us google and give us like 200k pls and ty';

const Home = () => {
  const { setUserName } = useUser();
  const [panningTo, setPanningTo] = useState<'caully' | 'fred' | null>(null);
  const navigate = useNavigate();

  const handleClick = (user: 'caully' | 'fred', page: string) => {
    setUserName(user);
    setPanningTo(user);

    setTimeout(() => navigate(page, { state: { fromSplash: true } }), PAN_MS);
  };

  return (
    <div className={`splash${panningTo ? ` panning-${panningTo}` : ''}`}>
      <div className="splash__track">
        <div className="splash__panel splash__panel--caully">
          <button
            type="button"
            className="splash__logo-button"
            onClick={() => handleClick('caully', '/caully')}
            aria-label="Caully"
          >
            <img className="splash__logo" src={CaullyLogo} alt="" />
          </button>
          <SplashCard {...splashCards.caully} className="card--caully" />
          <Button className="splash__cta" onClick={() => handleClick('caully', '/caully')} label="Caully" />
        </div>
        <div className="splash__panel splash__panel--fred">
          <button
            type="button"
            className="splash__logo-button"
            onClick={() => handleClick('fred', '/fred')}
            aria-label="Fred"
          >
            <img className="splash__logo" src={FredLogo} alt="" />
          </button>
          <SplashCard {...splashCards.fred} className="card--fred" />
          <Button className="splash__cta" onClick={() => handleClick('fred', '/fred')} label="Fred" />
        </div>
        <p className="splash__tagline text-terracotta">{TAGLINE}</p>
      </div>
    </div>
  );
}

export default Home;
