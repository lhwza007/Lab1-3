import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import type { Recipe } from '../../types/recipe';
import { RecipeCard } from './RecipeCard';

interface RecipeSliderProps {
  recipes: Recipe[];
}

/**
 * Responsive Swiper carousel that auto-slides one card at a time to the left.
 * Breakpoints: Mobile 1.5 slides, Tablet 3.5, Desktop 5.5 visible.
 * Supports drag, swipe, autoplay, and keyboard navigation.
 */
export function RecipeSlider({ recipes }: RecipeSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const handleResize = () => {
      swiperRef.current?.update();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="recipe-swiper w-full" role="region" aria-label="Recipe carousel">
      <Swiper
        modules={[Autoplay, Keyboard]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView={1.5}
        spaceBetween={12}
        loop
        speed={800}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        grabCursor
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        breakpoints={{
          /* Tablet: 640px+ */
          640: {
            slidesPerView: 3.2,
            spaceBetween: 16,
          },
          /* Desktop: 1024px+ */
          1024: {
            slidesPerView: 5.2,
            spaceBetween: 20,
          },
          /* Large desktop */
          1280: {
            slidesPerView: 5.8,
            spaceBetween: 24,
          },
        }}
        className="pb-4 pt-2"
      >
        {recipes.map((recipe, index) => (
          <SwiperSlide key={recipe.id} className="!h-auto">
            <RecipeCard recipe={recipe} tabIndex={index === 0 ? 0 : -1} index={index} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
