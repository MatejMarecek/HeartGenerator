# Heart Studio

A browser-based reimagining of Heart Generator: choose one of the original nine
parametric curves, change its appearance, and download your artwork as an SVG.
This is a focused new edition, not a feature-for-feature port of the Java app:
it uses presets instead of evaluating custom equations, and does not include
the original's effects, random backgrounds, or raster export.

The studio fits the available screen height. On phones, the preview stays above
an independently scrolling controls panel, so you can watch the heart while
adjusting its shape, smoothness, and colors. In landscape they sit side by side.

## Get it running

Install [Gleam](https://gleam.run/getting-started/installing/) and Node.js
(18 or newer). No packages need to be installed. From this directory:

```sh
gleam build
node --test test/*.test.mjs
```

Serve this directory over HTTP (ES modules don't work reliably from `file://`):

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. After changing Gleam code, run `gleam build`
again and refresh the browser. The generated `build/` directory is ignored by
Git. The app runs locally; downloading an SVG does not upload your artwork.

## Learn Gleam by exploring

Start with [`src/heart_studio.gleam`](src/heart_studio.gleam):

1. **Custom types and pattern matching:** `Shape` names the nine curves.
   `point` uses a `case` expression to select their equations. Add a new
   variant and the compiler will show you the other cases to update.
2. **Functions and tuples:** `point` returns `#(Float, Float)`, the x and y
   coordinates for a given parameter `t`. Gleam uses `*.` and `+.` for
   floating-point arithmetic, distinguishing it from integer arithmetic.
3. **Recursion and lists:** `sample` walks around the curve, collecting
   coordinates in an immutable list. `reverse` puts them back in drawing order.
   Precision is the number of samples *per turn*, so a curve with four turns
   uses four times as many points.
4. **JavaScript interop:** `@external` connects four small primitives to
   [`src/math.mjs`](src/math.mjs). Gleam compiles the model to JavaScript;
   [`web/app.js`](web/app.js) imports the generated `path` function, updates
   the SVG, and handles browser events and downloads. The equations and curve
   sampling live in Gleam, not in the browser adapter.

Try changing a coefficient in `point`, rebuilding, and comparing the result.
To add a preset, also update `shape_from_index`, `turns`, the select element in
`index.html`, and the equation and scale arrays in `web/app.js`.
[`test/geometry.test.mjs`](test/geometry.test.mjs) exercises the compiled
Gleam module using Node's built-in test runner.

The parameter ranges and equations come from the original Java edition.
The curve is sampled at regular intervals and closed with an SVG path; its
vertical coordinate is inverted because SVG's y-axis points down.

## Publishing as a static site

After `gleam build`, publish `index.html`, `web/`, and the compiled JavaScript
files while preserving their paths. In particular,
`build/dev/javascript/prelude.mjs` is required by the generated runtime in
`build/dev/javascript/heart_studio/`; copying only that directory will leave
the preview empty.
