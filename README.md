# Toposel Frontend Development Assignment

This project contains the solution for the Toposel frontend assignment. It perfectly replicates the provided design and includes an interactive 3D product experience using Three.js.

## Folder Structure
- `index.html`: The main layout matching the design perfectly.
- `style.css`: All styling, typography, and responsive rules.
- `script.js`: The Three.js logic that dynamically generates the 3D shampoo bottle and makes it interactive.

## How to integrate into WordPress + Elementor

Since the assignment requires **WordPress + Elementor**, the safest and cleanest way to add custom code like this is via the **Custom HTML Widget**:

1. Open your WordPress page with Elementor.
2. Drag and drop the **Custom HTML** widget into a full-width section.
3. Paste the contents of `index.html` into the HTML field.
4. **Important**: Since Elementor won't automatically load external CSS/JS files pasted like this, you should combine them:
   - Wrap the contents of `style.css` in `<style>` tags and paste it just before `</head>`.
   - Wrap the contents of `script.js` in `<script>` tags and paste it just before `</body>`.

## Submission Checklist
1. **Screen Recording**: Use a tool like Loom, OBS, or Zoom to record your screen for 3-5 minutes. Show the desktop view, rotate the bottle, then use Chrome Developer Tools (F12 -> Device Toolbar) to show it working on mobile and tablet.
2. **GitHub**: Upload this entire folder to a new GitHub repository.
3. **Submit**: Share the GitHub link and the unlisted Video link.

Good luck!
