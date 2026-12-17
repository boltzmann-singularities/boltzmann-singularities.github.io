# Boltzmann singularities

A minimal academic website on the formation of finite-time singularities for the Boltzmann and Landau equations, organised in four topics (kinetic focusing, fluid singularities, periodic domain, Landau equation), with the AI-generated source material and links to the Lean formalisation. The results were obtained by OpenAI GPT-6.3 Astra on 14.12.2026 (kinetic focusing for 0 ≤ γ ≤ 1, fluid singularities, periodic domain) and on 16.12.2026 (cutoff soft potentials, long-range interactions, Landau equation).

The layout and fonts follow [We need ABP](https://weneedabp.github.io/), with YInMn blue (`#2e5090`) as accent colour.

## Pages

- `index.html`: the question, a short answer with the next open question, a brief summary of the results, the invitation to collaborate and the current team.
- `focusing.html`: kinetic focusing in the whole space, for the kernels |v−w|^γ, 0 ≤ γ ≤ 1, with the extensions to cutoff soft potentials (−3 < γ < 0) and to long-range interactions without angular cutoff.
- `fluid.html` (Fluid singularities): prescribing a Navier–Stokes blow-up profile for Maxwell molecules in the incompressible scaling.
- `torus.html` (Periodic domain): kinetic focusing in the periodic box for the constant kernel.
- `landau.html` (Landau equation): kinetic focusing for the Landau equation with Coulomb interaction.
- `assets/style.css`: shared styling. `assets/mathjax-config.js`: formula rendering.
- `assets/fonts/`: Newsreader, bundled under the SIL OFL (`OFL.txt`).
- `assets/files/`: the source manuscripts (PDF and LaTeX), published unchanged, with OpenTimestamps proofs (`.ots`) of the LaTeX sources. `assets/files/README.md` explains how to verify them.

The Lean formalisation lives in the repository [`boltzmann-singularities/lean`](https://github.com/boltzmann-singularities/lean), in the branches `focusing`, `fluid`, `torus`, `cutoff` (cutoff soft potentials), `noncutoff` (long-range interactions) and `landau` (Landau equation).

## Updating

Each topic page ends with resource boxes (`<div class="related resource-box">`) labelled **Source material** and **Lean formalisation**; the **Human understanding** box closes the section just before them. Add a box when new material becomes available, and put supporting files in `assets/files/`.

All pages load MathJax 4 from jsDelivr. Use `\( ... \)` for inline and `\[ ... \]` for displayed formulas, and escape HTML-sensitive characters (`&lt;`, `&gt;`, `&amp;`).

To preview locally, run `python3 -m http.server 8000` from the repository root and visit http://localhost:8000/.

## GitHub Pages

The site is static HTML and CSS and needs no build step. `.nojekyll` tells GitHub Pages to serve the files directly. To publish, choose **Deploy from a branch** in **Settings → Pages**, then **main** and **/ (root)**.
