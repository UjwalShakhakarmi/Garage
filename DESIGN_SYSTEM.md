# 🎨 Design System Documentation

## Overview

This design system is built on **Next.js 14+**, **TypeScript**, **Tailwind CSS**, and **Shadcn/ui** components. It follows a utility-first styling approach with a focus on accessibility, scalability, and maintainability.

---

## 📁 Architecture

```
src/
├── components/
│   ├── ui/              # Shadcn/ui base components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── label.tsx
│   │   ├── badge.tsx
│   │   └── index.ts     # Centralized exports
│   │
│   └── custom/          # Application-specific components
│       └── ContactForm.tsx
│
├── lib/
│   └── utils.ts         # Utility functions (cn, etc.)
│
└── hooks/
    ├── use-debounce.ts
    ├── use-mounted.ts
    └── index.ts
```

---

## 🎨 Color System

### Brand Colors

| Color   | Variable             | Hex       | Usage                           |
| ------- | -------------------- | --------- | ------------------------------- |
| Yellow  | `var(--primary)`     | `#ffcc00` | CTAs, buttons, brand highlights |
| Blue    | `var(--secondary)`   | `#163db8` | Secondary actions, headings     |
| Dark    | `var(--bg-primary)`  | `#0a0a0a` | Main background                 |
| Surface | `var(--bg-zinc-800)` | `#27272a` | Cards, elevated surfaces        |

### Using Colors

```tsx
// With CSS Variables (Preferred)
<Button className="bg-[var(--primary)] hover:bg-[var(--primary-hover)]">
  Click Me
</Button>

// With Tailwind Utilities
<div className="bg-zinc-800 border-zinc-700">
  Content
</div>
```

---

## 🧩 Component Usage

### Importing Components

```tsx
// UI Components
import { Button, Card, Input, Label } from "@/components/ui";

// Custom Components
import { ContactForm } from "@/components/custom/ContactForm";

// Utilities
import { cn } from "@/lib/utils";

// Hooks
import { useDebounce, useMounted } from "@/hooks";
```

### Button Component

```tsx
import { Button } from '@/components/ui';

// Variants
<Button variant="default">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="ghost">Ghost Button</Button>
<Button variant="destructive">Delete</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">🔍</Button>
```

### Card Component

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui";

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description goes here</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Main content area</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>;
```

### Form Components

```tsx
import { Input, Label, Textarea } from '@/components/ui';

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input
    id="email"
    type="email"
    placeholder="your@email.com"
  />
</div>

<div className="space-y-2">
  <Label htmlFor="message">Message</Label>
  <Textarea
    id="message"
    placeholder="Your message..."
  />
</div>
```

---

## 🎯 Best Practices

### 1. Server vs Client Components

```tsx
// ✅ Default to Server Component
export default function Page() {
  return <div>Static content</div>;
}

// ✅ Use 'use client' only when needed
("use client");

import { useState } from "react";

export function InteractiveComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### 2. TypeScript Typing

```tsx
// ✅ Always use interfaces for props
interface UserCardProps {
  name: string;
  email: string;
  onEdit?: () => void;
}

export function UserCard({ name, email, onEdit }: UserCardProps) {
  return (
    <Card>
      <CardContent>
        <h3>{name}</h3>
        <p>{email}</p>
        {onEdit && <Button onClick={onEdit}>Edit</Button>}
      </CardContent>
    </Card>
  );
}
```

### 3. Styling Guidelines

```tsx
// ✅ Use Tailwind utilities
<div className="flex items-center justify-between p-4 bg-zinc-800 rounded-lg">

// ✅ Use CSS variables for brand colors
<Button className="bg-[var(--primary)] hover:bg-[var(--primary-hover)]">

// ✅ Use cn() for conditional classes
import { cn } from '@/lib/utils';

<div className={cn(
  "base-classes",
  isActive && "active-classes",
  className
)}>

// ❌ Avoid inline styles or custom CSS files
```

### 4. Accessibility

```tsx
// ✅ Use semantic HTML
<header>
  <nav>
    <a href="/">Home</a>
  </nav>
</header>
<main>
  <article>Content</article>
</main>
<footer>Footer</footer>

// ✅ Use proper labels
<Label htmlFor="username">Username</Label>
<Input id="username" />

// ✅ Use ARIA when needed
<button aria-label="Close menu" aria-expanded={isOpen}>
```

---

## 🔧 Utilities

### `cn()` - Class Name Merger

```tsx
import { cn } from "@/lib/utils";

// Merge classes with proper precedence
cn("px-2 py-1", "px-4"); // => 'py-1 px-4'

// Conditional classes
cn("base-class", condition && "conditional-class");

// With variables
const className = cn(
  "default-styles",
  isActive && "active-styles",
  props.className
);
```

---

## 🪝 Custom Hooks

### `useDebounce`

```tsx
import { useState } from "react";
import { useDebounce } from "@/hooks";

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);

  // API call triggers only after 300ms of no typing
  useEffect(() => {
    if (debouncedSearch) {
      fetchResults(debouncedSearch);
    }
  }, [debouncedSearch]);

  return (
    <Input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
  );
}
```

### `useMounted`

```tsx
import { useMounted } from "@/hooks";

function ClientOnlyComponent() {
  const isMounted = useMounted();

  if (!isMounted) {
    return null; // Prevent hydration mismatch
  }

  return <div>Client-only content</div>;
}
```

---

## 📦 Adding New Components

### From Shadcn/ui

Components should be added to `src/components/ui/` and follow the Shadcn pattern.

### Custom Components

Application-specific components go in `src/components/custom/`:

```tsx
// src/components/custom/FeatureCard.tsx
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <Card>
      <CardHeader>
        {icon && <div className="mb-2">{icon}</div>}
        <CardTitle className="text-[var(--secondary)]">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-[var(--text-secondary)]">{description}</p>
      </CardContent>
    </Card>
  );
}
```

---

## 🚀 Quick Start Example

```tsx
// app/example/page.tsx
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui";

export default function ExamplePage() {
  return (
    <main className="container mx-auto p-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-[var(--primary)]">
            Welcome to Garage Service
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-[var(--text-secondary)]">
            This is a fully typed, accessible component following our design
            system.
          </p>
          <div className="flex gap-4">
            <Button variant="default">Primary Action</Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="outline">Tertiary Action</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
```

---

## 📚 Resources

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Shadcn/ui**: https://ui.shadcn.com
- **Next.js 14**: https://nextjs.org/docs
- **TypeScript**: https://www.typescriptlang.org/docs

---

## ✅ Design System Checklist

- [x] Utility functions (`cn()` in `lib/utils.ts`)
- [x] Base UI components (Button, Card, Input, etc.)
- [x] Custom hooks (`useDebounce`, `useMounted`)
- [x] Type-safe components with interfaces
- [x] CSS variables for brand colors
- [x] Accessibility-first approach
- [x] Centralized exports for easy imports
- [x] Example custom component (ContactForm)
- [x] Clear documentation

---

**Your design system is now ready! 🎉**

All components are fully typed, accessible, and follow the established patterns. Start building by importing from `@/components/ui` and creating custom components in `@/components/custom`.
