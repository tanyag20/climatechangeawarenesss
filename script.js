// 1. Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('nav ul');
if (menuBtn) menuBtn.onclick = () => menu.classList.toggle('open');

// 2. Animated counters (home page)
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  let n = 0;
  const timer = setInterval(() => {
    n += target / 60;
    if (n >= target) { n = target; clearInterval(timer); }
    el.textContent = Math.round(n * 10) / 10;
  }, 20);
});

// 3. Temperature slider (effects page)
const slider = document.getElementById('temp');
if (slider) {
  const impacts = {
    1: ['Today is already about 1.2°C. Heatwaves, floods and wildfires are getting more frequent.'],
    1.5: ['Coral reefs decline sharply (70-90% lost). The Arctic is ice-free in summer about once a century.'],
    2: ['Over 99% of coral reefs are lost. The Arctic is ice-free in summer about once a decade. Many more people face water shortage.'],
    3: ['Widespread crop failures, much higher sea levels, and large parts of the world too hot to work outdoors safely.']
  };
  const show = () => {
    const v = parseFloat(slider.value);
    document.getElementById('tempOut').textContent = '+' + v + '°C';
    const key = v >= 3 ? 3 : v >= 2 ? 2 : v >= 1.5 ? 1.5 : 1;
    document.getElementById('tempText').textContent = impacts[key][0];
  };
  slider.oninput = show;
  show();
}

// 4. Carbon footprint calculator (action page)
const calc = document.getElementById('calc');
if (calc) {
  calc.onsubmit = e => {
    e.preventDefault();
    const val = id => Number(document.getElementById(id).value) || 0;
    const kg = val('km') * 52 * 0.17 + val('kwh') * 12 * 0.7 + val('meat') * 52 * 2.5 + val('flights') * 250;
    const tonnes = (kg / 1000).toFixed(1);
    let msg = 'Your estimate: ' + tonnes + ' tonnes of CO₂ per year. ';
    msg += tonnes > 4.7 ? 'That is above the world average (about 4.7 t).' : 'That is below the world average (about 4.7 t). Nice!';
    document.getElementById('result').textContent = msg;
  };
}

// 5. Quiz (quiz page)
const quiz = document.getElementById('quiz');
if (quiz) {
  quiz.onsubmit = e => {
    e.preventDefault();
    let score = 0;
    const sets = quiz.querySelectorAll('fieldset');
    sets.forEach(set => {
      const chosen = set.querySelector('input:checked');
      const fb = set.querySelector('.fb');
      if (chosen && chosen.value === set.dataset.answer) {
        score++;
        fb.textContent = 'Correct!'; fb.className = 'fb right';
      } else {
        fb.textContent = 'Not quite. ' + set.dataset.note; fb.className = 'fb wrong';
      }
    });
    document.getElementById('score').textContent = 'You scored ' + score + ' out of ' + sets.length + '.';
  };
}