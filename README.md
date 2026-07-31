# Grad School Recipes

A searchable, responsive archive of 37 recipes transcribed from 36 handwritten notebook scans. The typed recipes are the primary content; every entry also links back to its original scan.

## Preview locally

From this directory, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

This folder is designed to be the root of its own GitHub repository.

1. Create a new empty repository on GitHub (for example, `grad-school-recipes`).
2. Push the contents of this folder to its `main` branch.
3. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The included workflow deploys the site after every push to `main`.

No build step, framework, package install, or API key is required.

## Content notes

- Measurements are preserved when they appear in the notebook.
- When the source gives no quantity, the transcription intentionally leaves it to taste.
- Pages 5 and 22 are retained as two different sambar recipes.
- The site works without external fonts or third-party JavaScript.
