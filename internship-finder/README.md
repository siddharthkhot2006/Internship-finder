# Intern Board

A static, frontend-only internship finder site — pure HTML, CSS, and vanilla JS, no frameworks or build step.

## Features
- Search by role, company, or category
- Filter by category, location, and remote-only
- Sort by newest posted, deadline, or stipend
- Save/bookmark roles for the session
- Detail modal for each listing

## Files
```
internship-finder/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run it locally
No build tools needed — just open `index.html` in a browser, or serve it:

```bash
cd internship-finder
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Push to GitHub

1. Create a new empty repository on GitHub (no README/license, so it stays empty) — e.g. `internship-finder`.
2. From inside the project folder, run:

```bash
cd internship-finder

# initialize git and make the first commit
git init
git add .
git commit -m "Initial commit: internship finder frontend"

# rename branch to main (skip if already on main)
git branch -M main

# link to your GitHub repo (replace with your own URL)
git remote add origin https://github.com/YOUR-USERNAME/internship-finder.git

# push
git push -u origin main
```

3. Optional — enable GitHub Pages to host it live:
   - Go to your repo → **Settings → Pages**
   - Under "Build and deployment", set Source to `Deploy from a branch`, branch `main`, folder `/ (root)`
   - Your site will be live at `https://YOUR-USERNAME.github.io/internship-finder/`

## Later updates
```bash
git add .
git commit -m "Describe your change"
git push
```
