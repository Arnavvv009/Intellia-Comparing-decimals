import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';

/* ═══════════════════════════════════════════════════════════════════
   SLIDE 1 — "Deci's Race Day Mix-up"
   Sunny athletics track, Mia (orange) vs Zoe (purple), Deci robot
═══════════════════════════════════════════════════════════════════ */
const Slide1Illustration = () => (
  <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
    <defs>
      {/* Sky */}
      <linearGradient id="s1_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFDE7"/>
        <stop offset="40%" stopColor="#FFF9C4"/>
        <stop offset="100%" stopColor="#B3E5FC"/>
      </linearGradient>
      {/* Grass */}
      <linearGradient id="s1_grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#66BB6A"/>
        <stop offset="100%" stopColor="#2E7D32"/>
      </linearGradient>
      {/* Track */}
      <linearGradient id="s1_track" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#EF9A9A"/>
        <stop offset="100%" stopColor="#E57373"/>
      </linearGradient>
      {/* Sand */}
      <linearGradient id="s1_sand" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE082"/>
        <stop offset="100%" stopColor="#FFB300"/>
      </linearGradient>
      {/* Sun glow */}
      <radialGradient id="s1_sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFEE58"/>
        <stop offset="60%" stopColor="#FDD835"/>
        <stop offset="100%" stopColor="#F9A825" stopOpacity="0"/>
      </radialGradient>
      {/* Mia skin */}
      <linearGradient id="s1_miaskin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFCC80"/>
        <stop offset="100%" stopColor="#FFA726"/>
      </linearGradient>
      {/* Zoe skin */}
      <linearGradient id="s1_zoeskin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFCD94"/>
        <stop offset="100%" stopColor="#FFB74D"/>
      </linearGradient>
      {/* Deci body */}
      <linearGradient id="s1_deciBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#42A5F5"/>
        <stop offset="100%" stopColor="#1565C0"/>
      </linearGradient>
      {/* Drop shadow filter */}
      <filter id="s1_shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#00000040"/>
      </filter>
      {/* Glow filter */}
      <filter id="s1_glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      {/* VS glow */}
      <radialGradient id="s1_vsGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF5252"/>
        <stop offset="100%" stopColor="#B71C1C"/>
      </radialGradient>
      {/* Score badge Mia */}
      <linearGradient id="s1_miaBadge" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#42A5F5"/>
        <stop offset="100%" stopColor="#1976D2"/>
      </linearGradient>
      {/* Score badge Zoe */}
      <linearGradient id="s1_zoeBadge" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#AB47BC"/>
        <stop offset="100%" stopColor="#6A1B9A"/>
      </linearGradient>
      {/* Speech bubble */}
      <filter id="s1_bubbleShadow">
        <feDropShadow dx="1" dy="2" stdDeviation="3" floodColor="#0000003a"/>
      </filter>
    </defs>

    {/* ── SKY BACKGROUND ── */}
    <rect width="800" height="320" fill="url(#s1_sky)"/>

    {/* ── SUN ── */}
    <circle cx="720" cy="58" r="52" fill="url(#s1_sun)" opacity="0.7"/>
    <circle cx="720" cy="58" r="36" fill="#FDD835" filter="url(#s1_glow)"/>
    <circle cx="720" cy="58" r="28" fill="#FFEE58"/>
    {/* Sun rays */}
    {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => (
      <line key={i}
        x1={720+Math.cos(a*Math.PI/180)*32} y1={58+Math.sin(a*Math.PI/180)*32}
        x2={720+Math.cos(a*Math.PI/180)*48} y2={58+Math.sin(a*Math.PI/180)*48}
        stroke="#FDD835" strokeWidth="3.5" strokeLinecap="round" opacity="0.9"/>
    ))}
    {/* Sun face */}
    <circle cx="713" cy="54" r="3" fill="#F57F17"/>
    <circle cx="727" cy="54" r="3" fill="#F57F17"/>
    <path d="M713 63 Q720 68 727 63" stroke="#F57F17" strokeWidth="2" fill="none" strokeLinecap="round"/>

    {/* ── CLOUDS ── */}
    <g opacity="0.95">
      <ellipse cx="120" cy="48" rx="58" ry="24" fill="white"/>
      <ellipse cx="88" cy="56" rx="36" ry="20" fill="white"/>
      <ellipse cx="158" cy="56" rx="40" ry="19" fill="white"/>
      <ellipse cx="124" cy="62" rx="54" ry="18" fill="white"/>
      <animateTransform attributeName="transform" type="translate" values="0,0;6,0;0,0" dur="6s" repeatCount="indefinite"/>
    </g>
    <g opacity="0.88">
      <ellipse cx="450" cy="38" rx="50" ry="20" fill="white"/>
      <ellipse cx="422" cy="46" rx="32" ry="16" fill="white"/>
      <ellipse cx="486" cy="45" rx="35" ry="17" fill="white"/>
      <animateTransform attributeName="transform" type="translate" values="0,0;-5,0;0,0" dur="8s" repeatCount="indefinite"/>
    </g>

    {/* ── TWINKLING STARS ── */}
    {[[50,22],[160,15],[290,28],[540,18],[620,30],[680,12]].map(([x,y],i) => (
      <g key={i}>
        <text x={x} y={y} textAnchor="middle" fontSize="12" fill="#FDD835">★
          <animate attributeName="opacity" values="1;0.2;1" dur={`${1.2+i*0.3}s`} repeatCount="indefinite"/>
        </text>
      </g>
    ))}

    {/* ── GRASS ── */}
    <rect x="0" y="240" width="800" height="80" fill="url(#s1_grass)"/>
    {/* Track strip */}
    <rect x="0" y="222" width="800" height="22" fill="url(#s1_track)"/>
    <rect x="0" y="222" width="800" height="3" fill="#EF5350"/>
    <rect x="0" y="241" width="800" height="3" fill="#EF5350"/>
    {/* Lane lines */}
    {[100,200,300,400,500,600,700].map((x,i) => (
      <line key={i} x1={x} y1="222" x2={x} y2="244" stroke="white" strokeWidth="1.5" opacity="0.5" strokeDasharray="4,4"/>
    ))}

    {/* ── SAND PIT ── */}
    <ellipse cx="400" cy="248" rx="140" ry="24" fill="url(#s1_sand)" filter="url(#s1_shadow)"/>
    <ellipse cx="400" cy="244" rx="130" ry="16" fill="#FFE082" opacity="0.7"/>
    <text x="400" y="252" textAnchor="middle" fill="#BF8600" fontSize="11" fontWeight="bold" fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="2">SAND PIT</text>

    {/* ── VS BADGE (center) ── */}
    <circle cx="400" cy="178" r="38" fill="#FF1744" filter="url(#s1_shadow)" opacity="0.15"/>
    <circle cx="400" cy="178" r="32" fill="url(#s1_vsGrad)" filter="url(#s1_shadow)">
      <animate attributeName="r" values="32;35;32" dur="1.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="400" cy="178" r="28" fill="none" stroke="white" strokeWidth="2.5" opacity="0.7"/>
    <text x="400" y="186" textAnchor="middle" fill="white" fontSize="22" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif" letterSpacing="1">VS</text>


    {/* ════════════════════════════════
        MIA — Left Character
    ════════════════════════════════ */}
    <g filter="url(#s1_shadow)">
      {/* Shadow on ground */}
      <ellipse cx="200" cy="290" rx="30" ry="8" fill="#00000025"/>
      {/* Shoes */}
      <ellipse cx="184" cy="287" rx="16" ry="7" fill="#C62828"/>
      <ellipse cx="212" cy="287" rx="16" ry="7" fill="#C62828"/>
      <rect x="176" y="280" width="16" height="9" rx="4" fill="#D32F2F"/>
      <rect x="204" y="280" width="16" height="9" rx="4" fill="#D32F2F"/>
      {/* Legs */}
      <rect x="183" y="248" width="14" height="36" rx="7" fill="#1A237E"/>
      <rect x="201" y="248" width="14" height="36" rx="7" fill="#1A237E"/>
      {/* Body - orange jersey */}
      <rect x="170" y="196" width="60" height="58" rx="18" fill="#FF7043" filter="url(#s1_shadow)"/>
      <rect x="174" y="200" width="52" height="30" rx="10" fill="#FF8A65" opacity="0.5"/>
      {/* Jersey number */}
      <text x="200" y="232" textAnchor="middle" fill="white" fontSize="18" fontWeight="900" fontFamily="'Arial Black',Arial,sans-serif">7</text>
      {/* Arms */}
      <rect x="145" y="202" width="28" height="13" rx="6" fill="url(#s1_miaskin)" transform="rotate(25,145,208)"/>
      <rect x="227" y="196" width="28" height="13" rx="6" fill="url(#s1_miaskin)" transform="rotate(-20,227,202)"/>
      {/* Neck */}
      <rect x="192" y="188" width="16" height="14" rx="6" fill="url(#s1_miaskin)"/>
      {/* Head */}
      <circle cx="200" cy="168" r="32" fill="url(#s1_miaskin)" filter="url(#s1_shadow)"/>
      {/* Hair base */}
      <ellipse cx="200" cy="144" rx="30" ry="14" fill="#5D4037"/>
      {/* Pigtails */}
      <ellipse cx="172" cy="158" rx="11" ry="19" fill="#6D4C41"/>
      <ellipse cx="228" cy="158" rx="11" ry="19" fill="#6D4C41"/>
      <circle cx="172" cy="148" r="11" fill="#795548"/>
      <circle cx="228" cy="148" r="11" fill="#795548"/>
      {/* Hair band */}
      <circle cx="172" cy="148" r="5" fill="#E53935"/>
      <circle cx="228" cy="148" r="5" fill="#E53935"/>
      {/* Eyes - surprised wide */}
      <circle cx="191" cy="168" r="7" fill="white"/>
      <circle cx="209" cy="168" r="7" fill="white"/>
      <circle cx="192" cy="169" r="4.5" fill="#4E342E"/>
      <circle cx="210" cy="169" r="4.5" fill="#4E342E"/>
      <circle cx="193" cy="167" r="1.8" fill="white"/>
      <circle cx="211" cy="167" r="1.8" fill="white"/>
      {/* Surprised eyebrows */}
      <path d="M185 159 Q191 154 197 159" stroke="#4E342E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M203 159 Q209 154 215 159" stroke="#4E342E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Open surprised mouth */}
      <ellipse cx="200" cy="180" rx="7" ry="5" fill="#C62828"/>
      <ellipse cx="200" cy="178" rx="6" ry="3" fill="#FF8A80"/>
      {/* Rosy cheeks */}
      <circle cx="182" cy="174" r="7" fill="#FF8A80" opacity="0.45"/>
      <circle cx="218" cy="174" r="7" fill="#FF8A80" opacity="0.45"/>
      {/* Question mark blink */}
      <text x="168" y="148" textAnchor="middle" fontSize="20" fill="#FF7043">
        ?<animate attributeName="opacity" values="1;0;1" dur="1.4s" repeatCount="indefinite"/>
      </text>
    </g>

    {/* MIA score badge */}
    <g filter="url(#s1_bubbleShadow)">
      <rect x="130" y="96" width="104" height="52" rx="14" fill="url(#s1_miaBadge)" stroke="white" strokeWidth="2.5"/>
      <rect x="135" y="100" width="94" height="20" rx="8" fill="#1565C0"/>
      <text x="182" y="115" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="1">MIA</text>
      <text x="182" y="140" textAnchor="middle" fill="#FFD740" fontSize="19" fontWeight="900" fontFamily="'Arial Black',Arial,sans-serif">3.45 m</text>
      {/* Connector line */}
      <line x1="182" y1="148" x2="182" y2="163" stroke="#42A5F5" strokeWidth="2.5" strokeDasharray="4,2"/>
      <circle cx="182" cy="166" r="4" fill="#42A5F5"/>
    </g>

    {/* ════════════════════════════════
        ZOE — Right Character
    ════════════════════════════════ */}
    <g filter="url(#s1_shadow)">
      {/* Zoe bouncing animation */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-6;0,0" dur="1.8s" repeatCount="indefinite"/>
        {/* Shadow */}
        <ellipse cx="570" cy="290" rx="30" ry="8" fill="#00000025"/>
        {/* Shoes */}
        <ellipse cx="554" cy="287" rx="16" ry="7" fill="#7B1FA2"/>
        <ellipse cx="582" cy="287" rx="16" ry="7" fill="#7B1FA2"/>
        <rect x="546" y="280" width="16" height="9" rx="4" fill="#8E24AA"/>
        <rect x="574" y="280" width="16" height="9" rx="4" fill="#8E24AA"/>
        {/* Legs */}
        <rect x="553" y="248" width="14" height="36" rx="7" fill="#1A237E"/>
        <rect x="571" y="248" width="14" height="36" rx="7" fill="#1A237E"/>
        {/* Body - purple jersey */}
        <rect x="540" y="196" width="60" height="58" rx="18" fill="#9C27B0" filter="url(#s1_shadow)"/>
        <rect x="544" y="200" width="52" height="30" rx="10" fill="#CE93D8" opacity="0.5"/>
        <text x="570" y="232" textAnchor="middle" fill="white" fontSize="18" fontWeight="900" fontFamily="'Arial Black',Arial,sans-serif">1</text>
        {/* Arms */}
        <rect x="515" y="196" width="28" height="13" rx="6" fill="url(#s1_zoeskin)" transform="rotate(20,515,202)"/>
        <rect x="597" y="196" width="28" height="13" rx="6" fill="url(#s1_zoeskin)" transform="rotate(-25,597,202)"/>
        {/* Neck */}
        <rect x="562" y="188" width="16" height="14" rx="6" fill="url(#s1_zoeskin)"/>
        {/* Head */}
        <circle cx="570" cy="168" r="32" fill="url(#s1_zoeskin)" filter="url(#s1_shadow)"/>
        {/* Dark hair */}
        <ellipse cx="570" cy="143" rx="30" ry="14" fill="#1A237E"/>
        <ellipse cx="542" cy="158" rx="10" ry="20" fill="#283593"/>
        <ellipse cx="598" cy="158" rx="10" ry="20" fill="#283593"/>
        <circle cx="542" cy="148" r="9" fill="#3949AB"/>
        <circle cx="598" cy="148" r="9" fill="#3949AB"/>
        {/* Eyes happy (happy arcs) */}
        <circle cx="561" cy="167" r="7" fill="white"/>
        <circle cx="579" cy="167" r="7" fill="white"/>
        <circle cx="562" cy="168" r="4.5" fill="#1A237E"/>
        <circle cx="580" cy="168" r="4.5" fill="#1A237E"/>
        <circle cx="563" cy="166" r="1.8" fill="white"/>
        <circle cx="581" cy="166" r="1.8" fill="white"/>
        {/* Happy raised eyebrows */}
        <path d="M555 158 Q561 153 567 158" stroke="#1A237E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M573 158 Q579 153 585 158" stroke="#1A237E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        {/* Big smile */}
        <path d="M558 179 Q570 192 582 179" stroke="#C62828" strokeWidth="3" fill="#FF8A80" strokeLinecap="round"/>
        {/* Cheeks */}
        <circle cx="552" cy="175" r="8" fill="#FF8A80" opacity="0.45"/>
        <circle cx="588" cy="175" r="8" fill="#FF8A80" opacity="0.45"/>
        {/* Star sparkles */}
        <text x="605" y="152" fontSize="14" fill="#FFD740">✦
          <animate attributeName="opacity" values="1;0.2;1" dur="0.9s" repeatCount="indefinite"/>
        </text>
      </g>
    </g>

    {/* ZOE score badge */}
    <g filter="url(#s1_bubbleShadow)">
      <rect x="506" y="96" width="104" height="52" rx="14" fill="url(#s1_zoeBadge)" stroke="white" strokeWidth="2.5"/>
      <rect x="511" y="100" width="94" height="20" rx="8" fill="#6A1B9A"/>
      <text x="558" y="115" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="1">ZOE</text>
      <text x="558" y="140" textAnchor="middle" fill="#FFD740" fontSize="19" fontWeight="900" fontFamily="'Arial Black',Arial,sans-serif">3.5 m</text>
      <line x1="558" y1="148" x2="558" y2="163" stroke="#AB47BC" strokeWidth="2.5" strokeDasharray="4,2"/>
      <circle cx="558" cy="166" r="4" fill="#AB47BC"/>
    </g>


    {/* ════════════════════════════════
        DECI ROBOT — Far Right
    ════════════════════════════════ */}
    <g filter="url(#s1_shadow)">
      {/* Base shadow */}
      <ellipse cx="710" cy="292" rx="28" ry="8" fill="#00000030"/>
      {/* Feet */}
      <ellipse cx="695" cy="291" rx="14" ry="6" fill="#0D47A1"/>
      <ellipse cx="725" cy="291" rx="14" ry="6" fill="#0D47A1"/>
      {/* Legs */}
      <rect x="688" y="266" width="16" height="28" rx="7" fill="#1565C0"/>
      <rect x="716" y="266" width="16" height="28" rx="7" fill="#1565C0"/>
      {/* Body */}
      <rect x="678" y="192" width="64" height="78" rx="18" fill="url(#s1_deciBody)"/>
      <rect x="684" y="198" width="52" height="32" rx="10" fill="#1976D2" opacity="0.6"/>
      {/* Belly screen */}
      <rect x="683" y="236" width="54" height="26" rx="8" fill="#0D47A1"/>
      <rect x="686" y="238" width="48" height="20" rx="6" fill="#0A3880"/>
      <text x="710" y="252" textAnchor="middle" fill="#4FC3F7" fontSize="9" fontWeight="bold" fontFamily="'Courier New',monospace">D-3-C-I</text>
      {/* Arms */}
      <rect x="645" y="205" width="36" height="13" rx="6" fill="#1565C0"/>
      <circle cx="645" cy="211" r="7" fill="#1976D2"/>
      <rect x="742" y="205" width="32" height="13" rx="6" fill="#1565C0"/>
      <circle cx="774" cy="211" r="7" fill="#1976D2"/>
      {/* Head */}
      <rect x="678" y="148" width="64" height="50" rx="16" fill="#1E88E5"/>
      <rect x="684" y="153" width="52" height="30" rx="10" fill="#1976D2" opacity="0.4"/>
      {/* Eyes */}
      <circle cx="697" cy="167" r="11" fill="white"/>
      <circle cx="723" cy="167" r="11" fill="white"/>
      <circle cx="698" cy="168" r="7" fill="#42A5F5"/>
      <circle cx="724" cy="168" r="7" fill="#42A5F5"/>
      <circle cx="699" cy="167" r="3.5" fill="#0D47A1"/>
      <circle cx="725" cy="167" r="3.5" fill="#0D47A1"/>
      <circle cx="700" cy="165" r="1.5" fill="white"/>
      <circle cx="726" cy="165" r="1.5" fill="white"/>
      {/* Eyebrows */}
      <rect x="691" y="155" width="12" height="3" rx="1.5" fill="#0D47A1"/>
      <rect x="717" y="155" width="12" height="3" rx="1.5" fill="#0D47A1"/>
      {/* Thinking mouth */}
      <path d="M697 184 Q710 189 723 184" stroke="#FDD835" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Antenna */}
      <line x1="710" y1="148" x2="710" y2="128" stroke="#90CAF9" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="710" cy="122" r="8" fill="#FDD835" filter="url(#s1_glow)">
        <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite"/>
        <animate attributeName="r" values="8;11;8" dur="1s" repeatCount="indefinite"/>
      </circle>
      {/* Side bolts */}
      <circle cx="680" cy="215" r="4" fill="#0D47A1"/>
      <circle cx="740" cy="215" r="4" fill="#0D47A1"/>
    </g>

    {/* Deci speech bubble */}
    <g filter="url(#s1_bubbleShadow)">
      <rect x="480" y="42" width="190" height="72" rx="16" fill="#FFFDE7" stroke="#FFB300" strokeWidth="2.5"/>
      <rect x="485" y="46" width="180" height="26" rx="8" fill="#FFF9C4"/>
      {/* Tail */}
      <polygon points="560,114 548,130 580,114" fill="#FFFDE7" stroke="#FFB300" strokeWidth="2"/>
      <polygon points="563,114 577,114 570,120" fill="#FFFDE7"/>
      <text x="575" y="64" textAnchor="middle" fill="#E65100" fontSize="11.5" fontWeight="bold" fontFamily="'Segoe UI',Arial,sans-serif">Wait! Line up the</text>
      <text x="575" y="81" textAnchor="middle" fill="#E65100" fontSize="11.5" fontWeight="bold" fontFamily="'Segoe UI',Arial,sans-serif">decimal points first!</text>
      <text x="575" y="101" textAnchor="middle" fill="#1565C0" fontSize="12" fontFamily="'Segoe UI',Arial,sans-serif">🤔  3.45 vs 3.50</text>
    </g>
  </svg>
);

