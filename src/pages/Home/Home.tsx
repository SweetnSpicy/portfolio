import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../contexts/UserContext';
import PaperAirplane from '../../components/PaperAirplane';
import CaullyLogo from '../../assets/images/CaullyLogo.png';
import FredLogo from '../../assets/images/FredLogo.png';

const Card = ({ name, title, desc }: { name: string; title: string; desc: string }) => (
  <div className="card">
    <h1 className="text-forest">{name}</h1>
    <h2 className="text-forest">{title}</h2>
    <p className="text-forest">{desc}</p>
  </div>
);

const Button = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button onClick={onClick} className="bg-terracotta text-cream px-6 py-3 rounded">
    {label}
  </button>
);

const Home = () => {
  const { setUserName } = useUser();
  const [triggerFlight, setTriggerFlight] = useState(false);
  const [flightDirection, setFlightDirection] = useState<'left' | 'right'>('left');
  const navigate = useNavigate();

  const handleClick = (user: string, page: string) => {
    setUserName(user);
    setFlightDirection(user === 'caully' ? 'left' : 'right');
    setTriggerFlight(true);

    setTimeout(() => navigate(page), 2000);
  };

  return (
    <div className="splash">
      <div className="cards-container">
        <Card name="Sweetn'Spicy" title="Software Developer" desc="5+ years of fullstack development experience" />
        <Card name="Frederson" title="CS Kid" desc="Something about CS kids" />
        <img className="splash__logo splash__logo--caully" src={CaullyLogo} alt="" />
        <img className="splash__logo splash__logo--fred" src={FredLogo} alt="" />

      </div>

      <p className="text-terracotta flex justify-center mt-60">
        We just two guys working on this site so we can make big money pls and thank you hire us google and give us like 200k pls and ty
      </p>

      <PaperAirplane imageSrc={CaullyLogo} trigger={triggerFlight} direction={flightDirection} />

      <div className="fixed bottom-0 left-0 right-0 flex justify-between p-8">
        <Button onClick={() => handleClick('caully', '/caully')} label="Caully (add animation)" />
        <Button onClick={() => handleClick('fred', '/fred')} label="Fred (add animation)" />
      </div>
    </div>
  );
}

export default Home;
