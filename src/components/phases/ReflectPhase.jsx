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
    <div className="main-card" style={{ flex: 1, padding: '18px 24px', justifyContent: 'space-between', overflow: 'hidden' }}>
      <Mascot mood="excited" bubble="Amazing work! Let's reflect on what you learned today! 📋" />

      <h2 style={{ color: 'var(--accent-gold)', fontSize: '32px', fontWeight: '900', textAlign: 'center', margin: '4px 0 16px 0' }}>
        Your Learning Performance!
      </h2>

      <div className="results-stats-row" style={{ marginBottom: '16px' }}>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '2px' }}>⭐</div>
          <div className="results-stat-val" style={{ fontSize: '30px', fontWeight: '900' }}>{totalStarsEarned}</div>
          <div className="results-stat-label" style={{ fontSize: '15px', fontWeight: '900' }}>Total Stars</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '2px' }}>✅</div>
          <div className="results-stat-val" style={{ fontSize: '30px', fontWeight: '900' }}>{correctAnswers}</div>
          <div className="results-stat-label" style={{ fontSize: '15px', fontWeight: '900' }}>Correct Answers</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '2px' }}>🌍</div>
          <div className="results-stat-val" style={{ fontSize: '30px', fontWeight: '900' }}>{worldsCompleted}/10</div>
          <div className="results-stat-label" style={{ fontSize: '15px', fontWeight: '900' }}>Worlds Completed</div>
        </div>
      </div>

      <div style={{ marginBottom: '14px' }}>
        <h3 style={{ color: '#ffffff', marginBottom: '10px', fontSize: '22px', fontWeight: '900', textAlign: 'center' }}>
          World Progress Map
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', justifyContent: 'center', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
          {WORLD_DATA.map((world, idx) => {
            const stars = getStarRating(worldScores[idx]);
            const completed = worldScores[idx] !== null;
            return (
              <div key={idx} style={{ background: completed ? 'rgba(255, 190, 26, 0.2)' : 'rgba(255, 255, 255, 0.05)', borderRadius: '10px', padding: '6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', border: completed ? '1.5px solid #ffbe1a' : '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontSize: '22px' }}>{world.emoji}</span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[0, 1, 2].map(i => (
                    <span key={i} style={{ fontSize: '14px', opacity: i < stars ? 1 : 0.2, color: 'var(--accent-gold)' }}>★</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {unlockedBadges.length > 0 && (
        <div style={{ marginBottom: '14px' }}>
          <h3 style={{ color: '#ffffff', marginBottom: '8px', fontSize: '20px', fontWeight: '900', textAlign: 'center' }}>
            Badges Earned
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
            {unlockedBadges.map((id) => (
              <div key={id} style={{ background: 'rgba(255, 190, 26, 0.15)', border: '1.5px solid rgba(255, 190, 26, 0.5)', borderRadius: '12px', padding: '7px 16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', fontWeight: '900', color: 'var(--accent-gold)' }}>
                <span style={{ fontSize: '22px' }}>{getBadgeIcon(id)}</span>
                {getBadgeLabel(id)}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', background: 'rgba(14, 7, 36, 0.6)', borderRadius: '14px', padding: '14px 20px', border: '1.5px solid rgba(255, 190, 26, 0.25)' }}>
        <h3 style={{ color: 'var(--accent-gold)', fontSize: '24px', fontWeight: '900', marginBottom: '6px' }}>
          Time to Reflect!
        </h3>
        <p style={{ color: '#ffffff', fontSize: '18px', fontWeight: '900', marginBottom: '8px' }}>
          {REFLECTION_PROMPTS[0]}
        </p>
        <div style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px', padding: '12px 16px', color: 'rgba(255, 255, 255, 0.95)', fontSize: '16px', fontWeight: '800', lineHeight: '1.5' }}>
          I can compare decimals when checking who ran faster in a 100m sprint, or comparing test scores — even a tiny difference in the hundredths or thousandths place shows who came first!
        </div>
      </div>

      <button className="btn-nav-outline" onClick={onReset} style={{ marginTop: '10px', padding: '14px 36px', fontSize: '18px', fontWeight: '900', alignSelf: 'center' }}>
        🔄 Start a New Journey
      </button>
    </div>
  );
}

