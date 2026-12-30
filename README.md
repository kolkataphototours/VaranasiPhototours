This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Preview site

`npm run build && scripts/push-preview.sh` sends the finished site to the `hostinger-preview` branch.
A scheduled job on Hostinger runs a copy of `scripts/hostinger-preview.sh` every 2 minutes and puts it on
https://loving-lightpink-vulture-78.hostingersite.com. To stop it, delete the job in hPanel under Advanced, Cron Jobs.

After the owner approves the preview, `scripts/publish-live.sh` sends the same version to www.varanasiphototours.com.
To go back to an earlier version, run it with the id of an older `hostinger-preview` commit.

## Adding photos and text

Every new photo and page should help people find Varanasi photo tours, photography workshops and photography experiences.

- Photos: resize to 2000 px on the long side (2400 px for the home slider). Give the file a descriptive name, such as
  `varanasi-ghats-morning-prayer.jpg`, and add one plain sentence in `data/photos.js` saying what the photo shows.
- Pages: give each one its own title (up to 65 characters with the site name) and description (60 to 165 characters).
- Use the search words where they read naturally. Do not repeat them in every sentence, because Google marks that down.

## YouTube videos

Each video in `data/youtube.js` gets its own page with a written guide, and joins the YouTube page, the sitemap and Google's video data.
Add a new video as the first entry, and the home page shows it too. The player loads with the page there, because Google only lists a video
that it can see without a click.

## Contact form

Both forms send through [Web3Forms](https://web3forms.com). The public access key is `formKey` in `data/site/index.js`, and it decides which
inbox gets the messages. The "I am human" box is a plain tick, as the owner wants no
puzzle. Bots are stopped by a hidden field, a minimum time and a limit on links. Keep hCaptcha turned off in the Web3Forms dashboard,
or every message is refused.

## Google Analytics

`components/Analytics.jsx` adds Google Analytics to every page of the live address, using `analyticsId` in `data/site/index.js`.
The preview site is not counted. The security rules in `public/.htaccess` must allow Google's addresses, or the browser blocks it.
Sent contact forms are counted as `generate_lead`. In the EU, EEA, UK and Switzerland it sets no cookies, because the site doesn't ask for consent.
