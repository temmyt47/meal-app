import React, { useEffect, useState } from 'react';
import styles from './RecipeModal.module.css';

export default function RecipeModal({ meal, onClose }) {
  const [recipe, setRecipe] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    fetchRecipe();
    return () => { document.body.style.overflow = ''; };
  }, []);

  const fetchRecipe = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/.netlify/functions/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{
            role: 'user',
            content: `Give me a full, detailed recipe for "${meal.name}" (${meal.calories} kcal${meal.isNigerian ? ', a Nigerian dish' : ''}). 
Include:
1. Ingredients list with quantities
2. Step-by-step cooking instructions
3. Nutritional highlights
4. Any tips for keeping it healthy and low calorie

Format clearly with section headers using ### markdown.`
          }]
        })
      });
      const data = await res.json();
      const text = data.content?.filter(b => b.type === 'text').map(b => b.text).join('') || '';
      setRecipe(text);
    } catch (e) {
      setError('Could not load the recipe. Please try again.');
    }
    setLoading(false);
  };

  const renderRecipe = (text) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('### ')) return <h3 key={i} className={styles.h3}>{line.replace('### ', '')}</h3>;
      if (line.startsWith('## ')) return <h2 key={i} className={styles.h2}>{line.replace('## ', '')}</h2>;
      if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className={styles.bold}>{line.replace(/\*\*/g, '')}</p>;
      if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className={styles.li}>{line.replace(/^[-*] /, '')}</li>;
      if (/^\d+\./.test(line)) return <li key={i} className={styles.liNum}>{line.replace(/^\d+\.\s*/, '')}</li>;
      if (line.trim() === '') return <div key={i} className={styles.spacer} />;
      return <p key={i} className={styles.p}>{line}</p>;
    });
  };

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.emoji}>{meal.emoji}</span>
            <div>
              <h2 className={styles.title}>{meal.name}</h2>
              <span className={styles.calBadge}>🔥 {meal.calories} kcal</span>
              {meal.isNigerian && <span className={styles.nigerianBadge}>🇳🇬 Nigerian</span>}
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className={styles.macros}>
          <div className={styles.macroItem}><span className={styles.macroLabel}>Protein</span><span className={styles.macroVal}>{meal.protein}</span></div>
          <div className={styles.macroItem}><span className={styles.macroLabel}>Carbs</span><span className={styles.macroVal}>{meal.carbs}</span></div>
          <div className={styles.macroItem}><span className={styles.macroLabel}>Fat</span><span className={styles.macroVal}>{meal.fat}</span></div>
        </div>

        <div className={styles.body}>
          {loading && (
            <div className={styles.loadingState}>
              <div className={styles.spinner} />
              <p>Preparing your recipe...</p>
            </div>
          )}
          {error && <p className={styles.error}>{error}</p>}
          {!loading && !error && (
            <div className={styles.recipeContent}>{renderRecipe(recipe)}</div>
          )}
        </div>
      </div>
    </div>
  );
}
