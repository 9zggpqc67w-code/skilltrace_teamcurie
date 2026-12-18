# Deploy SkillTrace on Cloudflare Workers

This ZIP contains the original SkillTrace source and a prebuilt Worker and frontend in dist/. Use Node.js 22.13 or later. Open Terminal inside the extracted SkillTrace folder.

1. Sign in and create a D1 database.

   ```sh
   npx wrangler@4.92.0 login
   npx wrangler@4.92.0 d1 create skilltrace
   ```

2. Open dist/server/wrangler.json and replace REPLACE_WITH_D1_DATABASE_ID with the database ID printed above. The binding must stay DB. Change the Worker name if you already use skilltrace-curie in your account.
3. Initialize the new database once, then deploy.

   ```sh
   npx wrangler@4.92.0 d1 execute skilltrace --remote --file drizzle/0000.sql --config dist/server/wrangler.json
   npx wrangler@4.92.0 deploy --config dist/server/wrangler.json
   ```

4. If you want Gemini insights, add your key at Wrangler's private prompt.

   ```sh
   npx wrangler@4.92.0 secret put GEMINI_API_KEY --config dist/server/wrangler.json
   ```

   Public demo visitors can generate insights against your project's quota. Keep billing disabled if you intend to use only the free tier.

5. Open the URL Wrangler prints. Choose Explore the demo, then Load demo journeys. If the secret is configured, try Insights → Generate insights.

The new D1 database starts empty. This archive includes no live records or API key. This demo uses fictional data and role previews. A rebuild regenerates dist/server/wrangler.json, so reapply the Worker name and D1 ID before deploying rebuilt files.
