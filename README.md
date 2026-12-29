# JB Digita Forge Portfolio

A responsive portfolio website for Jerry Biggs and **JB Digita Forge**, featuring selected web projects, service information, and contact options.

The site is built with plain HTML, CSS, and JavaScript and does not require a package manager or build step.

## Pages

- **Home** - Personal introduction, project showcase, and background
- **Services** - Website design, redevelopment, and feature offerings
- **Contact** - Direct email and phone links

## Featured projects

- [Biggs Pools & Spas](https://biggspoolsandspas.com/) - A local pool and hot-tub business website
- [Living Manna Ministries Inc.](https://livingmannaministries.net/) - A responsive community and church website

Source repositories are linked from the project cards on the home page.

## Local preview

Open `index.html` directly in a browser, or run a local static server:

```bash
cd portfolio
python3 -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000).

## Project structure

```text
index.html              Home page and portfolio projects
services.html           Services and project process
contact.html            Contact information
styles.css              Shared responsive site styles
script.js               Dynamic footer year
robots.txt              Search crawler access and sitemap location
ads.txt                 Google AdSense authorized seller record
sitemap.xml             Canonical pages for search engines
assets/
  images/
    favicon.svg           Favicon crop of the JB Digita Forge logo mark
    JBDFlogo.jpeg         JB Digita Forge logo
    *-home.png            Project homepage screenshots
    *-before-after.png    Project gallery screenshot
    living-manna-ministries.png
                          Project community screenshot
```

## Development notes

- Navigation and all page styles are shared across the three HTML pages.
- The layout adapts to desktop and mobile widths through CSS media queries.
- Pages include semantic landmarks, image alternatives, navigation state, and keyboard-visible focus styles.
- Project images use lazy loading on the home page.
- JavaScript updates the copyright year and prepares contact form submissions in the visitor's email app.

## Deployment

This is a static website, so it can be deployed by uploading the repository files to a static host or publishing the repository with GitHub Pages.

Keep the HTML, CSS, JavaScript, favicon, logo, and image files in the published root so that their relative links continue to resolve.

## Contact

- Email: [jbiggs2575@gmail.com](mailto:jbiggs2575@gmail.com)
- Phone: [(765) 480-6924](tel:+17654806924)
- GitHub: [jbiggs2575-commits](https://github.com/jbiggs2575-commits)
