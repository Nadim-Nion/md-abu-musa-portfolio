# Md Abu Musa | Professional Portfolio

Md Abu Musa leads pharmaceutical field teams in Bangladesh. This single-page portfolio brings together his professional experience, education, training and research interests in leadership, marketing and healthcare services.

## Features

- Browse the profile, career history, education, research, certificates, gallery and contact sections.
- Open the leadership and selling skills certificate or a gallery photograph in an image viewer.
- Switch between light and dark themes and use the site with reduced motion enabled.
- Download a public CV summary and follow the contact links.

## Technologies

| Technology                    | Purpose                                                        |
| ----------------------------- | -------------------------------------------------------------- |
| React 19 and TypeScript       | Section components, typed data and interactive controls        |
| Vite 7 and pnpm 11.25.0       | Local development, dependency management and production builds |
| Tailwind CSS 4 and custom CSS | Responsive layouts and theme styles                            |
| Framer Motion and GSAP        | Transitions and animation                                      |
| Lucide React and Fontsource   | Icons, Manrope and DM Serif Display                            |
| Prettier                      | Consistent source formatting                                   |

## Installation

Use Node.js 24 and pnpm 11.25.0. Clone the repository or extract the project ZIP. Open a terminal in the folder containing `package.json` and `pnpm-lock.yaml`.

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Press Ctrl+C to stop the server.

If your global pnpm version differs, run the pinned version through npx. This leaves your global installation unchanged.

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npx --yes pnpm@11.25.0 dev
```

## Content and project structure

| File or directory                 | What to change                               |
| --------------------------------- | -------------------------------------------- |
| `src/data/profile.ts`             | Roles, gallery photographs and contact links |
| `src/components/`                 | Section text, navigation and interactions    |
| `src/components/Certificates.tsx` | Training and certificate details             |
| `src/components/Preview.tsx`      | Shared certificate and gallery viewer        |
| `src/app.tsx`                     | Section order and preview state              |
| `src/style.css`                   | Typography, themes and responsive layout     |
| `src/assets/`                     | Photographs and public documents             |
| `public/logo.svg`                 | Website logo                                 |

To add a gallery photo, save an optimized WebP file in `src/assets/`, import it in `src/data/profile.ts` and follow the existing gallery entry format. Check the thumbnail and the enlarged image on a phone and a desktop.

**Protect private documents.** The file `src/assets/Md-Abu-Musa-CV.pdf` is a separate public summary. Replace it only with a version approved for publication. Keep private records and unredacted scans outside the project, including its Git history. Review photographs and certificates for sensitive information before committing them.

## Build and deploy

```sh
pnpm build
pnpm preview
```

The build runs TypeScript checks before Vite generates `dist/`. Open the preview URL and check the production build. If using npx, substitute `npx --yes pnpm@11.25.0` for `pnpm` in both commands.

For static hosting, use `pnpm build` as the build command and `dist` as the publish directory. For a manual deployment, upload the freshly built contents of `dist/`. After publishing, verify the CV download, gallery, certificate preview and contact links.

## Contributing

1. Create a focused branch, such as `git switch -c fix/gallery-keyboard-navigation`.
2. Keep section components in `src/components/` and use React arrow functions. Reuse shared profile data and keep shared types separate from presentation code.
3. Format changed files with Prettier. For example, run `pnpm exec prettier --write src/components/Gallery.tsx` after editing the gallery.
4. Run `pnpm build` and `pnpm preview`, then complete the checks below. Keep `node_modules/`, `dist/` and `.env` out of commits.
5. Open a pull request explaining the change and how you tested it. Include mobile and desktop screenshots for visual changes.

### Manual review checklist

- [ ] Check the navigation and page layout at 320, 640, 768, 1024 and 1280 px. For wide screens, check 1536, 1920, 2560 and 3840 px.
- [ ] Verify text contrast, visible focus and button states in both themes.
- [ ] Navigate using the keyboard. Open each image dialog, press Escape and confirm focus returns to the triggering control.
- [ ] Enable reduced motion and confirm all content and controls remain accessible.
- [ ] Verify the public CV, contact links, certificate image and gallery photographs.
