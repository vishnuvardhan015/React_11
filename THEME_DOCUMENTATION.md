# Dark Mode & Light Mode Theme System 🌓

## Overview
Your React app now includes a complete dark/light mode theme system with smooth animations and transitions.

## Features ✨

### 1. **Automatic Theme Detection**
- Automatically detects system preference (dark/light mode)
- Saves user preference to localStorage
- Persists across sessions

### 2. **Smooth Animations**
- CSS transitions between themes (400ms fade)
- Icon rotations and scale animations
- Hover effects with spring animation timing

### 3. **Complete Light Mode**
- Optimized light color palette
- Updated card and button styles
- Smooth glass-morphism effects
- Readable contrast ratios

### 4. **Accessibility**
- Proper color contrast in both modes
- Focus states for keyboard navigation
- Respects `prefers-color-scheme` media query

## How to Use

### Toggle Theme Button
The theme toggle button is located in the header navigation. It shows:
- ☀️ Sun icon in light mode (click to switch to dark)
- 🌙 Moon icon in dark mode (click to switch to light)

### For Developers

#### Using the Theme Hook
```jsx
import { useTheme } from './context/ThemeContext'

export default function MyComponent() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  )
}
```

#### CSS Variables for Theming
All colors are managed via CSS variables. They automatically update when the theme changes:

```css
/* Colors */
--text-primary       /* Main text color */
--text-secondary     /* Secondary text color */
--text-muted         /* Muted/disabled text */
--bg-primary         /* Main background */
--bg-secondary       /* Secondary background */
--panel              /* Card/panel background */
--panel-soft         /* Soft panel background */
--border             /* Border color */
--accent             /* Primary accent color (purple) */
--accent-soft        /* Secondary accent (blue) */
--accent-alt         /* Tertiary accent (pink) */

/* Effects */
--glow               /* Glow effect color */
--shadow             /* Shadow color/effect */
--border-glass       /* Glass morphism border */
```

#### Animation Classes
Ready-to-use animation classes are available in `animations.css`:

```html
<!-- Fade in animation -->
<div class="animate-fade-in">Content</div>

<!-- Slide down animation -->
<div class="animate-slide-down">Content</div>

<!-- Slide up animation -->
<div class="animate-slide-up">Content</div>

<!-- Glow effect (infinite) -->
<div class="animate-glow">Content</div>

<!-- Pulse effect (infinite) -->
<div class="animate-pulse">Content</div>

<!-- Bounce effect (infinite) -->
<div class="animate-bounce">Content</div>

<!-- Scale in animation -->
<div class="animate-scale-in">Content</div>

<!-- Staggered animations for lists -->
<ul class="animate-stagger">
  <li>Item 1 (delayed 0.1s)</li>
  <li>Item 2 (delayed 0.2s)</li>
  <li>Item 3 (delayed 0.3s)</li>
</ul>
```

#### Hover Effects
```html
<!-- Lift on hover with shadow -->
<div class="hover-lift">Content</div>

<!-- Glow on hover -->
<div class="hover-glow">Content</div>

<!-- Scale up on hover -->
<div class="hover-scale">Content</div>

<!-- Rotate on hover -->
<div class="hover-rotate">Content</div>

<!-- Brighten on hover -->
<div class="hover-bright">Content</div>
```

### CSS Variable Values

#### Dark Mode (Default)
```css
:root {
  --bg-primary: #0b0f2a;
  --bg-secondary: #0f172a;
  --text-primary: #ffffff;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --accent: #a855f7 (purple);
  --accent-soft: #6366f1 (blue);
  --accent-alt: #ec4899 (pink);
}
```

#### Light Mode
```css
:root.light-mode {
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;
  --accent: #a855f7 (purple);
  --accent-soft: #6366f1 (blue);
  --accent-alt: #ec4899 (pink);
}
```

## File Structure

```
src/
├── context/
│   └── ThemeContext.jsx          # Theme provider and hook
├── components/
│   ├── ThemeToggle.jsx           # Toggle button component
│   ├── theme-toggle.css          # Toggle button styles
│   └── layout.css                # Layout styles with animations
├── animations.css                # Utility animation classes
├── index.css                     # Global styles with theme variables
├── main.jsx                      # Entry point (imports animations.css)
└── App.jsx                       # Wrapped with ThemeProvider
```

## Key Implementation Details

### ThemeContext.jsx
- Uses React Context API for state management
- Auto-detects system preference on first load
- Persists user preference to localStorage
- Applies theme class to document root element

### ThemeToggle.jsx
- SVG icons for sun/moon
- Smooth rotation animations
- Accessible with ARIA labels
- Responds to theme changes immediately

### CSS Transitions
- All color properties have 400ms transitions
- Uses cubic-bezier timing for smooth animations
- Avoids jarring color changes

## Browser Support

- ✅ Chrome/Edge 88+
- ✅ Firefox 85+
- ✅ Safari 14.1+
- ✅ Modern mobile browsers

All modern CSS features are used:
- CSS Variables
- CSS Transitions
- CSS Animations
- CSS Grid/Flexbox

## Customization

### Change Theme Colors
Edit the CSS variables in `index.css`:

```css
:root {
  --color-purple: #your-color;
  --color-pink: #your-color;
  --color-orange: #your-color;
  --color-blue: #your-color;
}
```

### Adjust Transition Speed
Change the transition duration in `*` selector in `index.css`:

```css
* {
  /* Change 0.4s to your preferred duration */
  transition: background-color 0.6s ease, color 0.6s ease, ...;
}
```

### Add New Animations
Add to `animations.css`:

```css
@keyframes myAnimation {
  from { /* start state */ }
  to { /* end state */ }
}

.animate-my-animation {
  animation: myAnimation 0.5s ease-out forwards;
}
```

## Tips & Best Practices

1. **Always use CSS variables** instead of hardcoded colors
2. **Test both modes** when adding new components
3. **Use the animation utilities** for consistent animations
4. **Check contrast ratios** in light mode for accessibility
5. **Use semantic color variables** (accent, surface, etc.) not color names

## Troubleshooting

### Theme not changing?
- Check that ThemeProvider wraps your app in App.jsx
- Verify localStorage is enabled in browser
- Check browser console for errors

### Animations not smooth?
- Ensure `animations.css` is imported in `main.jsx`
- Check that CSS transitions are not overridden
- Verify keyframe animations are defined

### Light mode colors look off?
- Review the light mode CSS variables
- Check contrast ratio using accessibility tools
- Test in different lighting conditions
