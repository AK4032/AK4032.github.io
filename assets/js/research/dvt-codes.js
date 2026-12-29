import {randomCodeword, repairs, period, codeSize} from './dvt-math.js';

const N = 8, Q = 4, S = 0;
const message = document.querySelector('#message');
const repair = document.querySelector('#repair');
let word;

function tile(symbol, className = '') {
    const span = document.createElement('span');
    span.className = `tile ${className}`;
    span.textContent = symbol;
    return span;
}

function newMessage() {
    word = randomCodeword(N, Q, S);
    repair.hidden = true;
    message.replaceChildren(...word.map((symbol, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tile';
        button.textContent = symbol;
        button.setAttribute('aria-label', `Delete symbol ${i + 1}, a ${symbol}`);
        button.addEventListener('click', () => remove(i));
        return button;
    }));
}

function remove(index) {
    [...message.children].forEach((button, i) => button.classList.toggle('deleted', i === index));
    const received = word.toSpliced(index, 1);
    const total = received.reduce((a, b) => a + b, 0);
    const {missing, options} = repairs(received, Q, S);

    document.querySelector('#received').replaceChildren(...received.map(symbol => tile(symbol)));
    document.querySelector('#missing').textContent = `The symbols that arrived add up to ${total}. A codeword's symbols always add up to a multiple of ${Q}, so the missing symbol is ${missing}.`;
    document.querySelector('#options').replaceChildren(...options.map(option => {
        const row = document.createElement('tr');
        if (option.match) row.className = 'match';
        const symbols = document.createElement('td');
        symbols.append(...option.word.map((symbol, i) => tile(symbol, i === option.position ? 'inserted' : '')));
        const value = document.createElement('td');
        value.textContent = option.syndrome;
        const result = document.createElement('td');
        result.textContent = option.match ? 'Yes' : 'No';
        row.append(symbols, value, result);
        return row;
    }));
    repair.hidden = false;
}

document.querySelector('#new-message').addEventListener('click', newMessage);
newMessage();

const lengthInput = document.querySelector('#code-length');
const alphabetInput = document.querySelector('#code-alphabet');
const format = value => value.toLocaleString('en-US');

function drawSizes() {
    const n = +lengthInput.value, q = +alphabetInput.value;
    lengthInput.nextElementSibling.value = n;
    alphabetInput.nextElementSibling.value = q;
    const sizes = Array.from({length: n}, (_, s) => codeSize(n, q, s));
    const largest = Math.max(...sizes), smallest = Math.min(...sizes), d = period(n, q);
    document.querySelector('#sizes').replaceChildren(...sizes.map((size, s) => {
        const bar = document.createElement('li');
        if (size === largest && largest > smallest) bar.className = 'largest';
        bar.style.setProperty('--height', size / largest);
        const value = document.createElement('span'), label = document.createElement('span');
        value.textContent = format(size);
        label.textContent = `s = ${s}`;
        bar.append(value, label);
        return bar;
    }));
    document.querySelector('#sizes-summary').textContent = largest === smallest
        ? `Every code has exactly ${format(largest)} ${largest === 1 ? 'word' : 'words'}, whichever s you pick.`
        : `The largest codes have ${format(largest)} words, when s is a multiple of ${d}. The smallest have ${format(smallest)}.`;
}
lengthInput.addEventListener('input', drawSizes);
alphabetInput.addEventListener('input', drawSizes);
drawSizes();
