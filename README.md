# Portfolio Website - AGBONLAHOR MIRACLE ETINOSA

A professional portfolio built with Next.js, TypeScript, and a server-powered contact API.

## Structure

- `package.json` - Project dependencies and development scripts.
- `tsconfig.json` - TypeScript configuration and path alias mapping.
- `next.config.js` - Next.js configuration.
- `app/layout.tsx` - Global layout and metadata.
- `app/page.tsx` - Homepage content with hero, skills, experience, projects, and contact sections.
- `app/globals.css` - Global styling and responsive design.
- `components/ContactForm.tsx` - Fully interactive contact form using client-side state.
- `app/api/contact/route.ts` - API route powering contact submissions.

## Run locally

1. Install dependencies:

```powershell
npm install
```

2. Start the development server:

```powershell
npm run dev
```

3. Open the site at `http://localhost:3000`.

## Contact form behavior

- Submits data to `/api/contact`
- Validates name, email, and message
- Returns a success response with a placeholder server-side route for future email or CRM integration

## Customize

- Update text and sections in `app/page.tsx`.
- Add project case studies or client logos.
- Replace the sample contact API with a real email provider or database integration.
