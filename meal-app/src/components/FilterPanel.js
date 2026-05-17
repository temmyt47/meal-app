import React from 'react';
import styles from './FilterPanel.module.css';

const CUISINES = [
  { value: 'any', label: 'Any cuisine' },
  { value: 'nigerian', label: '🇳🇬 Nigerian' },
  { value: 'mediterranean', label: '🫒 Mediterranean' },
  { value: 'asian', label: '🥢 Asian' },
  { value: 'mexican', label: '🌮 Mexican' },
  { value: 'american', label: '🦅 American' },
  { value: 'indian', label: '🍛 Indian' },
];

const MEAL_TYPES = [
  { value: 'any', label: 'Any meal' },
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snack' },
];

const DIET_TAGS = [
  { value: 'vegetarian', label: '🥦 Vegetarian' },
  { value: 'vegan', label: '🌱 Vegan' },
  { value: 'gluten-free', label: '🌾 Gluten-free' },
  { value: 'dairy-free', label: '🥛 Dairy-free' },
  { value: 'high-protein', label: '💪 High-protein' },
  { value: 'low-carb', label: '🥩 Low-carb' },
  { value: 'keto', label: '🧀 Keto' },
];

export default function FilterPanel({ filters, onChange }) {
  const { mealType, cuisine, calories, cookTime, dietTags } = filters;

  const toggleTag = (tag) => {
    const next = dietTags.includes(tag)
      ? dietTags.filter((t) => t !== tag)
      : [...dietTags, tag];
    onChange({ ...filters, dietTags: next });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label className={styles.label}>Meal type</label>
          <select
            className={styles.select}
            value={mealType}
            onChange={(e) => onChange({ ...filters, mealType: e.target.value })}
          >
            {MEAL_TYPES.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Cuisine</label>
          <select
            className={styles.select}
            value={cuisine}
            onChange={(e) => onChange({ ...filters, cuisine: e.target.value })}
          >
            {CUISINES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            Max calories
            <span className={styles.rangeVal}>{calories} kcal</span>
          </label>
          <input
            type="range" min="150" max="800" step="50"
            value={calories}
            onChange={(e) => onChange({ ...filters, calories: Number(e.target.value) })}
            className={styles.range}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            Cook time
            <span className={styles.rangeVal}>{cookTime} min</span>
          </label>
          <input
            type="range" min="5" max="60" step="5"
            value={cookTime}
            onChange={(e) => onChange({ ...filters, cookTime: Number(e.target.value) })}
            className={styles.range}
          />
        </div>
      </div>

      <p className={styles.sectionLabel}>Dietary preferences</p>
      <div className={styles.tags}>
        {DIET_TAGS.map((t) => (
          <button
            key={t.value}
            className={`${styles.tag} ${dietTags.includes(t.value) ? styles.tagActive : ''}`}
            onClick={() => toggleTag(t.value)}
            aria-pressed={dietTags.includes(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
