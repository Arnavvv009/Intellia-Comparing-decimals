import React, { useEffect } from 'react';
import Mascot from '../shared/Mascot';

const getBadgeIcon = (id) => {
  switch (id) {
    case 'decimal_spotter': return '🔍';
    case 'place_value_pro': return '✏️';
    case 'decimal_master': return '👑';
    case 'perfect_world': return '🎯';
    case 'streak_legend': return '🔥';
    case 'real_world_champion': return '🌍';
    case 'decimal_explorer': return '🔢';
    case 'full_journey': return '🎓';
    default: return '⭐';
  }
};

const getBadgeLabel = (id) => {
  switch (id) {
    case 'decimal_spotter': return 'Decimal Spotter';
    case 'place_value_pro': return 'Place Value Pro';
    case 'decimal_master': return 'Decimal Master';
    case 'perfect_world': return 'Perfect World';
    case 'streak_legend': return 'Streak Legend';
    case 'real_world_champion': return 'Real World Champion';
    case 'decimal_explorer': return 'Decimal Explorer';
    case 'full_journey': return 'Full Journey';
    default: return 'Badge Unlocked';
  }
};

const WORLD_DATA = [
  { name: "Place Value Point", emoji: "🔢" },
  { name: "Tenths Face-off", emoji: "🥊" },
  { name: "Hundredths Arena", emoji: "🏟️" },
  { name: "Thousandths Precision Lab", emoji: "🔬" },
  { name: "Zero Padding Workshop", emoji: "🏭" },
  { name: "Ordering Decimals Factory", emoji: "📊" },
  { name: "Real World Decimal Race", emoji: "🏃" },
  { name: "Rounding & Estimating Lab", emoji: "🎯" },
  { name: "Decimal vs Fraction Bridge", emoji: "🌉" },
  { name: "Mystery Decimal Palace", emoji: "🎪" },
];

const REFLECTION_PROMPTS = [
  "Tell me one real-life moment where comparing decimals matters!",
  "What's the first thing you should compare when comparing two decimals?",
  "Can you explain, in your own words, why 3.5 is bigger than 3.45?",
  "Why doesn't adding a zero to the end of a decimal change its value?",
  "How would you order 3 decimals from smallest to largest?"
];

export default function ReflectPhase({
  xp, totalStars, unlockedBadges, worldScores, correctAnswers,
  onReset, playSound, speak, unlockBadge
}) {
  useEffect(() => {
    unlockBadge('full_journey');
  }, []);

  const getStarRating = (score) => {
    if (score === null) return 0;
    if (score >= 9) return 3;
    if (score >= 7) return 2;
    if (score >= 5) return 1;
    return 0;
  };

  const totalStarsEarned = worldScores.reduce((acc, score) => acc + getStarRating(score), 0);
  const worldsCompleted = worldScores.filter(score => score !== null).length;

  return (
    <div className="main-card" style={{ minHeight: '520px' }}>
      <Mascot mood="excited" bubble="Amazing work! Let's reflect a little! 📋" />

      <h2 style={{ color: 'var(--accent-gold)', fontSize: '28px', fontWeight: 'bold', textAlign: 'center', marginBottom: '24px' }}>
        Your Performance!
      </h2>

      <div className="results-stats-row" style={{ marginBottom: '32px' }}>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>⭐</div>
          <div className="results-stat-val">{totalStarsEarned}</div>
          <div className="results-stat-label">Total Stars</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>✅</div>
          <div className="results-stat-val">{correctAnswers}</div>
          <div className="results-stat-label">Correct Answers</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>🌍</div>
          <div className="results-stat-val">{worldsCompleted}/10</div>
          <div className="results-stat-label">Worlds Completed</div>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', fontSize: '18px', textAlign: 'center' }}>
          World Progress
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', justifyContent: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
          {WORLD_DATA.map((world, idx) => {
            const stars = getStarRating(worldScores[idx]);
            const completed = worldScores[idx] !== null;
            return (
              <div key={idx} style={{ background: completed ? 'rgba(255, 190, 26, 0.15)' : 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', padding: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '20px' }}>{world.emoji}</span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[0, 1, 2].map(i => (
                    <span key={i} style={{ fontSize: '10px', opacity: i < stars ? 1 : 0.2 }}>☆</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {unlockedBadges.length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', fontSize: '18px', textAlign: 'center' }}>
            Badges Earned
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {unlockedBadges.map((id) => (
              <div key={id} style={{ background: 'rgba(255, 190, 26, 0.12)', border: '1px solid rgba(255, 190, 26, 0.3)', borderRadius: '12px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '700', color: 'var(--accent-gold)' }}>
                <span style={{ fontSize: '18px' }}>{getBadgeIcon(id)}</span>
                {getBadgeLabel(id)}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <h3 style={{ color: 'var(--accent-gold)', fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
          Time to Reflect!
        </h3>
        <p style={{ color: 'var(--text-muted-lavender)', fontSize: '14px', marginBottom: '16px' }}>
          {REFLECTION_PROMPTS[0]}
        </p>
        <div style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', padding: '16px', color: 'var(--text-muted-lavender)', fontSize: '13px' }}>
          I could compare decimals when checking who ran faster in a race, or who jumped further in a long jump — even a tiny difference in the hundredths or thousandths place can decide the winner!
        </div>
      </div>

      <button className="btn-nav-outline" onClick={onReset} style={{ marginTop: '24px', padding: '10px 24px', fontSize: '14px', alignSelf: 'center' }}>
        🔄 Start a New Journey
      </button>
    </div>
  );
}
