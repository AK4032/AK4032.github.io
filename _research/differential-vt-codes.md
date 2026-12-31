---
title: On Differential Varshamov–Tenengolts Codes
authors: Nithish Suresh Babu, Adi Krishnamoorthy, Ron M. Roth, Paul H. Siegel
kind: Publication
venue: IEEE International Symposium on Information Theory (ISIT)
date: 2025-06-22
summary: Some codes can repair a message after one of its symbols disappears. We work out exactly how many messages one family of these codes can hold, and show a faster way to decode it.
links:
  - { name: PDF, url: "https://cmrr-star.ucsd.edu/static/pubs/On_Differential_VT_Codes.pdf" }
  - { name: IEEE, url: "https://doi.org/10.1109/isit63088.2025.11195208" }
script: dvt-codes
---

Suppose you send a message and one symbol vanishes on the way. The receiver sees a shorter message and no hint about where the gap is. If you only ever send messages from a carefully chosen set, called a code, the receiver can still work out exactly what you sent.

## Try to break a message

Here is a message of eight symbols, each from 0 to 3. Delete one.

<div class="demo">
<div class="tiles" id="message"></div>
<div id="repair" aria-live="polite" hidden>
<h3>What arrives</h3>
<div class="tiles" id="received"></div>
<h3>Which symbol is missing?</h3>
<p id="missing"></p>
<h3>Where does it go?</h3>
<p>Try it in every position and compute the syndrome, a checksum defined below. Every message in this code has syndrome 0, so only one option fits. That is the original.</p>
<table>
<thead><tr><th scope="col">Repaired message</th><th scope="col">Syndrome</th><th scope="col">Fits?</th></tr></thead>
<tbody id="options"></tbody>
</table>
</div>
<button type="button" class="action" id="new-message">New message</button>
</div>

This demo checks every position because that is easy to follow. The paper gives a faster decoder that finds the position directly.

## How the code works

Take a word $$x_1 x_2 \dots x_n$$ whose symbols run from $$0$$ to $$q-1$$. First record the difference between each symbol and the next one, wrapping around at $$q$$ and treating $$x_{n+1}$$ as $$0$$:

$$y_k = (x_k - x_{k+1}) \bmod q$$

Then add up the differences, weighted by position. The result is the syndrome:

$$\mathrm{Syn}(y) = \sum_{k=1}^{n} k\,y_k$$

The differential Varshamov–Tenengolts code $$C_s$$ is the set of words whose syndrome equals $$s$$ modulo $$nq$$. The demo uses $$n = 8$$, $$q = 4$$ and $$s = 0$$, so syndromes are compared modulo $$32$$. Nguyen, Cai and Siegel introduced these codes in 2024 and showed that each one can correct any single deletion or insertion.

## How many messages fit?

A bigger code lets you send more distinct messages of the same length. Our main result is an exact formula for the size of every one of these codes:

$$|C_s| = \frac{1}{n} \sum_{r \mid d} q^{n/r - 1}\, c_r(s)$$

Here $$d$$ is the largest divisor of $$n$$ that shares no factor with $$q$$, and $$c_r(s)$$ is a Ramanujan sum, a sum of powers of the primitive $$r$$-th roots of unity.

<div class="demo">
<div class="sliders">
<label>Message length n <input type="range" id="code-length" min="2" max="8" value="6"><output></output></label>
<label>Number of symbols q <input type="range" id="code-alphabet" min="2" max="5" value="2"><output></output></label>
</div>
<ul id="sizes" aria-label="Number of messages in each code"></ul>
<p id="sizes-summary" aria-live="polite"></p>
</div>

Try $$n = 8$$ with $$q = 2$$. When every prime that divides $$n$$ also divides $$q$$, all the codes have the same size. The sizes repeat after $$s = n - 1$$, so the chart stops there.

The paper also shows how these codes relate to Tenengolts's 1984 codes, which is where the faster decoder comes from, and connects two families of them to necklaces, the patterns you get by treating rotations of a word as the same.
