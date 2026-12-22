import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { CarouselImage } from '@/data/types';

import './ImageCarousel.scss';

interface ImageCarouselProps {
  images: CarouselImage[];
  alt: string;
}

const ImageCarousel = ({ images, alt }: ImageCarouselProps) => {
  const [index, setIndex] = useState(0);

  const goTo = (next: number) => setIndex((next + images.length) % images.length);
  const current = images[index];

  if (images.length <= 1) {
    return (
      <figure className="image-carousel-single">
        <img src={current.src} alt={alt} className="project-detail-image" />
        {current.caption && <figcaption className="carousel-caption">{current.caption}</figcaption>}
      </figure>
    );
  }

  return (
    <div className="image-carousel">
      <figure>
        <div className="carousel-frame">
          <img
            src={current.src}
            alt={`${alt} photo ${index + 1} of ${images.length}`}
            className="project-detail-image"
          />
          <button
            type="button"
            className="carousel-arrow carousel-arrow-left"
            aria-label="Previous photo"
            onClick={() => goTo(index - 1)}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className="carousel-arrow carousel-arrow-right"
            aria-label="Next photo"
            onClick={() => goTo(index + 1)}
          >
            <ChevronRight size={22} />
          </button>
        </div>
        {current.caption && <figcaption className="carousel-caption">{current.caption}</figcaption>}
      </figure>
      <div className="carousel-dots">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            className={`carousel-dot${i === index ? ' active' : ''}`}
            aria-label={`Go to photo ${i + 1}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
