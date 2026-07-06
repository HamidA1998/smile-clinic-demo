# Smile Clinic Demo

This project turns the static Your Smile Clinic concept into a deployable Next.js App Router app with:

- a premium landing page based on the earlier audit and redesign work
- server-side Kie.ai integration routes
- local workflow files for Kie image generation and Remotion reels
- three render-ready Remotion sales videos
- Vercel-ready defaults

## Commands

```bash
npm install
npm run dev
npm run build
npm run video:list
npm run video:render:invisalign
npm run video:render:whitening
npm run video:render:makeover
```

## Environment

Copy `.env.example` to `.env.local` and set:

- `KIE_API_KEY`
- `KIE_BASE_URL` if you are not using the default `https://api.kie.ai`
- `NEXT_PUBLIC_SITE_URL`
- `KIE_CALLBACK_URL` if you want explicit webhook delivery
- `KIE_CALLBACK_TOKEN` if you want webhook verification

## Kie.ai routes

- `GET /api/kie/tasks` returns the local workflow config
- `POST /api/kie/tasks` creates a Kie.ai task
- `GET /api/kie/tasks/:taskId` polls task status
- `POST /api/kie/callback` receives webhook payloads

## Remotion

The Remotion entry file is `remotion/Root.tsx`.

Three compositions are included:

- `InvisalignConsult`
- `WhiteningFastWin`
- `SmileMakeover`

## Vercel notes

- The project is prepared for Vercel with `vercel.json` and `next.config.ts`.
- Use Node `22.x`, which is declared in `package.json`.
