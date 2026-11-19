# Fake Fast — Six Speed Tricks

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/fake-fast-six-speed-tricks/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete responsive interactive web recreation of the six perceived-performance techniques shown in the uploaded 69.6-second video.

## Six video concepts

1. **Instant Like** — comparison of a delayed server-first like (600ms) with an optimistic UI that changes immediately (0ms on-screen feedback). The simulated server acknowledgement follows.
2. **Skeleton Screen** — grey placeholder blocks show the feed structure while content loads. The video compares a blank wait (0.7s) with a skeleton layout (1.5s).
3. **Blurry Preview** — show a tiny 1 KB preview while the 240 KB full image progressively loads. The alternative stays blank until the full image is ready.
4. **Cheating Bar** — compare a linear progress bar and a perceived-progress curve over 4 seconds. The UI animates the displayed progress; this is a front-end demonstration, not a real update process.
5. **Early Upload** — compare uploading only after Share with starting a simulated background upload while the user composes a post.
6. **Busy Search** — compare a spinner-only wait with visible search activity, 412 sites searched, and a partial $389 result.

## Run locally

No dependencies, build step, or external assets required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html` — six demonstrations and the recap
- `styles.css` — responsive dark interface and animations
- `app.js` — local interactive simulations

## Accuracy and limitations

The video shows a designed interface, labels, and timing values, but not a complete original source-code listing. This project recreates the visible layout and behaviors. The visible labels/numbers used include 600ms vs 0ms, 0.7s vs 1.5s, 1KB preview / 240KB image, 4s progress, and 412 sites / $389 result. The app does not connect to a real social network, upload server, update service, or flight search API. The progress bars and server responses are local simulations. “Cheating bar” is recreated as a perceived-progress visual, not a recommendation to misreport actual task completion.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
