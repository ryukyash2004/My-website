This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Resume Download

Put resume PDFs in `public/pdfs`. The home page selects the most recently modified PDF in that folder and downloads it as `Abhishek_Resume.pdf`. After adding or replacing a PDF, rebuild and redeploy the site so the download link points to the latest file.

## Contact Form Email

The contact form sends submissions through [Resend](https://resend.com) from the server. To enable email locally:

1. Create a Resend account and an API key.
2. Verify a sending domain in Resend, then choose a sender address on that domain.
3. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (for example, `Portfolio Contact <contact@your-domain.com>`), and `CONTACT_TO_EMAIL` (the inbox that receives messages).
4. Run `npm run dev`. The visitor's email is included as the reply-to address.

In Vercel, add the same three variables under **Project Settings → Environment Variables** for the environments you use, then redeploy. Keep the Resend API key in server environment settings; do not expose it in client-side variables or commit `.env.local`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
