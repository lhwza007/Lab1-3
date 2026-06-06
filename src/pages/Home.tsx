import { RecommendedRecipes } from '../components/RecommendedRecipes/RecommendedRecipes';
import { recipes } from '../data/recipes';

/** Home page — showcases the Recommended Recipes section */
export function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <RecommendedRecipes recipes={recipes} />

      {/* Placeholder content below the wave to demonstrate section transition */}
      <section className="bg-white px-4 py-16 text-center sm:px-6 lg:px-10">
        <p className="text-sm text-gray-400">
          More content below the recipe section
        </p>
      </section>
    </main>
  );
}
