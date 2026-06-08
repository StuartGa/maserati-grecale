import { useEffect, useState } from 'react';
import type { Testimonial } from '../types/content';

interface Props {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const total = testimonials.length;

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  function goTo(index: number) {
    setActiveIndex((index + total) % total);
  }

  const visible = isDesktop ? testimonials : [testimonials[activeIndex]];

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="p-2 text-outline hover:text-primary transition-colors hidden md:block"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Testimonio anterior"
        >
          <span className="material-symbols-outlined text-4xl">chevron_left</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 flex-1 mx-4">
          {visible.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className={`flex flex-col items-center text-center p-6 ${
                index < visible.length - 1 ? 'md:border-r border-outline-variant/30' : ''
              }`}
            >
              <div className="flex gap-1 text-secondary mb-6">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <span
                    key={starIndex}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-body-lg italic text-on-surface mb-6">"{testimonial.quote}"</p>
              <p className="text-label-sm text-secondary uppercase tracking-widest">
                — {testimonial.author}
              </p>
              <p className="text-sm text-outline mt-1">{testimonial.role}</p>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="p-2 text-outline hover:text-primary transition-colors hidden md:block"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Siguiente testimonio"
        >
          <span className="material-symbols-outlined text-4xl">chevron_right</span>
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-8 md:hidden">
        {testimonials.map((testimonial, index) => (
          <button
            key={testimonial.id}
            type="button"
            className={`w-2 h-2 rounded-full transition-colors ${
              index === activeIndex ? 'bg-secondary' : 'bg-outline-variant'
            }`}
            onClick={() => goTo(index)}
            aria-label={`Ver testimonio de ${testimonial.author}`}
          />
        ))}
      </div>
    </div>
  );
}
