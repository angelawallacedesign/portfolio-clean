# Communication feature: loading and diagram review

## What happened

The case study appeared to take a long time to load because the shared motion stylesheet set the whole `body` to `opacity: 0`. `initPageLoad()` waited for the browser's `load` event before applying `is-loaded`. That event can wait for images and other page resources, so readable HTML remained hidden even after parsing. The page then ran an 860 ms fade. This was a delayed reveal; the review did not establish that HTML transfer or parsing itself was slow.

The document also requested two duplicate stylesheets from the bare `https://googleapis.com` URL and one from bare `https://typekit.net`. These were not font stylesheet URLs and could block rendering while the browser tried to fetch them.

The Mermaid flowchart opened in a lightbox that constrained the SVG to the viewport height. Its full height was fitted into a small area, making labels unreadable. The lightbox had no zoom or navigation controls.

## What was fixed

- Case-study pages now call `initPageLoad({ onDomReady: true })`. The initializer reveals the body at `DOMContentLoaded`, while its default `load` behavior remains available to other pages.
- Removed the invalid external stylesheet links and their preconnect hints from this page.
- Follow-up: the current `index.html` had restored those bare external stylesheet URLs and old asset versions. Removed them again, enabled the Mermaid zoom trigger on the current page, and made the case-study body visible directly in its own CSS. This removes the page's dependency on JavaScript for initial visibility while preserving the exit fade.
- The Mermaid trigger opts into a zoomable lightbox with `data-lightbox-zoom`. Zoom in, zoom out, and reset buttons scale the SVG from 100% through 800%. The viewport scrolls in both directions, keeps the viewed center when zooming, and supports Ctrl plus wheel zoom. Other lightbox images retain their existing presentation.
- The spacing annotations were addressed in `communication-feature.css`: the first section starts without top padding, section headings no longer add extra bottom margin, and list headings sit closer to their lists.

## How the problem was solved

The loading path was traced from `shared/css/motion.css` through `js/case-study.js` to `js/interactions.js`. The page reveal trigger was made configurable, then enabled for standalone case-study pages. The diagram issue was traced to the lightbox image's `max-height` and lack of controls. An opt-in scrollable viewport and controls were added to the shared lightbox; only the Mermaid link enables them.

## Verification and limits

`git diff --check` and JavaScript syntax checks were run. The solution changes when content becomes visible; it does not reduce the bytes transferred. A browser performance trace would be needed to quantify any remaining resource or network delay. The SVG remains a large, tall diagram, so users may still need to scroll while zoomed.
