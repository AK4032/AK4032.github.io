// The two-locus model from the thesis. A chromosome is one of four types:
// 0: beneficial allele, original neighbor     1: beneficial allele, other neighbor
// 2: ancestral allele, original neighbor      3: ancestral allele, other neighbor
export const isBeneficial = type => type < 2;
export const hasOriginal = type => type % 2 === 0;

// One chromosome in ten starts with the mutation, spread evenly so any stretch is representative.
export function createPopulation(size) {
    return Uint8Array.from({length: size}, (_, i) => i % 10 === 4 ? 0 : 3);
}

// One death and birth. Returns the type that was lost and the type that replaced it.
export function step(population, s, r, random = Math.random) {
    const pick = () => Math.floor(random() * population.length);
    const dying = pick();
    let child = population[pick()];
    if (random() < r) {
        // The two sites come from separately chosen parents.
        child = (isBeneficial(child) ? 0 : 2) + population[pick()] % 2;
    }
    const lost = population[dying];
    if (isBeneficial(lost) && !isBeneficial(child) && random() < s) return [lost, lost];
    population[dying] = child;
    return [lost, child];
}

// Differential equations from Theorem 2.2, solved with fourth-order Runge-Kutta.
export function solve(s, r, start, duration, steps = 300) {
    const slope = ([w, x, y, z]) => [
        s * w * (y + z) + r * (x * y - w * z),
        s * x * (y + z) + r * (w * z - x * y),
        -s * (1 - r) * y * (w + x) - s * r * (w + y) * (y + z) * (w + x) + r * (w + y) * (y + z) - r * y,
        -s * (1 - r) * z * (w + x) - s * r * (x + z) * (y + z) * (w + x) + r * (x + z) * (y + z) - r * z,
    ];
    const move = (p, k, h) => p.map((v, i) => v + h * k[i]);
    const h = duration / steps;
    let p = [start, 0, 0, 1 - start];
    const points = [];
    for (let i = 0; i <= steps; i++) {
        points.push({time: i * h, beneficial: p[0] + p[1], original: p[0] + p[2]});
        const a = slope(p), b = slope(move(p, a, h / 2)), c = slope(move(p, b, h / 2)), d = slope(move(p, c, h));
        p = p.map((v, j) => v + h * (a[j] + 2 * b[j] + 2 * c[j] + d[j]) / 6);
    }
    return points;
}
