import { motion } from 'framer-motion';

interface RecipeSectionHeaderProps {
  className?: string;
  id?: string;
}

/** Section title matching mockup: bold "RECOMMENDED" + script "Recipes" */
export function RecipeSectionHeader({ className = '', id }: RecipeSectionHeaderProps) {
  return (
    <header className={`mb-6 sm:mb-8 lg:mb-10 ${className}`}>
      <motion.h2
        id={id}
        className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase tracking-wide text-brand-red sm:text-4xl lg:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        RECOMMENDED
      </motion.h2>
      <motion.p
        className="font-[family-name:var(--font-script)] -mt-1 text-2xl text-brand-red-dark sm:-mt-2 sm:text-3xl lg:text-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
        aria-label="Recipes"
      >
        Recipes
      </motion.p>
    </header>
  );
}
