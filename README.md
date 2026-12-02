# Personal Portfolio — Computer Science & Engineering

A modern, responsive personal portfolio website built with semantic **HTML5**, **CSS3**, and **vanilla JavaScript (ES6+)**—featuring a dark glassmorphic theme, smooth scroll-reveal animations, and zero external dependencies.

## Features

- **Home (`#home`)**: Introduction, rotating role tagline, CTA buttons, key stats, and a syntax-highlighted developer profile card.
- **About Me (`#about`)**: B.Tech Computer Science & Engineering education summary, core coursework, and career interests.
- **Technical Skills (`#skills`)**: Dedicated cards and animated proficiency bars for **C++**, **Python**, **JavaScript**, **HTML5**, **CSS3**, and **React**.
- **Projects (`#projects`)**: Three featured projects (**AlgoViz Studio**, **CodePulse Benchmarker**, **DevTrack Workspace**) with interactive detail modals.
- **Achievements (`#achievements`)**: Hackathon participation timeline and verified technical certifications.
- **Contact (`#contact`)**: Direct `mailto:` link with one-click copy-to-clipboard, social profile links, and a validated client-side contact form.

## Project Structure

```text
.
├── css/
│   └── styles.css      # Dark theme tokens, responsive grid, animations
├── js/
│   └── main.js         # Navigation, scroll-spy, typing effect, modal, form validation
├── index.html          # Semantic HTML5 entry point
├── .gitignore          # Excludes environment, OS, editor, and Vercel files
└── README.md           # Project documentation
```

## Running Locally

Open `index.html` directly in your browser, or serve the folder with any static HTTP server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Deployment

This is a static site with no build step required. It can be deployed directly to **Vercel**, **GitHub Pages**, or **Netlify** from the repository root.
