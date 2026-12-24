// Список игр на странице. Новая игра = новая запись здесь + media/<id>.webp (обложка 16:9) и media/<id>.mp4 (короткий ролик без звука).
// Первая запись стоит большой сверху.
window.NESK = {
  // Код сайта в GoatCounter (часть адреса до .goatcounter.com). Пусто = счётчик выключен, ничего не отправляется.
  counter: '',
  telegram: 'https://t.me/nesk_games',
  youtube: 'https://www.youtube.com/@NeskGames',
  games: [
    { id: 'clink', name: 'Clink!', url: 'https://playgama.ai/play/icq3ujtam5awcq',
      ru: 'Берёшь молоток и разбиваешь всё красивое, а внутри кто-то сидит.',
      en: 'Grab a hammer and smash everything pretty. Somebody is hiding inside.' },
    { id: 'crowdlanche', name: 'Crowdlanche', url: 'https://playgama.ai/play/qcnogflood4xyo',
      ru: 'Собираешь огромную толпу и сносишь замок по камешку.',
      en: 'Gather a giant crowd and bring the castle down, stone by stone.' },
    { id: 'slime', name: 'Slime Swoosh', url: 'https://playgama.ai/play/dkhxpg53o36kil',
      ru: 'Водишь по полянке, собираешь слаймов, а их становится всё больше.',
      en: 'Swipe across the meadow and collect slimes. There are always more of them.' },
    { id: 'shelfmates', name: 'Shelfmates', url: 'https://playgama.ai/play/ijbiytu55zionj',
      ru: 'Наводишь порядок на полках вместе с котом и чинишь его лавку.',
      en: 'Tidy up the shelves with a cat and fix up his little shop.' },
    { id: 'crumb', name: 'Crumb to Cosmos', url: 'https://playgama.ai/play/5vycsw7sghhxjh',
      ru: 'Маленькая дырка на пикнике съедает крошку, потом торт, потом город и Солнце.',
      en: 'A tiny hole at a picnic eats a crumb, then a cake, then a city and the Sun.' },
    { id: 'convoy', name: 'Core Convoy', url: 'https://playgama.ai/play/eagmqkg2iiqgzr',
      ru: 'Поезд с буром копает от огорода до самого ядра планеты.',
      en: 'A drill train digs from the vegetable garden to the core of the planet.' },
    { id: 'duck', name: 'Duck to Planet', url: 'https://playgama.ai/play/d35fvr6httdmxt',
      ru: 'Отмываешь от грязи уточку, потом машину, а потом целую планету.',
      en: 'Wash the mud off a rubber duck, then a car, then a whole planet.' },
  ],
};
