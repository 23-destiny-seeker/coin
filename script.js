/* Improved script: modular, supports 'crazy' visuals and intensity control.
   Features:
   - Crazy mode toggle (floating coin particles, color cycling)
   - Intensity slider to adjust animation intensity
   - Randomize theme button
   - Greedy & DP calculators unchanged mathematically, but show animated coin spans when crazy mode is on
*/

(function(){
  // state
  const state = {
    crazy: false,
    intensity: 5,
    denominations: [50,20,10,2,1]
  };

  // helpers
  function el(id){ return document.getElementById(id); }

  function joinCoinsToSpans(coins){
    return coins.map(c => `<span class="coin">${c}</span>`).join(' ');
  }

  function showResult(elem, text, coins){
    if(!elem) return;
    if(state.crazy && coins && coins.length){
      elem.innerHTML = '<div class="coin-row">' + joinCoinsToSpans(coins) + '</div>' + `<div class="result-text">${text}</div>`;
      // spawn extra floating particles depending on intensity
      spawnFloatingCoins(Math.min(40, state.intensity * 6));
      elem.classList.add('crazy-result');
      setTimeout(() => elem.classList.remove('crazy-result'), 1400);
    } else {
      elem.textContent = text;
      elem.classList.add('highlight-card');
      setTimeout(() => elem.classList.remove('highlight-card'), 700);
    }
  }

  // calculators (same logic) but return coin lists
  function greedyCoinChange(amount){
    const res = [];
    for(let coin of state.denominations){
      while(amount >= coin){ amount -= coin; res.push(coin); }
    }
    return res;
  }

  function dpCoinChange(amount){
    const den = state.denominations.slice();
    let dp = Array(amount + 1).fill(Infinity);
    let choice = Array(amount + 1).fill(-1);
    dp[0] = 0;
    for(let i=1;i<=amount;i++){
      for(let j=0;j<den.length;j++){
        let coin = den[j];
        if(i-coin >= 0 && dp[i-coin] + 1 < dp[i]){
          dp[i] = dp[i-coin] + 1;
          choice[i] = coin;
        }
      }
    }
    if(dp[amount] === Infinity) return null;
    const res = [];
    let cur = amount;
    while(cur > 0 && choice[cur] !== -1){
      res.push(choice[cur]);
      cur -= choice[cur];
    }
    return res;
  }

  // DOM actions
  function calculateGreedy(){
    const amount = parseInt((el('amount') || {}).value || 0);
    const coins = greedyCoinChange(amount);
    const resElem = el('result');
    showResult(resElem, 'Coins/Notes: ' + coins.join(' + ') + ' = ' + coins.length, coins);
  }

  function calculateDP(){
    const amount = parseInt((el('dpamount') || {}).value || 0);
    const coins = dpCoinChange(amount);
    const resElem = el('dpresult');
    if(coins){
      showResult(resElem, 'Minimum coins/notes (DP): ' + coins.length, coins);
    } else {
      showResult(resElem, 'No solution', []);
    }
  }

  // crazy visuals
  function spawnFloatingCoins(count){
    const container = document.body;
    for(let i=0;i<count;i++){
      const node = document.createElement('div');
      node.className = 'float-coin';
      node.textContent = state.denominations[Math.floor(Math.random()*state.denominations.length)];
      const size = 12 + Math.random()*28*(state.intensity/5);
      node.style.left = (10 + Math.random()*80) + '%';
      node.style.fontSize = size + 'px';
      node.style.opacity = (0.6 + Math.random()*0.6).toFixed(2);
      container.appendChild(node);
      // remove after animation
      setTimeout(()=> node.remove(), 2200 + Math.random()*1200);
    }
  }

  function randomizeTheme(){
    // random background gradient
    const colors = [
      ['#ff7eb3','#ff65a3'], ['#a18cd1','#fbc2eb'], ['#48c6ef','#6f86d6'],
      ['#f7797d','#FBD786'], ['#30e8bf','#ff99cc'], ['#23267b','#ffd700']
    ];
    const pick = colors[Math.floor(Math.random()*colors.length)];
    document.body.style.background = `linear-gradient(120deg, ${pick[0]} 20%, ${pick[1]} 100%)`;
  }

  // controls wiring
  function wireControls(rootPrefix){
    const crazyToggle = el('crazyToggle');
    const intensityRange = el('intensityRange');
    const randomizeBtn = el('randomizeBtn');
    if(crazyToggle){
      crazyToggle.addEventListener('change', (e)=>{ state.crazy = e.target.checked; document.body.classList.toggle('crazy', state.crazy); });
    }
    if(intensityRange){
      intensityRange.addEventListener('input', (e)=>{ state.intensity = parseInt(e.target.value); });
    }
    if(randomizeBtn){ randomizeBtn.addEventListener('click', randomizeTheme); }
  }

  // expose functions for inline onclick handlers (pages use them)
  window.calculateGreedy = calculateGreedy;
  window.calculateDP = calculateDP;

  // init on DOM ready
  document.addEventListener('DOMContentLoaded', ()=>{
    // wire up controls if present
    wireControls();
    // default theme
    randomizeTheme();
    // small startup sparkle if crazy pre-enabled
    if(state.crazy) spawnFloatingCoins(10);
  });

})();
