<div align="center">

# 🚀 3D Portfolio

**Farhan Sheikh | Aspiring AI Engineer**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)

</div>

## ✨ Features

- **Interactive 3D Keyboard** — Programmatically generated Chibi keyboard where each keycap represents a skill, revealing titles and descriptions on hover/press.
- **Live Multiplayer** — See other visitors' cursors and play Zombie Survival with a compatible server ([details](#-realtime-features-optional))
- **Buttery Animations** — GSAP + Framer Motion powered scroll, hover, and reveal animations
- **Space Theme** — Floating particles on a dark canvas for a cosmic vibe
- **Light & Dark Mode** — Full theme support with cheeky disclaimer toasts
- **Responsive** — Works across all screen sizes
- **Contact form** ? Opens a prefilled draft in the visitor?s email application.
- **Training & Achievements** — SSIP Project Exhibition and IBM SkillsBuild completion certificate

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 16.2.2, React 19.2.4, TypeScript |
| **Styling** | Tailwind CSS, Shadcn UI, Aceternity UI |
| **Animation** | GSAP, Framer Motion |
| **3D** | @chibi3d/runtime, Three.js, React Three Fiber |
| **Misc** | Lenis (smooth scroll), Zod, next-themes |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9+ for Next.js 16; use a current LTS release with pnpm 11
- pnpm 11.20.0

### Installation

1. Open a terminal in the project directory.

2. **Install dependencies:**

    ```bash
    pnpm install
    ```

3. **Set up environment variables:**

    Copy `.env.example` to `.env.local` and fill in the values:

    ```bash
    cp .env.example .env.local
    ```

    | Variable | Required | Description |
    |---|---|---|
    | `NEXT_PUBLIC_SITE_URL` | No | Public origin for portfolio links, metadata and sitemap. Defaults to `https://farhansheikh-portfolio.vercel.app/`. |
    | `NEXT_PUBLIC_WS_URL` | No | Socket.IO server URL for Zombie Survival, shared keyboard counts and live cursors |



4. **Run the development server:**

    ```bash
    pnpm dev
    ```

5. Open [http://localhost:3000](http://localhost:3000) and see the magic ✨

---

## Code checks

Run these before opening a pull request:

```bash
pnpm lint
pnpm typecheck
```

Next.js 16 no longer runs lint during builds. The ESLint CLI uses `eslint.config.mjs`. New React Compiler diagnostics for refs, immutability, effect state updates, and manual memoization report warnings while existing animation and realtime components are migrated. Hook ordering violations remain errors.

Blog frontmatter requires a title, summary, and `publishedAt` date in `YYYY-MM-DD` format. Optional fields are `image`, `author`, and a list of `tags`. Invalid frontmatter raises a content error; unknown blog slugs return a 404.

Files under `public/assets` can be replaced at the same URL and cache for one hour before revalidation. Next.js content-hashed static assets retain immutable caching.

---

## 🎨 Make It Your Own

The hero, contact links and metadata use [`src/data/config.ts`](src/data/config.ts). The Resume button opens the viewer and download for [`public/Farhan_Sheikh_Resume.pdf`](public/Farhan_Sheikh_Resume.pdf).

Portfolio content lives in these files.

| File | What to change |
|---|---|
| `src/data/projects.tsx` | Your projects, screenshots, descriptions, and tech stacks |
| `src/data/constants.ts` | Keyboard and skill content |
| `src/data/training.ts` | Training & Achievements entries and certificate path |
| `public/assets/` | Your images, OG image, and project screenshots |

---

## ⌨️ Customize the 3D keyboard

Keycap settings come from `SKILLS` in [`src/data/constants.ts`](src/data/constants.ts).

- `keyboardColor`: keycap color, such as `"#ff9408"`.
- `keyboardIcon`: copy an SVG URL from [thesvg.org](https://thesvg.org) and paste it here. You can also use a local file under `public/assets/keyboard/logos/`.
- `label` and `shortDescription`: text shown when interacting with a key.
- `shortcut`: optional physical key code, such as `"KeyQ"`. Keep shortcuts unique; defaults follow QWERTY letter order.

Without keyboard overrides, keys use the skill's `color` and `icon`.

Keys follow the order of `SKILLS`. To change the current five columns, pass a second argument to `createKeyboardScene` in [`keyboard-scene.tsx`](src/components/keyboard/keyboard-scene.tsx). Rows adjust automatically to the skill count.

---

## 🔌 Realtime Features (Optional)

The portfolio supports optional realtime features powered by a **separate backend API**:

- 🖱️ **Live cursors** — See other visitors' cursors in realtime
- **Keyboard counts** — Share key press totals across visitors
- **Zombie Survival** with multiplayer and leaderboards on the live site.

Set `NEXT_PUBLIC_WS_URL` to a compatible Socket.IO server to enable these features. Zombie Survival requires the server even for solo play. The 3D keyboard works locally without a server.

The original backend is private. Leave `NEXT_PUBLIC_WS_URL` unset until an authorized server is available.

---

## 🚀 Deployment

The [live portfolio](https://farhansheikh-portfolio.vercel.app/) is hosted on Vercel. Set `NEXT_PUBLIC_SITE_URL` only to override the public origin.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

Based on [Naresh Khatri’s original 3D portfolio](https://github.com/Naresh-Khatri/3d-portfolio). The original license and copyright notice are preserved.
