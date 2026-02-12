# Nidhi's Portfolio (starter)

This is a minimal Flask-based portfolio scaffold generated as a starter. It contains placeholders for static assets, templates, and JSON data for projects, skills, and certifications.

Quick start

1. Create a virtual environment and install dependencies:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

2. Run the app:

```bash
python app.py
```

3. Open http://127.0.0.1:5000 in your browser.

Files of interest

- `app.py` – minimal Flask app that serves the main page and a contact API endpoint
- `templates/` – Jinja2 templates (layout + components)
- `static/` – CSS, JS, images, 3D models
- `data/` – sample JSON data for projects, skills, and certifications

Next steps

- Replace placeholder images with real assets in `static/images`
- Implement form handling / email sending for contact messages
- Add real 3D models into `static/models` and wire them in `static/js/three-scene.js`
