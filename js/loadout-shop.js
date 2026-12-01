/** Loadout shop — vertical slice. Depends on el() from index.html. */
(function (global) {
  const SLICE_LOADOUT_ITEMS = [
    { id: 'cadet', name: 'Cadet kit', cost: 0, blurb: 'Your equipped cockpit and permanent armoury (always free)', effect: null, free: true },
    { id: 'ammo', name: 'Ammo pack', cost: 25, blurb: '15% shorter firing intervals for this run', effect: 'ammo' },
    { id: 'shield', name: 'Shield charge', cost: 30, blurb: '+1 life', effect: 'shield' },
    { id: 'wing', name: 'Wing clip', cost: 35, blurb: 'Extra side pellet every 3rd shot', effect: 'wing' },
    { id: 'cupcake', name: 'Cupcake reserve', cost: 40, blurb: 'One AOE nuke (press N or Nuke)', effect: 'cupcake' }
  ];

  function emptyLoadout() {
    return { items: ['cadet'], spent: 0 };
  }

  function renderShop(root, opts) {
    const budget = opts.budget | 0;
    const loadout = opts.loadout || emptyLoadout();
    const onLaunch = opts.onLaunch;
    const onBack = opts.onBack;
    const reward = opts.reward || null;
    const paragon = !!opts.paragon;
    if (!root) return;

    root.innerHTML = '';
    const wrap = el('div', { class: 'slice-screen loadout-shop' });
    if(opts.onHome)wrap.appendChild(forgeHomeRow(opts.onHome));
    wrap.appendChild(el('div', { class: 'slice-kicker' }, opts.stage?'Battle '+opts.stage+' / 3 · '+Math.round(opts.duration/1000)+'s':'Armoury'));
    wrap.appendChild(el('h2', { class: 'slice-title' }, 'Load the guns'));
    let opener = 'Spend saved coins on a one-battle kit, or keep them for permanent armoury upgrades. Launching without extras is free.';
    if (paragon) opener = `Paragon forge! ${opener}`;
    wrap.appendChild(el('p', { class: 'slice-opener' }, opener));
    if (reward) {
      wrap.appendChild(el('div', { class: 'slice-mission-meta' },
        `Forge battle bonus · ${reward.name}`));
    }

    const bank = el('div', { class: 'shop-bank' });
    wrap.appendChild(bank);
    if(opts.coinsEarned)wrap.appendChild(el('p',{class:'slice-status'},'Coins earned: +'+opts.coinsEarned));
    if(opts.literacyXp)wrap.appendChild(el('p',{class:'slice-status'},'Literacy reward: +'+opts.literacyXp+' XP'));

    const grid = el('div', { class: 'shop-grid' });
    wrap.appendChild(grid);

    const foot = el('div', { class: 'forge-footer' });
    wrap.appendChild(foot);

    function remaining() {
      return Math.max(0, budget - (loadout.spent | 0));
    }

    function owned(id) {
      return (loadout.items || []).includes(id);
    }

    function paint() {
      bank.textContent = `🪙 Coins: ${budget} · Spent: ${loadout.spent | 0} · Left: ${remaining()}`;
      grid.innerHTML = '';
      for (const item of SLICE_LOADOUT_ITEMS) {
        const has = owned(item.id);
        const canBuy = !has && remaining() >= item.cost;
        const card = el('div', {
          class: 'shop-card' + (has ? ' owned' : '') + (!canBuy && !has ? ' cant' : '')
        });
        card.appendChild(el('div', { class: 'shop-card-name' }, item.name));
        card.appendChild(el('div', { class: 'shop-card-blurb' }, item.blurb));
        card.appendChild(el('div', { class: 'shop-card-cost' },
          item.cost === 0 ? 'FREE' : `🪙 ${item.cost}`));
        if (item.free) {
          card.appendChild(el('div', { class: 'shop-card-state' }, 'Equipped'));
        } else if (has) {
          card.appendChild(el('button', {
            type: 'button',
            class: 'btn',
            onclick: () => {
              loadout.items = loadout.items.filter(x => x !== item.id);
              loadout.spent = Math.max(0, (loadout.spent | 0) - item.cost);
              paint();
            }
          }, 'Remove'));
        } else {
          card.appendChild(el('button', {
            type: 'button',
            class: 'btn primary',
            disabled: !canBuy,
            onclick: () => {
              if (!canBuy) return;
              loadout.items.push(item.id);
              loadout.spent = (loadout.spent | 0) + item.cost;
              paint();
            }
          }, canBuy ? 'Buy' : 'Need more coins'));
        }
        grid.appendChild(card);
      }

      foot.innerHTML = '';
      if (onBack) {
        foot.appendChild(el('button', { type: 'button', class: 'btn', onclick: onBack }, '← Back'));
      }
      foot.appendChild(el('button', {
        type: 'button',
        class: 'btn warn lg',
        onclick: () => {
          if (typeof onLaunch === 'function') onLaunch(Object.assign({}, loadout, {
            items: loadout.items.slice()
          }));
        }
      }, opts.stage?'Launch battle '+opts.stage+' →':'Launch Forge Invaders →'));
    }

    paint();
    root.appendChild(wrap);
  }

  /** Map shop picks → arcade startArcade loadout flags. */
  function toArcadeFlags(loadout) {
    const items = (loadout && loadout.items) || ['cadet'];
    return {
      ammoPack: items.includes('ammo'),
      shield: items.includes('shield'),
      wingClip: items.includes('wing'),
      cupcakeReserve: items.includes('cupcake')
    };
  }

  global.LoadoutShop = {
    ITEMS: SLICE_LOADOUT_ITEMS,
    emptyLoadout,
    render: renderShop,
    toArcadeFlags
  };
})(window);
