// The word list the game accepts: common English words, 3 to 8 letters.
// Kept small and plain on purpose — every word here is one an ordinary player knows.
const WORDS = [
  // 3 letters
  'cat', 'dog', 'sun', 'run', 'fun', 'top', 'big', 'red', 'hot', 'cup', 'box', 'pen', 'car',
  'bus', 'hat', 'egg', 'pie', 'tea', 'sea', 'sky', 'day', 'way', 'boy', 'girl', 'man', 'hen',
  'pig', 'cow', 'fox', 'owl', 'ant', 'bee', 'fly', 'web', 'net', 'map', 'key', 'door', 'bed',
  'leg', 'arm', 'eye', 'ear', 'toe', 'lip', 'jaw', 'rib', 'ice', 'mud', 'rain', 'snow', 'wind',
  'star', 'moon', 'fire', 'gold', 'king', 'queen', 'book', 'page', 'song', 'game', 'ball', 'bat',
  'hat', 'cap', 'shoe', 'sock', 'coat', 'dress', 'fish', 'bird', 'tree', 'leaf', 'rock', 'sand',
  'hill', 'lake', 'road', 'town', 'home', 'shop', 'farm', 'barn', 'cake', 'milk', 'rice', 'corn',
  'bean', 'apple', 'grape', 'lemon', 'peach', 'plum', 'pear', 'kiwi', 'lime', 'nut', 'jam',
  'eat', 'sip', 'nap', 'sit', 'stand', 'jump', 'hop', 'swim', 'walk', 'talk', 'read', 'sing',
  'play', 'love', 'like', 'hate', 'help', 'hope', 'wish', 'dream', 'laugh', 'smile', 'cry',
  'win', 'lose', 'try', 'ask', 'say', 'see', 'hear', 'feel', 'think', 'know', 'give', 'take',
  'make', 'find', 'keep', 'call', 'come', 'go', 'get', 'put', 'cut', 'hit', 'kick', 'pull',
  'push', 'open', 'shut', 'lock', 'ring', 'bell', 'drum', 'flute', 'harp', 'band', 'tune',
  'art', 'ink', 'pen', 'paper', 'glue', 'tape', 'rope', 'knot', 'hook', 'nail', 'tool', 'saw',
  'axe', 'bow', 'arrow', 'sword', 'shield', 'crown', 'ring', 'gem', 'coin', 'gold', 'silver',
  'iron', 'steel', 'stone', 'wood', 'glass', 'clay', 'wool', 'silk', 'cotton', 'linen',
  'old', 'new', 'big', 'small', 'fast', 'slow', 'high', 'low', 'long', 'short', 'wide', 'thin',
  'fat', 'rich', 'poor', 'kind', 'mean', 'brave', 'shy', 'glad', 'sad', 'mad', 'calm', 'wild',
  'free', 'busy', 'easy', 'hard', 'soft', 'loud', 'quiet', 'bright', 'dark', 'warm', 'cool',
  'sweet', 'sour', 'salt', 'spice', 'hot', 'cold', 'wet', 'dry', 'clean', 'dirty', 'fresh',
  'safe', 'late', 'early', 'quick', 'rapid', 'swift', 'strong', 'weak', 'tough', 'gentle',
  // 4 letters
  'able', 'acid', 'aged', 'also', 'area', 'army', 'aunt', 'away', 'baby', 'back', 'bake', 'band',
  'bank', 'barn', 'base', 'bath', 'bear', 'beat', 'been', 'beer', 'bell', 'belt', 'bend', 'best',
  'bill', 'bird', 'bite', 'blow', 'blue', 'boat', 'body', 'boil', 'bold', 'bolt', 'bond', 'bone',
  'book', 'boom', 'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'bulk', 'burn', 'bush', 'busy',
  'cake', 'calm', 'came', 'camp', 'cane', 'cape', 'care', 'cart', 'case', 'cash', 'cast', 'cave',
  'cell', 'cent', 'chap', 'char', 'chat', 'chef', 'chip', 'city', 'clan', 'clap', 'claw', 'clay',
  'clip', 'club', 'clue', 'coal', 'coat', 'code', 'coin', 'cold', 'come', 'cook', 'cool', 'cope',
  'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'crew', 'crop', 'crow', 'cure', 'cute', 'dare',
  'dark', 'dash', 'data', 'date', 'dawn', 'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep',
  'deer', 'dime', 'dirt', 'dish', 'dive', 'dock', 'does', 'doll', 'done', 'door', 'dose', 'dot',
  'down', 'drag', 'draw', 'dream', 'dress', 'drew', 'drip', 'drop', 'drum', 'duck', 'dude', 'dull',
  'dust', 'duty', 'each', 'eagle', 'ear', 'earn', 'earth', 'ease', 'east', 'easy', 'eaten', 'edge',
  'edit', 'else', 'emit', 'empty', 'end', 'enemy', 'enjoy', 'enter', 'entry', 'envy', 'equal',
  'escape', 'even', 'ever', 'every', 'exact', 'except', 'excuse', 'exit', 'expert', 'explain',
  'face', 'fact', 'fail', 'fair', 'faith', 'fall', 'false', 'fame', 'family', 'famous', 'far',
  'farm', 'fast', 'fat', 'fate', 'fault', 'fear', 'feast', 'feed', 'feel', 'feet', 'fell',
  'fellow', 'fence', 'ferry', 'fetch', 'fever', 'few', 'fiber', 'field', 'fierce', 'fight',
  'figure', 'file', 'fill', 'film', 'final', 'find', 'fine', 'finger', 'finish', 'fire', 'firm',
  'first', 'fish', 'fit', 'five', 'fix', 'flag', 'flame', 'flash', 'flat', 'flavor', 'flee',
  'fleet', 'flesh', 'flight', 'float', 'flood', 'floor', 'flour', 'flow', 'fluent', 'fly',
  'focus', 'fog', 'fold', 'folk', 'follow', 'food', 'fool', 'foot', 'for', 'force', 'forest',
  'forget', 'fork', 'form', 'fort', 'forth', 'fortune', 'forward', 'found', 'frame', 'free',
  'freedom', 'freeze', 'fresh', 'friend', 'frog', 'from', 'front', 'frost', 'fruit', 'fuel',
  'full', 'fun', 'fund', 'funny', 'fur', 'furnace', 'further', 'future',
  // 5+ letters (common)
  'garden', 'garlic', 'gas', 'gate', 'gather', 'gave', 'gear', 'gem', 'general', 'gentle',
  'gift', 'girl', 'give', 'glad', 'glass', 'gleam', 'glide', 'globe', 'glory', 'glove',
  'glow', 'glue', 'go', 'goal', 'goat', 'gold', 'golf', 'gone', 'good', 'goose', 'gown',
  'grab', 'grace', 'grade', 'grain', 'grand', 'grant', 'grape', 'graph', 'grasp', 'grass',
  'grate', 'grave', 'gray', 'great', 'green', 'greet', 'grid', 'grief', 'grin', 'grind',
  'grip', 'groan', 'groom', 'ground', 'group', 'grove', 'grow', 'growth', 'guard', 'guess',
  'guest', 'guide', 'guilt', 'guitar', 'gulf', 'gum', 'gun', 'gut', 'guy', 'habit', 'hair',
  'half', 'hall', 'hand', 'handle', 'hang', 'happy', 'hard', 'harm', 'harp', 'harvest',
  'hat', 'hate', 'have', 'hawk', 'hay', 'hazard', 'head', 'heal', 'health', 'hear', 'heart',
  'heat', 'heavy', 'hedge', 'heel', 'height', 'held', 'helicopter', 'hell', 'hello', 'help',
  'hen', 'herb', 'herd', 'here', 'hero', 'hers', 'hide', 'high', 'hill', 'hint', 'hip',
  'hire', 'his', 'history', 'hit', 'hive', 'hobby', 'hold', 'hole', 'holiday', 'hollow',
  'holy', 'home', 'honest', 'honey', 'honor', 'hood', 'hook', 'hope', 'horizon', 'horn',
  'horse', 'host', 'hot', 'hotel', 'hour', 'house', 'how', 'huge', 'human', 'humor', 'hunger',
  'hunt', 'hurry', 'hurt', 'hut', 'ice', 'icon', 'idea', 'ideal', 'if', 'ill', 'image',
  'imagine', 'impact', 'inch', 'income', 'indeed', 'index', 'indoor', 'infant', 'info',
  'ink', 'inner', 'input', 'insect', 'inside', 'insist', 'instant', 'instead', 'instrument',
  'insult', 'intend', 'intense', 'interest', 'into', 'invent', 'invite', 'iron', 'island',
  'issue', 'it', 'item', 'its', 'itself', 'jacket', 'jail', 'jam', 'jar', 'jaw', 'jazz',
  'jeans', 'jet', 'jewel', 'job', 'join', 'joint', 'joke', 'jolly', 'journal', 'journey',
  'joy', 'judge', 'juice', 'jump', 'jungle', 'junior', 'just', 'keen', 'keep', 'kettle',
  'key', 'kick', 'kid', 'kill', 'kind', 'king', 'kiss', 'kitchen', 'kite', 'knee', 'knife',
  'knight', 'knit', 'knock', 'know', 'lab', 'label', 'labor', 'lace', 'lack', 'ladder',
  'lady', 'lake', 'lamp', 'land', 'lane', 'language', 'lantern', 'lap', 'large', 'laser',
  'last', 'late', 'laugh', 'launch', 'law', 'lawn', 'layer', 'lazy', 'lead', 'leaf',
  'league', 'lean', 'learn', 'leather', 'leave', 'lecture', 'left', 'leg', 'legal', 'lemon',
  'lend', 'length', 'lens', 'less', 'lesson', 'let', 'letter', 'level', 'library', 'lid',
  'lie', 'life', 'lift', 'light', 'like', 'likely', 'limb', 'limit', 'line', 'link', 'lion',
  'lip', 'liquid', 'list', 'listen', 'little', 'live', 'load', 'loan', 'local', 'lock',
  'log', 'lone', 'long', 'look', 'loose', 'lord', 'lose', 'loss', 'lost', 'lot', 'loud',
  'love', 'low', 'loyal', 'luck', 'luggage', 'lunch', 'lung', 'machine', 'mad', 'magic',
  'mail', 'main', 'major', 'make', 'male', 'mall', 'man', 'manage', 'manner', 'many', 'map',
  'march', 'mark', 'market', 'marry', 'mask', 'mass', 'master', 'match', 'mate', 'math',
  'matter', 'may', 'maybe', 'mayor', 'meal', 'mean', 'meant', 'measure', 'meat', 'media',
  'meet', 'melody', 'melt', 'member', 'memory', 'mental', 'mention', 'menu', 'mere', 'mess',
  'metal', 'meter', 'method', 'middle', 'might', 'mild', 'mile', 'milk', 'mill', 'mind',
  'mine', 'minor', 'mint', 'minute', 'mirror', 'miss', 'mistake', 'mix', 'mode', 'model',
  'modern', 'modest', 'mom', 'moment', 'money', 'monkey', 'month', 'mood', 'moon', 'moral',
  'more', 'morning', 'most', 'mother', 'motion', 'motor', 'mountain', 'mouse', 'mouth', 'move',
  'movie', 'much', 'mud', 'multiple', 'music', 'must', 'mutual', 'my', 'myself', 'nail',
  'name', 'narrow', 'nation', 'native', 'natural', 'nature', 'near', 'nearby', 'nearly',
  'neat', 'neck', 'need', 'needle', 'negative', 'neighbor', 'neither', 'nerve', 'nest',
  'net', 'network', 'neutral', 'never', 'new', 'news', 'next', 'nice', 'night', 'nine',
  'no', 'noble', 'nod', 'noise', 'none', 'noon', 'nor', 'north', 'nose', 'note', 'nothing',
  'notice', 'notion', 'novel', 'now', 'nuclear', 'number', 'nurse', 'nut', 'oak', 'oar',
  'oasis', 'obey', 'object', 'oblige', 'observe', 'obtain', 'obvious', 'occasion', 'ocean',
  'odd', 'of', 'off', 'offer', 'office', 'often', 'oil', 'old', 'olive', 'on', 'once', 'one',
  'onion', 'only', 'onto', 'open', 'opera', 'opinion', 'oppose', 'option', 'or', 'orange',
  'orbit', 'order', 'ordinary', 'organ', 'origin', 'other', 'ought', 'our', 'out', 'outer',
  'output', 'outside', 'oven', 'over', 'own', 'owner', 'pace', 'pack', 'page', 'pain', 'paint',
  'pair', 'palace', 'pale', 'palm', 'pan', 'panel', 'panic', 'paper', 'parade', 'parent',
  'park', 'part', 'party', 'pass', 'past', 'path', 'patient', 'pattern', 'pause', 'pay',
  'peace', 'peach', 'peak', 'pear', 'pebble', 'pen', 'pencil', 'people', 'pepper', 'perfect',
  'perform', 'perhaps', 'period', 'permit', 'person', 'pet', 'phase', 'phone', 'photo',
  'phrase', 'piano', 'pick', 'picture', 'piece', 'pig', 'pilot', 'pin', 'pink', 'pipe',
  'pitch', 'pizza', 'place', 'plain', 'plan', 'plane', 'planet', 'plant', 'plastic', 'plate',
  'play', 'player', 'pleasant', 'please', 'plenty', 'plot', 'plug', 'plum', 'plus', 'pocket',
  'poem', 'poet', 'point', 'polar', 'police', 'policy', 'polite', 'pond', 'pool', 'poor',
  'pop', 'popular', 'pork', 'port', 'pose', 'position', 'positive', 'possess', 'post',
  'pot', 'potato', 'pound', 'pour', 'powder', 'power', 'practical', 'praise', 'pray', 'precise',
  'predict', 'prefer', 'prepare', 'present', 'press', 'pretty', 'prevent', 'price', 'pride',
  'priest', 'primary', 'prime', 'prince', 'print', 'prior', 'prison', 'private', 'prize',
  'probably', 'problem', 'process', 'produce', 'product', 'profile', 'profit', 'program',
  'project', 'promise', 'prompt', 'proof', 'proper', 'property', 'propose', 'protect', 'proud',
  'prove', 'provide', 'public', 'publish', 'pull', 'pulse', 'pump', 'punch', 'punish',
  'pupil', 'purchase', 'pure', 'purple', 'purpose', 'push', 'put', 'puzzle', 'quality',
  'quarter', 'queen', 'question', 'quick', 'quiet', 'quit', 'quite', 'rabbit', 'race',
  'radio', 'rail', 'rain', 'raise', 'range', 'rank', 'rapid', 'rare', 'rate', 'rather',
  'raw', 'reach', 'react', 'read', 'ready', 'real', 'realm', 'rear', 'reason', 'rebel',
  'recall', 'recent', 'recipe', 'record', 'red', 'reduce', 'refer', 'reflect', 'reform',
  'refuse', 'regard', 'region', 'regret', 'regular', 'reject', 'relate', 'relax', 'release',
  'relief', 'rely', 'remain', 'remark', 'remember', 'remind', 'remote', 'remove', 'rent',
  'repair', 'repeat', 'replace', 'reply', 'report', 'represent', 'require', 'rescue',
  'research', 'reserve', 'resist', 'resolve', 'resource', 'respect', 'respond', 'rest',
  'result', 'return', 'reveal', 'review', 'reward', 'rice', 'rich', 'ride', 'ridge',
  'right', 'ring', 'rise', 'risk', 'river', 'road', 'roar', 'roast', 'robe', 'rock',
  'rocket', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rose', 'rough', 'round',
  'route', 'row', 'royal', 'rub', 'rude', 'rug', 'rule', 'run', 'rural', 'rush', 'sad',
  'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand', 'satellite', 'satisfy',
  'sauce', 'save', 'say', 'scale', 'scan', 'scar', 'scare', 'scene', 'school', 'science',
  'score', 'sea', 'search', 'season', 'seat', 'second', 'secret', 'section', 'secure',
  'see', 'seed', 'seek', 'seem', 'select', 'sell', 'send', 'sense', 'sentence', 'separate',
  'series', 'serious', 'serve', 'session', 'set', 'settle', 'seven', 'several', 'severe',
  'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'she', 'sheep',
  'sheet', 'shelf', 'shell', 'shield', 'shift', 'shine', 'ship', 'shirt', 'shock', 'shoe',
  'shoot', 'shop', 'shore', 'short', 'should', 'shout', 'show', 'shower', 'shut', 'sick',
  'side', 'sight', 'sign', 'signal', 'silent', 'silk', 'silver', 'similar', 'simple',
  'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site', 'situation', 'six',
  'size', 'skill', 'skin', 'skirt', 'sky', 'sleep', 'slice', 'slide', 'slight', 'slip',
  'slope', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake', 'snow',
  'so', 'soap', 'soccer', 'social', 'sock', 'soft', 'soil', 'solar', 'soldier', 'solid',
  'solve', 'some', 'son', 'song', 'soon', 'sorry', 'sort', 'soul', 'sound', 'soup', 'source',
  'south', 'space', 'spare', 'speak', 'special', 'speech', 'speed', 'spell', 'spend',
  'sphere', 'spill', 'spin', 'spirit', 'spite', 'split', 'spoke', 'spoon', 'sport', 'spot',
  'spray', 'spread', 'spring', 'square', 'stable', 'stage', 'stair', 'stand', 'star',
  'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal', 'steam', 'steel', 'steep',
  'steer', 'stem', 'step', 'stick', 'still', 'sting', 'stir', 'stock', 'stomach', 'stone',
  'stop', 'store', 'storm', 'story', 'stove', 'straight', 'strange', 'stream', 'street',
  'stress', 'stretch', 'strict', 'strike', 'string', 'strip', 'stroke', 'strong', 'student',
  'studio', 'study', 'stuff', 'stupid', 'style', 'subject', 'submit', 'subtle', 'succeed',
  'such', 'sudden', 'suffer', 'sugar', 'suggest', 'suit', 'summer', 'sun', 'super', 'supply',
  'support', 'suppose', 'sure', 'surface', 'surprise', 'surround', 'survey', 'survive',
  'suspect', 'swear', 'sweat', 'sweep', 'sweet', 'swim', 'swing', 'switch', 'symbol',
  'system', 'table', 'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tape', 'target',
  'task', 'taste', 'tax', 'tea', 'teach', 'team', 'tear', 'tech', 'tell', 'temper',
  'temple', 'tend', 'tennis', 'tent', 'term', 'terrible', 'test', 'text', 'than', 'thank',
  'that', 'the', 'their', 'them', 'theme', 'then', 'theory', 'there', 'these', 'they',
  'thick', 'thin', 'thing', 'think', 'third', 'this', 'those', 'though', 'thought',
  'thousand', 'threat', 'three', 'throat', 'through', 'throw', 'thumb', 'thunder', 'thus',
  'ticket', 'tide', 'tie', 'tiger', 'tight', 'till', 'time', 'tin', 'tiny', 'tip', 'tire',
  'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet', 'token', 'told', 'tomato',
  'tomorrow', 'ton', 'tone', 'tongue', 'tonight', 'too', 'tool', 'tooth', 'top', 'topic',
  'total', 'touch', 'tough', 'tour', 'toward', 'towel', 'tower', 'town', 'toy', 'trace',
  'track', 'trade', 'tradition', 'traffic', 'trail', 'train', 'transfer', 'trap', 'travel',
  'tray', 'treat', 'tree', 'trend', 'trial', 'tribe', 'trick', 'trip', 'troop', 'trouble',
  'truck', 'true', 'trust', 'truth', 'try', 'tube', 'tune', 'tunnel', 'turn', 'tutor',
  'twelve', 'twenty', 'twice', 'twin', 'two', 'type', 'typical', 'ugly', 'umbrella',
  'unable', 'uncle', 'under', 'understand', 'uniform', 'union', 'unique', 'unit', 'unite',
  'universe', 'unknown', 'unless', 'until', 'up', 'upon', 'upper', 'upset', 'urban', 'urge',
  'us', 'use', 'used', 'useful', 'user', 'usual', 'valley', 'value', 'van', 'variety',
  'various', 'vast', 'vegetable', 'vehicle', 'venture', 'verb', 'very', 'vest', 'via',
  'victim', 'victory', 'video', 'view', 'village', 'violin', 'virtual', 'virus', 'visible',
  'vision', 'visit', 'visual', 'vital', 'voice', 'volume', 'vote', 'voyage', 'wait', 'wake',
  'walk', 'wall', 'wander', 'want', 'war', 'warm', 'warn', 'wash', 'waste', 'watch', 'water',
  'wave', 'way', 'weak', 'wealth', 'wear', 'weather', 'web', 'wedding', 'week', 'weekend',
  'weigh', 'weird', 'welcome', 'well', 'west', 'wet', 'whale', 'what', 'wheat', 'wheel',
  'when', 'where', 'which', 'while', 'whisper', 'white', 'who', 'whole', 'whom', 'whose',
  'why', 'wide', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine', 'wing', 'winner',
  'winter', 'wipe', 'wire', 'wise', 'wish', 'with', 'within', 'without', 'wolf', 'woman',
  'wonder', 'wood', 'wooden', 'wool', 'word', 'work', 'worker', 'world', 'worry', 'worth',
  'would', 'wound', 'wrap', 'wrist', 'write', 'writer', 'wrong', 'yard', 'year', 'yellow',
  'yes', 'yet', 'yield', 'you', 'young', 'your', 'youth', 'zero', 'zone', 'zoo',
];

