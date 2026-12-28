# Get Started Selection Page — Nyaya Saarathi

- **Route:** `/get-started` (`frontend/src/app/(auth)/get-started/page.tsx`)

## 1. Purpose
Provide a single, focused authentication entry point reached from the public landing page's **Get Started** CTA, allowing users to choose between **Log In** (existing users) and **New User** (registration role selection).

## 2. Layout & Shared Auth Shell
- Uses `src/app/(auth)/layout.tsx` (light Ivory `#F6F5F0` navbar with `Nyaya Saarathi` logo, `Legal Assistance Platform` subtitle, `Back to Home` link, and **no footer**).
- Centered single-column container (`max-w-xl mx-auto`) with two **vertically stacked** selection cards (not side-by-side).

## 3. Content & Options
- **Header:**
  - Heading: `Welcome to Nyaya Saarathi`
  - Subtitle: `Choose how you would like to continue.`
- **Option 1 — Log In:**
  - Title: `Already have an account?`
  - Label: `Log In`
  - Description: `Continue to your existing Nyaya Saarathi account.`
  - CTA: `Log In →` → `/get-started/login` (`bg-cobalt text-ivory hover:bg-ink rounded-sm`)
- **Option 2 — New User:**
  - Title: `New to Nyaya Saarathi?`
  - Label: `Create an Account`
  - Description: `Register as an individual seeking legal assistance or as an advocate.`
  - CTA: `Create Account →` → `/get-started/register` (`border border-ink/25 bg-ivory text-ink hover:border-cobalt rounded-sm`)

## 4. Visual Identity & Responsiveness
- Palette: `#17212B` Primary Ink, `#F6F5F0` Ivory, `#315CFF` Cobalt Blue, `#C8E6A0` Lime Green accent, `#FFFFFF` White card surfaces.
- Restraint: No photographs, no unnecessary animations, clean `rounded-sm` Registration styling.
- Responsive across desktop, tablet, and mobile without horizontal overflow.
