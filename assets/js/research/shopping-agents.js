const models = JSON.parse(document.querySelector('#effort-data').textContent);
const list = document.querySelector('#effort-rows');
const axis = document.querySelector('#effort-axis');
const START = 40;
const position = value => `${(value - START) / (100 - START) * 100}%`;
let benchmark = 'WebShop', effort = 'low';

for (const value of [40, 60, 80, 100]) {
    const mark = document.createElement('span');
    mark.textContent = `${value}%`;
    mark.style.left = position(value);
    axis.append(mark);
}

const rows = models.map(model => {
    const row = document.createElement('li');
    row.innerHTML = '<strong></strong><div class="track"><i class="gap"></i><i class="sure"></i><i class="right"></i></div><p></p>';
    row.querySelector('strong').textContent = model.model;
    list.append(row);
    return {model, row};
});

function describe([change, significant], label) {
    const span = document.createElement('span');
    span.className = label;
    const value = `${change < 0 ? '\u2212' : '+'}${Math.abs(change).toFixed(1)}`;
    const number = document.createElement(significant ? 'b' : 'span');
    number.textContent = value;
    span.append(`${label} `, number);
    return span;
}

function draw() {
    for (const {model, row} of rows) {
        const [right, sure] = model[benchmark][effort];
        row.querySelector('.right').style.left = position(right);
        row.querySelector('.sure').style.left = position(sure);
        const gap = row.querySelector('.gap');
        gap.style.left = position(Math.min(right, sure));
        gap.style.right = `calc(100% - ${position(Math.max(right, sure))})`;
        const track = row.querySelector('.track');
        track.setAttribute('role', 'img');
        track.setAttribute('aria-label', `Right ${right}% of the time, ${sure}% sure`);
        row.querySelector('p').replaceChildren(describe(model[benchmark].change[0], 'right'), describe(model[benchmark].change[1], 'sure'));
    }
}

for (const [selector, choose] of [['#benchmarks', value => benchmark = value], ['#efforts', value => effort = value]]) {
    const group = document.querySelector(selector);
    group.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        choose(button.value);
        for (const other of group.children) other.setAttribute('aria-pressed', other === button);
        draw();
    });
}
draw();
