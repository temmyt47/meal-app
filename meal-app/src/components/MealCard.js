import React, { useState } from 'react';
import styles from './MealCard.module.css';

export default function MealCard({ meal, onViewRecipe }) {
  const [saved, setSaved] = useState(false);

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.emoji}>{meal.emoji || '🍽️'}</span>
        <button
          className={`${styles.saveBtn} ${saved ? styles.saved : ''}`}
          onClick={() => setSaved(!saved)}
          aria-label={saved ? 'Remove from saved' : 'Save meal'}
          title={saved ? 'Saved!' : 'Save'}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>

      {meal.isNigerian && (
        <span className={styles.badge}>🇳🇬 Nigerian</span>
      )}

      <h3 className={styles.name}>{meal.name}</h3>

      <div className={styles.calRow}>
        <span className={styles.calIcon}>🔥</span>
        <span className={styles.cal}>{meal.calories} kcal</span>
      </div>

      <p className={styles.desc}>{meal.description}</p>

      <div className={styles.macros}>
        <span className={styles.macro}>
          <span className={styles.macroLabel}>Protein</span>
          <span className={styles.macroVal}>{meal.protein}</span>
        </span>
        <span className={styles.macroDivider} />
        <span className={styles.macro}>
          <span className={styles.macroLabel}>Carbs</span>
          <span className={styles.macroVal}>{meal.carbs}</span>
        </span>
        <span className={styles.macroDivider} />
        <span className={styles.macro}>
          <span className={styles.macroLabel}>Fat</span>
          <span className={styles.macroVal}>{meal.fat}</span>
        </span>
      </div>

      {meal.tip && (
        <div className={styles.tip}>
          <span className={styles.tipIcon}>💡</span>
          <span>{meal.tip}</span>
        </div>
      )}

      <button className={styles.recipeBtn} onClick={() => onViewRecipe(meal)}>
        View full recipe →
      </button>
    </div>
  );
}
