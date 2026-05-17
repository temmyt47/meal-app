# 🥗 NourishAI — Healthy Meal Suggester

AI-powered low calorie meal suggestions across world cuisines including Nigerian, Mediterranean, Asian, Mexican, Indian, and more.

---

## 🚀 Deploy to Netlify (Step-by-Step)

### Step 1 — Get an Anthropic API Key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Click **API Keys** → **Create Key**
4. Copy the key — you'll need it in Step 4

---

### Step 2 — Put the project on GitHub
1. Create a free account at [github.com](https://github.com) if you don't have one
2. Click **New repository**, name it `nourish-ai`, click **Create**
3. Upload all the files from this folder into the repo (drag & drop on GitHub works)

---

### Step 3 — Connect to Netlify
1. Go to [netlify.com](https://netlify.com) and sign up for free
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub** and select your `nourish-ai` repo
4. Build settings will be auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `build`
5. Click **Deploy site** — wait ~2 minutes

---

### Step 4 — Add your API Key (important!)
1. In Netlify, go to **Site Settings** → **Environment variables**
2. Click **Add a variable**
3. Key: `ANTHROPIC_API_KEY`
4. Value: paste your key from Step 1
5. Click **Save**, then go to **Deploys** and click **Trigger deploy**

---

### Step 5 — Share your link 🎉
Netlify gives you a free URL like `https://your-site-name.netlify.app`  
You can also set a custom domain in **Site Settings → Domain management**

---

## 💻 Running Locally

```bash
# Install dependencies
npm install

# Install Netlify CLI
npm install -g netlify-cli

# Create your local env file
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# Run locally (with Netlify Functions support)
netlify dev
```

Then open [http://localhost:8888](http://localhost:8888)

---

## 📁 Project Structure

```
meal-app/
├── netlify/
│   └── functions/
│       └── claude.js          ← Secure API proxy (keeps your key safe)
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── FilterPanel.js     ← Meal filters & dietary tags
│   │   ├── FilterPanel.module.css
│   │   ├── MealCard.js        ← Individual meal suggestion card
│   │   ├── MealCard.module.css
│   │   ├── RecipeModal.js     ← Full recipe popup
│   │   └── RecipeModal.module.css
│   ├── App.js                 ← Main app logic
│   ├── App.module.css
│   ├── index.js
│   └── index.css
├── .env.example
├── .gitignore
├── netlify.toml               ← Netlify build config
└── package.json
```

---

## ✨ Features

- 🇳🇬 Nigerian cuisine support (pepper soup, efo riro, moi moi, suya & more)
- 🌍 6 other world cuisines
- 🎛️ Calorie & cook time sliders
- 🥦 Dietary tag filters (vegan, keto, gluten-free, etc.)
- 📋 Full AI-generated recipes on demand
- ♥ Save favourite meals
- 📱 Fully mobile responsive
- 🔒 API key kept secure via Netlify Functions (never exposed to browser)

---

## 🔒 Security Note

Your Anthropic API key is stored as a **Netlify environment variable** and only used server-side in the `netlify/functions/claude.js` function. It is never sent to the browser. This is the correct and safe way to use API keys in a web app.
