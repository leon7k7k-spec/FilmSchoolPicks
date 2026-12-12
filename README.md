# Film School Picks

An independent student guide to twenty films. Each short essay gives the reader one specific detail to look or listen for, from the placement of a shadow to the timing of a cut.

## Getting Started

Extract the ZIP, keep the folder structure intact and open `index.html` in a modern browser with JavaScript enabled. No installation, server or internet connection is needed for local browsing.

### Full feature list

- **Home** introduces the guide with an original illustration of a cinema. Explore the collection or jump directly to a theme.
- **Collection** presents all twenty films. Filter by Love & Distance, Family & Home or Mystery & Truth. Choose All films to clear the filter.
- **Film details** show an illustration, release year, director, synopsis and a viewing note. Each title has a shareable fragment link on a single HTML page.
- **Next film** cycles through the collection. **Pick a film** selects a random title from all twenty.
- **Responsive navigation and layout** use CSS Grid and Flexbox. Cards adapt to desktop, tablet and phone screens.

## Project structure

The three pages are `index.html`, `films.html` and `film.html`. The shared stylesheet is `style.css`. The film records and interaction logic are in `script.js`. Keep the card links in sync with the film slugs in that script. The `art` directory contains the cover and twenty film illustrations.

## Credits and testing

The student provided the project direction and selection pool. OpenAI Codex implemented the site, created the original illustrations programmatically, and drafted new English viewing notes. This independent project does not represent a school or its faculty. See PROMPT_LOG.md for the translated requests and FEATURES.md for the checklist.

Local Chromium checks covered all twenty film views, theme filters, navigation, image loading and layout at 320, 390, 820 and 1440 pixels.

## Publishing

Copy the three HTML files, CSS, JavaScript and art folder together to a dedicated i6 web directory. Verify the public home URL and film links before submitting the URL and the complete ZIP. The Markdown files are for course documentation and can stay in the ZIP outside the public web directory.
