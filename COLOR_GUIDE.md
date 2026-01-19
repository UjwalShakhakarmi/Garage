# Garage Service - Color System Guide

## 🎨 Brand Color Palette

### Primary Colors

#### Yellow (Primary)

- **Main**: `#ffcc00` - `var(--primary)`
- **Hover**: `#e6b200` - `var(--primary-hover)`
- **Light**: `#ffd633` - `var(--primary-light)`
- **Accent**: `#F4D03F` - `var(--primary-accent)`

**Usage**: Main CTAs, buttons, brand highlights, logo accents, decorative elements

**Tailwind Examples**:

```tsx
// Using CSS variable
className = "bg-[var(--primary)] hover:bg-[var(--primary-hover)]";

// Direct usage
className = "bg-yellow-400 hover:bg-yellow-500";
className = "text-yellow-400";
className = "border-yellow-400";
```

---

#### Blue (Secondary)

- **Main**: `#163db8` - `var(--secondary)`
- **Hover**: `#1352a8` - `var(--secondary-hover)`
- **Dark**: `#0f2f7a` - `var(--secondary-dark)`
- **Light**: `#1e4ed8` - `var(--secondary-light)`

**Usage**: Secondary buttons, feature headings, accent text, links

**Tailwind Examples**:

```tsx
className = "bg-blue-600 hover:bg-blue-700";
className = "text-blue-600";
className = "ring-blue-300";
```

---

### Background Colors

| Color         | Hex       | Variable         | Usage                              |
| ------------- | --------- | ---------------- | ---------------------------------- |
| **Black**     | `#0a0a0a` | `--bg-primary`   | Main app background, hero sections |
| **Dark Gray** | `#0f0f10` | `--bg-secondary` | Secondary backgrounds              |
| **Zinc 900**  | `#18181b` | `--bg-zinc-900`  | Section backgrounds                |
| **Zinc 800**  | `#27272a` | `--bg-zinc-800`  | Card backgrounds                   |
| **Gray 800**  | `#1f2937` | `--bg-gray-800`  | Alternative card backgrounds       |

**Tailwind Examples**:

```tsx
className = "bg-black";
className = "bg-zinc-900";
className = "bg-zinc-800";
className = "bg-gray-800";
```

---

### Text Colors

| Color           | Hex/Value               | Variable             | Usage                   |
| --------------- | ----------------------- | -------------------- | ----------------------- |
| **White**       | `#ffffff`               | `--text-primary`     | Headings, primary text  |
| **White 70%**   | `rgba(255,255,255,0.7)` | `--text-secondary`   | Body text, descriptions |
| **Gray**        | `#a3a3a3`               | `--text-muted`       | Subtle text, labels     |
| **Neutral 600** | `#525252`               | `--text-neutral-600` | Secondary content       |
| **Gray 300**    | `#d1d5db`               | `--text-gray-300`    | Footer links            |

**Tailwind Examples**:

```tsx
className = "text-white";
className = "text-white/70";
className = "text-neutral-600";
className = "text-gray-300";
```

---

### Border Colors

| Color        | Hex       | Variable            | Usage                  |
| ------------ | --------- | ------------------- | ---------------------- |
| **Zinc 700** | `#3f3f46` | `--border-zinc-700` | Card borders, dividers |
| **Gray 700** | `#374151` | `--border-gray-700` | Alternative borders    |

---

### Accent & State Colors

| Color          | Hex       | Variable              | Usage              |
| -------------- | --------- | --------------------- | ------------------ |
| **Blue 50**    | `#eff6ff` | `--accent-blue-50`    | Light backgrounds  |
| **Yellow 300** | `#fde047` | `--accent-yellow-300` | Hover states       |
| **Success**    | `#10b981` | `--success`           | Success messages   |
| **Warning**    | `#f59e0b` | `--warning`           | Warning alerts     |
| **Error**      | `#ef4444` | `--error`             | Error messages     |
| **Info**       | `#3b82f6` | `--info`              | Info notifications |

---

## 📋 Component Color Patterns

### Buttons

#### Primary Button

```tsx
className = "bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black";
```

#### Secondary Button

```tsx
className = "bg-blue-600 hover:bg-blue-700 text-white";
```

#### Outline Button

```tsx
className = "border border-zinc-700 hover:bg-zinc-700 text-white";
```

---

### Cards

```tsx
// Dark card
className = "bg-zinc-800 border border-zinc-700";

// Feature card
className = "bg-[color:var(--primary)/0.5] hover:bg-[color:var(--primary)/0.7]";
```

---

### Text Hierarchy

```tsx
// Heading
className = "text-white text-4xl font-light";

// Subheading with brand color
className = "text-blue-600 text-2xl";

// Body text
className = "text-white/70 text-base";

// Muted text
className = "text-neutral-600";
```

---

### Links & Navigation

```tsx
// Nav link
className = "text-white hover:text-yellow-400 transition-colors";

// Footer link
className = "text-gray-300 hover:text-yellow-400";
```

---

## 🔧 Usage Guidelines

### 1. Using CSS Variables in Tailwind

For background colors:

```tsx
className = "bg-[var(--primary)]";
```

For text colors:

```tsx
className = "text-[var(--primary)]";
```

For borders:

```tsx
className = "border-[var(--border-zinc-700)]";
```

With opacity:

```tsx
className = "bg-[color:var(--primary)/0.5]";
```

---

### 2. Color Combinations

#### High Contrast (Accessible)

- Yellow background + Black text ✅
- Blue background + White text ✅
- Black background + White text ✅

#### Brand Highlights

- White heading + Yellow accent word
- Blue heading + Yellow underline
- Black background + Yellow border

---

### 3. Gradients

Main background gradient:

```css
background: linear-gradient(
  180deg,
  rgba(10, 10, 10, 1) 0%,
  rgba(15, 15, 16, 1) 60%
);
```

---

## 📁 Implementation

All CSS variables are defined in:

```
src/app/globals.css
```

To use in your components:

```tsx
import 'src/app/globals.css'

// Then use in className
<div className="bg-[var(--primary)]">
```

Or in CSS modules:

```css
.button {
  background: var(--primary);
  color: var(--text-primary);
}

.button:hover {
  background: var(--primary-hover);
}
```

---

## 🎯 Best Practices

1. **Consistency**: Always use CSS variables for brand colors
2. **Contrast**: Ensure sufficient contrast for accessibility (WCAG AA minimum)
3. **Hover States**: Always provide visual feedback on interactive elements
4. **Dark Mode**: Current system is designed for dark mode by default
5. **Semantic Naming**: Use `--primary` instead of `--yellow` for maintainability

---

## 🔄 Migration Notes

If you're migrating from hardcoded colors:

**Before**:

```tsx
className = "bg-yellow-400 hover:bg-yellow-500";
```

**After**:

```tsx
className = "bg-[var(--primary)] hover:bg-[var(--primary-hover)]";
```

---

## 📞 Questions?

For color-related questions or additions to the palette, update this guide and the corresponding variables in `src/app/globals.css`.
