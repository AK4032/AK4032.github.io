import {createPopulation, hasOriginal, isBeneficial, solve, step} from './sweep-model.js';

const SHOWN = 300, COLUMNS = 30, SECONDS = 9;
const WIDTH = 600, HEIGHT = 240;
const $ = selector => document.querySelector(selector);
const selection = $('#selection'), recombination = $('#recombination');
const start = $('#start-sweep'), summary = $('#sweep-summary'), sizes = $('#population-sizes');
const percent = value => `${Math.round(value * 100)}%`;
const svg = (name, attributes) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    return element;
};

const chromosomes = Array.from({length: SHOWN}, (_, i) => {
    const x = i % COLUMNS * 14 + 2, y = Math.floor(i / COLUMNS) * 22 + 2;
    const pair = [svg('rect', {x, y, width: 10, height: 9}), svg('rect', {x, y: y + 9, width: 10, height: 9})];
    $('#population').append(...pair);
    return pair;
});

let size = 3000, s, r, duration, population, counts, history, time, frame;

function paint() {
    chromosomes.forEach(([site, neighbor], i) => {
        site.setAttribute('class', isBeneficial(population[i]) ? 'beneficial' : 'other');
        neighbor.setAttribute('class', hasOriginal(population[i]) ? 'original' : 'other');
    });
    const line = key => history.map(p => `${(p.time / duration * WIDTH).toFixed(1)},${((1 - p[key]) * HEIGHT).toFixed(1)}`).join(' ');
    $('#run-beneficial').setAttribute('points', line('beneficial'));
    $('#run-original').setAttribute('points', line('original'));
}

function record() {
    history.push({time, beneficial: counts.beneficial / size, original: counts.original / size});
}

function reset() {
    cancelAnimationFrame(frame);
    s = +selection.value;
    r = s * recombination.value;
    selection.nextElementSibling.value = s.toFixed(2);
    recombination.nextElementSibling.value = (+recombination.value).toFixed(1);
    duration = 9 / s;
    population = createPopulation(size);
    counts = {beneficial: size / 10, original: size / 10};
    history = [];
    time = 0;
    record();
    const model = solve(s, r, .1, duration);
    for (const key of ['beneficial', 'original']) {
        $(`#model-${key}`).setAttribute('points', model.map(p => `${(p.time / duration * WIDTH).toFixed(1)},${((1 - p[key]) * HEIGHT).toFixed(1)}`).join(' '));
    }
    start.textContent = 'Start the sweep';
    summary.textContent = `The equations predict that ${percent(model.at(-1).original)} will still carry the original neighbor at the end.`;
    paint();
}

function advance(until) {
    while (time < until) {
        // Births and deaths arrive at rate 1 per chromosome.
        time -= Math.log(1 - Math.random()) / size;
        const [lost, born] = step(population, s, r);
        counts.beneficial += isBeneficial(born) - isBeneficial(lost);
        counts.original += hasOriginal(born) - hasOriginal(lost);
    }
    record();
}

function finish() {
    start.textContent = 'Run it again';
    summary.textContent = counts.beneficial === 0
        ? 'The mutation died out by chance before it could spread. That can happen in a small population.'
        : `In this run, ${percent(counts.beneficial / size)} ended with the beneficial allele and ${percent(counts.original / size)} still carry its original neighbor.`;
}

function run() {
    reset();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (let i = 1; i <= 200; i++) advance(duration * i / 200);
        paint();
        finish();
        return;
    }
    start.textContent = 'Restart';
    summary.textContent = '';
    let previous = performance.now();
    const tick = now => {
        // Capping the gap keeps a hidden tab from catching up all at once.
        advance(Math.min(duration, time + Math.min(now - previous, 50) / 1000 / SECONDS * duration));
        previous = now;
        paint();
        if (time < duration) frame = requestAnimationFrame(tick);
        else finish();
    };
    frame = requestAnimationFrame(tick);
}

start.addEventListener('click', run);
selection.addEventListener('input', reset);
recombination.addEventListener('input', reset);
sizes.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    size = +button.dataset.size;
    for (const other of sizes.children) other.setAttribute('aria-pressed', other === button);
    reset();
});
reset();
