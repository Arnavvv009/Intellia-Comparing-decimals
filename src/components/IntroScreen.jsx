import React from 'react';

export default function IntroScreen({ onBegin }) {
  return (
    <div className="main-card intro-card-frame" style={{
      position: 'relative',
      alignItems: 'center',
      textAlign: 'center',
      justifyContent: 'space-between',
      padding: '24px 32px',
      overflow: 'hidden'
    }}>
      {/* Floating Translucent Background Numbers */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', opacity: 0.12, zIndex: 0 }}>
        <span style={{ position: 'absolute', top: '8%', left: '6%', fontSize: '46px', fontWeight: '900', color: '#ffffff' }}>3.45</span>
        <span style={{ position: 'absolute', top: '12%', right: '8%', fontSize: '60px', fontWeight: '900', color: '#ffffff' }}>9.5</span>
        <span style={{ position: 'absolute', top: '4%', left: '42%', fontSize: '42px', fontWeight: '900', color: '#ffffff' }}>0.78</span>
        <span style={{ position: 'absolute', bottom: '15%', left: '8%', fontSize: '52px', fontWeight: '900', color: '#ffffff' }}>12.3</span>
        <span style={{ position: 'absolute', bottom: '18%', right: '10%', fontSize: '68px', fontWeight: '900', color: '#ffffff' }}>0.09</span>
        <span style={{ position: 'absolute', top: '45%', right: '4%', fontSize: '40px', fontWeight: '900', color: '#ffffff' }}>4.1</span>
      </div>

      <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'space-between' }}>

        {/* Top Curriculum Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          border: '1.5px solid rgba(255, 255, 255, 0.18)',
          borderRadius: '999px',
          padding: '8px 22px',
          color: '#ffffff',
          fontSize: '15px',
          fontWeight: '900',
          marginBottom: '6px'
        }}>
          <span style={{ color: '#ffbe1a' }}>✨</span> MOE Curriculum · Grade 5
        </div>

        {/* Main Page Title */}
        <h1 style={{
          fontSize: '54px',
          lineHeight: '1.1',
          margin: '4px 0 10px 0',
          fontWeight: '900',
          letterSpacing: '-0.5px',
          color: '#ffffff'
        }}>
          Comparing &amp; Ordering <span style={{ color: '#ffbe1a' }}>Decimals</span>
        </h1>

        {/* Mascot & Speech Bubble */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px',
          margin: '4px 0 10px 0'
        }}>
          <div style={{
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            backgroundColor: '#ff9800',
            border: '2.5px solid #ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            boxShadow: '0 4px 14px rgba(255, 152, 0, 0.45)'
          }}>
            🤖
          </div>
          <div style={{
            backgroundColor: '#ffffff',
            color: '#1a0c36',
            padding: '12px 24px',
            borderRadius: '18px',
            fontWeight: '900',
            fontSize: '19px',
            position: 'relative',
            boxShadow: '0 4px 18px rgba(0, 0, 0, 0.25)'
          }}>
            <div style={{
              position: 'absolute',
              left: '-8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: 0,
              height: 0,
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
              borderRight: '8px solid #ffffff'
            }} />
            Ready for a decimal adventure? 🎉
          </div>
        </div>

        {/* Sub-description Paragraph */}
        <p style={{
          color: '#c4b5fd',
          fontSize: '18px',
          fontWeight: '800',
          lineHeight: '1.45',
          maxWidth: '680px',
          margin: '0 0 12px 0'
        }}>
          Join Deci on a journey to compare, order, and master decimals 0–100 through stories, simulations, and fun games!
        </p>

        {/* YOUR LEARNING JOURNEY Card */}
        <div style={{
          backgroundColor: 'rgba(30, 20, 60, 0.75)',
          border: '1.5px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '20px',
          padding: '16px 26px',
          width: '100%',
          maxWidth: '720px',
          margin: '0 0 12px 0',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{
            fontSize: '15px',
            fontWeight: '900',
            color: '#ffbe1a',
            letterSpacing: '1.5px',
            marginBottom: '12px',
            textTransform: 'uppercase'
          }}>
            YOUR LEARNING JOURNEY
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {/* First Row: Wonder -> Story -> Simulate */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'nowrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🔍</div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: '#ffffff' }}>Wonder</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#c4b5fd' }}>Spark curiosity</div>
                </div>
              </div>

              <span style={{ color: 'rgba(255,255,255,0.35)', fontWeight: '800', margin: '0 4px', fontSize: '16px' }}>→</span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>📖</div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: '#ffffff' }}>Story</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#c4b5fd' }}>Hear the tale</div>
                </div>
              </div>

              <span style={{ color: 'rgba(255,255,255,0.35)', fontWeight: '800', margin: '0 4px', fontSize: '16px' }}>→</span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>✏️</div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: '#ffffff' }}>Simulate</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#c4b5fd' }}>Explore &amp; discover</div>
                </div>
              </div>
            </div>

            {/* Second Row: Practice -> Reflect */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '22px', marginTop: '2px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255, 190, 26, 0.25)', border: '1.5px solid #ffbe1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🎮</div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: '#ffbe1a' }}>Practice</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#c4b5fd' }}>Test your skills</div>
                </div>
              </div>

              <span style={{ color: 'rgba(255,255,255,0.35)', fontWeight: '800', fontSize: '16px' }}>→</span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>📋</div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: '#ffffff' }}>Reflect</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#c4b5fd' }}>What did you learn?</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button ("Begin Your Journey!") */}
        <button
          onClick={onBegin}
          style={{
            background: 'linear-gradient(180deg, #ffc82c 0%, #ff9800 100%)',
            border: 'none',
            borderRadius: '999px',
            color: '#1a0c36',
            fontSize: '22px',
            fontWeight: '900',
            padding: '16px 52px',
            cursor: 'pointer',
            boxShadow: '0 8px 26px rgba(255, 152, 0, 0.45)',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            margin: '0 0 14px 0'
          }}
        >
          🚀 Begin Your Journey!
        </button>

        {/* Bottom 3 Feature Cards */}
        <div style={{
          display: 'flex',
          gap: '16px',
          justify: 'center',
          width: '100%',
          maxWidth: '600px'
        }}>
          <div style={{
            flex: 1,
            backgroundColor: 'rgba(30, 18, 55, 0.75)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '16px',
            padding: '14px 10px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px'
          }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#3b2875',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: '900',
              color: '#ffffff',
              lineHeight: '1.1'
            }}>
              12
              <br />
              34
            </div>
            <span style={{ fontSize: '16px', fontWeight: '900', color: '#ffffff' }}>Count &amp; Compare</span>
          </div>

          <div style={{
            flex: 1,
            backgroundColor: 'rgba(30, 18, 55, 0.75)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '16px',
            padding: '14px 10px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px'
          }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px'
            }}>
              🧱
            </div>
            <span style={{ fontSize: '16px', fontWeight: '900', color: '#ffffff' }}>Simulations</span>
          </div>

          <div style={{
            flex: 1,
            backgroundColor: 'rgba(30, 18, 55, 0.75)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '16px',
            padding: '14px 10px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px'
          }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px'
            }}>
              🏆
            </div>
            <span style={{ fontSize: '16px', fontWeight: '900', color: '#ffffff' }}>10 Game Worlds</span>
          </div>
        </div>

      </div>
    </div>
  );
}
