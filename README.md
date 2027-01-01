# Portfolio

Static site for https://adrian-kinda-bot.github.io/portfolio/. Pushing to `master` deploys it with GitHub Pages.

## Files

- `index.html`: the page. The resume section is also what the PDF is printed from.
- `script.js`: the `projects` array and the project viewer (video, screenshots, enlarged view).
- `index.css`: custom styles, including the print styles used for the PDF.
- `tailwind.css`: generated Tailwind styles. Do not edit by hand.
- `images/`: project screenshots and video.
- `Adrian-Nicolai-Lumbad-Resume.pdf`: the downloadable resume.

## After editing

- **Changed or added Tailwind classes** in `index.html` or `script.js`: run `./build-css.sh`. A class that is not in `tailwind.css` has no effect. Needs Node.js.
- **Changed the resume section**: run `./build-resume-pdf.sh` to regenerate the PDF. Needs Google Chrome and a network connection. Check that it is still two pages.

## Adding a project

Add an object to the `projects` array in `script.js`:

```javascript
{
  title: "Project name",
  status: "Live",                 // optional tag next to the title
  tagline: "One line about it.",  // optional
  description: "What it is and what you did.",
  highlights: ["Point one.", "Point two."],
  technologies: ["Ruby on Rails", "PostgreSQL"],
  media: [
    { type: "video", src: "images/name/demo.mp4", poster: "images/name/01.webp", caption: "Demo" },
    { src: "images/name/01.webp", caption: "What this screenshot shows" },
  ],
  liveUrl: "#",    // "#" hides the button
  githubUrl: "#",
}
```

The phone number is printed only in the PDF. It is set in the print styles at the end of `index.css`.
