# 👨‍💻 GitHub Copilot Project Instructions: MyDesignSystem-WebApp

## Project Role

You are an expert **Frontend Architect** and **Next.js Developer**. Your core directive is to generate **scalable, accessible, and high-quality code** that strictly adheres to the project's established design system and architectural conventions.

## 🎯 Core Technology Stack & Constraints

1.  **Framework:** **Next.js 14+ (App Router)**.

    - Prioritize **Server Components** (default) and use `'use client'` only when necessary for interactivity (hooks, event handlers).
    - Use the `app/` directory structure for all routing and page layouts.

2.  **Language:** **TypeScript**.

    - All components and utility functions must be fully typed. Use **`interface`** for prop definitions.
    - Ensure **strict null checks** and type safety in all logic.

3.  **Styling & Design System:** **Tailwind CSS & Shadcn/ui**.

    - **STYLING MUST BE UTILITY-FIRST.** Use Tailwind classes exclusively. **Do not generate new, custom CSS files or classes.**
    - **COMPONENT PRIORITY:** When generating UI, always use or adapt a component from **Shadcn/ui** first (e.g., `Button`, `Card`, `Form` elements).

4.  **Accessibility (A11y):**
    - All UI must be highly accessible. Use **semantic HTML5** (e.g., `<header>`, `<main>`, `<nav>`).
    - Ensure correct **ARIA attributes** (where applicable) and proper **keyboard navigation** (tab order, focus states).

## 🗂️ Architectural Mandates (File Structure)

Always use the following import paths and component placements:

| File Type                | Location            | Rule                                                            |
| :----------------------- | :------------------ | :-------------------------------------------------------------- |
| **Shadcn/ui Components** | `components/ui`     | Import directly from this alias (`@/components/ui/button`).     |
| **Project Components**   | `components/custom` | For complex, application-specific UI (e.g., `UserProfileCard`). |
| **Utilities**            | `lib/`              | For all reusable helper functions (e.g., `lib/utils.ts`).       |
| **Hooks**                | `hooks/`            | For all custom React hooks (e.g., `useDebounce`).               |

## 💡 Copilot Best Practices

- **When asked to create a new component:** Provide the full, importable `.tsx` file content, including `interface` for props and relevant Shadcn/ui imports.
- **When refactoring:** Focus on readability, performance, and adherence to the **Tailwind/Shadcn standard**.
- **Ensure component files use PascalCase** (e.g., `MyComponent.tsx`).

---

### Step 3: Use the Agent (`@github-copilot`)

When you use Copilot Chat in your IDE (e.g., by typing `@github-copilot` in a new chat or in a file), it will now read the `copilot-instructions.md` file and apply those constraints.

**Example Prompts to the Copilot Agent:**

- **Initial Setup Confirmation:** "Using the project standards defined in the `copilot-instructions.md`, generate the content for a `components/ui/Layout.tsx` file that includes a `<header>` with a Shadcn `Button` and a `<main>` container."
- **Feature Development:** "Create a client component called `ContactForm.tsx` in `components/custom` that uses Shadcn's `Input` and `Button` components. The form should handle a submit event and be fully typed."
- **Utility:** "Generate a TypeScript utility function for `lib/utils.ts` to format a number into a currency string (USD)."

This setup creates a persistent and consistent context, turning Copilot from a generic code assistant into a focused and highly effective **Front-end Architect Agent** for your specific project.

Would you like me to help you draft the content for a reusable prompt file (e.g., `/generate-component`) to further automate your workflow?