/* ═══════════════════════════════════════════════════════════════════
   SLIDE 2 — "Place Value Anatomy"
   Warm classroom, blackboard with 3.452 digit blocks, Deci pointing
═══════════════════════════════════════════════════════════════════ */
const Slide2Illustration = () => (
  <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
    <defs>
      <linearGradient id="s2_room" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFDE7"/>
        <stop offset="100%" stopColor="#FFF8E1"/>
      </linearGradient>
      <linearGradient id="s2_wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF9C4"/>
        <stop offset="100%" stopColor="#FFF3E0"/>
      </linearGradient>
      <linearGradient id="s2_board" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B5E20"/>
        <stop offset="100%" stopColor="#2E7D32"/>
      </linearGradient>
      <linearGradient id="s2_floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#BCAAA4"/>
        <stop offset="100%" stopColor="#8D6E63"/>
      </linearGradient>
      {/* Digit blocks */}
      <linearGradient id="s2_blueBlock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#64B5F6"/>
        <stop offset="50%" stopColor="#1976D2"/>
        <stop offset="100%" stopColor="#0D47A1"/>
      </linearGradient>
      <linearGradient id="s2_orangeBlock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFCC80"/>
        <stop offset="50%" stopColor="#FB8C00"/>
        <stop offset="100%" stopColor="#E65100"/>
      </linearGradient>
      <linearGradient id="s2_purpleBlock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CE93D8"/>
        <stop offset="50%" stopColor="#8E24AA"/>
        <stop offset="100%" stopColor="#4A148C"/>
      </linearGradient>
      <linearGradient id="s2_greenBlock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A5D6A7"/>
        <stop offset="50%" stopColor="#388E3C"/>
        <stop offset="100%" stopColor="#1B5E20"/>
      </linearGradient>
      <linearGradient id="s2_deciBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#42A5F5"/>
        <stop offset="100%" stopColor="#1565C0"/>
      </linearGradient>
      <filter id="s2_blockShadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="3" dy="6" stdDeviation="5" floodColor="#00000050"/>
      </filter>
      <filter id="s2_glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="s2_shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="3" stdDeviation="3" floodColor="#00000040"/>
      </filter>
    </defs>

    {/* ── ROOM BACKGROUND ── */}
    <rect width="800" height="320" fill="url(#s2_wall)"/>
    {/* Wainscoting */}
    <rect x="0" y="0" width="800" height="16" fill="#FFB300" opacity="0.5"/>
    <rect x="0" y="16" width="800" height="4" fill="#FF8F00" opacity="0.4"/>
    {/* Floor */}
    <rect x="0" y="272" width="800" height="48" fill="url(#s2_floor)"/>
    <rect x="0" y="272" width="800" height="5" fill="#6D4C41" opacity="0.6"/>
    {/* Floor tiles */}
    {[0,1,2,3,4,5,6,7].map(i => (
      <line key={i} x1={i*100} y1="272" x2={i*100} y2="320" stroke="#795548" strokeWidth="1" opacity="0.3"/>
    ))}

    {/* ── BLACKBOARD ── */}
    <rect x="40" y="24" width="590" height="200" rx="12" fill="#5D4037" stroke="#4E342E" strokeWidth="6"/>
    <rect x="46" y="30" width="578" height="188" rx="8" fill="url(#s2_board)"/>
    {/* Board shine */}
    <rect x="52" y="34" width="260" height="4" rx="2" fill="white" opacity="0.08"/>
    {/* Board title banner */}
    <rect x="140" y="38" width="360" height="32" rx="10" fill="#FDD835" filter="url(#s2_shadow)"/>
    <text x="320" y="60" textAnchor="middle" fill="#1A237E" fontSize="16" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif" letterSpacing="0.5">Place Value: 3 . 4 5 2</text>

    {/* Chalk tray */}
    <rect x="40" y="218" width="590" height="14" rx="3" fill="#4E342E"/>
    <rect x="55" y="222" width="22" height="7" rx="3" fill="white" opacity="0.85"/>
    <rect x="84" y="222" width="18" height="7" rx="3" fill="#FFEE58" opacity="0.9"/>
    <rect x="108" y="222" width="20" height="7" rx="3" fill="#EF9A9A" opacity="0.9"/>
    <rect x="134" y="222" width="16" height="7" rx="3" fill="#80CBC4" opacity="0.9"/>

    {/* ══════════════════════════════
        DIGIT BLOCKS on board
    ══════════════════════════════ */}

    {/* BLOCK 1 — Whole "3" (Blue) */}
    <g filter="url(#s2_blockShadow)">
      <rect x="68" y="80" width="104" height="110" rx="16" fill="url(#s2_blueBlock)" stroke="#90CAF9" strokeWidth="2.5">
        <animate attributeName="y" values="80;70;80" dur="2.0s" repeatCount="indefinite"/>
      </rect>
      {/* 3D top face */}
      <rect x="68" y="80" width="104" height="20" rx="10" fill="#64B5F6" opacity="0.5">
        <animate attributeName="y" values="80;70;80" dur="2.0s" repeatCount="indefinite"/>
      </rect>
      <text x="120" y="148" textAnchor="middle" fill="white" fontSize="56" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif" textShadow="2px 2px 4px #000">
        3<animate attributeName="y" values="148;138;148" dur="2.0s" repeatCount="indefinite"/>
      </text>
      <rect x="74" y="168" width="92" height="18" rx="7" fill="#0D47A1" opacity="0.8">
        <animate attributeName="y" values="168;158;168" dur="2.0s" repeatCount="indefinite"/>
      </rect>
      <text x="120" y="181" textAnchor="middle" fill="white" fontSize="11" fontWeight="800"
        fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="1">
        WHOLE<animate attributeName="y" values="181;171;181" dur="2.0s" repeatCount="indefinite"/>
      </text>
    </g>

    {/* DECIMAL DOT */}
    <circle cx="196" cy="130" r="16" fill="#FDD835" stroke="white" strokeWidth="2.5" filter="url(#s2_glow)">
      <animate attributeName="r" values="16;20;16" dur="1.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="196" cy="130" r="7" fill="#F57F17"/>

    {/* BLOCK 2 — Tenths "4" (Orange) */}
    <g filter="url(#s2_blockShadow)">
      <rect x="216" y="80" width="104" height="110" rx="16" fill="url(#s2_orangeBlock)" stroke="#FFCC80" strokeWidth="2.5">
        <animate attributeName="y" values="80;68;80" dur="2.4s" repeatCount="indefinite"/>
      </rect>
      <rect x="216" y="80" width="104" height="20" rx="10" fill="#FFCC80" opacity="0.4">
        <animate attributeName="y" values="80;68;80" dur="2.4s" repeatCount="indefinite"/>
      </rect>
      <text x="268" y="148" textAnchor="middle" fill="white" fontSize="56" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">
        4<animate attributeName="y" values="148;136;148" dur="2.4s" repeatCount="indefinite"/>
      </text>
      <rect x="222" y="168" width="92" height="18" rx="7" fill="#E65100" opacity="0.8">
        <animate attributeName="y" values="168;156;168" dur="2.4s" repeatCount="indefinite"/>
      </rect>
      <text x="268" y="181" textAnchor="middle" fill="white" fontSize="11" fontWeight="800"
        fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="1">
        TENTHS<animate attributeName="y" values="181;169;181" dur="2.4s" repeatCount="indefinite"/>
      </text>
    </g>

    {/* BLOCK 3 — Hundredths "5" (Purple) */}
    <g filter="url(#s2_blockShadow)">
      <rect x="364" y="80" width="104" height="110" rx="16" fill="url(#s2_purpleBlock)" stroke="#CE93D8" strokeWidth="2.5">
        <animate attributeName="y" values="80;72;80" dur="2.8s" repeatCount="indefinite"/>
      </rect>
      <rect x="364" y="80" width="104" height="20" rx="10" fill="#CE93D8" opacity="0.4">
        <animate attributeName="y" values="80;72;80" dur="2.8s" repeatCount="indefinite"/>
      </rect>
      <text x="416" y="148" textAnchor="middle" fill="white" fontSize="56" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">
        5<animate attributeName="y" values="148;140;148" dur="2.8s" repeatCount="indefinite"/>
      </text>
      <rect x="370" y="168" width="92" height="18" rx="7" fill="#4A148C" opacity="0.8">
        <animate attributeName="y" values="168;160;168" dur="2.8s" repeatCount="indefinite"/>
      </rect>
      <text x="416" y="181" textAnchor="middle" fill="white" fontSize="10" fontWeight="800"
        fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="0.5">
        HUNDREDTHS<animate attributeName="y" values="181;173;181" dur="2.8s" repeatCount="indefinite"/>
      </text>
    </g>

    {/* BLOCK 4 — Thousandths "2" (Green) */}
    <g filter="url(#s2_blockShadow)">
      <rect x="512" y="80" width="104" height="110" rx="16" fill="url(#s2_greenBlock)" stroke="#A5D6A7" strokeWidth="2.5">
        <animate attributeName="y" values="80;68;80" dur="3.2s" repeatCount="indefinite"/>
      </rect>
      <rect x="512" y="80" width="104" height="20" rx="10" fill="#A5D6A7" opacity="0.4">
        <animate attributeName="y" values="80;68;80" dur="3.2s" repeatCount="indefinite"/>
      </rect>
      <text x="564" y="148" textAnchor="middle" fill="white" fontSize="56" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">
        2<animate attributeName="y" values="148;136;148" dur="3.2s" repeatCount="indefinite"/>
      </text>
      <rect x="518" y="168" width="92" height="18" rx="7" fill="#1B5E20" opacity="0.8">
        <animate attributeName="y" values="168;156;168" dur="3.2s" repeatCount="indefinite"/>
      </rect>
      <text x="564" y="181" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="800"
        fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="0.5">
        THOUSANDTHS<animate attributeName="y" values="181;169;181" dur="3.2s" repeatCount="indefinite"/>
      </text>
    </g>

    {/* ÷10 arrow badges between blocks */}
    {[[340,125],[488,125]].map(([x,y],i) => (
      <g key={i} filter="url(#s2_shadow)">
        <circle cx={x} cy={y} r="17" fill="#FF6F00" stroke="white" strokeWidth="2">
          <animate attributeName="r" values="17;20;17" dur={`${1.4+i*0.3}s`} repeatCount="indefinite"/>
        </circle>
        <text x={x} y={y-3} textAnchor="middle" fill="white" fontSize="9" fontWeight="bold"
          fontFamily="'Segoe UI',Arial,sans-serif">÷10</text>
        <text x={x} y={y+9} textAnchor="middle" fill="#FFE082" fontSize="8" fontFamily="'Segoe UI',Arial,sans-serif">each</text>
      </g>
    ))}
    {/* Also one between block1 and block2 */}
    <g filter="url(#s2_shadow)">
      <circle cx="336" cy="125" r="17" fill="#FF6F00" stroke="white" strokeWidth="2">
        <animate attributeName="r" values="17;20;17" dur="1.4s" repeatCount="indefinite"/>
      </circle>
      <text x="336" y="122" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold"
        fontFamily="'Segoe UI',Arial,sans-serif">÷10</text>
      <text x="336" y="134" textAnchor="middle" fill="#FFE082" fontSize="8" fontFamily="'Segoe UI',Arial,sans-serif">each</text>
    </g>

    {/* ── DECI ROBOT beside board ── */}
    <g filter="url(#s2_shadow)">
      <ellipse cx="668" cy="286" rx="24" ry="7" fill="#00000028"/>
      {/* Feet */}
      <ellipse cx="655" cy="284" rx="12" ry="5" fill="#0D47A1"/>
      <ellipse cx="681" cy="284" rx="12" ry="5" fill="#0D47A1"/>
      {/* Legs */}
      <rect x="649" y="260" width="13" height="26" rx="6" fill="#1565C0"/>
      <rect x="672" y="260" width="13" height="26" rx="6" fill="#1565C0"/>
      {/* Body */}
      <rect x="639" y="196" width="56" height="68" rx="14" fill="url(#s2_deciBody)"/>
      <rect x="644" y="201" width="46" height="28" rx="8" fill="#1976D2" opacity="0.5"/>
      <rect x="643" y="234" width="48" height="22" rx="7" fill="#0D47A1"/>
      <text x="667" y="249" textAnchor="middle" fill="#4FC3F7" fontSize="8" fontWeight="bold"
        fontFamily="'Courier New',monospace">D-E-C-I</text>
      {/* Head */}
      <rect x="641" y="152" width="52" height="48" rx="14" fill="#1E88E5"/>
      <rect x="647" y="157" width="40" height="26" rx="8" fill="#1976D2" opacity="0.4"/>
      {/* Eyes */}
      <circle cx="657" cy="170" r="10" fill="white"/>
      <circle cx="679" cy="170" r="10" fill="white"/>
      <circle cx="658" cy="171" r="6" fill="#42A5F5"/>
      <circle cx="680" cy="171" r="6" fill="#42A5F5"/>
      <circle cx="659" cy="170" r="3" fill="#0D47A1"/>
      <circle cx="681" cy="170" r="3" fill="#0D47A1"/>
      <circle cx="660" cy="168" r="1.2" fill="white"/>
      <circle cx="682" cy="168" r="1.2" fill="white"/>
      <rect x="655" y="188" width="22" height="4" rx="2" fill="#FDD835"/>
      {/* Antenna */}
      <line x1="667" y1="152" x2="667" y2="134" stroke="#90CAF9" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="667" cy="129" r="7" fill="#FDD835" filter="url(#s2_glow)">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.1s" repeatCount="indefinite"/>
      </circle>
      {/* Pointer arm */}
      <rect x="594" y="180" width="50" height="10" rx="5" fill="#1565C0" transform="rotate(-15,594,185)"/>
      <polygon points="592,174 580,186 596,189" fill="#FDD835"/>
      {/* Other arm */}
      <rect x="695" y="208" width="26" height="10" rx="5" fill="#1565C0"/>
    </g>

    {/* ── STICKY NOTE on wall ── */}
    <g filter="url(#s2_shadow)" transform="rotate(4,755,100)">
      <rect x="656" y="28" width="128" height="106" rx="6" fill="#FFFDE7" stroke="#FDD835" strokeWidth="2"/>
      <rect x="656" y="28" width="128" height="22" rx="6" fill="#FDD835"/>
      <circle cx="720" cy="24" r="7" fill="#E53935"/>
      <text x="720" y="44" textAnchor="middle" fill="#E65100" fontSize="11" fontWeight="900"
        fontFamily="'Segoe UI',Arial,sans-serif">⭐ Remember!</text>
      <text x="720" y="62" textAnchor="middle" fill="#4E342E" fontSize="10"
        fontFamily="'Segoe UI',Arial,sans-serif">Each place is</text>
      <text x="720" y="76" textAnchor="middle" fill="#4E342E" fontSize="10"
        fontFamily="'Segoe UI',Arial,sans-serif">10× smaller than</text>
      <text x="720" y="90" textAnchor="middle" fill="#4E342E" fontSize="10"
        fontFamily="'Segoe UI',Arial,sans-serif">the one before it!</text>
      <text x="720" y="110" textAnchor="middle" fill="#1565C0" fontSize="12" fontWeight="bold"
        fontFamily="'Segoe UI',Arial,sans-serif">1→0.1→0.01→0.001</text>
      <text x="720" y="126" textAnchor="middle" fontSize="14">🌟</text>
    </g>

    {/* Decorative chalk star on board */}
    <text x="56" y="72" fontSize="18" fill="white" opacity="0.5">★</text>
    <text x="598" y="72" fontSize="18" fill="white" opacity="0.5">★</text>
    {/* Floor items */}
    <rect x="638" y="258" width="30" height="14" rx="3" fill="#E53935"/>
    <text x="653" y="269" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">MATH</text>
    <rect x="670" y="255" width="28" height="17" rx="3" fill="#43A047"/>
    <rect x="700" y="260" width="24" height="12" rx="3" fill="#1976D2"/>
  </svg>
);

