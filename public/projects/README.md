# Authentic project media

Each project has one authentic screenshot, configured as `heroImage` in `data/projects.ts`:

| Project | File | Pixels | Tone |
|---|---|---|---|
| Retention Copilot | `retention-copilot/overview.png` | 3418 × 1974 | dark |
| Vendor Performance Analysis | `vendor-performance-analysis/overview.png` | 2450 × 1464 | light |
| Stock ETL Pipeline | `stock-etl-pipeline/overview.png` | 3412 × 1960 | dark |
| Medical Chatbot with LLMs | `medical-chatbot/overview.png` | 1556 × 1102 | light |
| Bank Loan Analysis | `bank-loan-analysis/overview.png` | 2614 × 1438 | dark |

The files are the original screenshots, renamed only. Never edit, crop, annotate or replace them with generated or fabricated project evidence. Remove sensitive information before supplying any media.

## Replacing or adding an image

1. Put the file in `public/projects/<slug>/` (e.g. `overview.png`, or `detail-01.png` for gallery images).
2. Read its real dimensions (`sips -g pixelWidth -g pixelHeight <file>` on macOS).
3. Update the project's `heroImage` (or add to `gallery`) in `data/projects.ts`:

```ts
heroImage: {
  src: "/projects/<slug>/overview.png",
  alt: "Specific description of the screen and the information visible in it",
  width: /* real width in px */,
  height: /* real height in px */,
  tone: "dark", // dominant background: "light" | "dark"
  caption: "Optional verified context shown under the image",
},
```

Write alt text after inspecting the image; do not copy another project's. File presence alone does not enable the image: the data object must be updated too.

## How images are presented

All images use `next/image` with `object-fit: contain` — dashboards are never cropped.

- **Cards** (homepage): fixed 16/10 frame, letterboxed on a background matching `tone`. The whole card links to the case study.
- **Featured / case study**: natural aspect ratio, a "View full size" link that opens the original file in a new tab, and the caption when present.
- The case-study hero image loads eagerly (LCP); homepage images lazy-load.

A captioned screenshot must never contradict the reported results. For Retention Copilot the caption states that the interactive simulator's figures depend on campaign assumptions and are simulated, while the evaluated holdout results are reported separately.
