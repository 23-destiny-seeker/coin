# 💰 Coin Changing System — Dynamic & Crazy Edition

An interactive web application that demonstrates **Greedy** and **Dynamic Programming** approaches to the classic coin change problem. Now enhanced with dynamic animations, randomized themes, and a "Crazy Mode" for maximum visual impact!

---

## 🚀 Features

### Core Functionality
- **Greedy Algorithm**: Fast heuristic approach for canonical denominations (50, 20, 10, 2, 1)
- **Dynamic Programming**: Optimal solution guaranteed for any denomination set
- **Side-by-side comparison** table showing pros/cons of each approach
- **Real-time calculation** with visual feedback

### 🎨 Dynamic Enhancements
- **Crazy Mode Toggle**: Enables floating coin particles and enhanced animations
- **Intensity Slider** (1–10): Control the number of particles and animation strength
- **Randomize Theme**: Instantly change the background gradient to random vibrant colors
- **Animated Coin Display**: Individual coins appear as styled badges in crazy mode
- **Floating Particles**: Coins float up the screen with rotation and fade effects
- **Background Pulse**: Subtle hue-rotation when crazy mode is active
- **Responsive Design**: Works on desktop, tablet, and mobile

---

## 📂 Project Structure

```
coin-changnging-system-main/
├── index.html          # Landing/intro page
├── greedy.html         # Greedy algorithm demo with controls
├── dp.html             # Dynamic programming demo with controls
├── script.js           # Modular JS: calculators + crazy-mode logic
├── style.css           # Styling + animations
└── README.md           # This file
```

---

## 🛠️ How to Run

### Option 1: Direct File Open
1. Double-click `greedy.html` or `dp.html` in Windows Explorer
2. Your default browser will open the page
3. ✅ Works for basic viewing, but some features may be limited

### Option 2: Local HTTP Server (Recommended)
This ensures all assets load correctly and avoids CORS issues.

#### Using Python (Recommended)
```powershell
# Navigate to the project folder
cd 'd:\coin-changnging-system-main_Subhankar\coin-changnging-system-main'

# Start server on port 8000
python -m http.server 8000

# Open in browser:
# http://localhost:8000/index.html
# http://localhost:8000/greedy.html
# http://localhost:8000/dp.html
```

#### Using Node.js (http-server)
```powershell
# Install http-server globally (one-time)
npm install -g http-server

# Navigate to project folder
cd 'd:\coin-changnging-system-main_Subhankar\coin-changnging-system-main'

# Start server
http-server -p 8000

# Open http://localhost:8000 in browser
```

#### Using VS Code Live Server Extension
1. Install the "Live Server" extension in VS Code
2. Right-click any HTML file → "Open with Live Server"
3. Page opens automatically in your default browser

---

## 🎮 Usage Guide

### Greedy Algorithm Demo (`greedy.html`)
1. Enter an amount (e.g., 93)
2. Click **Calculate** to see the greedy solution
3. Result shows: `Coins/Notes: 50 + 20 + 20 + 2 + 1 = 5`

### Dynamic Programming Demo (`dp.html`)
1. Enter an amount (e.g., 93)
2. Click **Calculate (DP)** to see the optimal solution
3. Result shows: `Minimum coins/notes (DP): 5`
4. View the comparison table and DP algorithm code

### 🎉 Crazy Mode Controls
Located below the calculate button on both pages:

- **☑️ Crazy Mode**: Toggle on to enable:
  - Floating coin particles (spawn on each calculation)
  - Animated coin badges (instead of plain text)
  - Background hue-rotation pulse
  
- **🎚️ Intensity Slider** (1–10):
  - Controls the number of particles spawned (1 = subtle, 10 = explosive)
  - Affects particle size and animation density
  
- **🎨 Randomize Theme Button**:
  - Instantly changes the background to a random gradient
  - Choose from 6 pre-defined color schemes
  - Works independently of Crazy Mode

---

## 🧠 Algorithm Comparison

| Approach | Use Case | Pros | Cons |
|----------|----------|------|------|
| **Greedy** | Canonical denominations (e.g., USD, EUR) | Fast, simple, O(n) time | May fail for non-canonical sets |
| **Dynamic Programming** | Any denomination set | Always finds optimal solution | Slower, O(amount × coins) time |

### Example: Why DP Matters
For denominations `[1, 3, 4]` and amount `6`:
- **Greedy**: `4 + 1 + 1 = 3 coins` ❌
- **DP**: `3 + 3 = 2 coins` ✅ (optimal)

---

## 🎨 Customization Ideas

Want to extend the project? Here are some ideas:

### Easy
- Add more color themes to the randomizer
- Change the default denominations in `script.js` (`state.denominations`)
- Adjust animation timing in `style.css` (`@keyframes floatUp`)

### Medium
- Add a denomination input field (user can specify custom coin values)
- Add "presets" dropdown: Disco Mode, Neon Mode, Subtle Mode
- Persist settings in `localStorage` (remember crazy mode state)

### Advanced
- Add sound effects (coin clink on calculate)
- Implement a "race" mode: animate greedy vs DP side-by-side
- Add a step-by-step visualization of the DP table building
- Create a coin sprite image and use it instead of text particles

---

## 🐛 Troubleshooting

### Issue: Controls don't appear
- **Solution**: Make sure you're viewing `greedy.html` or `dp.html` (not `index.html`)

### Issue: Animations lag on mobile
- **Solution**: Lower the intensity slider to 1–3

### Issue: "Randomize Theme" doesn't work
- **Solution**: Ensure `script.js` is loading. Check browser console (F12) for errors

### Issue: Floating coins appear at wrong positions
- **Solution**: Use a local HTTP server instead of `file://` URLs

---

## 📜 License

This project is open-source and available for educational purposes. Feel free to fork, modify, and share!

---

## 👤 Credits

- **Original Author**: Subhankar
- **Enhanced by**: GitHub Copilot (Dynamic & Crazy Edition)
- **Year**: 2025

---

## 🎯 Next Steps

- [ ] Add unit tests for `greedyCoinChange` and `dpCoinChange`
- [ ] Add a "History" panel showing past calculations
- [ ] Implement a visual DP table builder
- [ ] Add accessibility features (ARIA labels, keyboard navigation)
- [ ] Deploy to GitHub Pages or Netlify

---

**Enjoy the coins! 💸✨**
