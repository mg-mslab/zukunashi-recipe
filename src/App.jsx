import { useState } from 'react';
import './index.css';
import { moods, recipes } from './data';

function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [currentRecipe, setCurrentRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleMoodSelect = (moodId) => {
    setSelectedMood(moodId);
    setIsLoading(true);
    setCurrentRecipe(null);
    
    // ちょっとした演出・アニメーションとして意図的なディレイを入れる
    setTimeout(() => {
      // 選択した気分に合致するレシピを抽出（複数ある場合はランダム）
      const matchingRecipes = recipes.filter(r => r.moods.includes(moodId));
      let recipe;
      
      if (matchingRecipes.length > 0) {
        const randomIndex = Math.floor(Math.random() * matchingRecipes.length);
        recipe = matchingRecipes[randomIndex];
      } else {
        // Fallback
        recipe = recipes[0];
      }
      
      setCurrentRecipe(recipe);
      setIsLoading(false);
    }, 800);
  };

  const handleBack = () => {
    setSelectedMood(null);
    setCurrentRecipe(null);
  };

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">ずくなしレシピ</h1>
        <p className="app-subtitle">ずく（やる気）ゼロでも作れる限界飯</p>
      </header>

      {!selectedMood && (
        <div className="glass-container">
          <h2 className="recipe-title" style={{textAlign: 'center', fontSize: '1.3rem', marginBottom: '1.5rem'}}>今の気分は？</h2>
          <div className="mood-grid">
            {moods.map((mood) => (
              <button
                key={mood.id}
                className="glass-button"
                onClick={() => handleMoodSelect(mood.id)}
              >
                <span>{mood.emoji}</span>
                <span>{mood.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {isLoading && (
        <div className="glass-container" style={{textAlign: 'center', padding: '3rem 2rem'}}>
          <h2 style={{color: 'var(--primary-color)', animation: 'pulse 1.5s infinite'}}>限界を超越中...</h2>
          <p style={{color: 'var(--text-light)', marginTop: '0.5rem'}}>最高にずくなしなご飯を探しています</p>
          <style>{"@keyframes pulse { 0% { opacity: 0.6; } 50% { opacity: 1; transform: scale(1.05); } 100% { opacity: 0.6; } }"}</style>
        </div>
      )}

      {!isLoading && currentRecipe && (
        <div className="glass-container recipe-card">
          <div className="recipe-meta">
            <span className="meta-badge">⏱️ {currentRecipe.time}</span>
            <span className="meta-badge">🍳 {currentRecipe.tools}</span>
          </div>

          <h2 className="recipe-title">{currentRecipe.title}</h2>

          <h3 className="recipe-section-title">材料</h3>
          <ul className="ingredient-list">
            {currentRecipe.ingredients.map((ing, idx) => (
              <li key={idx}>{ing}</li>
            ))}
          </ul>

          <h3 className="recipe-section-title">作り方</h3>
          <ol className="step-list">
            {currentRecipe.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>

          {currentRecipe.message && (
            <div className="recipe-message">
              {currentRecipe.message}
            </div>
          )}

          <button className="glass-button back-button" onClick={handleBack}>
            ← 別の気分を選ぶ
          </button>
        </div>
      )}
    </>
  );
}

export default App;
