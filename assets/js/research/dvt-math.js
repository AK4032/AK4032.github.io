// Differential Varshamov-Tenengolts codes, in the notation of the ISIT 2025 paper.
export const mod = (a, m) => ((a % m) + m) % m;
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const divisors = n => Array.from({length: n}, (_, i) => i + 1).filter(i => n % i === 0);

// Syn(Diff(x)), with the word followed by a 0.
export function syndrome(word, q) {
    return word.reduce((total, x, i) => total + (i + 1) * mod(x - (word[i + 1] ?? 0), q), 0);
}

export function randomCodeword(n, q, s) {
    for (;;) {
        const word = Array.from({length: n}, () => Math.floor(Math.random() * q));
        if (mod(syndrome(word, q) - s, n * q) === 0) return word;
    }
}

// Every way to put the missing symbol back, with its syndrome. Exactly one matches s.
export function repairs(received, q, s) {
    const n = received.length + 1;
    const missing = mod(s - received.reduce((a, b) => a + b, 0), q);
    const options = [];
    for (let i = 0; i < n; i++) {
        // Inserting next to an equal symbol gives the same word twice.
        if (i > 0 && received[i - 1] === missing) continue;
        const word = received.toSpliced(i, 0, missing);
        const value = mod(syndrome(word, q), n * q);
        options.push({word, position: i, syndrome: value, match: value === s});
    }
    return {missing, options};
}

// Proposition 2: code sizes repeat with this period in s.
export const period = (n, q) => Math.max(...divisors(n).filter(d => gcd(d, q) === 1));

function moebius(n) {
    let sign = 1;
    for (let p = 2; n > 1; p++) {
        if (n % p) continue;
        n /= p;
        if (n % p === 0) return 0;
        sign = -sign;
    }
    return sign;
}

// Theorem 5
export function codeSize(n, q, s) {
    let total = 0;
    for (const r of divisors(period(n, q))) {
        const c = divisors(gcd(r, s)).reduce((sum, i) => sum + i * moebius(r / i), 0);
        total += q ** (n / r - 1) * c;
    }
    return total / n;
}
