# Get Started Selection Page — Nyaya Saarathi

- **Route:** `/get-started` (`frontend/src/app/(auth)/get-started/page.tsx`)

## 1. Purpose
Provide a modern editorial entry point reached from the public landing page's **Get Started** CTA, allowing visitors to choose between signing into an existing account or creating a new account.

## 2. Layout & Shared Auth Shell
- Uses `src/app/(auth)/layout.tsx` (light Ivory `#F6F5F0` navbar with `Nyaya Saarathi` logo, `Legal Assistance Platform` subtitle, `Back to Home` link, **no footer**, and `lg:h-dvh lg:overflow-hidden` fixed desktop viewport).
- Centered `max-w-5xl mx-auto` container with:
  - Compact introductory header (`GET STARTED` lime pill, H1 `Welcome to Nyaya Saarathi`, subtitle `Choose how you would like to continue.`).
  - Side-by-side `50/50` editorial composition on desktop (`md:grid-cols-2`), stacking vertically on mobile.

## 3. Selection Panels
- **Left — Log In (White Elevated Panel, `bg-white border-ink/15 rounded-xl`):**
  - Icon container (`LogIn` in `bg-cobalt/10 text-cobalt`)
  - Eyebrow: `EXISTING MEMBER`
  - Heading: `Welcome Back`
  - Description: `Continue to your Nyaya Saarathi workspace.`
  - CTA: Prominent Cobalt Blue button (`Log In` + animated `ArrowRight`) → `/get-started/login`
- **Right — Create Account (Primary Ink Contrast Panel, `bg-ink text-ivory rounded-tr-3xl rounded-bl-3xl`):**
  - Icon container (`UserPlus` in `bg-lime text-ink`)
  - Eyebrow: `NEW TO NYAYA SAARATHI`
  - Heading: `Start Your Journey`
  - Description: `Create an account to access legal assistance and professional services.`
  - CTA: Prominent Ivory button (`Create Account` + animated `ArrowRight`, `hover:bg-lime`) → `/get-started/register`

## 4. Brand Palette & Accessibility
- Uses only `#17212B` Primary Ink, `#F6F5F0` Ivory, `#315CFF` Cobalt Blue, `#C8E6A0` Lime Green, and `#FFFFFF` White.
- Semantic HTML, keyboard focus-visible rings, and responsive stacking on mobile without horizontal overflow.
