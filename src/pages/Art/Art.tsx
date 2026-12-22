import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import type { UserData } from '@/data/types';

import './Art.scss';

interface GalleryImage {
  url: string;
  alt: string;
}

const loadGallery = (modules: Record<string, { default: string }>): GalleryImage[] =>
  Object.entries(modules).map(([path, module]) => ({
    url: module.default,
    alt: path.split('/').pop()?.replace(/\.[^/.]+$/, '').replace(/_/g, ' ') ?? 'Artwork',
  }));

/** Fades an image into view the first time it scrolls into the viewport. */
const RevealSection = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`art-reveal${visible ? ' is-visible' : ''}`}>
      {children}
    </div>
  );
};

const Art = ({ data }: { data: UserData }) => {
  const portraits = loadGallery(
    import.meta.glob<{ default: string }>('@assets/portraits/*.{png,jpg,jpeg,SVG}', { eager: true })
  );
  const collection = loadGallery(
    import.meta.glob<{ default: string }>('@assets/images/*.{png,jpg,jpeg,SVG}', { eager: true })
  );

  return (
    <div className="art-page">
      <header className="art-nav">
        <Link to={`/${data.id}`} className="art-nav-back">
          <ArrowLeft size={18} /> Back to Portfolio
        </Link>
        <span className="art-nav-title">Art Studio</span>
        <div className="art-nav-links">
          <a href="#art-portraits">Portraits</a>
          <a href="#art-collection">Sketches</a>
        </div>
      </header>

      <section className="art-hero">
        <h1>Art Studio (Under Maintenance)</h1>
        <p>Years of effort, one sketch at a time.</p>
      </section>

      <section className="art-bio">
        <p>
          For the last few years, I have been trying to improve my art skills. I wouldn't say
          I had a terrible foundation — I've had art classes, and with experience in frontend
          development, I understand how to make something look &ldquo;good&rdquo;, The on-paper steps that
          should be followed to make sure a drawing look nice. Obviously, that
          only gets you so far.
        </p>
        <p>
          To try and remedy this, I bought a tablet in 2020 to start drawing more. I really
          wanted to dive into the world of digital art, having only done manual methods before
          in life (unless phone web mockups count). I took a Photoshop/Illustrator class for New
          Media Design first-year students, but I didn't really make much of what I'd consider
          &ldquo;art&rdquo; — I didn't know how to draw yet, so most of what I did was photography and
          editing that into a book cover.
        </p>
        <p>
          Through sheer impatience and years of not trying seriously, I still don't think I can
          draw exactly. I can't make anything complex like a human face look 3D. Action poses,
          dark scenes, multiple people at different depths, motion — the list goes on. But I'm
          still trying, so that one day I can create something as cool as what I see online all
          the time.
        </p>
      </section>

      <section id="art-portraits" className="art-showcase">
        <h2 className="art-showcase-heading">Portraits</h2>
        {portraits.map((image) => (
          <RevealSection key={image.url}>
            <figure className="art-frame">
              <img src={image.url} alt={image.alt} loading="lazy" />
            </figure>
          </RevealSection>
        ))}
      </section>

      <section id="art-collection" className="art-showcase">
        <h2 className="art-showcase-heading">Sketches &amp; Photography</h2>
        {collection.map((image) => (
          <RevealSection key={image.url}>
            <figure className="art-frame">
              <img src={image.url} alt={image.alt} loading="lazy" />
            </figure>
          </RevealSection>
        ))}
      </section>
    </div>
  );
};

export default Art;