export const WORD_SET = new Set(WORDS.filter((w) => w.length >= 3 && w.length <= 8));

/** The dictionary longest-first (ties alphabetical): the autopilot tries big words first. */
export const WORDS_LONGEST = [...WORD_SET].sort((a, b) => b.length - a.length || (a < b ? -1 : 1));

/**
 * Resolve a spelled word that may contain wild stars: try every letter for each star
 * (at most two stars in a word) and return the first real word found, else null.
 */
export function resolveWord(spelled) {
  const letters = spelled.toLowerCase().split('');
  const stars = [];
  for (let i = 0; i < letters.length; i += 1) if (letters[i] === '*') stars.push(i);
  if (stars.length === 0) return WORD_SET.has(spelled.toLowerCase()) ? spelled.toLowerCase() : null;
  if (stars.length > 2) return null;
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const tryWord = (word) => (WORD_SET.has(word) ? word : null);
  if (stars.length === 1) {
    for (const c of alphabet) {
      const copy = letters.slice();
      copy[stars[0]] = c;
      const hit = tryWord(copy.join(''));
      if (hit) return hit;
    }
    return null;
  }
  for (const a of alphabet) {
    for (const b of alphabet) {
      const copy = letters.slice();
      copy[stars[0]] = a;
      copy[stars[1]] = b;
      const hit = tryWord(copy.join(''));
      if (hit) return hit;
    }
  }
  return null;
}

/** True when the spelled letters (wild stars allowed) form a real word. */
export function isWord(spelled) {
  return resolveWord(spelled) !== null;
}