/* ═══════════════════════════════════════════════════════════════════
   SLIDE 3 — "Comparing Step by Step"
   Game-show stage, spotlights, comparison table, Deci hosting
═══════════════════════════════════════════════════════════════════ */
const Slide3Illustration = () => (
  <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
    <defs>
      <linearGradient id="s3_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0D1B6E"/>
        <stop offset="100%" stopColor="#1A237E"/>
      </linearGradient>
      <linearGradient id="s3_stage" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#283593"/>
        <stop offset="100%" stopColor="#1A237E"/>
      </linearGradient>
      <linearGradient id="s3_panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1565C0"/>
        <stop offset="100%" stopColor="#0D47A1"/>
      </linearGradient>
      <linearGradient id="s3_wholeHdr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#29B6F6"/>
        <stop offset="100%" stopColor="#0277BD"/>
      </linearGradient>
      <linearGradient id="s3_tenthsHdr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FF8A65"/>
        <stop offset="100%" stopColor="#BF360C"/>
      </linearGradient>
      <linearGradient id="s3_hundHdr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#BA68C8"/>
        <stop offset="100%" stopColor="#6A1B9A"/>
      </linearGradient>
      <linearGradient id="s3_winCell" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#66BB6A"/>
        <stop offset="100%" stopColor="#1B5E20"/>
      </linearGradient>
      <linearGradient id="s3_stopBox" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD740"/>
        <stop offset="100%" stopColor="#FF6F00"/>
      </linearGradient>
      <linearGradient id="s3_deciBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#42A5F5"/>
        <stop offset="100%" stopColor="#1565C0"/>
      </linearGradient>
      <filter id="s3_glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="s3_shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#00000060"/>
      </filter>
      <filter id="s3_greenGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <radialGradient id="s3_spot1" cx="50%" cy="0%" r="80%">
        <stop offset="0%" stopColor="#5C6BC0" stopOpacity="0.35"/>
        <stop offset="100%" stopColor="#1A237E" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id="s3_spot2" cx="50%" cy="0%" r="70%">
        <stop offset="0%" stopColor="#42A5F5" stopOpacity="0.2"/>
        <stop offset="100%" stopColor="#1A237E" stopOpacity="0"/>
      </radialGradient>
    </defs>

    {/* ── STAGE BACKGROUND ── */}
    <rect width="800" height="320" fill="url(#s3_bg)"/>
    {/* Spotlight beams */}
    <ellipse cx="200" cy="0" rx="160" ry="320" fill="url(#s3_spot1)"/>
    <ellipse cx="600" cy="0" rx="140" ry="280" fill="url(#s3_spot2)"/>
    <circle cx="400" cy="380" r="280" fill="#3949AB" opacity="0.12"/>
    {/* Floor */}
    <rect x="0" y="270" width="800" height="50" fill="#0D47A1" opacity="0.5"/>
    <rect x="0" y="268" width="800" height="5" fill="#FFD740" opacity="0.6"/>
    {/* Stars */}
    {[[35,18],[95,8],[170,22],[260,12],[340,6],[480,14],[560,20],[650,10],[735,16],[750,30]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r={1.2+i%2*0.6} fill="white" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.1;0.6" dur={`${1.3+i*0.25}s`} repeatCount="indefinite"/>
      </circle>
    ))}
    {/* Stage lights top */}
    {[100,220,340,460,580,700].map((x,i) => (
      <g key={i}>
        <rect x={x-8} y="0" width="16" height="14" rx="4" fill="#37474F"/>
        <circle cx={x} cy="8" r="6" fill={["#FFD740","#EF5350","#42A5F5","#66BB6A","#AB47BC","#FF7043"][i]}
          filter="url(#s3_glow)" opacity="0.9"/>
      </g>
    ))}

    {/* ── TITLE BANNER ── */}
    <rect x="168" y="14" width="464" height="38" rx="14" fill="#FFD740" filter="url(#s3_shadow)"/>
    <rect x="172" y="17" width="456" height="20" rx="8" fill="#FFEE58" opacity="0.5"/>
    <text x="400" y="39" textAnchor="middle" fill="#1A237E" fontSize="17" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif" letterSpacing="0.5">🔍 Comparing: 3.45 vs 3.50</text>

    {/* ══════════════════════════════════════
        COMPARISON TABLE
    ══════════════════════════════════════ */}
    <rect x="46" y="60" width="580" height="230" rx="18" fill="url(#s3_panel)" stroke="#42A5F5"
      strokeWidth="2" filter="url(#s3_shadow)"/>
    <rect x="50" y="64" width="572" height="20" rx="8" fill="#1976D2" opacity="0.3"/>

    {/* Row label column background */}
    <rect x="50" y="84" width="92" height="202" rx="10" fill="#0D47A1" opacity="0.5"/>

    {/* ── COLUMN HEADERS ── */}
    <rect x="150" y="70" width="134" height="30" rx="10" fill="url(#s3_wholeHdr)" filter="url(#s3_shadow)"/>
    <text x="217" y="91" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="1">WHOLE</text>

    <rect x="302" y="70" width="134" height="30" rx="10" fill="url(#s3_tenthsHdr)" filter="url(#s3_shadow)"/>
    <text x="369" y="91" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="1">TENTHS</text>

    <rect x="454" y="70" width="156" height="30" rx="10" fill="url(#s3_hundHdr)" filter="url(#s3_shadow)"/>
    <text x="532" y="91" textAnchor="middle" fill="white" fontSize="13" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="0.5">HUNDREDTHS</text>

    {/* ── ROW LABELS ── */}
    <rect x="54" y="106" width="84" height="58" rx="10" fill="#1E88E5" opacity="0.7"/>
    <text x="96" y="128" textAnchor="middle" fill="white" fontSize="14" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3.45</text>
    <text x="96" y="148" textAnchor="middle" fill="#90CAF9" fontSize="10" fontFamily="'Segoe UI',Arial,sans-serif">Mia</text>

    <rect x="54" y="182" width="84" height="58" rx="10" fill="#43A047" opacity="0.7"/>
    <text x="96" y="204" textAnchor="middle" fill="white" fontSize="14" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3.50</text>
    <text x="96" y="224" textAnchor="middle" fill="#A5D6A7" fontSize="10" fontFamily="'Segoe UI',Arial,sans-serif">Zoe</text>

    {/* ── WHOLE COLUMN CELLS ── */}
    <rect x="150" y="106" width="134" height="58" rx="10" fill="#0288D1" opacity="0.6"/>
    <text x="217" y="147" textAnchor="middle" fill="white" fontSize="42" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3</text>
    <rect x="150" y="182" width="134" height="58" rx="10" fill="#0288D1" opacity="0.6"/>
    <text x="217" y="223" textAnchor="middle" fill="white" fontSize="42" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3</text>
    {/* TIE badge */}
    <rect x="158" y="250" width="118" height="26" rx="10" fill="#37474F" filter="url(#s3_shadow)"/>
    <text x="217" y="268" textAnchor="middle" fill="#B0BEC5" fontSize="12" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">🤝 TIE — keep going!</text>

    {/* ── TENTHS COLUMN CELLS ── */}
    <rect x="302" y="106" width="134" height="58" rx="10" fill="#BF360C" opacity="0.6"/>
    <text x="369" y="147" textAnchor="middle" fill="white" fontSize="42" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">4</text>
    {/* Winning tenths cell — glowing green */}
    <rect x="302" y="182" width="134" height="58" rx="10" fill="url(#s3_winCell)" filter="url(#s3_greenGlow)"
      stroke="#76FF03" strokeWidth="3">
      <animate attributeName="stroke-width" values="3;5;3" dur="0.9s" repeatCount="indefinite"/>
      <animate attributeName="stroke" values="#76FF03;#B9F6CA;#76FF03" dur="0.9s" repeatCount="indefinite"/>
    </rect>
    <text x="369" y="223" textAnchor="middle" fill="white" fontSize="42" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">5</text>
    {/* WIN badge */}
    <rect x="310" y="250" width="118" height="26" rx="10" fill="#1B5E20" filter="url(#s3_shadow)">
      <animate attributeName="fill" values="#1B5E20;#2E7D32;#1B5E20" dur="0.8s" repeatCount="indefinite"/>
    </rect>
    <text x="369" y="268" textAnchor="middle" fill="#CCFF90" fontSize="12" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">✅ 5 &gt; 4  WIN!</text>

    {/* ── HUNDREDTHS COLUMN — greyed out ── */}
    <rect x="454" y="106" width="156" height="58" rx="10" fill="#6A1B9A" opacity="0.3"/>
    <text x="532" y="147" textAnchor="middle" fill="white" fontSize="42" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif" opacity="0.35">5</text>
    <rect x="454" y="182" width="156" height="58" rx="10" fill="#6A1B9A" opacity="0.3"/>
    <text x="532" y="223" textAnchor="middle" fill="white" fontSize="42" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif" opacity="0.35">0</text>
    <rect x="462" y="250" width="140" height="26" rx="10" fill="#37474F" opacity="0.5"/>
    <text x="532" y="268" textAnchor="middle" fill="#607D8B" fontSize="11" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">🚫 NOT NEEDED</text>

    {/* Scanning dot animation — left to right along row 1 */}
    <circle r="9" fill="#FFD740" opacity="0.85" filter="url(#s3_glow)">
      <animateMotion dur="2.4s" repeatCount="indefinite"
        path="M150,135 L436,135 L436,135"/>
    </circle>

    {/* ════════════════════════════════
        STOP & RESULT BOX (right)
    ════════════════════════════════ */}
    <rect x="638" y="68" width="148" height="116" rx="16" fill="url(#s3_stopBox)" filter="url(#s3_shadow)"/>
    <rect x="642" y="72" width="140" height="28" rx="10" fill="#FF6F00" opacity="0.6"/>
    <text x="712" y="93" textAnchor="middle" fill="#1A237E" fontSize="17" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">STOP! 🛑</text>
    <rect x="642" y="104" width="140" height="2" fill="#FF6F00" opacity="0.5"/>
    <text x="712" y="124" textAnchor="middle" fill="#1A237E" fontSize="13" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">3.50 &gt; 3.45</text>
    <text x="712" y="142" textAnchor="middle" fill="#1A237E" fontSize="12"
      fontFamily="'Segoe UI',Arial,sans-serif">Tenths decide!</text>
    <text x="712" y="162" textAnchor="middle" fill="#1B5E20" fontSize="14" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">🏆 Zoe wins!</text>
    {/* Arrow to table */}
    <polygon points="638,126 622,120 622,132" fill="#FFD740"/>

    {/* ════════════════════════════════
        DECI as Game-Show Host
    ════════════════════════════════ */}
    <g filter="url(#s3_shadow)">
      <ellipse cx="700" cy="288" rx="22" ry="7" fill="#00000040"/>
      {/* Feet */}
      <ellipse cx="687" cy="285" rx="12" ry="5" fill="#0D47A1"/>
      <ellipse cx="713" cy="285" rx="12" ry="5" fill="#0D47A1"/>
      <rect x="681" y="258" width="13" height="28" rx="6" fill="#1565C0"/>
      <rect x="706" y="258" width="13" height="28" rx="6" fill="#1565C0"/>
      {/* Body */}
      <rect x="671" y="196" width="58" height="66" rx="14" fill="url(#s3_deciBody)"/>
      <rect x="676" y="201" width="48" height="26" rx="8" fill="#1976D2" opacity="0.5"/>
      <rect x="675" y="230" width="50" height="24" rx="7" fill="#0D47A1"/>
      <text x="700" y="246" textAnchor="middle" fill="#4FC3F7" fontSize="8" fontWeight="bold"
        fontFamily="'Courier New',monospace">D-E-C-I</text>
      {/* Bow tie */}
      <polygon points="688,194 700,200 712,194 700,188" fill="#FFD740"/>
      {/* Head */}
      <rect x="673" y="152" width="54" height="48" rx="14" fill="#1E88E5"/>
      <rect x="679" y="157" width="42" height="26" rx="8" fill="#1976D2" opacity="0.4"/>
      {/* Eyes */}
      <circle cx="689" cy="170" r="9.5" fill="white"/>
      <circle cx="711" cy="170" r="9.5" fill="white"/>
      <circle cx="690" cy="171" r="6" fill="#42A5F5"/>
      <circle cx="712" cy="171" r="6" fill="#42A5F5"/>
      <circle cx="691" cy="170" r="3" fill="#0D47A1"/>
      <circle cx="713" cy="170" r="3" fill="#0D47A1"/>
      <circle cx="692" cy="168" r="1.2" fill="white"/>
      <circle cx="714" cy="168" r="1.2" fill="white"/>
      <rect x="687" y="186" width="22" height="4" rx="2" fill="#FDD835"/>
      {/* Antenna */}
      <line x1="700" y1="152" x2="700" y2="134" stroke="#90CAF9" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="700" cy="129" r="7" fill="#FDD835" filter="url(#s3_glow)">
        <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite"/>
      </circle>
      {/* Microphone arm */}
      <rect x="634" y="206" width="40" height="11" rx="5" fill="#1565C0" transform="rotate(-15,634,211)"/>
      <rect x="625" y="208" width="18" height="28" rx="9" fill="#37474F"/>
      <rect x="628" y="210" width="12" height="22" rx="5" fill="#607D8B"/>
      <circle cx="634" cy="209" r="5" fill="#90A4AE"/>
      {/* Other arm */}
      <rect x="729" y="208" width="28" height="10" rx="5" fill="#1565C0"/>
    </g>
  </svg>
);

