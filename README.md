# Fruit Soda Carousel

An interactive product carousel that presents three fictional fruit soda flavors with animated transitions and a responsive layout.

![Fruit Soda Carousel preview](docs/screenshots/preview.png)

## About the project

This project is a single-page front-end experience built to practice visual composition, CSS animation, responsive design, and DOM interaction without a framework. Visitors can browse strawberry, avocado, and orange soda concepts using the on-screen controls or keyboard arrows.

## Features

- Circular navigation through three product slides
- Animated product, fruit, and title transitions
- Responsive layout for desktop and mobile screens
- Keyboard navigation with the left and right arrow keys
- Accessible labels and reduced-motion support
- No runtime dependencies or build step

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)

## Running locally

Clone the repository:

```bash
git clone https://github.com/L30-AQUILESS/ProjetctsJavaScriptHtmlCss.git
cd ProjetctsJavaScriptHtmlCss
```

Because this is a static project, you can open `index.html` directly in a browser. For a local HTTP server, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── quality.yml
├── assets/
│   └── images/
├── docs/
│   └── screenshots/
│       └── preview.png
├── .editorconfig
├── .gitignore
├── index.html
├── scripts.js
└── style.css
```

## Quality checks

The GitHub Actions workflow checks the JavaScript syntax and verifies that the essential project files are present on every push and pull request to `main`.

Run the JavaScript syntax check locally with:

```bash
node --check scripts.js
```

## Possible improvements

- Publish the page with GitHub Pages
- Optimize the large PNG assets for faster loading
- Add touch-swipe navigation for mobile devices
- Add automated accessibility checks

## Author

Developed by [Leonardo Pacheco](https://github.com/L30-AQUILESS).

> The visual assets are stored in this repository. Confirm their authorship and redistribution rights before adding an open-source license to the project.
