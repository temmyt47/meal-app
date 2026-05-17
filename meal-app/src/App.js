import React, { useState } from 'react';
import FilterPanel from './components/FilterPanel';
import MealCard from './components/MealCard';
import RecipeModal from './components/RecipeModal';
import styles from './App.module.css';

const DEFAULT_FILTERS = {
  mealType: 'any',
  cuisine: 'any',
  calories: 500,
  cookTime: 30,
  dietTags: [],
};

export default function App() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [hasGenerated, setHasGenerated] = useState(false);

  const buildPrompt = () => {
    const { mealType, cuisine, calories, cookTime, dietTags } = filters;
    const dietStr = dietTags.length ? dietTags.join(', ') : 'no specific diet';
    const cuisineStr = cuisine === 'any' ? 'any cuisine' : cuisine;
    const mealStr = mealType === 'any' ? 'any meal type' : mealType;

    const nigerianNote = cuisine === 'nigerian'
      ? 'Focus on authentic Nigerian dishes such as pepper soup, vegetable soups (edikaikong, efo riro), moi moi, grilled tilapia, garden egg stew, ugba salad, lean suya, or light pottage. Keep them healthy and low calorie.'
      : '';

    return `You are a nutritionist AI specialising in healthy low calorie meals from around the world. Suggest exactly 4 healthy low calorie meals.
Constraints: max ${calories} calories each, max ${cookTime} min cook time, ${mealStr}, ${cuisineStr} cuisine, dietary: ${dietStr}.
${nigerianNote}

Respond ONLY with valid JSON, no markdown, no extra text:
{"meals":[{"name":"...","emoji":"...","calories":number,"protein":"Xg","carbs":"Xg","fat":"Xg","description":"1 sentence under 20 words","tip":"short cooking tip","isNigerian":boolean}]}`;
  };

  const generateMeals = async () => {
    setLoading(true);
    setError('');
    setMeals([]);
    setHasGenerated(true);

    try {
      const res = await fetch('/.netlify/functions/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: buildPrompt() }]
        })
      });

      if (!res.ok) throw new Error('API error ' + res.status);
      const data = await res.json();

      if (data.error) throw new Error(data.error);

      const raw = data.content?.filter(b => b.type === 'text').map(b => b.text).join('') || '';
      const clean = raw.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setMeals(parsed.meals || []);
    } catch (e) {
      setError('Something went wrong generating meals. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🥗</span>
            <span className={styles.logoText}>NourishAI</span>
          </div>
          <p className={styles.tagline}>Low calorie. High flavour. Every cuisine.</p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>

          <div className={styles.hero}>
            <h1 className={styles.heroTitle}>
              Find your perfect<br />
              <em>healthy meal</em>
            </h1>
            <p className={styles.heroSub}>
              Set your preferences and let AI suggest delicious low calorie meals —
              from Mediterranean classics to authentic Nigerian dishes.
            </p>
          </div>

          <FilterPanel filters={filters} onChange={setFilters} />

          {error && (
            <div className={styles.errorBox} role="alert">{error}</div>
          )}

          <button
            className={styles.generateBtn}
            onClick={generateMeals}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className={styles.btnSpinner} />
                Finding meals…
              </>
            ) : (
              '✨ Generate meal ideas'
            )}
          </button>

          {loading && (
            <div className={styles.skeletonGrid}>
              {[0,1,2,3].map(i => (
                <div key={i} className={styles.skeleton}>
                  <div className={styles.skeletonEmoji} />
                  <div className={styles.skeletonLine} style={{ width: '70%', height: 18 }} />
                  <div className={styles.skeletonLine} style={{ width: '40%', height: 14 }} />
                  <div className={styles.skeletonLine} style={{ width: '90%', height: 12 }} />
                  <div className={styles.skeletonLine} style={{ width: '85%', height: 12 }} />
                  <div className={styles.skeletonMacros} />
                </div>
              ))}
            </div>
          )}

          {!loading && meals.length > 0 && (
            <>
              <p className={styles.resultsLabel}>
                {meals.length} meals found
                {filters.cuisine !== 'any' ? ` · ${filters.cuisine} cuisine` : ''}
                {' '}· up to {filters.calories} kcal
              </p>
              <div className={styles.mealsGrid}>
                {meals.map((meal, i) => (
                  <MealCard
                    key={i}
                    meal={meal}
                    onViewRecipe={setSelectedMeal}
                  />
                ))}
              </div>
            </>
          )}

          {!loading && hasGenerated && meals.length === 0 && !error && (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🍽️</span>
              <p>No meals found. Try adjusting your filters.</p>
            </div>
          )}

          {!hasGenerated && !loading && (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateIcons}>
                <span>🥗</span><span>🍲</span><span>🥘</span><span>🍱</span>
              </div>
              <p>Choose your preferences above and hit <strong>Generate</strong> to get AI-powered meal ideas.</p>
            </div>
          )}

        </div>
      </main>

      <footer className={styles.footer}>
        <p>Powered by Claude AI · Eat well, live well 🌿</p>
      </footer>

      {selectedMeal && (
        <RecipeModal meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
      )}
    </div>
  );
}