/* ═══════════════════════════════════════════════════════════════════
   SLIDE 4 — "Ordering Decimals & Real World"
   Stadium podium, confetti, number line, real-world cards
═══════════════════════════════════════════════════════════════════ */
const Slide4Illustration = () => (
  <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
    <defs>
      <linearGradient id="s4_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E3F2FD"/>
        <stop offset="50%" stopColor="#BBDEFB"/>
        <stop offset="100%" stopColor="#90CAF9"/>
      </linearGradient>
      <linearGradient id="s4_grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#66BB6A"/>
        <stop offset="100%" stopColor="#2E7D32"/>
      </linearGradient>
      <linearGradient id="s4_goldPod" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD740"/>
        <stop offset="100%" stopColor="#FF8F00"/>
      </linearGradient>
      <linearGradient id="s4_silverPod" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E0E0E0"/>
        <stop offset="100%" stopColor="#9E9E9E"/>
      </linearGradient>
      <linearGradient id="s4_bronzePod" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFAB91"/>
        <stop offset="100%" stopColor="#BF360C"/>
      </linearGradient>
      <linearGradient id="s4_numLine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#1565C0"/>
        <stop offset="100%" stopColor="#0D47A1"/>
      </linearGradient>
      <linearGradient id="s4_zoeSkin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFCD94"/>
        <stop offset="100%" stopColor="#FFB74D"/>
      </linearGradient>
      <linearGradient id="s4_miaSkin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFCC80"/>
        <stop offset="100%" stopColor="#FFA726"/>
      </linearGradient>
      <linearGradient id="s4_char3Skin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFECB3"/>
        <stop offset="100%" stopColor="#FFD54F"/>
      </linearGradient>
      <filter id="s4_glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="s4_shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#00000050"/>
      </filter>
      <filter id="s4_trophyGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="8" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <radialGradient id="s4_stadiumLight" cx="50%" cy="0%" r="80%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12"/>
        <stop offset="100%" stopColor="#E3F2FD" stopOpacity="0"/>
      </radialGradient>
    </defs>

    {/* ── BACKGROUND ── */}
    <rect width="800" height="320" fill="url(#s4_sky)"/>
    <circle cx="400" cy="-40" r="320" fill="url(#s4_stadiumLight)"/>
    {/* Audience stands suggestion */}
    <ellipse cx="400" cy="295" rx="400" ry="30" fill="#43A047" opacity="0.25"/>
    {/* Ground */}
    <rect x="0" y="268" width="800" height="52" fill="url(#s4_grass)"/>
    <rect x="0" y="268" width="800" height="5" fill="#2E7D32"/>

    {/* ── BUNTING / FLAGS across top ── */}
    <line x1="0" y1="10" x2="800" y2="10" stroke="#FF7043" strokeWidth="2" strokeDasharray="40,8"/>
    {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(i => (
      <polygon key={i}
        points={`${i*44},2 ${i*44+38},2 ${i*44+19},26`}
        fill={["#E53935","#FFD740","#1E88E5","#43A047","#AB47BC","#FF7043","#26C6DA","#F06292"][i%8]}
        opacity="0.85"/>
    ))}

    {/* ── NUMBER LINE ── */}
    <rect x="48" y="38" width="440" height="38" rx="14" fill="url(#s4_numLine)" filter="url(#s4_shadow)"/>
    <rect x="52" y="42" width="432" height="16" rx="8" fill="#1976D2" opacity="0.4"/>
    <text x="268" y="63" textAnchor="middle" fill="#FFD740" fontSize="17" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif" letterSpacing="1">3.42  &lt;  3.45  &lt;  3.50</text>
    <text x="50" y="33" fill="#43A047" fontSize="11" fontWeight="bold" fontFamily="'Segoe UI',Arial,sans-serif">⬅ Smallest</text>
    <text x="390" y="33" fill="#E53935" fontSize="11" fontWeight="bold" fontFamily="'Segoe UI',Arial,sans-serif">Largest ➡</text>
    {/* Dot markers */}
    <circle cx="104" cy="57" r="8" fill="#66BB6A" stroke="white" strokeWidth="2" filter="url(#s4_glow)"/>
    <circle cx="268" cy="57" r="8" fill="#FFA726" stroke="white" strokeWidth="2" filter="url(#s4_glow)"/>
    <circle cx="432" cy="57" r="8" fill="#EF5350" stroke="white" strokeWidth="2" filter="url(#s4_glow)"/>
    <text x="104" y="86" textAnchor="middle" fill="#2E7D32" fontSize="10" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">3.42</text>
    <text x="268" y="86" textAnchor="middle" fill="#E65100" fontSize="10" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">3.45</text>
    <text x="432" y="86" textAnchor="middle" fill="#B71C1C" fontSize="10" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif">3.50</text>

    {/* ══════════════════════════════════════
        PODIUM
    ══════════════════════════════════════ */}
    {/* BRONZE podium — left */}
    <rect x="62" y="222" width="110" height="52" rx="8" fill="url(#s4_bronzePod)" filter="url(#s4_shadow)"/>
    <rect x="66" y="226" width="102" height="12" rx="4" fill="#FFAB91" opacity="0.5"/>
    <text x="117" y="256" textAnchor="middle" fill="white" fontSize="20" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3rd</text>

    {/* GOLD podium — center */}
    <rect x="226" y="196" width="128" height="78" rx="8" fill="url(#s4_goldPod)" filter="url(#s4_shadow)"/>
    <rect x="230" y="200" width="120" height="16" rx="6" fill="#FFEE58" opacity="0.6"/>
    <text x="290" y="248" textAnchor="middle" fill="white" fontSize="24" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">1st</text>
    {/* Gold star */}
    <text x="290" y="270" textAnchor="middle" fontSize="14" fill="white">★ ★ ★</text>

    {/* SILVER podium — right */}
    <rect x="402" y="212" width="110" height="62" rx="8" fill="url(#s4_silverPod)" filter="url(#s4_shadow)"/>
    <rect x="406" y="216" width="102" height="12" rx="4" fill="white" opacity="0.4"/>
    <text x="457" y="251" textAnchor="middle" fill="#424242" fontSize="20" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">2nd</text>

    {/* ══════════════════════════════════════
        RACER CHARACTERS ON PODIUM
    ══════════════════════════════════════ */}

    {/* BRONZE — 3rd racer (teal outfit, simple) */}
    <g filter="url(#s4_shadow)">
      <ellipse cx="62" cy="223" rx="22" ry="5" fill="#00000020"/>
      <ellipse cx="102" cy="222" rx="14" ry="5" fill="#00000020"/>
      <rect x="108" y="186" width="10" height="36" rx="5" fill="#1A237E"/>
      <rect x="96" y="186" width="10" height="36" rx="5" fill="#1A237E"/>
      <rect x="88" y="158" width="40" height="36" rx="12" fill="#00ACC1"/>
      <rect x="92" y="162" width="32" height="16" rx="6" fill="#00BCD4" opacity="0.5"/>
      <text x="108" y="181" textAnchor="middle" fill="white" fontSize="12" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">3</text>
      <rect x="78" y="165" width="12" height="9" rx="4" fill="url(#s4_char3Skin)" transform="rotate(20,78,169)"/>
      <rect x="122" y="160" width="12" height="9" rx="4" fill="url(#s4_char3Skin)" transform="rotate(-20,122,164)"/>
      <rect x="100" y="151" width="14" height="10" rx="5" fill="url(#s4_char3Skin)"/>
      <circle cx="107" cy="140" r="22" fill="url(#s4_char3Skin)"/>
      <ellipse cx="107" cy="122" rx="20" ry="10" fill="#4A148C"/>
      <ellipse cx="90" cy="130" rx="7" ry="13" fill="#6A1B9A"/>
      <ellipse cx="124" cy="130" rx="7" ry="13" fill="#6A1B9A"/>
      <circle cx="100" cy="140" r="5" fill="white"/>
      <circle cx="114" cy="140" r="5" fill="white"/>
      <circle cx="101" cy="141" r="3" fill="#4A148C"/>
      <circle cx="115" cy="141" r="3" fill="#4A148C"/>
      <circle cx="102" cy="139" r="1.2" fill="white"/>
      <circle cx="116" cy="139" r="1.2" fill="white"/>
      <path d="M100 150 Q107 155 114 150" stroke="#C62828" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="93" cy="145" r="5" fill="#FF8A80" opacity="0.4"/>
      <circle cx="121" cy="145" r="5" fill="#FF8A80" opacity="0.4"/>
      {/* Score label */}
      <rect x="70" y="100" width="76" height="26" rx="8" fill="#BF360C" stroke="white" strokeWidth="1.5"/>
      <text x="108" y="118" textAnchor="middle" fill="white" fontSize="13" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">3.42 m</text>
    </g>

    {/* GOLD — ZOE on center (1st) */}
    <g filter="url(#s4_shadow)">
      <ellipse cx="290" cy="196" rx="26" ry="6" fill="#00000025"/>
      {/* Zoe bouncing with confetti */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-5;0,0" dur="1.6s" repeatCount="indefinite"/>
        <rect x="281" y="156" width="12" height="40" rx="6" fill="#1A237E"/>
        <rect x="297" y="156" width="12" height="40" rx="6" fill="#1A237E"/>
        {/* Body */}
        <rect x="267" y="122" width="50" height="42" rx="14" fill="#9C27B0"/>
        <rect x="271" y="126" width="42" height="20" rx="8" fill="#CE93D8" opacity="0.5"/>
        <text x="292" y="150" textAnchor="middle" fill="white" fontSize="18" fontWeight="900"
          fontFamily="'Arial Black',Arial,sans-serif">1</text>
        <rect x="248" y="128" width="22" height="10" rx="5" fill="url(#s4_zoeSkin)" transform="rotate(20,248,133)"/>
        <rect x="318" y="122" width="22" height="10" rx="5" fill="url(#s4_zoeSkin)" transform="rotate(-20,318,127)"/>
        <rect x="284" y="114" width="16" height="12" rx="6" fill="url(#s4_zoeSkin)"/>
        {/* Head */}
        <circle cx="292" cy="100" r="26" fill="url(#s4_zoeSkin)"/>
        <ellipse cx="292" cy="80" rx="24" ry="11" fill="#1A237E"/>
        <ellipse cx="270" cy="90" rx="9" ry="16" fill="#283593"/>
        <ellipse cx="314" cy="90" rx="9" ry="16" fill="#283593"/>
        {/* Eyes */}
        <circle cx="284" cy="100" r="6" fill="white"/>
        <circle cx="300" cy="100" r="6" fill="white"/>
        <circle cx="285" cy="101" r="3.8" fill="#1A237E"/>
        <circle cx="301" cy="101" r="3.8" fill="#1A237E"/>
        <circle cx="286" cy="99" r="1.5" fill="white"/>
        <circle cx="302" cy="99" r="1.5" fill="white"/>
        <path d="M280 91 Q284 86 288 91" stroke="#1A237E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M296 91 Q300 86 304 91" stroke="#1A237E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        {/* Big smile */}
        <path d="M282 110 Q292 122 302 110" stroke="#C62828" strokeWidth="3" fill="#FF8A80" strokeLinecap="round"/>
        <circle cx="276" cy="107" r="7" fill="#FF8A80" opacity="0.45"/>
        <circle cx="308" cy="107" r="7" fill="#FF8A80" opacity="0.45"/>
      </g>
      {/* Trophy (glowing) */}
      <text x="292" y="78" textAnchor="middle" fontSize="26" filter="url(#s4_trophyGlow)">
        🏆
        <animate attributeName="opacity" values="1;0.6;1" dur="1.2s" repeatCount="indefinite"/>
      </text>
      {/* Score badge */}
      <rect x="244" y="52" width="96" height="28" rx="10" fill="#FF8F00" stroke="#FFD740" strokeWidth="2"
        filter="url(#s4_shadow)"/>
      <text x="292" y="72" textAnchor="middle" fill="white" fontSize="15" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">3.50 m 🥇</text>
    </g>

    {/* SILVER — MIA on right (2nd) */}
    <g filter="url(#s4_shadow)">
      <ellipse cx="457" cy="212" rx="22" ry="5" fill="#00000020"/>
      <rect x="448" y="174" width="11" height="38" rx="5" fill="#1A237E"/>
      <rect x="463" y="174" width="11" height="38" rx="5" fill="#1A237E"/>
      <rect x="437" y="146" width="46" height="36" rx="12" fill="#FF7043"/>
      <rect x="441" y="150" width="38" height="16" rx="6" fill="#FF8A65" opacity="0.5"/>
      <text x="460" y="170" textAnchor="middle" fill="white" fontSize="16" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">7</text>
      <rect x="418" y="152" width="22" height="10" rx="5" fill="url(#s4_miaSkin)" transform="rotate(22,418,157)"/>
      <rect x="483" y="146" width="22" height="10" rx="5" fill="url(#s4_miaSkin)" transform="rotate(-22,483,151)"/>
      <rect x="452" y="138" width="16" height="11" rx="5" fill="url(#s4_miaSkin)"/>
      <circle cx="460" cy="124" r="24" fill="url(#s4_miaSkin)"/>
      <ellipse cx="460" cy="106" rx="22" ry="10" fill="#5D4037"/>
      <ellipse cx="440" cy="116" rx="8" ry="15" fill="#6D4C41"/>
      <ellipse cx="480" cy="116" rx="8" ry="15" fill="#6D4C41"/>
      <circle cx="440" cy="108" r="8" fill="#795548"/>
      <circle cx="480" cy="108" r="8" fill="#795548"/>
      <circle cx="453" cy="124" r="5.5" fill="white"/>
      <circle cx="467" cy="124" r="5.5" fill="white"/>
      <circle cx="454" cy="125" r="3.5" fill="#4E342E"/>
      <circle cx="468" cy="125" r="3.5" fill="#4E342E"/>
      <circle cx="455" cy="123" r="1.4" fill="white"/>
      <circle cx="469" cy="123" r="1.4" fill="white"/>
      <path d="M453 92 Q460 88 467 92" stroke="#4E342E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M453 133 Q460 140 467 133" stroke="#C62828" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <circle cx="446" cy="130" r="6" fill="#FF8A80" opacity="0.4"/>
      <circle cx="474" cy="130" r="6" fill="#FF8A80" opacity="0.4"/>
      {/* Score badge */}
      <rect x="415" y="84" width="90" height="26" rx="8" fill="#9E9E9E" stroke="white" strokeWidth="1.5"
        filter="url(#s4_shadow)"/>
      <text x="460" y="102" textAnchor="middle" fill="white" fontSize="13" fontWeight="900"
        fontFamily="'Arial Black',Arial,sans-serif">3.45 m 🥈</text>
    </g>


    {/* ══════════════════════════════════════
        CONFETTI falling
    ══════════════════════════════════════ */}
    {[
      {x:160,y:-10,c:"#E53935",r:5,dur:"2.2s",delay:"0s"},
      {x:220,y:-20,c:"#FFD740",r:4,dur:"2.8s",delay:"0.3s"},
      {x:290,y:-5,c:"#1E88E5",r:6,dur:"2.0s",delay:"0.6s"},
      {x:340,y:-15,c:"#43A047",r:4,dur:"3.1s",delay:"0.2s"},
      {x:380,y:-8,c:"#AB47BC",r:5,dur:"2.5s",delay:"0.9s"},
      {x:260,y:-12,c:"#FF7043",r:3,dur:"2.3s",delay:"1.1s"},
      {x:310,y:-6,c:"#FDD835",r:5,dur:"2.7s",delay:"0.4s"},
      {x:200,y:-18,c:"#26C6DA",r:4,dur:"2.1s",delay:"0.7s"},
      {x:350,y:-10,c:"#F06292",r:6,dur:"3.0s",delay:"0.1s"},
      {x:420,y:-14,c:"#FFD740",r:4,dur:"2.4s",delay:"0.5s"},
    ].map((p,i) => (
      <rect key={i} x={p.x} y={p.y} width={p.r*2} height={p.r*1.5} rx="1" fill={p.c} opacity="0.9">
        <animateTransform attributeName="transform" type="translate" additive="sum"
          values={`0,0;${(i%2===0?12:-8)},${240+i*10}`} dur={p.dur} begin={p.delay}
          repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.9;0.7;0.9;0" dur={p.dur} begin={p.delay}
          repeatCount="indefinite"/>
      </rect>
    ))}
    {/* Round confetti */}
    {[
      {x:180,y:-8,c:"#FFD740",dur:"2.6s",delay:"0.8s"},
      {x:270,y:-16,c:"#E53935",dur:"2.9s",delay:"0.2s"},
      {x:360,y:-4,c:"#1E88E5",dur:"2.4s",delay:"1.0s"},
      {x:300,y:-20,c:"#66BB6A",dur:"3.2s",delay:"0.4s"},
    ].map((p,i) => (
      <circle key={i} cx={p.x} cy={p.y} r="5" fill={p.c} opacity="0.85">
        <animateTransform attributeName="transform" type="translate" additive="sum"
          values={`0,0;${i%2===0?8:-10},${220+i*12}`} dur={p.dur} begin={p.delay}
          repeatCount="indefinite"/>
      </circle>
    ))}

    {/* ══════════════════════════════════════
        REAL-WORLD CARDS (right side, 2×2)
    ══════════════════════════════════════ */}
    {/* Card grid background */}
    <rect x="522" y="92" width="266" height="178" rx="16" fill="#1565C0" opacity="0.25"
      stroke="#42A5F5" strokeWidth="1.5"/>
    <text x="655" y="112" textAnchor="middle" fill="#FFD740" fontSize="12" fontWeight="bold"
      fontFamily="'Segoe UI',Arial,sans-serif" letterSpacing="1">🌍 REAL WORLD</text>

    {/* Card 1 — Money */}
    <rect x="530" y="120" width="120" height="66" rx="12" fill="#2E7D32" filter="url(#s4_shadow)"/>
    <rect x="534" y="124" width="112" height="24" rx="8" fill="#43A047" opacity="0.6"/>
    <text x="590" y="140" textAnchor="middle" fill="#FFD740" fontSize="20">💰</text>
    <text x="590" y="163" textAnchor="middle" fill="white" fontSize="16" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">$3.45</text>
    <text x="590" y="178" textAnchor="middle" fill="#A5D6A7" fontSize="9"
      fontFamily="'Segoe UI',Arial,sans-serif">Money</text>

    {/* Card 2 — Weight */}
    <rect x="662" y="120" width="120" height="66" rx="12" fill="#1565C0" filter="url(#s4_shadow)"/>
    <rect x="666" y="124" width="112" height="24" rx="8" fill="#1976D2" opacity="0.6"/>
    <text x="722" y="140" textAnchor="middle" fill="#FFD740" fontSize="20">⚖️</text>
    <text x="722" y="163" textAnchor="middle" fill="white" fontSize="16" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3.5 kg</text>
    <text x="722" y="178" textAnchor="middle" fill="#90CAF9" fontSize="9"
      fontFamily="'Segoe UI',Arial,sans-serif">Weight</text>

    {/* Card 3 — Ruler */}
    <rect x="530" y="198" width="120" height="66" rx="12" fill="#6A1B9A" filter="url(#s4_shadow)"/>
    <rect x="534" y="202" width="112" height="24" rx="8" fill="#8E24AA" opacity="0.6"/>
    <text x="590" y="218" textAnchor="middle" fill="#FFD740" fontSize="20">📏</text>
    <text x="590" y="241" textAnchor="middle" fill="white" fontSize="16" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3.42 m</text>
    <text x="590" y="256" textAnchor="middle" fill="#CE93D8" fontSize="9"
      fontFamily="'Segoe UI',Arial,sans-serif">Length</text>

    {/* Card 4 — Timer */}
    <rect x="662" y="198" width="120" height="66" rx="12" fill="#BF360C" filter="url(#s4_shadow)"/>
    <rect x="666" y="202" width="112" height="24" rx="8" fill="#E64A19" opacity="0.6"/>
    <text x="722" y="218" textAnchor="middle" fill="#FFD740" fontSize="20">⏱️</text>
    <text x="722" y="241" textAnchor="middle" fill="white" fontSize="16" fontWeight="900"
      fontFamily="'Arial Black',Arial,sans-serif">3.50 s</text>
    <text x="722" y="256" textAnchor="middle" fill="#FFAB91" fontSize="9"
      fontFamily="'Segoe UI',Arial,sans-serif">Time</text>
  </svg>
);

/* ══════════════════════════════════════════════════════════
   SLIDES DATA
══════════════════════════════════════════════════════════ */
const slidesData = [
  {
    title: "Deci's Race Day Mix-up",
    body: `Mia jumped 3.45 m and Zoe jumped 3.5 m. Mia thinks she jumped further because "45 is bigger than 5" — but is she right? Deci says every decimal comparison starts by lining up the decimal points carefully!`,
    fact: "Careful! More digits after the point does NOT always mean a bigger number.",
    nudge: "Let's find out how to compare decimals the correct way!",
    image: '/story_slides/slide1.png',
    Illustration: Slide1Illustration,
  },
  {
    title: "Place Value Anatomy",
    body: "Every decimal has place values: the whole number, then tenths, hundredths, and thousandths after the decimal point. In 3.452, the 3 is the whole number, 4 is tenths, 5 is hundredths, and 2 is thousandths.",
    fact: "Whole Number → Tenths → Hundredths → Thousandths",
    nudge: "Each place value is worth 10 times less than the one before it!",
    image: '/story_slides/slide2.png',
    Illustration: Slide2Illustration,
  },
  {
    title: "Comparing Step by Step",
    body: "To compare 3.45 and 3.50: first compare the whole numbers (3 = 3, a tie!). Since they're tied, compare the tenths next (4 vs 5) — 5 is bigger, so 3.50 wins! We only move to the next place value when there's a tie.",
    fact: "Compare left to right — stop as soon as you find a difference!",
    nudge: "3.50 m beats 3.45 m — Zoe jumped further after all!",
    image: '/story_slides/slide3.png',
    Illustration: Slide3Illustration,
  },
  {
    title: "Ordering Decimals & the Real World",
    body: "The same idea helps us order many decimals at once — like ranking race times from fastest to slowest. Decimals appear everywhere: money, race times, measurements, and weights all use place value to show precision.",
    fact: "Smallest time wins a race; ordering decimals uses the same place-value rules.",
    nudge: "Now you know all 4 place values — let's go practise comparing!",
    image: '/story_slides/slide4.png',
    Illustration: Slide4Illustration,
  },
];

/* ══════════════════════════════════════════════════════════
   STORY PHASE COMPONENT
══════════════════════════════════════════════════════════ */
export default function StoryPhase({ onNext, speak }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = slidesData[slideIdx];

  useEffect(() => {
    speak(currentSlide.body);
  }, [slideIdx, speak]);

  const handleNext = () => {
    if (slideIdx < slidesData.length - 1) setSlideIdx(p => p + 1);
    else onNext();
  };

  const handlePrev = () => {
    if (slideIdx > 0) setSlideIdx(p => p - 1);
  };

  const pct = Math.round(((slideIdx + 1) / slidesData.length) * 100);
  const CurrentIllustration = currentSlide.Illustration;

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justify: 'center',
      alignItems: 'center',
      alignSelf: 'stretch',
      padding: '10px 0',
      boxSizing: 'border-box'
    }}>

      {/* Top Progress Track Bar */}
      <div style={{ width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', color: 'rgba(255,255,255,0.75)', fontSize: '15px', fontWeight: '800' }}>
          {slideIdx + 1} / {slidesData.length}
        </div>
        <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.12)', borderRadius: '999px', overflow: 'hidden', position: 'relative' }}>
          <div style={{
            height: '100%',
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #ffc82c 0%, #ff9800 100%)',
            borderRadius: '999px',
            transition: 'width 0.4s ease'
          }} />
        </div>
      </div>

      {/* Main Story Card (Side-by-Side 50/50 Layout) */}
      <div style={{
        width: '100%',
        maxWidth: '900px',
        height: '400px',
        backgroundColor: 'rgba(28, 18, 58, 0.75)',
        border: '1.5px solid rgba(255, 255, 255, 0.14)',
        borderRadius: '24px',
        display: 'flex',
        flexDirection: 'row',
        overflow: 'hidden',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(16px)'
      }}>
        {/* Left Column: HD Illustration Bleed */}
        <div style={{
          width: '48%',
          height: '100%',
          position: 'relative',
          backgroundColor: '#150c30',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {currentSlide.image ? (
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <CurrentIllustration />
          )}
        </div>

        {/* Right Column: Story Text Content */}
        <div style={{
          width: '52%',
          padding: '26px 32px',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between',
          alignItems: 'flex-start',
          textAlign: 'left'
        }}>
          <div>
            {/* Slide Title */}
            <h2 style={{
              fontSize: '26px',
              fontWeight: '900',
              color: '#ffbe1a',
              margin: '0 0 10px 0',
              letterSpacing: '-0.3px',
              lineHeight: '1.2'
            }}>
              {currentSlide.title}
            </h2>

            {/* Slide Body Text */}
            <p style={{
              fontSize: '17px',
              fontWeight: '700',
              lineHeight: '1.5',
              color: 'rgba(255, 255, 255, 0.92)',
              margin: '0 0 14px 0'
            }}>
              {currentSlide.body}
            </p>

            {/* Highlight Quote Pill */}
            <div style={{
              backgroundColor: 'rgba(255, 190, 26, 0.12)',
              border: '1.5px solid rgba(255, 190, 26, 0.4)',
              borderRadius: '14px',
              padding: '11px 18px',
              color: '#ffbe1a',
              fontSize: '15.5px',
              fontWeight: '900',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}>
              ✨ "{currentSlide.fact}" ✨
            </div>
          </div>

          {/* Mascot & Speech Nudge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginTop: '10px',
            width: '100%'
          }}>
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              backgroundColor: '#ff9800',
              border: '2px solid #ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(255, 152, 0, 0.4)'
            }}>
              🤖
            </div>
            <div style={{
              backgroundColor: '#ffffff',
              color: '#1a0c36',
              padding: '10px 18px',
              borderRadius: '14px',
              fontWeight: '800',
              fontSize: '14.5px',
              position: 'relative',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)'
            }}>
              <div style={{
                position: 'absolute',
                left: '-8px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: 0,
                height: 0,
                borderTop: '5px solid transparent',
                borderBottom: '5px solid transparent',
                borderRight: '8px solid #ffffff'
              }} />
              {currentSlide.nudge}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation & Dots Control Bar */}
      <div style={{
        width: '100%',
        maxWidth: '900px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '14px',
        padding: '0 4px',
        boxSizing: 'border-box'
      }}>
        {/* Back Button */}
        <button
          onClick={handlePrev}
          disabled={slideIdx === 0}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '999px',
            color: '#ffffff',
            padding: '10px 24px',
            fontSize: '15px',
            fontWeight: '800',
            cursor: slideIdx === 0 ? 'not-allowed' : 'pointer',
            opacity: slideIdx === 0 ? 0.4 : 1,
            transition: 'all 0.2s ease'
          }}
        >
          ← Back
        </button>

        {/* Pagination Dots */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {slidesData.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setSlideIdx(idx)}
              style={{
                width: idx === slideIdx ? '22px' : '10px',
                height: '10px',
                borderRadius: '999px',
                backgroundColor: idx === slideIdx ? '#ffbe1a' : 'rgba(255, 255, 255, 0.25)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          style={{
            backgroundColor: '#ffbe1a',
            border: 'none',
            borderRadius: '999px',
            color: '#1a0c36',
            padding: '10px 26px',
            fontSize: '15px',
            fontWeight: '900',
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(255, 190, 26, 0.4)',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          Next →
        </button>
      </div>

    </div>
  );
}

