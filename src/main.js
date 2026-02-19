/**
 * Greeting App - Main entry.
 * Shows "Hello, {name}" on Greet click and runs one random animation (confetti, party popper, or glowing burst).
 * Animations are cleared before each new run so they never overlap.
 */

const ANIMATION_DURATION_MS = 2800;
const CONFETTI_COUNT = 60;
const POPPER_DOT_COUNT = 40;
const BURST_RING_COUNT = 5;

const colors = ['#7c3aed', '#a78bfa', '#f472b6', '#34d399', '#fbbf24', '#60a5fa', '#f97316'];

function $(sel, el = document) {
  return el.querySelector(sel);
}

/** Use Web Animations API when available (browser); no-op in jsdom for tests. */
function safeAnimate(el, keyframes, options) {
  if (typeof el.animate === 'function') {
    return el.animate(keyframes, options);
  }
  return null;
}

function clearAnimationContainer() {
  const container = $('#animation-container');
  if (!container) return;
  container.innerHTML = '';
  container.className = 'animation-container';
}

function runConfetti() {
  const container = $('#animation-container');
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left = `${centerX}px`;
    el.style.top = `${centerY}px`;
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.width = `${6 + Math.random() * 8}px`;
    el.style.height = `${6 + Math.random() * 6}px`;
    el.style.borderRadius = Math.random() > 0.5 ? '2px' : '50%';
    const angle = (Math.PI * 2 * i) / CONFETTI_COUNT + Math.random() * 0.5;
    const velocity = 150 + Math.random() * 200;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity - 100;
    const rot = (Math.random() - 0.5) * 720;
    const duration = 1.8 + Math.random() * 0.8;
    safeAnimate(
      el,
      [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg)`,
          opacity: 0,
        },
      ],
      { duration: duration * 1000, fill: 'forwards', easing: 'ease-out' }
    );
    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 100);
  }
}

function runPartyPopper() {
  const container = $('#animation-container');
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < POPPER_DOT_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'popper-dot';
    const size = 6 + Math.random() * 12;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.left = `${centerX}px`;
    el.style.top = `${centerY}px`;
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 250;
    const endX = centerX + Math.cos(angle) * dist;
    const endY = centerY + Math.sin(angle) * dist - 80;
    const duration = 1.2 + Math.random() * 0.6;
    safeAnimate(
      el,
      [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        {
          transform: `translate(calc(-50% + ${endX - centerX}px), calc(-50% + ${endY - centerY}px)) scale(0.3)`,
          opacity: 0,
        },
      ],
      { duration: duration * 1000, fill: 'forwards', easing: 'ease-out' }
    );
    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 100);
  }
}

function runGlowingBurst() {
  const container = $('#animation-container');
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const ringSize = 120;

  for (let i = 0; i < BURST_RING_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'glow-burst';
    el.style.left = `${centerX}px`;
    el.style.top = `${centerY}px`;
    el.style.width = `${ringSize}px`;
    el.style.height = `${ringSize}px`;
    el.style.marginLeft = `${-ringSize / 2}px`;
    el.style.marginTop = `${-ringSize / 2}px`;
    el.style.background = `radial-gradient(circle, ${colors[i % colors.length]} 0%, transparent 65%)`;
    el.style.animation = `glowBurst ${1 + i * 0.2}s ease-out forwards`;
    el.style.boxShadow = `0 0 60px ${colors[i % colors.length]}`;
    container.appendChild(el);
  }
  const toRemove = container.querySelectorAll('.glow-burst');
  setTimeout(() => {
    toRemove.forEach((node) => node.remove());
  }, 2800);
}

const animations = [
  { name: 'confetti', run: runConfetti },
  { name: 'partyPopper', run: runPartyPopper },
  { name: 'glowingBurst', run: runGlowingBurst },
];

/** Pick a random index 0..length-1 using crypto when available for better randomness. */
function randomIndex(length) {
  if (length <= 0) return 0;
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return (arr[0] % length) >>> 0;
  }
  return Math.floor(Math.random() * length);
}

let lastAnimationIndex = -1;

function triggerRandomAnimation() {
  clearAnimationContainer();
  let index = randomIndex(animations.length);
  // Avoid repeating the same animation twice in a row so user sees variety
  if (animations.length > 1 && index === lastAnimationIndex) {
    index = (index + 1) % animations.length;
  }
  lastAnimationIndex = index;
  animations[index].run();
}

function init() {
  const input = $('#name-input');
  const btn = $('#greet-btn');
  const output = $('#greeting-output');

  if (!input || !btn || !output) return;

  btn.addEventListener('click', () => {
    const name = (input.value || '').trim();
    const displayName = name || 'there';
    output.textContent = `Hello, ${displayName}!`;
    output.style.opacity = '1';
    triggerRandomAnimation();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for tests
export {
  init,
  clearAnimationContainer,
  runConfetti,
  runPartyPopper,
  runGlowingBurst,
  triggerRandomAnimation,
};
