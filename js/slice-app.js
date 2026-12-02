/** Vertical-slice screen router: hub → forge → shop → fight → results. */
(function (global) {
  const V2_KEY = new URLSearchParams(location.search).has('dev') ? 'grannyboom.armoury-dev.slice.v2' : 'grannyboom.v2';
  let MISSION_ID = 'dialogue-first-contact-quips';
  const isHook = () => MISSION_ID.startsWith('hook-');
  const isPower = () => MISSION_ID.startsWith('power-');
  const isSense = () => MISSION_ID.startsWith('sense-');
  const isFixit = () => MISSION_ID.startsWith('fixit-');
  const strand = () => isFixit() ? 'fixit' : isSense() ? 'sense' : isPower() ? 'power' : isHook() ? 'hook' : 'dialogue';
  const forgeName = () => isFixit() ? 'Fix-It Forge' : isSense() ? 'Sense Forge' : isPower() ? 'Power Forge' : isHook() ? 'Hook Forge' : 'Dialogue Forge';
  const engine = () => isFixit() ? global.ForgeFixit : isSense() ? global.ForgeSense : isPower() ? global.ForgePower : isHook() ? global.ForgeHook : global.ForgeDialogue;

  const slice = {
    screen: 'hub', // hub | forge | shop | results
    session: null,
    loadout: null,
    lastResult: null
  };

  function defaultV2() {
    return {
      name: '',
      xp: 0,
      missions: {}
    };
  }

  function loadV2() {
    try {
      const raw = localStorage.getItem(V2_KEY);
      if (raw) {
        const data = Object.assign(defaultV2(), JSON.parse(raw));
        if (!data.missions || typeof data.missions !== 'object') data.missions = {};
        return data;
      }
    } catch (_) {}
    // One-shot import name + XP from live v1 state when present
    const v2 = defaultV2();
    try {
      if (typeof state !== 'undefined' && state) {
        if (state.name) v2.name = state.name;
        if (typeof state.points === 'number') v2.xp = state.points;
      }
    } catch (_) {}
    saveV2(v2);
    return v2;
  }

  function saveV2(data) {
    try { localStorage.setItem(V2_KEY, JSON.stringify(data || loadV2())); } catch (_) {}
  }

  function syncV2FromState() {
    const v2 = loadV2();
    if (typeof state !== 'undefined' && state) {
      if (state.name) v2.name = state.name;
      if (typeof state.points === 'number') v2.xp = state.points;
    }
    saveV2(v2);
    return v2;
  }

  function missionRecord(id=MISSION_ID) {
    const v2 = loadV2();
    return v2.missions[id] || { complete: false, bestScore: 0 };
  }

  function literacyXp(level,paragon,replay){
    const multiplier=level===3?2:level===2?1.5:1;
    return Math.round((600+(paragon?400:0))*multiplier*(replay?.25:1));
  }
  const checkpoints=()=>state.forgeCheckpoints||(state.forgeCheckpoints={});
  const stageOf=s=>Math.ceil(s.cleared/2);
  const checkpoint=()=>checkpoints()[MISSION_ID];
  function persistCheckpoint(session,phase){
    checkpoints()[session.missionId]={session:JSON.parse(JSON.stringify(session)),phase};
    saveState();
  }
  function initRun(session,m){
    session.replay=!!missionRecord(m.id).complete;
    session.xpFactor=(typeof hasStreakUnlock==='function'&&hasStreakUnlock('golden_forge'))?1.1:1;
    session.paidXp=0;session.paidCoins=0;session.battlesCompleted=0;
    session.runId=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  }
  function payStage(session,m){
    const stage=stageOf(session);
    const xpTotal=Math.round(literacyXp(m.level,stage===3&&session.paragon,session.replay)*session.xpFactor*(stage/3));
    const coinTotal=stage===3?Math.round(global.sliceBudgetFromSession(session)*(session.replay?.25:1)):Math.round(28*stage*(session.replay?.25:1));
    const xp=Math.max(0,xpTotal-session.paidXp),coins=Math.max(0,coinTotal-session.paidCoins);
    session.paidXp+=xp;session.paidCoins+=coins;session.literacyXpAwarded=xp;session.coinsAwarded=coins;
    state.coins+=coins;state.totalXpEarned=Math.max(state.totalXpEarned||0,state.points||0)+xp;state.points+=xp;
    persistCheckpoint(session,'shop');
    if(typeof syncShipUnlocks==='function')syncShipUnlocks(false);
    return xp;
  }
  function awardLiteracy(session,m){
    if(!session||!m||!session.done||session.cleared!==6||session.missionId!==m.id||session.finalAwarded||wantDevSkip())return 0;
    session.finalAwarded=true;
    payStage(session,m);
    const xp=session.paidXp,v2=syncV2FromState(),prev=v2.missions[m.id]||{};
    v2.missions[m.id]={...prev,complete:true,paragon:!!(prev.paragon||session.paragon),literacyAttempts:(prev.literacyAttempts|0)+1,lastLiteracyXp:xp};
    saveV2(v2);
    if(typeof queueCritterForTheme==='function')queueCritterForTheme(m.strand);
    if(typeof syncShipUnlocks==='function')syncShipUnlocks(false);
    if(typeof bumpDailyStreak==='function')bumpDailyStreak();
    if(typeof checkStreakUnlocks==='function')checkStreakUnlocks();
    if(session.paragon&&state.armouryV2?.equipped?.special==='reactor')state.arcadeFireBoost=true;
    if(typeof pushHistory==='function')pushHistory({storyId:m.id,title:m.title,topic:m.strand,level:m.level,perfect:session.paragon,xp});
    if(typeof checkBadges==='function')checkBadges();
    saveState();
    return xp;
  }
  function markMissionComplete(score, xpEarned) {
    const v2 = syncV2FromState();
    const prev = v2.missions[MISSION_ID] || { complete: false, bestScore: 0 };
    v2.missions[MISSION_ID] = {
      ...prev,
      complete: true,
      bestScore: Math.max(prev.bestScore | 0, score | 0),
      lastXp: xpEarned | 0,
      paragon: !!(prev.paragon || (slice.session && slice.session.paragon)),
      attempts: (prev.attempts | 0) + 1
    };
    if (typeof state !== 'undefined' && state && typeof state.points === 'number') {
      v2.xp = state.points;
      v2.name = state.name || v2.name;
    }
    saveV2(v2);
    return v2.missions[MISSION_ID];
  }

  function mission() {
    return (global.SLICE_MISSIONS && global.SLICE_MISSIONS[MISSION_ID]) || null;
  }

  function wantDevSkip() {
    try {
      const p = new URLSearchParams(location.search);
      if (p.get('dev') === 'slice') return true;
      if (p.has('dev') && p.get('slice') === '1') return true;
    } catch (_) {}
    return false;
  }

  function mountRoot() {
    const app = document.getElementById('app');
    if (!app) return null;
    app.innerHTML = '';
    if (typeof topbar === 'function') app.appendChild(topbar());
    const root = el('div', { id: 'sliceRoot', class: 'slice-root' });
    app.appendChild(root);
    return root;
  }

  function missionProgress(total,scenes,battles,label='Scenes'){
    const row=(name,count,done)=>{
      const n=Math.max(0,Math.min(count,Number(done)||0));
      return el('div',{class:'mission-progress-row',role:'group','aria-label':name+': '+n+' of '+count+' completed'},
        el('span',{class:'mission-progress-label'},name),
        el('span',{class:'mission-progress-dots','aria-hidden':'true'},
          ...Array.from({length:count},(_,i)=>el('span',{class:'mission-progress-dot'+(i<n?' done':'')}))));
    };
    return el('div',{class:'mission-progress'},row(label,total,scenes),row('Rewards',3,battles));
  }

  function goHub() {
    slice.screen = 'hub';
    slice.session = null;
    slice.loadout = null;
    const root = mountRoot();
    if (!root) return;
    const m = mission();
    const rec = missionRecord();
    const wrap = el('div', { class: 'slice-screen slice-hub' });
    wrap.appendChild(forgeHomeRow(()=>render()));
    wrap.appendChild(el('div', { class: 'slice-kicker' }, 'Writing Forge'));
    wrap.appendChild(el('h2', { class: 'slice-title' }, forgeName()));
    const reward = (global.forgeRewardFor && global.forgeRewardFor(strand()))
      || { name: 'Radio Channel', blurb: 'Dialogue Forge fight reward.' };
    wrap.appendChild(el('p', { class: 'slice-opener' },
      (isFixit() ? 'Find and repair five errors in each of six paragraphs. Complete every repair to earn Paragon and 100 coins. Reward: ' : isSense() ? 'Build six immersive scenes. Paragon (90% or higher on every final scene) means 100 coins. Reward: ' : isPower() ? 'Refine six paragraphs without changing their meaning. Paragon (90% or higher on every final paragraph) means 100 coins. Reward: ' : isHook() ? 'Forge six openings. Paragon (90% or higher on every final opening) means 100 coins. Reward: ' : 'Build six conversations. Punctuate every turn; later missions also reward dialogue craft. Paragon means 100 coins. Reward: ')
      + reward.name + ' is active in your reward battles. Complete the forge for an egg.'));

    if(engine() && engine().missions){
      const grid=el('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(235px,1fr))',gap:'12px'}});
      const missions=engine().missions;
      const count=missions.filter(m=>missionRecord(m.id).complete).length;
      wrap.appendChild(el('p',{class:'slice-status'},count+' / '+missions.length+' missions completed'));
      missions.forEach((m,i)=>{
        const rec=missionRecord(m.id);
        const c=el('div',{class:'slice-mission-card'});
        const cover=el('img',{src:'mission-art/'+m.strand+'-'+(i+1)+'.webp',alt:m.title,loading:'lazy',style:{display:'block',width:'100%',aspectRatio:'3 / 2',objectFit:'cover',borderRadius:'10px',marginBottom:'10px'}});
        cover.onerror=()=>{cover.onerror=null;cover.src='forges/'+m.strand+'.png';};
        c.appendChild(cover);
        c.appendChild(el('div',{class:'slice-mission-meta'},'Mission '+(i+1)+' · Level '+m.level));
        c.appendChild(el('h3',{},m.title));
        c.appendChild(el('p',{},m.opener));
        const pending=checkpoints()[m.id];
        c.appendChild(missionProgress(6,pending?pending.session.cleared:rec.complete?6:0,pending?(pending.session.battlesCompleted||0):rec.complete?3:0));
        if(rec.complete)c.appendChild(el('div',{class:'slice-complete-badge'},(rec.paragon?'★ Paragon · ':'Completed · ')+'Best '+(rec.bestScore|0)));
        c.appendChild(el('button',{type:'button',class:'btn primary lg',onclick:()=>{MISSION_ID=m.id;goForge();}},pending?'Resume mission →':rec.complete?'Play again →':'Start mission →'));
        grid.appendChild(c);
      });
      wrap.appendChild(grid);

      root.appendChild(wrap);return;
    }
    const card = el('div', { class: 'slice-mission-card' });
    card.appendChild(el('div', { class: 'slice-mission-meta' },
      `${(m && m.strandName) || 'Dialogue Forge'} · L${(m && m.level) || 1} · Reward: ${reward.name}`));
    card.appendChild(el('h3', {}, (m && m.title) || "Let's practice our dialogue"));
    card.appendChild(el('p', {}, (m && m.opener) || ''));
    card.appendChild(el('p', {
      style: { color: 'var(--muted)', fontSize: '13px', margin: '0 0 10px' }
    }, reward.blurb));
    if (rec.complete) {
      card.appendChild(el('div', { class: 'slice-complete-badge' },
        `Completed · best score ${rec.bestScore | 0}`));
    }
    card.appendChild(el('button', {
      type: 'button',
      class: 'btn primary lg',
      onclick: () => goForge()
    }, rec.complete ? 'Play again →' : 'Start Mission →'));
    wrap.appendChild(card);

    wrap.appendChild(el('button', {
      type: 'button',
      class: 'btn',
      style: { marginTop: '16px' },
      onclick: () => { if (typeof render === 'function') render(); }
    }, '← All forges'));

    root.appendChild(wrap);
  }

  function goForge() {
    const m = mission();
    if (!m || !engine()) {
      toast && toast('Dialogue Forge data missing', '⚠️');
      return;
    }
    if (wantDevSkip()) {
      slice.session = engine().startSession(m);
      slice.session.wrongChecks = 0;
      slice.session.paragon = true;
      slice.session.budget = 100;
      slice.session.done = true;
      slice.session.devSkipped = true;
      goShop();
      return;
    }
    const saved=checkpoint();
    if(saved){
      slice.session=JSON.parse(JSON.stringify(saved.session));
      if(saved.phase==='shop') {goShop();return;}
      if(saved.phase==='next'){if(!engine().nextSet(slice.session)){goHub();return;}}
    }else{slice.session=engine().startSession(m);initRun(slice.session,m);}
    renderActiveForge();
  }
  function renderActiveForge(){
    const m=mission();slice.screen='forge';
    const root=mountRoot();if(!root)return;
    const activeSession=slice.session;
    engine().render(root,{
      mission:m,session:activeSession,
      onBack:()=>goHub(),onHome:()=>{if(typeof render==='function')render();},
      onCheckpoint:()=>{
        if(slice.screen!=='forge'||slice.session!==activeSession||MISSION_ID!==m.id||activeSession.cleared%2!==0||stageOf(activeSession)!==activeSession.battlesCompleted+1)return;
        if(activeSession.cleared===6){if(!activeSession.done)return;awardLiteracy(activeSession,m);}
        else payStage(activeSession,m);
        goShop();
      }
    });
  }

  function goShop(battleChosen=false) {
    slice.screen = 'shop';
    if (!slice.session) {
      const m = mission();
      slice.session = engine()
        ? engine().startSession(m)
        : { budget: 70 };
      slice.session.budget = 70;
    }
    // Paragon = zero wrong Checks across all six screens
    if (slice.session.done) {
      slice.session.paragon = !slice.session.firstTryFail && (slice.session.wrongChecks | 0) === 0;
      if (typeof global.sliceBudgetFromSession === 'function') {
        slice.session.budget = global.sliceBudgetFromSession(slice.session);
      } else if (slice.session.paragon) {
        slice.session.budget = 100;
      }
    }
    const budget = state.coins;
    const reward = (global.forgeRewardFor && global.forgeRewardFor(slice.session.rewardId || 'dialogue'))
      || null;
    slice.loadout = (global.LoadoutShop && global.LoadoutShop.emptyLoadout)
      ? global.LoadoutShop.emptyLoadout()
      : { items: ['cadet'], spent: 0 };
    const root = mountRoot();
    if (!root) return;
    if (!global.LoadoutShop) {
      root.appendChild(el('p', {}, 'Loadout shop missing.'));
      return;
    }
    const activeSession=slice.session;
    const stage=stageOf(activeSession), duration=stage===3?90000:60000, missionId=MISSION_ID;
    const valid=()=>slice.session===activeSession&&MISSION_ID===missionId&&slice.screen==='shop'&&stageOf(activeSession)===stage&&activeSession.battlesCompleted+1===stage;
    if(!battleChosen&&!activeSession.devSkipped){
      renderForgeRewardChoice(root,{stage,duration,onHome:()=>render(),onBattle:()=>goShop(true),onPixel:()=>{
        if(!valid())return;
        startPixelReward(root,{stage,duration,level:mission().level,valid,onCancel:()=>goShop(),onComplete:()=>{
          if(!valid())return;
          showResults(awardPixelReward(mission().level,stage));
        }});
      }});
      return;
    }
    global.LoadoutShop.render(root, {
      budget,
      stage: slice.session.devSkipped?null:stageOf(slice.session),duration:stageOf(slice.session)===3?90000:60000,
      loadout: slice.loadout,
      reward,
      paragon: !!slice.session.paragon,
      literacyXp: slice.session.literacyXpAwarded || 0,
      coinsEarned: slice.session.coinsAwarded || 0,
      onBack: () => goHub(),
      onHome: () => render(),
      onLaunch: (lo) => {if(slice.session===activeSession)launchFight(lo);}
    });
  }

  function launchFight(loadout) {
    if(slice.screen!=='shop'||!slice.session||(!slice.session.devSkipped&&(slice.session.cleared%2!==0||stageOf(slice.session)!==slice.session.battlesCompleted+1))||!global.LoadoutShop)return;
    if(typeof startArcade!=='function'){toast('Arcade not ready','⚠️');return;}
    const items=Array.isArray(loadout?.items)?[...new Set(loadout.items)]:[];
    if(!items.includes('cadet'))items.unshift('cadet');
    if(items.some(id=>!global.LoadoutShop.ITEMS.some(item=>item.id===id))){toast('Invalid loadout','⚠️');return;}
    const cost=global.LoadoutShop.ITEMS.filter(i=>items.includes(i.id)).reduce((sum,i)=>sum+i.cost,0);
    if(!Number.isFinite(state.coins)||cost>state.coins){toast('Not enough coins','🪙');return;}
    const previousCoins=state.coins;
    const flags=global.LoadoutShop.toArcadeFlags({items});
    const activeSession=slice.session;
    slice.loadout={items,spent:cost};
    slice.screen='fight';
    state.coins-=cost;
    try{
      saveState();
      startArcade({reward:!activeSession.devSkipped,level:(mission()&&mission().level)||1,forgeStrand:strand(),skipIntro:true,sliceMissionId:MISSION_ID,loadout:flags,forgeParagon:!!activeSession.paragon,battleStage:activeSession.devSkipped?0:stageOf(activeSession),duration:stageOf(activeSession)===3?90000:60000,sliceRunId:activeSession.runId||null});
    }catch(err){
      state.coins=previousCoins;
      try{saveState();}catch(_){}
      if(typeof endArcade==='function')try{endArcade();}catch(_){}
      console.error('Battle launch failed',err);
      goShop();toast('Battle could not start. Coins restored.','⚠️');
    }
  }

  function showResults(payload) {
    slice.screen = 'results';
    payload=payload||{};
    slice.lastResult = payload;
    const score = payload.score | 0;
    const xp = payload.xpEarned | 0;
    const survived = !!payload.survived, creative=!!payload.creative;
    const session=slice.session,stage=session?.devSkipped?3:stageOf(session);
    const final=stage===3;
    let rec=missionRecord();
    if(!session?.devSkipped){
      session.battlesCompleted=stage;
      if(final){delete checkpoints()[MISSION_ID];saveState();rec=markMissionComplete(score,xp);}
      else persistCheckpoint(session,'next');
      if(creative)finishPixelProgression();
    }
    const root = mountRoot();
    if (!root) return;
    const wrap = el('div', { class: 'slice-screen slice-results' });
    wrap.appendChild(forgeHomeRow(()=>render()));
    wrap.appendChild(el('div', { class: 'slice-kicker' }, final?'Mission results':(creative?'Reward ':'Battle ')+stage+' / 3'));
    wrap.appendChild(el('h2', { class: 'slice-title' },
      creative?(final?'Mission complete!':'Pixel Forge complete!'):survived ? 'Sky held!' : 'Glass cracked'));
    const m = mission();
    const missionTitle = (m && m.title) || 'Dialogue Forge';
    wrap.appendChild(el('p', { class: 'slice-opener' },
      creative?(final?`You finished ${missionTitle}. Return to Pixel Forge during your next reward.`:`Reward ${stage} complete. ${stage*2} / 6 scenes forged.`):final?(survived?`You finished ${missionTitle} with lives left. Score ${score}.`:`Tough fight. Mission forged. Score ${score}.`):`Battle ${stage} complete. ${stage*2} / 6 scenes forged.`));
    const row = el('div', { class: 'stat-row' });
    if(!creative)row.appendChild(el('div', { class: 'stat' },
      el('div', { class: 'k' }, 'Score'),
      el('div', { class: 'v' }, String(score))));
    row.appendChild(el('div', { class: 'stat' },
      el('div', { class: 'k' }, 'Literacy XP'),
      el('div', { class: 'v' }, '+'+((slice.session && slice.session.literacyXpAwarded)||0))));
    row.appendChild(el('div', { class: 'stat' },
      el('div', { class: 'k' }, creative?'Creative XP':'Battle XP'),
      el('div', { class: 'v' }, `+${xp}`)));
    if(!creative)row.appendChild(el('div', { class: 'stat' },
      el('div', { class: 'k' }, 'Best'),
      el('div', { class: 'v' }, String(rec.bestScore | 0))));
    row.appendChild(el('div',{class:'stat'},el('div',{class:'k'},'Forge coins'),el('div',{class:'v'},'+'+((slice.session&&slice.session.coinsAwarded)||0))));
    row.appendChild(el('div',{class:'stat'},el('div',{class:'k'},creative?'Creative coins':'Battle coins'),el('div',{class:'v'},'+'+((payload.battleCoins|0)+(payload.magnetBonus|0)))));
    wrap.appendChild(row);
    if(payload.magnetBonus)wrap.appendChild(el('p',{style:{color:'#ffd27a',fontWeight:'700'}},'Coin Magnet bonus +'+payload.magnetBonus+' coins'));
    const btns = el('div', { class: 'row-wrap', style: { justifyContent: 'center', marginTop: '18px' } });
    btns.appendChild(el('button', {
      type: 'button', class: 'btn warn lg', onclick: () => final?goHub():goForge()
    }, final?'Back to '+forgeName():'Next two scenes →'));
    btns.appendChild(el('button', {
      type: 'button', class: 'btn primary lg',
      onclick: () => { if (typeof render === 'function') render(); }
    }, 'Home →'));
    wrap.appendChild(btns);
    root.appendChild(wrap);
    if(typeof drainPendingShipUnlock==='function'&&typeof celebrateShipUnlock==='function'){const unlocked=drainPendingShipUnlock();if(unlocked)celebrateShipUnlock(unlocked);}
  }

  /** Called from showArcadeResult when arcade.sliceMissionId is set. */
  function onArcadeFinished(arcadeObj, meta) {
    if(slice.screen!=='fight'||!arcadeObj||arcadeObj.sliceMissionId!==MISSION_ID||!global.SLICE_MISSIONS[MISSION_ID]||(!slice.session?.devSkipped&&(arcadeObj.sliceRunId!==slice.session?.runId||arcadeObj.battleStage!==stageOf(slice.session))))return;
    showResults({
      score: meta.score | 0,
      xpEarned: meta.xpEarned | 0,
      battleCoins: meta.battleCoins | 0,
      magnetBonus: meta.magnetBonus | 0,
      survived: !!meta.survived,
      waves: meta.waves | 0
    });
  }

  function enter(forgeId) {
    MISSION_ID = forgeId === 'fixit' ? 'fixit-mission-1' : forgeId === 'sense' ? 'sense-mission-1' : forgeId === 'power' ? 'power-mission-1' : forgeId === 'hook' ? 'hook-crash-test' : 'dialogue-first-contact-quips';
    syncV2FromState();
    goHub();
  }

  global.SliceApp = {
    enter,
    goHub,
    goForge,
    goShop,
    showResults,
    onArcadeFinished,
    loadV2,
    missionProgress,
    get missionId(){return MISSION_ID;},
    getState: () => slice
  };
})(window);
