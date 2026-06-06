import { motion } from 'framer-motion';
import type { Recipe } from '../../types/recipe';
import { SectionContainer } from '../SectionContainer';
import { BackgroundDecoration } from '../BackgroundDecoration';
import { RecipeSectionHeader } from './RecipeSectionHeader';
import { RecipeSlider } from './RecipeSlider';

interface RecommendedRecipesProps {
  recipes: Recipe[];
}

/** Main "RECOMMENDED Recipes" section with background, header, carousel, and wave */
export function RecommendedRecipes({ recipes }: RecommendedRecipesProps) {
  return (
    <section
      className="relative overflow-hidden bg-cream pb-0 pt-10 sm:pt-14 lg:pt-16"
      aria-labelledby="recommended-recipes-heading"
    >
      <BackgroundDecoration />

      <SectionContainer className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <RecipeSectionHeader id="recommended-recipes-heading" />
          <RecipeSlider recipes={recipes} />
        </motion.div>
      </SectionContainer>

      {/* Wave shape transition at the bottom */}
      <div className="relative z-10 mt-10 sm:mt-14 lg:mt-16" aria-hidden="true">
        <svg
          className="block w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,70 L1440,120 L0,120 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
