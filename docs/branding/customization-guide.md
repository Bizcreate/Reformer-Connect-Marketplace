# Pilates Connect Customization Guide

This guide outlines the highest-impact updates to transform the original Instructor Connect Marketplace into the Pilates-focused "Pilates Connect" experience. Use these recommendations as a checklist while you iterate on the codebase.

## 1. Global Rebrand Checklist
- **Rename assets:** Update package.json `name`, `homepage`, and environment variables to use `pilates-connect`.
- **Visual identity:**
  - Primary color palette: soft whites, sand neutrals (#F6F1EB), accent teal (#3AA7A3), and warm charcoal (#2E2E2E).
  - Typography: pair a clean sans-serif (e.g., Inter) with a refined serif accent (e.g., Playfair Display) for hero headings.
  - Logo guidance: combine a reformer silhouette with rounded typography; ensure scalable SVG assets.
- **Copy tone:** Friendly, expert, and wellness-forward. Replace "pilates"-centric terms with Pilates modalities (reformer, Cadillac, chair, mat, prenatal, therapeutic).

## 2. Landing Page Experience
- **Hero section:**
  - Headline example: "Find Elite Pilates Professionals, On Demand."
  - Subcopy: Emphasize curated instructors, availability transparency, and seamless studio onboarding.
  - Call to action buttons: `Browse Instructors` and `Post a Session Request`.
- **Value props:** Highlight three pillars—Verified Talent, Flexible Scheduling, Seamless Payouts—with supporting icons.
- **Testimonial carousel:** Showcase quotes from studios and independent instructors to build trust.
- **SEO essentials:** Update `<title>`, `<meta name="description">`, and OpenGraph tags with Pilates-specific keywords.

## 3. Instructor Onboarding Flow
- **Profile wizard steps:**
  1. Basic details (locations served, virtual availability).
  2. Certifications (Balanced Body, STOTT, Power Pilates, pilates level, etc.) and insurance verification upload.
  3. Modality expertise with equipment checkboxes and hourly rates.
  4. Availability sync (Google Calendar / Cal.com) and travel radius settings.
- **Document upload:** Validate PDF/PNG certificates with secure storage (Supabase Storage or S3).
- **Compliance:** Surface independent contractor agreements and liability waiver acceptance during signup.

## 4. Studio & Client Dashboard
- **Session posting:** Allow studios to create requests specifying modality, equipment on-site, class capacity, and rate range.
- **Shortlist management:** Enable bookmarking instructors, adding private notes, and sharing lists with studio managers.
- **Communication tools:** Real-time messaging (e.g., Supabase Realtime) and automated reminders 24 hours before sessions.

## 5. Booking & Payments
- **Stripe Connect setup:**
  - Enable Express accounts for instructors.
  - Automate payouts minus platform fee once a session is marked complete.
  - Handle refunds and cancellation policies (e.g., 24-hour window).
- **Calendar integration:** Use webhooks to reconcile confirmed bookings and block time slots across instructors' calendars.

## 6. Content & Community Layer
- **Resource hub:** Publish articles on equipment maintenance, continuing education, and client programming tips.
- **Event promotion:** Calendar for workshops, retreats, and virtual masterclasses.
- **Newsletter signup:** Integrate with ConvertKit or Mailchimp to nurture instructors and studios.

## 7. Launch Checklist
- QA critical flows: onboarding, listing creation, booking, payment, and messaging.
- Prepare analytics (PostHog or Segment) for funnel tracking.
- Draft support documentation and an FAQ page.

Keep this guide alongside the implementation roadmap in the README so everyone can align on the Pilates-first experience while shipping product updates.