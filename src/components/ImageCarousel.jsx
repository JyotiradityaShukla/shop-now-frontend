import { useState } from 'react';

const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

export default function ImageCarousel({ images = [] }) {
  const [idx, setIdx] = useState(0);
  const imgs = images.length ? images : [FALLBACK];

  const prev = () => setIdx((i) => (i - 1 + imgs.length) % imgs.length);
  const next = () => setIdx((i) => (i + 1) % imgs.length);

  return (
    <div className="carousel">
      <img
        className="carousel__img"
        src={imgs[idx]}
        alt={`Product image ${idx + 1}`}
        onError={(e) => { e.target.src = FALLBACK; }}
      />
      {imgs.length > 1 && (
        <>
          <button className="carousel__btn carousel__btn--prev" onClick={prev} aria-label="Previous">‹</button>
          <button className="carousel__btn carousel__btn--next" onClick={next} aria-label="Next">›</button>
          <div className="carousel__dots">
            {imgs.map((_, i) => (
              <div
                key={i}
                className={`carousel__dot${i === idx ? ' active' : ''}`}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
