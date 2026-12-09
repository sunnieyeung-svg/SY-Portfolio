# Publish the portfolio at sunnieyeung.com

The existing [portfolio website](https://sy-portfolio-lovat.vercel.app) runs on Vercel. The [GitHub repository](https://github.com/sunnieyeung-svg/SY-Portfolio) reports successful deployments to the [sy-portfolio project](https://vercel.com/sunnieyeung-svg/sy-portfolio). Use this project for future updates.

## Preview a change

1. From the repository root, use Node.js 22 or later and run `npm ci`, `npm run lint`, and `npm run build`. Run `npm run start` to view the production build at `http://localhost:3000`.
2. Commit the changes and push a feature branch to GitHub. Open a pull request into `main`. Open Vercel’s preview link on the pull request once the deployment succeeds.
3. Check the Home, Work, and About pages on desktop and mobile. Open the Lush card, refresh its case study directly, then ask Bunbun how to find it and follow the link.
4. Merge the reviewed changes to `main`. In the Vercel project's **Deployments** tab, confirm the production deployment shows the merged commit. Check the portfolio on its existing Vercel address.

The project uses Vercel's Next.js preset, the repository root, and `npm run build`. Its server runs Bunbun's `/api/chat` endpoint. Bunbun's built-in portfolio guidance works without credentials. To enable AI-generated answers, add `AI_GATEWAY_API_KEY` to the project's **Settings → Environment Variables** for Production, then redeploy. Add a separate preview variable if you also want to test AI responses on preview deployments. Keep real keys in local or hosting environment settings.

## Connect the domain

1. **Reactivate the registration.** On December 9, 2026, the .com registry listed Namecheap as the registrar and showed Namecheap's contact-verification nameservers. If this is your domain, sign in to Namecheap, open **Domain List**, check the registrant email, and complete Namecheap's verification email. If needed, request a new email using Namecheap's verification instructions. Confirm the domain is active. [Registry record](https://rdap.verisign.com/com/v1/domain/sunnieyeung.com) · [Namecheap's verification instructions](https://www.namecheap.com/support/knowledgebase/article.aspx/10698/46/what-to-do-if-my-domain-was-suspended-due-to-whois-verification-process/)
2. Open **Settings → Domains** in the existing Vercel project. Add `sunnieyeung.com` to Production. Add `www.sunnieyeung.com` and configure it to redirect to `sunnieyeung.com`.
3. After Namecheap restores the domain's nameservers, open the DNS provider those nameservers belong to. If the domain uses Namecheap BasicDNS, use **Domain List → Manage → Advanced DNS**. Enter the exact records Vercel shows for the apex (`@`) and `www`, plus a verification TXT record if requested. Replace any conflicting website records for those hosts and preserve existing email records. [Vercel's custom domain guide](https://vercel.com/docs/domains/set-up-custom-domain)
4. Wait for Vercel to show valid configuration and issue HTTPS certificates. Open `https://sunnieyeung.com` and refresh a direct case-study link. Verify that `https://www.sunnieyeung.com` redirects to the same site.
