# Publication handoff

This is a Next.js app with a server-side `/api/chat` route. Deploy it to a host that runs Next.js server functions. A static-only GitHub Pages build cannot run the chatbot.

## Build settings

- Repository: `sunnieyeung-svg/SY-Portfolio`
- Project root: repository root
- Install: `npm ci`
- Build: `npm run build`
- Start (for a Node server): `npm run start`
- Server environment variable: `AI_GATEWAY_API_KEY` with a valid AI Gateway key

The local `.env.local` is ignored by Git and must not be uploaded. Add the key in the hosting provider's encrypted environment settings for production, then redeploy. The chatbot returns a clear unavailable state if that variable is absent.

The repository has a GitHub remote but no checked-in hosting configuration or linked hosting project. Confirm the intended hosting service and project before publishing.

The four project cards currently open an email draft asking Sunnie about the chosen project, since no published case-study URLs are in the design or repository. Replace those destinations when the case studies are ready.
