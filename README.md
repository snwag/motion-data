# Motion Data — animated infographic prototype

A frame-driven Remotion composition rendering an eight-second, 1920 × 1080, 30 fps transport infographic. The included figures are fictional demonstration data, not transport statistics.

## Run

Install Node.js 20 or later, then run:

```sh
npm install
npm start
```

To export an H.264 MP4:

```sh
npm run render
```

Output: `out/data-story.mp4`.

## Inputs

Edit `src/data.json` to change the headline, subtitle, accent/background colors and four category labels and nonnegative values. Bars share a scale based on the largest value; counters and bar lengths use the same eased progress. The total is derived from the data. The layout is designed for four short labels and a short headline. Timing, dimensions and frame rate are defined in `src/index.jsx`.

## Implementation

Remotion's current frame drives staggered reveals, cubic Bezier easing, numerical counters and the final fade. There are no external media assets. This is an AI-assisted starter prototype; review, modify and test it before using it as a portfolio submission. No render has been verified in the authoring environment.
