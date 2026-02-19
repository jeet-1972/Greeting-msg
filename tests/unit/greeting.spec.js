import { describe, it, expect, beforeEach } from 'vitest';
import {
  init,
  clearAnimationContainer,
  runConfetti,
  runPartyPopper,
  runGlowingBurst,
  triggerRandomAnimation,
} from '../../src/main.js';

const APP_HTML = `
  <main class="card">
    <label for="name-input" class="label">Enter Your Name</label>
    <input id="name-input" type="text" class="input" placeholder="Type your name here" />
    <button type="button" id="greet-btn" class="btn">Greet</button>
    <div id="greeting-output" class="greeting-output"></div>
  </main>
  <div id="animation-container" class="animation-container"></div>
`;

function setupDOM() {
  document.body.innerHTML = APP_HTML;
  init();
}

describe('Greeting App - UI and behavior', () => {
  beforeEach(setupDOM);

  it('displays label "Enter Your Name"', () => {
    const label = document.querySelector('label[for="name-input"]');
    expect(label).toBeTruthy();
    expect(label.textContent.trim()).toBe('Enter Your Name');
  });

  it('text input has placeholder "Type your name here"', () => {
    const input = document.getElementById('name-input');
    expect(input).toBeTruthy();
    expect(input.getAttribute('placeholder')).toBe('Type your name here');
  });

  it('button is labeled "Greet"', () => {
    const btn = document.getElementById('greet-btn');
    expect(btn).toBeTruthy();
    expect(btn.textContent.trim()).toBe('Greet');
  });

  it('clicking Greet shows Hello with entered name below the button', () => {
    const input = document.getElementById('name-input');
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');
    input.value = 'Alice';
    btn.click();
    expect(output.textContent).toBe('Hello, Alice!');
  });

  it('clicking Greet with empty input shows Hello, there!', () => {
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');
    btn.click();
    expect(output.textContent).toBe('Hello, there!');
  });

  it('greeting output is below the button in DOM', () => {
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');
    const card = document.querySelector('.card');
    const btnIndex = Array.from(card.children).indexOf(btn);
    const outputIndex = Array.from(card.children).indexOf(output);
    expect(outputIndex).toBeGreaterThan(btnIndex);
  });
});

describe('Greeting App - animations', () => {
  beforeEach(() => {
    document.body.innerHTML = `<div id="animation-container" class="animation-container"></div>`;
  });

  it('clearAnimationContainer removes all children', () => {
    const container = document.getElementById('animation-container');
    container.innerHTML = '<div class="child">x</div>';
    clearAnimationContainer();
    expect(container.children.length).toBe(0);
  });

  it('runConfetti adds confetti elements to container', () => {
    runConfetti();
    const container = document.getElementById('animation-container');
    expect(container.querySelectorAll('.confetti-piece').length).toBeGreaterThan(0);
  });

  it('runPartyPopper adds popper dots to container', () => {
    runPartyPopper();
    const container = document.getElementById('animation-container');
    expect(container.querySelectorAll('.popper-dot').length).toBeGreaterThan(0);
  });

  it('runGlowingBurst adds glow burst elements to container', () => {
    runGlowingBurst();
    const container = document.getElementById('animation-container');
    expect(container.querySelectorAll('.glow-burst').length).toBeGreaterThan(0);
  });

  it('triggerRandomAnimation clears container then runs exactly one type of animation', () => {
    const container = document.getElementById('animation-container');
    container.innerHTML = '<div class="old">old</div>';
    triggerRandomAnimation();
    expect(container.querySelector('.old')).toBeNull();
    const hasConfetti = container.querySelectorAll('.confetti-piece').length > 0;
    const hasPopper = container.querySelectorAll('.popper-dot').length > 0;
    const hasBurst = container.querySelectorAll('.glow-burst').length > 0;
    expect(hasConfetti || hasPopper || hasBurst).toBe(true);
    const types = [hasConfetti, hasPopper, hasBurst].filter(Boolean).length;
    expect(types).toBe(1);
  });
});
