# La Cuevita Furniture — Chat Backend Setup Guide

## What you need
- A free account at render.com
- A free account at github.com
- Your Anthropic API key from console.anthropic.com

---

## Step 1 — Get your Anthropic API key

1. Go to https://console.anthropic.com
2. Sign up or log in
3. Click "API Keys" → "Create Key"
4. Copy the key (starts with sk-ant-...)
5. Keep it safe — you'll need it in Step 4

---

## Step 2 — Put the backend on GitHub

1. Go to github.com → New repository
2. Name it: lacuevita-chat-backend
3. Upload these files from the lacuevita-backend folder:
   - server.js
   - package.json
   - .env.example
4. Click "Commit changes"

---

## Step 3 — Deploy to Render (free)

1. Go to https://render.com → Sign up free
2. Click "New" → "Web Service"
3. Connect your GitHub account
4. Select the lacuevita-chat-backend repo
5. Settings:
   - Name: lacuevita-chat
   - Runtime: Node
   - Build Command: npm install
   - Start Command: node server.js
6. Click "Create Web Service"
7. Wait ~2 minutes for deployment

---

## Step 4 — Add your API key to Render

1. In your Render service → "Environment"
2. Click "Add Environment Variable"
3. Key:   ANTHROPIC_API_KEY
   Value: sk-ant-your-key-here
4. Click "Save Changes"
5. Render will restart automatically

---

## Step 5 — Update the widget with your Render URL

1. Open lacuevita-chat-embed.js
2. Find line:  var BACKEND_URL = 'https://your-app.onrender.com';
3. Replace with your actual Render URL, e.g.:
              var BACKEND_URL = 'https://lacuevita-chat.onrender.com';
4. Save the file

---

## Step 6 — Add the widget to your website

Paste this ONE line before </body> on every page:

  <script src="lacuevita-chat-embed.js"></script>

### Platform-specific:

WordPress:
  Appearance → Theme Editor → footer.php → paste before </body>

Shopify:
  Online Store → Themes → Edit Code → theme.liquid → paste before </body>

Wix:
  Settings → Custom Code → Add code → Body (end of tag)

Squarespace:
  Settings → Advanced → Code Injection → Footer

---

## Estimated costs

| Service       | Cost             |
|---------------|------------------|
| Render        | Free (750 hrs/mo)|
| Claude Haiku  | ~$0.001 per chat |
| Anthropic     | Pay as you go    |

A typical month with 1,000 customer chats = ~$1–3 in API costs.

---

## Test it

After deploying, open your browser and visit:
  https://your-app.onrender.com/health

You should see: {"status":"ok"}

If yes — your backend is live and ready!
