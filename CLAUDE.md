# Dad Jokes Interview Test

Simple web app that fetches dad jokes from icanhazdadjoke.com API.

## Architecture
- Frontend: Static HTML/CSS/JS
- Backend: Vercel serverless function (`/api/joke`)

## Key Files
- `index.html` - Page with joke display and button
- `style.css` - Minimal styling
- `script.js` - Fetches jokes, updates DOM
- `api/joke.js` - Proxies to dad jokes API (avoids CORS)

## Commands
- `npm start` - Run locally (http://localhost:3000)
- `npm test` - Run Playwright tests
- `vercel --prod` - Deploy
