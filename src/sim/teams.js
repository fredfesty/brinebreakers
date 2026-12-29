// Four leagues, twenty rival clubs. Colours are linear RGB: shell, trim. Stats are the average of a six.
export const LEAGUES = [
  { id: 'shallows', name: 'The Shallows', depth: '4 fathoms', blurb: 'Warm water, wet sand, and an audience that brought sandwiches.' },
  { id: 'reef', name: 'The Reef', depth: '30 fathoms', blurb: 'Bright coral and loud money. They start hitting properly down here.' },
  { id: 'trench', name: 'The Trench', depth: '400 fathoms', blurb: 'Lamp light, kelp and old grudges. Nobody comes down here by accident.' },
  { id: 'abyss', name: 'The Abyss', depth: '3000 fathoms', blurb: 'No sun has ever reached this court. The crowd glows on its own.' },
];
// crest: which helmet the outfield wears. style: press, rough, pass 0..1
const T = (name, short, col, trim, crest, st, skill, style, line, cap) => ({ name, short, col, trim, crest, st, skill, style, line, cap });
export const RIVALS = [
  [
    T('Low Tide Social', 'LTS', [.70, .45, .10], [.75, .72, .62], 'nautilus', 2.2, 0.03, { press: .2, rough: .1, pass: .5 }, 'We only turned up for the buffet, honestly.', 'Dot Pellworm'),
    T('Winkle Bay', 'WIN', [.10, .42, .24], [.80, .60, .12], 'crab', 2.5, 0.05, { press: .4, rough: .3, pass: .4 }, 'My gran could break you. She plays guard.', 'Ned Rockpool'),
    T('The Bucket Lads', 'BKT', [.62, .06, .05], [.10, .25, .50], 'crab', 2.8, 0.07, { press: .6, rough: .7, pass: .2 }, 'We do one thing. It is running at people.', 'Big Osk'),
    T('Pier Nine', 'P9', [.08, .18, .55], [.75, .75, .72], 'fin', 3.1, 0.09, { press: .5, rough: .3, pass: .7 }, 'Watch the pearl, not my feet. Actually, watch both.', 'Sailor Quill'),
    T('Harbour Wall', 'HBR', [.20, .22, .25], [.80, .28, .04], 'nautilus', 3.4, 0.12, { press: .3, rough: .5, pass: .5 }, 'Forty years nobody has got past us. We are quite tired.', 'Mother Groyne'),
  ], [
    T('Coral Cavalry', 'CAV', [.75, .14, .22], [.80, .70, .50], 'fin', 3.7, 0.13, { press: .7, rough: .5, pass: .5 }, 'Pretty colours, aren\'t they? You will see them close up.', 'Rosa Madrepore'),
    T('Parrot & Sons', 'PAR', [.05, .48, .46], [.80, .20, .45], 'crab', 4.0, 0.14, { press: .4, rough: .3, pass: .8 }, 'Family firm. We pass to each other or nobody gets dinner.', 'Pa Parrot'),
    T('The Lionfish', 'LIO', [.55, .10, .04], [.85, .72, .55], 'spike', 4.3, 0.16, { press: .7, rough: .9, pass: .2 }, 'Go on. Touch me.', 'Venna Spine'),
    T('Blue Hole', 'BLU', [.03, .10, .45], [.10, .65, .75], 'nautilus', 4.6, 0.18, { press: .5, rough: .4, pass: .6 }, 'People fall in. That is the whole tactic.', 'Ike Sounding'),
    T('Reef Royale', 'ROY', [.34, .08, .52], [.85, .55, .12], 'spike', 5.0, 0.2, { press: .6, rough: .5, pass: .7 }, 'We can lend you some shoes, if that would help.', 'Sir Damsel'),
  ], [
    T('Kelp Hounds', 'KLP', [.08, .20, .06], [.62, .65, .15], 'fin', 4.9, 0.17, { press: .9, rough: .6, pass: .4 }, 'We can hear you breathing from here.', 'Mags Holdfast'),
    T('Lantern Row', 'LAN', [.62, .36, .05], [.06, .07, .10], 'angler', 5.1, 0.18, { press: .3, rough: .3, pass: .9 }, 'Follow the light. Everybody does.', 'Wick Esker'),
    T('The Bends', 'BND', [.42, .46, .48], [.60, .05, .06], 'spike', 5.4, 0.20, { press: .7, rough: .9, pass: .4 }, 'You came up too fast. Let us help with that.', 'Doc Narcosis'),
    T('Wreckers\' Yard', 'WRK', [.24, .12, .06], [.18, .50, .44], 'crab', 5.7, 0.22, { press: .6, rough: 1, pass: .3 }, 'We sank a ferry once. By accident. Mostly.', 'Hulk Tarry'),
    T('Silent Fathom', 'SIL', [.05, .06, .09], [.55, .60, .66], 'nautilus', 6.1, 0.24, { press: .6, rough: .5, pass: .8 }, '...', 'Hush'),
  ], [
    T('Viperfish', 'VIP', [.02, .16, .14], [.20, .90, .55], 'angler', 6.2, 0.21, { press: .8, rough: .8, pass: .5 }, 'Our teeth do not fit in our mouths. Think about that.', 'Sloane'),
    T('The Marianas', 'MAR', [.04, .05, .26], [.70, .72, .85], 'fin', 6.5, 0.23, { press: .6, rough: .5, pass: .9 }, 'Eleven kilometres of water above us and still no pressure.', 'Ana Benthos'),
    T('Black Smokers', 'BLK', [.05, .04, .04], [.95, .28, .03], 'spike', 6.9, 0.25, { press: .9, rough: 1, pass: .3 }, 'It gets hot where we live.', 'Cinna Vent'),
    T('Pale Court', 'PAL', [.68, .68, .66], [.30, .12, .55], 'nautilus', 7.2, 0.28, { press: .7, rough: .6, pass: .9 }, 'You have done well to be seen by us at all.', 'The Regent'),
    T('Nine Arms', 'NIN', [.40, .03, .10], [.90, .62, .30], 'angler', 7.8, 0.31, { press: 1, rough: .9, pass: .8 }, 'We lost one of them in the last final. We won the final.', 'Old Kra'),
  ],
];
export const PAINTS = [[.80, .20, .04], [.72, .05, .06], [.78, .10, .30], [.40, .09, .60], [.05, .12, .55], [.03, .40, .62], [.03, .48, .36], [.20, .50, .06], [.80, .52, .04], [.72, .70, .64], [.22, .24, .28], [.03, .03, .04]];
export const CRESTS = ['crab', 'fin', 'nautilus', 'spike', 'angler'];
export const CREST_NAMES = { crab: 'Crab', fin: 'Hammerhead', nautilus: 'Nautilus', spike: 'Lionfish', angler: 'Angler' };
export const SKINS = [[.62, .36, .23], [.42, .22, .12], [.26, .13, .07], [.70, .46, .32], [.14, .07, .04], [.52, .30, .17]];
export const NAMES = 'Barnaby,Tilda,Mussel,Pike,Oona,Grit,Finch,Sal,Bosun,Wren,Dab,Coley,Marl,Ettie,Shale,Rudd,Nix,Perla,Gurney,Tamsin,Hob,Limpet,Skerry,Ansel,Dulse,Mags,Tench,Ula,Bram,Sprat,Iver,Cass,Roe,Moss,Tully,Brill,Kit,Selkie,Otter,Drift,Fen,Lugger,Pip,Halyard,Juno,Weir,Ash,Nell,Turbot,Zan'.split(',');
export const STATS = ['pace', 'muscle', 'arm', 'shell'];
export const STAT_NAMES = { pace: 'PACE', muscle: 'MUSCLE', arm: 'ARM', shell: 'SHELL' };
export const STAT_INFO = { pace: 'Runs faster', muscle: 'Hits harder', arm: 'Throws harder, catches more', shell: 'Takes more punishment' };
