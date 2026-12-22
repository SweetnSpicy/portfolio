import type { SplashCardData } from '@/data/splashCards';

interface SplashCardProps extends SplashCardData {
  className?: string;
}

const SplashCard = ({ name, title, desc, className }: SplashCardProps) => (
  <div className={`card${className ? ` ${className}` : ''}`}>
    <h1 className="text-forest">{name}</h1>
    <h2 className="text-forest">{title}</h2>
    <p className="text-forest">{desc}</p>
  </div>
);

export default SplashCard;
