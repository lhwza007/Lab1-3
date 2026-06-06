import { motion } from 'framer-motion';
import type { Recipe } from '../../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  tabIndex?: number;
  index?: number;
}

/**
 * Individual recipe card with image overlay, title, duration and servings.
 * Hover: subtle lift, elegant shadow, smooth image zoom, shimmer shine.
 * Border radius applied to all corners (top and bottom).
 */
export function RecipeCard({ recipe, tabIndex = 0, index = 0 }: RecipeCardProps) {
  return (
    <motion.article
      className="recipe-card"
      tabIndex={tabIndex}
      aria-label={`${recipe.title}, ${recipe.duration}, ${recipe.servings}`}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: 'easeOut',
      }}
    >
      {/* Image container with zoom on hover */}
      <div className="recipe-card__image-wrapper">
        <img
          src={recipe.image}
          alt={recipe.title}
          loading="lazy"
          className="recipe-card__image"
        />

        {/* Shimmer shine overlay */}
        <div className="recipe-card__shine" />

        {/* Dark gradient overlay for text legibility */}
        <div className="recipe-card__overlay">
          <h3 className="recipe-card__title">
            {recipe.title}
          </h3>
          <p className="recipe-card__meta">
            {recipe.duration} | {recipe.servings}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
