/** Dialogue Forge — 6 conversation screens, Check → green/red → Next → reward. */
(function (global) {
  const SLOT_ORDER = ['line', 'tag'];
  const original=global.SLICE_MISSIONS['dialogue-first-contact-quips'];
  original.title='First Contact';original.opener='Speech marks and dialogue tags';
  const packs=[["Garden Patrol",1,"Speech marks and full stops",[["Missing rake","Where is my rake?","I borrowed it for the antenna.","Bring it back immediately!"],["Duck pond","Keep away from the ducks!","I am only counting them.","How many have you counted?"],["Letterbox","Who sent this parcel?","The label says Doompickle.","Open it carefully!"],["The lawn","Stop digging up my roses!","I thought they were radio towers.","Do radio towers have petals?"],["Greenhouse","Did you water the tomatoes with rocket fuel?","That may explain the smoke.","Turn off the pump!"],["Back gate","Close the gate before the ducks escape!","The latch is broken.","Where is the spanner?"]]],["Alien Interviews",2,"Questions, exclamations and dialogue tags",[["First interview","Where did you come from?","I travelled from the moon.","You landed in my compost heap!"],["The disguise","Why are you wearing my hat?","It helps me blend in.","Your antenna is sticking out."],["Strange language","Do you speak Martian?","I speak fluent cupcake.","That is not a language."],["The souvenir","May I take a souvenir?","Leave my garden gnome alone!","I will take a photograph instead."],["Space map","Which planet is that?","That is my home planet.","Mark it on the map."],["Farewell","Will you visit us one day?","Only if you have a decent oven.","Safe travels!"]]],["Emergency Channel",2,"Punctuation in urgent exchanges",[["The alarm","Which sector is under attack?","The northern fence has fallen.","Sound the alarm!"],["Overheating","Is the engine overheating?","The temperature gauge is flashing.","Switch off the power!"],["Airlock","Can you reach the emergency lever?","The door is stuck.","Stand back!"],["Rescue","Where is the missing cadet?","I can hear a radio signal.","Follow that sound!"],["Storm","Are the windows secure?","The wind has loosened the latch.","Hold on tightly!"],["Landing","Can we land on that field?","The ground looks clear.","Lower the landing gear!"]]],["Secret Signals",3,"Speech punctuation and reporting clauses",[["Codebook","What does this symbol mean?","It marks the hidden entrance.","Keep the codebook safe."],["Invisible scout","Can anyone see the scout?","I can see its footprints.","Watch the doorway!"],["Locked room","Who has the spare key?","I left it on the bench.","Check under the radio."],["Disappearing map","Did the map just vanish?","The screen has turned blank.","Try the backup switch."],["Strange recording","Is that Granny's voice?","It sounds like a recording.","Play it again."],["Secret password","What is the password?","The clue is on the cupcake.","Do not eat the clue!"]]],["Final Negotiations",3,"Dialogue in a sustained exchange",[["Palace gate","Who guards the palace?","Commander Doompickle is inside.","Tell him Granny has arrived!"],["The treaty","Will you stop invading the garden?","I need somewhere to park.","Use the empty paddock."],["Cupcake bargain","How many cupcakes do you want?","Six would be sufficient.","You can have three."],["Peace talks","Will your fleet leave Earth?","We will return to the moon.","Then we have a deal."],["The apology","Who broke the greenhouse?","My robot misread the instructions.","Please repair the glass."],["Return home","Are we ready to go home?","The engines are charged.","Next stop, Granny's garden!"]]]];
  function makeTurn(speaker,text){
    const punctuation=text.slice(-1), stem=text.slice(0,-1);
    const correctLine='"'+stem+(punctuation==='.'?',':punctuation)+'"';
    const wrongLine='"'+stem+'"'+(punctuation==='.'?',':punctuation);
    const noQuotes=stem+(punctuation==='.'?',':punctuation);
    const who=speaker==='Granny'?'Granny':speaker==='Alien'?'the alien':'the cadet';
    const verb=punctuation==='?'?'asked':punctuation==='!'?'called':'said';
    const tag=who+' '+verb;
    return {speaker,line:{correct:0,options:[{text:correctLine},{text:wrongLine,why:'Keep punctuation inside the speech marks.'},{text:noQuotes,why:'Add speech marks.'}]},tag:{correct:0,options:[{text:tag+'.'},{text:tag,why:'Finish the tag with a full stop.'},{text:tag+',',why:'A completed tag needs a full stop.'}]}};
  }
  const missions=[original,...packs.map((p,i)=>({id:'dialogue-mission-'+(i+2),strand:'dialogue',strandName:'Dialogue Forge',title:p[0],level:p[1],opener:p[2],reward:'dialogue',screens:p[3].map((s,j)=>({id:'s'+(j+1),title:s[0],turns:s.slice(1).map((line,k)=>makeTurn(['Granny','Alien','Cadet'][k],line))}))}))];
  missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);


  function screensOf(mission) {
    return (mission && mission.screens) || [];
  }

  // Shuffle once per mission, never during a repaint or answer check.
  function shuffledScreens(mission) {
    function shuffle(items) {
      const result = items.slice();
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }
    const source = screensOf(mission);
    const turns = source.reduce((n, screen) => n + (screen.turns || []).length, 0);
    // Balance the three correct positions across the mission, independently for lines and tags.
    const positions = {};
    for (const k of SLOT_ORDER) {
      positions[k] = shuffle(Array.from({ length: turns }, (_, i) => i % 3));
    }
    return source.map(screen => ({
      ...screen,
      turns: (screen.turns || []).map(turn => {
        const result = { ...turn };
        for (const k of SLOT_ORDER) {
          const slot = turn[k];
          const correctOption = slot.options[slot.correct];
          const options = shuffle(slot.options.filter((_, i) => i !== slot.correct));
          const correct = slot.options.length === 3 ? positions[k].pop() : Math.floor(Math.random() * slot.options.length);
          options.splice(correct, 0, correctOption);
          result[k] = { ...slot, options, correct };
        }
        return result;
      })
    }));
  }

  function blankPicks(mission) {
    return screensOf(mission).map(screen =>
      (screen.turns || []).map(() => ({ line: null, tag: null }))
    );
  }

  function budgetCfg() {
    return global.DIALOGUE_BUDGET || {
      start: 0, perClear: 14, cleanBonus: 4, wrongPenalty: 6, floor: 40, cap: 92, paragon: 100
    };
  }

  function calcBudget(session) {
    if (global.sliceBudgetFromSession) return global.sliceBudgetFromSession(session);
    const cfg = budgetCfg();
    if (session && session.paragon && session.done) return cfg.paragon;
    const bank = Math.max(0, (session && session.bank) | 0);
    if (((session && session.cleared) | 0) <= 0) return bank;
    return Math.max(cfg.floor, Math.min(cfg.cap, bank));
  }

  function awardClear(session) {
    const cfg = budgetCfg();
    let gain = cfg.perClear;
    if (!session.screenHadWrong) gain += cfg.cleanBonus;
    session.bank = Math.max(0, (session.bank | 0) + gain);
    session.cleared = (session.cleared | 0) + 1;
    session._lastGain = gain;
    return gain;
  }

  function applyWrongPenalty(session) {
    const cfg = budgetCfg();
    const before = session.bank | 0;
    session.bank = Math.max(0, before - (cfg.wrongPenalty | 0));
    session._lastGain = session.bank - before; // negative
  }

  function assembledTurn(turn, picks) {
    if (!turn || !picks) return null;
    const ln = picks.line != null ? turn.line.options[picks.line] : null;
    const tg = picks.tag != null ? turn.tag.options[picks.tag] : null;
    if (!ln && !tg) return null;
    if (ln && tg) return `${ln.text} ${tg.text}`;
    if (ln) return `${ln.text} …`;
    return `… ${tg.text}`;
  }

  function renderForge(root, opts) {
    const mission = opts.mission;
    const session = opts.session;
    const onComplete = opts.onComplete;
    const onBack = opts.onBack;
    if (!root || !mission) return;
    const screens = session.screens || screensOf(mission);

    root.innerHTML = '';
    const wrap = el('div', { class: 'slice-screen forge-dialogue' });

    // Top strip: kicker left · counters right (same row = less height)
    const header = el('div',{style:{position:'sticky',top:'0',zIndex:'5',background:'#211426',padding:'8px 0',borderBottom:'1px solid rgba(126,203,255,.18)'}});
    const topStrip = el('div', { class: 'forge-top',style:{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'8px'} });
    topStrip.appendChild(el('div', { class: 'slice-kicker' }, 'Dialogue Forge · '+mission.title));
    const bankBar = el('div', { class: 'forge-hud', role: 'status', 'aria-live': 'polite',style:{position:'static',width:'auto',maxWidth:'100%'} });
    topStrip.appendChild(bankBar);
    header.appendChild(topStrip);

    const headCopy = el('div', { class: 'forge-head-copy' });
    const screenTitle=el('h2',{class:'slice-title',style:{paddingRight:'0',minHeight:'0',fontSize:'24px'}});
    headCopy.appendChild(screenTitle);
    const status = el('div', { class: 'slice-status' });
    headCopy.appendChild(status);
    header.appendChild(headCopy);wrap.appendChild(header);

    const tipBox = el('div', { class: 'slice-tip', hidden: true });
    wrap.appendChild(tipBox);

    const list = el('div', { class: 'forge-turns' });
    wrap.appendChild(list);

    const live = el('div', { class: 'forge-live' });
    live.appendChild(el('div', { class: 'forge-live-label' }, 'Your conversation'));
    const liveBody = el('div', { class: 'forge-live-body' });
    live.appendChild(liveBody);
    const actions = el('div', { class: 'forge-live-actions' });
    const checkBtn = el('button', {
      type: 'button',
      class: 'btn primary lg',
      onclick: () => runCheck()
    }, 'Check');
    const nextBtn = el('button', {
      type: 'button',
      class: 'btn warn lg forge-btn-hidden',
      onclick: () => goNext()
    }, 'Next →');
    actions.appendChild(checkBtn);
    actions.appendChild(nextBtn);
    live.appendChild(actions);
    wrap.appendChild(live);

    const foot = el('div', { class: 'forge-footer' });
    if (onBack) {
      foot.appendChild(el('button', { type: 'button', class: 'btn', onclick: onBack }, '← Back'));
    }
    if (opts.onHome) foot.appendChild(el('button', { type: 'button', class: 'btn', style: { marginLeft: '8px' }, onclick: opts.onHome }, '⌂ Home'));
    wrap.appendChild(foot);

    let clearTimer = null;
    let celebrating = false;

    function screenIdx() {
      return session.screenIndex | 0;
    }

    function currentScreen() {
      return screens[screenIdx()];
    }

    function currentPicks() {
      return session.picks[screenIdx()] || [];
    }

    function refreshBank(flashGain) {
      const n = screens.length;
      const cleared = session.cleared | 0;
      const coins = cleared===n ? (!session.firstTryFail?budgetCfg().paragon:Math.max(budgetCfg().floor,Math.min(budgetCfg().cap,session.bank))) : session.bank;
      const stillParagon = !session.firstTryFail && (session.wrongChecks | 0) === 0;

      bankBar.innerHTML = '';
      bankBar.classList.remove('flash-up', 'flash-down');

      const v = (typeof ASSET_VERSION !== 'undefined' ? ASSET_VERSION : '9');
      const ico = (file, alt) => el('div', { class: 'forge-hud-ico' },
        el('img', { src: `ui/hud/${file}.png?v=${v}`, alt: alt, draggable: false })
      );

      // Coins counter
      const coinCard = el('div', { class: 'forge-hud-card is-coins' });
      coinCard.appendChild(ico('coins', 'Coins'));
      const coinBody = el('div', { class: 'forge-hud-body' });
      coinBody.appendChild(el('div', { class: 'forge-hud-label' }, 'Coins'));
      const coinRow = el('div', { class: 'forge-hud-row' });
      coinRow.appendChild(el('span', { class: 'forge-hud-num' }, String(coins)));
      if (flashGain != null && flashGain !== 0) {
        coinRow.appendChild(el('span', {
          class: 'forge-hud-delta' + (flashGain > 0 ? ' is-up' : ' is-down')
        }, flashGain > 0 ? `+${flashGain}` : String(flashGain)));
      }
      coinBody.appendChild(coinRow);
      coinCard.appendChild(coinBody);
      bankBar.appendChild(coinCard);

      // Conversations progress
      const chatCard = el('div', { class: 'forge-hud-card is-chats' });
      chatCard.appendChild(ico('chats', 'Chats'));
      const chatBody = el('div', { class: 'forge-hud-body' });
      chatBody.appendChild(el('div', { class: 'forge-hud-label' }, 'Sets'));
      chatBody.appendChild(el('div', { class: 'forge-hud-row' },
        el('span', { class: 'forge-hud-num' }, `${cleared}`),
        el('span', { class: 'forge-hud-of' }, `/ ${n}`)
      ));
      const dots = el('div', { class: 'forge-hud-dots', 'aria-hidden': 'true' });
      for (let i = 0; i < n; i++) {
        dots.appendChild(el('i', {
          class: 'forge-hud-dot' + (i < cleared ? ' is-on' : '') + (i === screenIdx() && !session.screenPassed ? ' is-now' : '')
        }));
      }
      chatBody.appendChild(dots);
      chatCard.appendChild(chatBody);
      bankBar.appendChild(chatCard);

      // Paragon counter
      const paraCard = el('div', {
        class: 'forge-hud-card is-para' + (stillParagon ? ' is-live' : ' is-broken')
      });
      paraCard.appendChild(ico('paragon', 'Paragon'));
      const paraBody = el('div', { class: 'forge-hud-body' });
      paraBody.appendChild(el('div', { class: 'forge-hud-label' }, 'Paragon'));
      paraBody.appendChild(el('div', { class: 'forge-hud-row' },
        el('span', { class: 'forge-hud-num forge-hud-para-state' }, stillParagon ? 'ON' : 'OFF')
      ));
      paraCard.appendChild(paraBody);
      bankBar.appendChild(paraCard);

      if (flashGain != null && flashGain !== 0) {
        void bankBar.offsetWidth;
        bankBar.classList.add(flashGain > 0 ? 'flash-up' : 'flash-down');
        setTimeout(() => bankBar.classList.remove('flash-up', 'flash-down'), 900);
      }
    }

    function refreshStatus() {
      const n = screens.length;
      const i = screenIdx() + 1;
      screenTitle.textContent=currentScreen().title.replace(/^Conversation \d+\s*—\s*/,'');
      status.textContent = 'Set '+i+' of '+n;
    }

    function showTip(text) {
      if (!text) { tipBox.hidden = true; tipBox.textContent = ''; return; }
      tipBox.hidden = false;
      tipBox.textContent = text;
    }

    function pickOption(turnIdx, slotKey, oi) {
      if (session.done || session.screenPassed) return;
      const picks = currentPicks()[turnIdx];
      if(picks._reveal && picks._reveal[slotKey] && picks[slotKey]===currentScreen().turns[turnIdx][slotKey].correct)return;
      picks[slotKey] = oi;
      // Changing an answer clears reveal for that slot until next Check
      if (picks._reveal) {
        delete picks._reveal[slotKey];
        if (!Object.keys(picks._reveal).length) delete picks._reveal;
      }
      if (picks._wrong) {
        delete picks._wrong[slotKey];
        if (!Object.keys(picks._wrong).length) delete picks._wrong;
      }
      showTip('');
      paint();
    }

    function renderTurn(turnIdx) {
      const turn = currentScreen().turns[turnIdx];
      const picks = currentPicks()[turnIdx];
      const revealed = !!picks._reveal;
      const section = el('div', {
        class: 'forge-turn' + (picks._wrong ? ' has-wrong' : '')
      });
      section.appendChild(el('div', { class: 'forge-turn-speaker' }, `${turn.speaker}:`));

      for (const slotKey of SLOT_ORDER) {
        const slot = turn[slotKey];
        const row = el('div', { class: 'forge-slot' });
        const optsRow = el('div', { class: 'forge-opts' });
        const showReveal = revealed && picks._reveal && picks._reveal[slotKey];
        slot.options.forEach((opt, oi) => {
          const selected = picks[slotKey] === oi;
          const isCorrect = oi === slot.correct;
          const wrongFlash = picks._wrong && picks._wrong[slotKey] === oi;
          let cls = 'forge-opt';
          if (selected) cls += ' selected';
          if (showReveal && isCorrect && selected) cls += ' correct';
          if (wrongFlash) cls += ' wrong';
          const btn = el('button', {
            type: 'button',
            class: cls,
            disabled: !!session.screenPassed || !!(showReveal && picks[slotKey]===slot.correct),
            onclick: () => pickOption(turnIdx, slotKey, oi)
          }, opt.text);
          optsRow.appendChild(btn);
        });
        row.appendChild(optsRow);
        section.appendChild(row);
      }
      return section;
    }

    function paintLive() {
      liveBody.innerHTML = '';
      let anyLine = false;
      // Current conversation only — only rows with text
      screens.forEach((screen, si) => {
        if (si !== screenIdx()) return;
        const picksArr = session.picks[si] || [];
        (screen.turns || []).forEach((turn, ti) => {
          const picks = picksArr[ti] || { line: null, tag: null };
          const line = assembledTurn(turn, picks);
          if (!line) return;
          anyLine = true;
          const locked = si < screenIdx() || (si === screenIdx() && session.screenPassed);
          const row = el('div', {
            class: 'forge-live-line'
              + (picks._wrong ? ' is-wrong' : '')
              + (picks.line != null && picks.tag != null && !picks._wrong ? ' is-filled' : '')
              + (locked ? ' is-locked' : '')
          });
          row.appendChild(el('span', { class: 'forge-live-who' }, turn.speaker));
          row.appendChild(el('span', { class: 'forge-live-text' }, line));
          liveBody.appendChild(row);
        });
      });
      if (!anyLine) {
        liveBody.appendChild(el('div', { class: 'forge-live-empty' },
          'Choose each speaker’s line and tag — the chat builds here.'));
      }

      const last = screenIdx() >= screens.length - 1;
      if (session.screenPassed) {
        checkBtn.classList.add('forge-btn-hidden');
        // Next stays hidden until celebration finishes (unless already revealed)
        if (!celebrating && session._nextReady) {
          nextBtn.classList.remove('forge-btn-hidden');
          nextBtn.classList.add('forge-btn-pulse');
        } else if (celebrating) {
          nextBtn.classList.add('forge-btn-hidden');
          nextBtn.classList.remove('forge-btn-pulse');
        }
        nextBtn.textContent = last ? 'Claim reward →' : 'Next set →';
      } else {
        checkBtn.classList.remove('forge-btn-hidden');
        nextBtn.classList.add('forge-btn-hidden');
        nextBtn.classList.remove('forge-btn-pulse');
        checkBtn.textContent = 'Check';
        session._nextReady = false;
      }
    }

    function clearBurst() {
      const old = wrap.querySelector('.forge-clear-burst');
      if (old) old.remove();
    }

    function spawnCelebrateFx(burst, paragon) {
      const fx = el('div', { class: 'forge-fx-layer' });
      ['', 's2', 's3'].forEach((cls, i) => {
        fx.appendChild(el('div', { class: 'forge-shock' + (cls ? ' ' + cls : '') }));
      });
      const rayN = paragon ? 10 : 6;
      for (let i = 0; i < rayN; i++) {
        const ray = el('div', { class: 'forge-ray' });
        ray.style.setProperty('--rot', `${(360 / rayN) * i}deg`);
        ray.style.animationDelay = `${0.05 + i * 0.03}s`;
        fx.appendChild(ray);
      }
      const sparkN = paragon ? 36 : 22;
      const colors = paragon
        ? ['#ffe45a', '#fff7c2', '#ffc24a', '#ff8a3d', '#4ade80', '#ff77b7']
        : ['#ff8a3d', '#ffc24a', '#ffd166', '#ff5a3d', '#4ade80'];
      for (let i = 0; i < sparkN; i++) {
        const ang = (Math.PI * 2 * i) / sparkN + Math.random() * 0.4;
        const dist = 90 + Math.random() * (paragon ? 160 : 110);
        const sp = el('div', { class: 'forge-spark' });
        sp.style.background = colors[i % colors.length];
        sp.style.color = sp.style.background;
        sp.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
        sp.style.setProperty('--dy', `${Math.sin(ang) * dist}px`);
        sp.style.animationDelay = `${Math.random() * 0.12}s`;
        sp.style.width = sp.style.height = `${6 + Math.random() * 8}px`;
        fx.appendChild(sp);
      }
      burst.appendChild(fx);
    }

    function celebrateClear() {
      clearBurst();
      if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
      celebrating = true;
      session._nextReady = false;
      nextBtn.classList.add('forge-btn-hidden');
      nextBtn.classList.remove('forge-btn-pulse');

      const last = screenIdx() >= screens.length - 1;
      const stillParagon = !session.firstTryFail && (session.wrongChecks | 0) === 0;
      const n = screenIdx() + 1;
      const total = screens.length;
      const gain = session._lastGain | 0;
      const spend = stillParagon && last ? budgetCfg().paragon : calcBudget(session);

      const boomTitles = ['BOOM!', 'YES!', 'LOCKED IN!', 'CRUSHED IT!', 'FIRE!'];
      const cleanTitles = ['CLEAN HIT!', 'FIRST TRY!', 'SHARP!', 'ON TARGET!'];
      const paraTitles = last
        ? ['LEGENDARY PARAGON!', 'ZERO ERRORS!', 'UNTOUCHABLE!']
        : ['PARAGON!', 'ZERO ERRORS!', 'FLAWLESS!'];

      let stamp = 'Cleared';
      let kicker = `Conversation ${n} of ${total}`;
      let title = boomTitles[Math.floor(Math.random() * boomTitles.length)];
      let sub = 'Punctuation locked. Guns getting hotter.';
      let gem = '💥';
      let paragon = false;

      if (stillParagon) {
        paragon = true;
        gem = last ? '👑' : '💎';
        stamp = last ? 'Perfect run' : 'Paragon';
        kicker = last ? 'Full forge · Paragon' : 'Paragon streak · Zero errors';
        title = paraTitles[Math.floor(Math.random() * paraTitles.length)];
        sub = last
          ? 'Not a single wrong Check. One hundred coins — load the guns!'
          : `Still perfect · ${n}/${total} · Keep the streak alive!`;
      } else if (!session.screenHadWrong) {
        gem = '🎯';
        stamp = 'Clean clear';
        title = cleanTitles[Math.floor(Math.random() * cleanTitles.length)];
        sub = 'First-check win. Granny is grinning.';
      } else {
        gem = '🔥';
        stamp = 'Recovered';
        sub = 'You fixed it — coins still land in the jar.';
      }

      const burst = el('div', {
        class: 'forge-clear-burst is-shake' + (paragon ? ' is-paragon' : ''),
        role: 'status',
        'aria-live': 'polite'
      });
      spawnCelebrateFx(burst, paragon);

      const card = el('div', { class: 'forge-clear-card' });
      card.appendChild(el('div', { class: 'forge-clear-stamp' }, stamp));
      card.appendChild(el('div', { class: 'forge-clear-gem' }, gem));
      card.appendChild(el('div', { class: 'forge-clear-kicker' }, kicker));
      card.appendChild(el('div', { class: 'forge-clear-title' }, title));
      card.appendChild(el('p', { class: 'forge-clear-sub' }, sub));

      const chips = el('div', { class: 'forge-clear-chips' });
      if (gain > 0) chips.appendChild(el('span', { class: 'forge-chip up' }, `+${gain} coins`));
      chips.appendChild(el('span', { class: 'forge-chip spend' }, `🪙 ${spend}`));
      if (paragon) chips.appendChild(el('span', { class: 'forge-chip para' }, last ? 'MAX 100' : 'STREAK'));
      card.appendChild(chips);

      burst.appendChild(card);
      wrap.appendChild(burst);

      // Full-screen confetti — go hard for Paragon
      try {
        if (typeof confetti === 'function') {
          confetti(paragon ? 4200 : 2800, paragon ? 160 : 90);
        }
      } catch (_) {}
      try {
        if (typeof toast === 'function') {
          toast(
            paragon
              ? (last ? 'PARAGON — Zero errors! Max budget!' : 'Paragon streak! Zero errors!')
              : (gain > 0 ? `+${gain} coins!` : 'Conversation cleared!'),
            paragon ? '💎' : '🎉'
          );
        }
      } catch (_) {}

      const hold = paragon ? 2800 : 2300;
      clearTimer = setTimeout(() => {
        burst.classList.remove('is-shake');
        burst.classList.add('is-out');
        setTimeout(() => {
          if (burst.parentNode) burst.remove();
          celebrating = false;
          session._nextReady = true;
          nextBtn.classList.remove('forge-btn-hidden');
          nextBtn.classList.add('forge-btn-pulse');
          nextBtn.focus && nextBtn.focus();
        }, 420);
      }, hold);
    }

    function runCheck() {
      if (session.screenPassed || session.done || celebrating) return;
      const screen = currentScreen();
      const picksArr = currentPicks();
      const missing = picksArr.some(p => p.line == null || p.tag == null);
      if (missing) {
        showTip('Pick what they say and the tag — then Check.');
        return;
      }

      let ok = true;
      let tip = '';
      screen.turns.forEach((turn, i) => {
        const picks = picksArr[i];
        const wrong = {};
        const reveal = {};
        for (const k of SLOT_ORDER) {
          reveal[k] = true;
          if (picks[k] !== turn[k].correct) {
            ok = false;
            wrong[k] = picks[k];
            const why = turn[k].options[picks[k]] && turn[k].options[picks[k]].why;
            if (why && !tip) tip = why;
          }
        }
        picks._reveal = reveal;
        if (Object.keys(wrong).length) picks._wrong = wrong;
        else delete picks._wrong;
      });

      if (!ok) {
        session.wrongChecks = (session.wrongChecks | 0) + 1;
        session.firstTryFail = true;
        session.screenHadWrong = true;
        applyWrongPenalty(session);
        showTip(tip || 'Red is wrong, green is right — tap a better choice, then Check again.');
        refreshBank(session._lastGain);
        refreshStatus();
        paint();
        return;
      }

      session.screenPassed = true;
      picksArr.forEach(p => { delete p._wrong; });
      const gain = awardClear(session);
      showTip('');
      refreshBank(gain);
      refreshStatus();
      paint();
      celebrateClear();
    }

    function goNext() {
      if (!session.screenPassed || celebrating) return;
      nextBtn.classList.remove('forge-btn-pulse');
      clearBurst();
      const last = screenIdx() >= screens.length - 1;
      if (last) {
        finishForge();
        return;
      }
      session.screenIndex = screenIdx() + 1;
      session.screenPassed = false;
      session.screenHadWrong = false;
      session._nextReady = false;
      showTip('');
      paint();
      refreshBank();
    }

    function finishForge() {
      session.paragon = !session.firstTryFail && (session.wrongChecks | 0) === 0;
      session.done = true;
      session.budget = calcBudget(session);
      session.rewardId = mission.reward || mission.strand || 'dialogue';
      if (typeof onComplete === 'function') onComplete(session);
    }

    function paint() {
      list.innerHTML = '';
      const screen = currentScreen();
      if (!screen) return;

      (screen.turns || []).forEach((_, i) => list.appendChild(renderTurn(i)));
      paintLive();
      refreshStatus();
    }

    paint();
    refreshBank();
    root.appendChild(wrap);
  }

  function startSession(mission) {
    const cfg = budgetCfg();
    return {
      missionId: mission.id,
      screens: shuffledScreens(mission),
      picks: blankPicks(mission),
      screenIndex: 0,
      screenPassed: false,
      screenHadWrong: false,
      _nextReady: false,
      wrongChecks: 0,
      firstTryFail: false,
      paragon: false,
      bank: cfg.start | 0,
      cleared: 0,
      _lastGain: 0,
      budget: cfg.start | 0,
      rewardId: mission.reward || mission.strand || 'dialogue',
      done: false
    };
  }

  global.ForgeDialogue = {
    missions,
    startSession,
    render: renderForge,
    calcBudget,
    assembledTurn
  };
})(window);
