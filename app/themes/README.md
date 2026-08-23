# Theme Files

This directory contains separate CSS files for each theme, making it easy to find and edit theme-specific styles.

## File Structure

```
app/themes/
├── original.css     - Original theme (default)
├── glassy.css       - Glassmorphism theme
├── morphism.css     - Fluid morphism theme
├── neomorphism.css  - Soft 3D neumorphic theme
└── README.md        - This file
```

## How It Works

All theme files are imported in `app/globals.css`:

```css
@import './themes/original.css';
@import './themes/glassy.css';
@import './themes/morphism.css';
@import './themes/neomorphism.css';
```

## Theme Structure

Each theme file contains:

1. **CSS Variables** - Color palette, spacing, effects
2. **Background Gradients** - Theme-specific body backgrounds
3. **Component Overrides** - Navbar, cards, buttons, etc.

## Adding a New Theme

To add a new theme (e.g., "neomorphism"):

1. **Create the CSS file**: `app/themes/neomorphism.css`

2. **Define CSS variables**:
```css
[data-theme="neomorphism"] {
  --bg-primary: #...;
  --bg-navbar: ...;
  /* ... more variables ... */
}
```

3. **Add component styles**:
```css
[data-theme="neomorphism"] .navbar {
  /* Custom navbar styles */
}

[data-theme="neomorphism"] .profile-card {
  /* Custom card styles */
}
```

4. **Import in globals.css**:
```css
@import './themes/neomorphism.css';
```

5. **Update TypeScript types** in `app/contexts/ThemeContext.tsx`:
```typescript
export type Theme = "original" | "glassy" | "morphism" | "neomorphism" | "newtheme";
```

6. **Add validation** in ThemeContext:
```typescript
if (savedTheme === "original" || savedTheme === "glassy" || 
    savedTheme === "morphism" || savedTheme === "neomorphism" || savedTheme === "newtheme") {
  setThemeState(savedTheme);
}
```

7. **Add theme button** in `app/profile/profile-page.tsx`:
```tsx
<button
  className={`theme-option ${theme === "newtheme" ? "active" : ""}`}
  onClick={() => setTheme("newtheme")}
>
  New Theme
</button>
```

## CSS Variable Reference

Each theme should define these variables:

### Background Colors
- `--bg-primary` - Main body background
- `--bg-navbar` - Navigation bar background
- `--bg-card` - Card backgrounds
- `--bg-card-nested` - Nested card elements
- `--bg-verified-card` - Verified account cards
- `--bg-avatar` - Avatar container background

### Border Colors
- `--border-navbar-top` - Top navbar border
- `--border-navbar-bottom` - Bottom navbar border
- `--border-card` - Card borders
- `--border-link-card` - Link card borders
- `--border-avatar` - Avatar border
- `--border-button` - Button borders
- `--border-button-hover` - Button hover borders
- `--border-interest` - Interest tag borders

### Text Colors
- `--text-primary` - Main text color
- `--text-secondary` - Secondary text
- `--text-tertiary` - Tertiary text
- `--text-muted` - Muted text
- `--text-link-secondary` - Link secondary text

### Accent Colors
- `--accent-primary` - Primary accent color
- `--accent-border` - Accent borders
- `--accent-text` - Accent text
- `--accent-interest` - Interest tag accents

### Effects
- `--shadow-card` - Card shadows
- `--shadow-avatar` - Avatar shadows
- `--backdrop-blur` - Blur amount for backdrop-filter
- `--card-opacity` - Card opacity
- `--navbar-opacity` - Navbar opacity

## Component Selectors

Common components you may want to override:

- `.navbar` - Navigation bar
- `.login-button` - Login/CTA button
- `.profile-card`, `.content-card` - Main cards
- `.profile-banner` - Profile header banner
- `.avatar-wrap` - Avatar container
- `.avatar-placeholder` - Avatar itself
- `.outline-button` - Outline style buttons
- `.link-card` - Link cards
- `.link-icon` - Link card icons
- `.verified-card` - Verified account cards
- `.interest-list span` - Interest tags
- `.theme-selector` - Theme switcher
- `.theme-option.active` - Active theme button

## Best Practices

1. **Keep base styles in globals.css** - Only theme-specific overrides go in theme files
2. **Use CSS variables** - Define colors as variables for consistency
3. **Maintain component structure** - Each theme should style the same components
4. **Test all themes** - Verify your changes work across all themes
5. **Add comments** - Document unique effects or complex styles
6. **Consider accessibility** - Ensure text contrast ratios meet WCAG standards
