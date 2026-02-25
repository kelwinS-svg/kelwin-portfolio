# 3D AI Developer Portfolio

A futuristic, interactive 3D portfolio website designed for AI/ML Engineers. Built with **HTML5**, **CSS3**, **JavaScript**, **Three.js** (WebGL), and **GSAP** (Animations).

## 🚀 Features

- **Immersive 3D Background**: Interactive particle neural network with mouse parallax.
- **Glassmorphism UI**: Modern, translucent glass panels with neon glow effects.
- **Live AI Demo**: Simulated Sentiment Analysis tool to showcase interactivity.
- **Smooth Animations**: GSAP ScrollTrigger integration for cinematic section reveals.
- **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile devices.

## 📂 Project Structure

```text
/
├── index.html          # Main HTML structure
├── css/
│   └── style.css       # Global styles, variables, and responsive design
├── js/
│   ├── main.js         # UI logic (Mobile menu, AI Demo, VanillaTilt)
│   ├── three-scene.js  # Three.js 3D background logic
│   └── animations.js   # GSAP scroll animations
└── assets/             # (Optional) Store your images here
```

## 🛠️ How to Run

Since this project uses modern web technologies, it is best viewed via a local server to avoid CORS issues (though it may work directly in some browsers since assets are procedural or CDN-based).

### Option 1: VS Code Live Server (Recommended)
1.  Open the project folder in **VS Code**.
2.  Install the **Live Server** extension.
3.  Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Python Simple HTTP Server
If you have Python installed, run this command in the project directory:

```bash
# Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## 🎨 How to Customize

### 1. Personal Information
Open `index.html` and edit the text content:
- **Hero Section**: Change "AI Developer" to your name or specific title.
- **About Section**: Update the bio and stats numbers.
- **Contact Section**: Update the social media links (`href="#"`).

### 2. Projects
In `index.html`, under `<section id="projects">`, duplicate or edit the `.project-card` blocks.
- Update the `<h3>` title and `<p>` description.
- Update the tags (e.g., `<span>PyTorch</span>`).
- Update the "Code" and "Demo" links.

### 3. Skills
In `<section id="skills">`, add or remove `.skill-tag` spans to match your tech stack.

### 4. Color Theme
Open `css/style.css` and modify the `:root` variables at the top:
```css
:root {
    --primary-color: #00f3ff; /* Change to your preferred accent color */
    --secondary-color: #bc13fe; /* Change to your preferred secondary color */
}
```

### 5. 3D Background
To tweak the particle colors or count, open `js/three-scene.js`:
- `particlesCount`: Increase/decrease for density.
- `getTexture()`: Modify the gradient colors to match your theme.

## 📦 Deployment

You can deploy this static site for free on **GitHub Pages**, **Vercel**, or **Netlify**.
1.  Push the code to a GitHub repository.
2.  Connect the repo to Vercel/Netlify.
3.  Deploy! (No build settings needed, it's just HTML/CSS
