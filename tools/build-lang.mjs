// Builds data/bangla.json (Learn Bangla) and data/english.json (English word families) for the lesson player in app.js.
// Bangla lines need a native check before a big push (plan §20).
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const N = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
const bnCard = ([d, r, w, wr, e, en, hi]) => ({ d, r, w, wr, m: { en, hi, hinglish: en }, e, s: w ? `${d}... ${w}` : d, vl: 'bn' });
const bnWord = ([d, r, e, en, hi]) => ({ d, r, m: { en, hi, hinglish: en }, e, s: d, vl: 'bn' });
const bangla = [
  { id: 'swar', e: 'অ', name: N('स्वर: অ से ঔ', 'Vowels: অ to ঔ', 'Swar: অ se ঔ', 'স্বরবর্ণ: অ থেকে ঔ'), cards: [
    ['অ', 'o', 'অজগর', 'ojogor', '🐍', 'python', 'अजगर'], ['আ', 'a', 'আম', 'am', '🥭', 'mango', 'आम'], ['ই', 'i', 'ইঁদুর', 'indur', '🐭', 'mouse', 'चूहा'],
    ['ঈ', 'ii', 'ঈগল', 'igol', '🦅', 'eagle', 'चील'], ['উ', 'u', 'উট', 'ut', '🐫', 'camel', 'ऊँट'], ['ঊ', 'uu', 'ঊনিশ', 'unish', '🔢', 'nineteen · 19', 'उन्नीस'],
    ['ঋ', 'ri', 'ঋষি', 'rishi', '🧘', 'sage', 'ऋषि'], ['এ', 'e', 'একতারা', 'ektara', '🎸', 'one-string lute', 'इकतारा'], ['ঐ', 'oi', 'ঐরাবত', 'oirabot', '🐘', 'Airavat, the elephant', 'ऐरावत'],
    ['ও', 'o', 'ওল', 'ol', '🍠', 'yam', 'ज़मीकंद'], ['ঔ', 'ou', 'ঔষধ', 'oushodh', '💊', 'medicine', 'दवा']].map(bnCard) },
  { id: 'byanjan-1', e: 'ক', name: N('व्यंजन: ক से ঠ', 'Consonants: ক to ঠ', 'Vyanjan: ক se ঠ', 'ব্যঞ্জনবর্ণ: ক থেকে ঠ'), cards: [
    ['ক', 'k', 'কলা', 'kola', '🍌', 'banana', 'केला'], ['খ', 'kh', 'খরগোশ', 'khorgosh', '🐰', 'rabbit', 'खरगोश'], ['গ', 'g', 'গরু', 'goru', '🐄', 'cow', 'गाय'],
    ['ঘ', 'gh', 'ঘড়ি', 'ghori', '⏰', 'clock', 'घड़ी'], ['চ', 'ch', 'চশমা', 'chosma', '👓', 'glasses', 'चश्मा'], ['ছ', 'chh', 'ছাতা', 'chhata', '☂️', 'umbrella', 'छाता'],
    ['জ', 'j', 'জল', 'jol', '💧', 'water', 'पानी'], ['ঝ', 'jh', 'ঝুড়ি', 'jhuri', '🧺', 'basket', 'टोकरी'], ['ট', 'ṭ', 'টমেটো', 'tometo', '🍅', 'tomato', 'टमाटर'],
    ['ঠ', 'ṭh', 'ঠাকুমা', 'thakuma', '👵', 'grandma', 'दादी']].map(bnCard) },
  { id: 'byanjan-2', e: 'ত', name: N('व्यंजन: ড से ম', 'Consonants: ড to ম', 'Vyanjan: ড se ম', 'ব্যঞ্জনবর্ণ: ড থেকে ম'), cards: [
    ['ড', 'ḍ', 'ডিম', 'dim', '🥚', 'egg', 'अंडा'], ['ঢ', 'ḍh', 'ঢোল', 'dhol', '🥁', 'drum', 'ढोल'], ['ত', 't', 'তারা', 'tara', '⭐', 'star', 'तारा'],
    ['থ', 'th', 'থালা', 'thala', '🍽️', 'plate', 'थाली'], ['দ', 'd', 'দাঁত', 'dant', '🦷', 'tooth', 'दाँत'], ['ধ', 'dh', 'ধান', 'dhan', '🌾', 'rice plant', 'धान'],
    ['ন', 'n', 'নৌকা', 'nouka', '⛵', 'boat', 'नाव'], ['প', 'p', 'পাখি', 'pakhi', '🐦', 'bird', 'चिड़िया'], ['ফ', 'ph', 'ফুল', 'phul', '🌸', 'flower', 'फूल'],
    ['ব', 'b', 'বাঘ', 'bagh', '🐯', 'tiger', 'बाघ'], ['ভ', 'bh', 'ভালুক', 'bhaluk', '🐻', 'bear', 'भालू'], ['ম', 'm', 'মাছ', 'machh', '🐟', 'fish', 'मछली']].map(bnCard) },
  { id: 'byanjan-3', e: 'স', name: N('व्यंजन: র से হ', 'Consonants: র to হ', 'Vyanjan: র se হ', 'ব্যঞ্জনবর্ণ: র থেকে হ'), cards: [
    ['র', 'r', 'রং', 'rong', '🎨', 'colour', 'रंग'], ['ল', 'l', 'লেবু', 'lebu', '🍋', 'lemon', 'नींबू'], ['শ', 'sh', 'শসা', 'sosa', '🥒', 'cucumber', 'खीरा'],
    ['স', 's', 'সাপ', 'sap', '🐍', 'snake', 'साँप'], ['হ', 'h', 'হাতি', 'hati', '🐘', 'elephant', 'हाथी']].map(bnCard) },
  { id: 'parivaar', e: '👪', name: N('परिवार', 'Family', 'Parivaar', 'পরিবার'), cards: [
    ['মা', 'ma', '👩', 'mother', 'माँ'], ['বাবা', 'baba', '👨', 'father', 'पापा'], ['দাদা', 'dada', '👦', 'big brother', 'बड़ा भाई'],
    ['দিদি', 'didi', '👧', 'big sister', 'बड़ी बहन'], ['ঠাকুমা', 'thakuma', '👵', 'grandma (father’s mother)', 'दादी'], ['দাদু', 'dadu', '👴', 'grandpa', 'दादा']].map(bnWord) },
  { id: 'ginti', e: '১', name: N('गिनती 1–10', 'Numbers 1–10', 'Ginti 1–10', 'গোনা ১–১০'), cards: [
    ['এক', 'ek', '১', 'one · 1', 'एक'], ['দুই', 'dui', '২', 'two · 2', 'दो'], ['তিন', 'tin', '৩', 'three · 3', 'तीन'], ['চার', 'char', '৪', 'four · 4', 'चार'],
    ['পাঁচ', 'panch', '৫', 'five · 5', 'पाँच'], ['ছয়', 'chhoy', '৬', 'six · 6', 'छह'], ['সাত', 'sat', '৭', 'seven · 7', 'सात'], ['আট', 'at', '৮', 'eight · 8', 'आठ'],
    ['নয়', 'noy', '৯', 'nine · 9', 'नौ'], ['দশ', 'dosh', '১০', 'ten · 10', 'दस']].map(bnWord) },
  { id: 'rang', e: '🎨', name: N('रंग', 'Colours', 'Rang', 'রং'), cards: [
    ['লাল', 'lal', '🔴', 'red', 'लाल'], ['নীল', 'nil', '🔵', 'blue', 'नीला'], ['হলুদ', 'holud', '🟡', 'yellow', 'पीला'],
    ['সবুজ', 'sobuj', '🟢', 'green', 'हरा'], ['সাদা', 'sada', '⚪', 'white', 'सफ़ेद'], ['কালো', 'kalo', '⚫', 'black', 'काला']].map(bnWord) },
  { id: 'kotha', e: '🙏', name: N('छोटी बातें', 'Little words', 'Chhoti baatein', 'ছোট কথা'), cards: [
    ['নমস্কার', 'nomoskar', '🙏', 'hello (namaste)', 'नमस्ते'], ['ধন্যবাদ', 'dhonnobad', '😊', 'thank you', 'धन्यवाद'], ['হ্যাঁ', 'hyan', '👍', 'yes', 'हाँ'],
    ['না', 'na', '👎', 'no', 'नहीं'], ['জল খাব', 'jol khabo', '💧', 'I want water', 'पानी पीना है'], ['আমি ভালো আছি', 'ami bhalo achhi', '😄', 'I am fine', 'मैं ठीक हूँ']].map(bnWord) },
];
const FAM = [
  ['at', [['cat', '🐱', 'बिल्ली', 'বিড়াল'], ['hat', '🎩', 'टोपी', 'টুপি'], ['bat', '🦇', 'चमगादड़', 'বাদুড়'], ['rat', '🐀', 'चूहा', 'ইঁদুর']]],
  ['an', [['can', '🥫', 'डिब्बा', 'কৌটো'], ['pan', '🍳', 'कड़ाही', 'কড়াই'], ['man', '👨', 'आदमी', 'লোক'], ['van', '🚐', 'वैन गाड़ी', 'ভ্যান গাড়ি']]],
  ['en', [['hen', '🐔', 'मुर्गी', 'মুরগি'], ['pen', '🖊️', 'पेन', 'কলম'], ['ten', '🔟', 'दस', 'দশ'], ['men', '👬', 'आदमी लोग', 'লোকেরা']]],
  ['og', [['dog', '🐶', 'कुत्ता', 'কুকুর'], ['frog', '🐸', 'मेंढक', 'ব্যাং'], ['fog', '🌫️', 'कोहरा', 'কুয়াশা'], ['jog', '🏃', 'धीरे दौड़ना', 'আস্তে দৌড়ানো']]],
  ['ig', [['pig', '🐷', 'सूअर', 'শূকর'], ['dig', '⛏️', 'खोदना', 'খোঁড়া'], ['big', '🐘', 'बड़ा', 'বড়']]],
  ['ug', [['bug', '🐛', 'कीड़ा', 'পোকা'], ['mug', '☕', 'मग', 'মগ'], ['hug', '🤗', 'गले लगाना', 'জড়িয়ে ধরা']]],
  ['un', [['sun', '☀️', 'सूरज', 'সূর্য'], ['run', '🏃', 'दौड़ना', 'দৌড়ানো'], ['bun', '🍞', 'बन', 'বান রুটি'], ['fun', '🎉', 'मज़ा', 'মজা']]],
  ['ot', [['hot', '🔥', 'गरम', 'গরম'], ['pot', '🍯', 'बर्तन', 'হাঁড়ি'], ['dot', '⚫', 'बिंदी', 'বিন্দু'], ['cot', '🛏️', 'खाट', 'খাট']]],
];
const english = FAM.map(([f, ws]) => ({ id: f, e: `-${f}`, name: N(`-${f} वाले शब्द`, `Words with -${f}`, `-${f} wale shabd`, `-${f} দিয়ে শব্দ`),
  cards: ws.map(([w, e, hi, bn]) => ({ d: w, r: `${w.slice(0, w.length - 2)} + ${f}`, m: { en: `${w.slice(0, w.length - 2)} + ${f} = ${w}`, hi, hinglish: hi, bn }, e, s: `${f}... ${w}`, vl: 'en' })) }));
// Spanish and French: first words for little ones (needs a quick check by a speaker before a big push)
const M = { // meaning: [en, hi, bn]
  hello: ['hello', 'नमस्ते', 'হ্যালো'], bye: ['bye-bye', 'टाटा, फिर मिलेंगे', 'টাটা'], thanks: ['thank you', 'धन्यवाद', 'ধন্যবাদ'], please: ['please', 'प्लीज़', 'দয়া করে'],
  yes: ['yes', 'हाँ', 'হ্যাঁ'], no: ['no', 'नहीं', 'না'], morning: ['good morning', 'सुप्रभात', 'সুপ্রভাত'], night: ['good night', 'शुभ रात्रि', 'শুভরাত্রি'],
  red: ['red', 'लाल', 'লাল'], blue: ['blue', 'नीला', 'নীল'], yellow: ['yellow', 'पीला', 'হলুদ'], green: ['green', 'हरा', 'সবুজ'], white: ['white', 'सफ़ेद', 'সাদা'], black: ['black', 'काला', 'কালো'], orange: ['orange', 'नारंगी', 'কমলা'], pink: ['pink', 'गुलाबी', 'গোলাপি'],
  dog: ['dog', 'कुत्ता', 'কুকুর'], cat: ['cat', 'बिल्ली', 'বিড়াল'], cow: ['cow', 'गाय', 'গরু'], bird: ['bird', 'चिड़िया', 'পাখি'], fish: ['fish', 'मछली', 'মাছ'], horse: ['horse', 'घोड़ा', 'ঘোড়া'], lion: ['lion', 'शेर', 'সিংহ'], elephant: ['elephant', 'हाथी', 'হাতি'],
  apple: ['apple', 'सेब', 'আপেল'], banana: ['banana', 'केला', 'কলা'], grapes: ['grapes', 'अंगूर', 'আঙুর'], orangef: ['orange (fruit)', 'संतरा', 'কমলালেবু'], strawberry: ['strawberry', 'स्ट्रॉबेरी', 'স্ট্রবেরি'], watermelon: ['watermelon', 'तरबूज़', 'তরমুজ'],
  mom: ['mummy', 'मम्मी', 'মা'], dad: ['papa', 'पापा', 'বাবা'], brother: ['brother', 'भाई', 'ভাই'], sister: ['sister', 'बहन', 'বোন'], grandma: ['grandma', 'दादी/नानी', 'ঠাকুমা/দিদিমা'], grandpa: ['grandpa', 'दादा/नाना', 'দাদু'],
};
const NUMS = [['one', 'एक', 'এক'], ['two', 'दो', 'দুই'], ['three', 'तीन', 'তিন'], ['four', 'चार', 'চার'], ['five', 'पाँच', 'পাঁচ'], ['six', 'छह', 'ছয়'], ['seven', 'सात', 'সাত'], ['eight', 'आठ', 'আট'], ['nine', 'नौ', 'নয়'], ['ten', 'दस', 'দশ']];
const card = (vl) => ([d, r, e, k]) => { const [en, hi, bn] = M[k]; return { d, r, m: { en, hi, hinglish: en, bn }, e, s: d, vl }; };
const nums = (vl, ws) => ws.map(([d, r], i) => ({ d, r, m: { en: `${NUMS[i][0]} · ${i + 1}`, hi: NUMS[i][1], hinglish: `${NUMS[i][0]} · ${i + 1}`, bn: NUMS[i][2] }, e: String(i + 1), s: d, vl }));
const T = (vl, sets) => sets.map(([id, e, name, cards]) => ({ id, e, name, cards: id === 'numbers' ? nums(vl, cards) : cards.map(card(vl)) }));
const NAMES = {
  hi: N('नमस्ते!', 'Hello!', 'Namaste!', 'নমস্কার!'), numbers: N('गिनती 1–10', 'Numbers 1–10', 'Ginti 1–10', 'গোনা ১–১০'), colours: N('रंग', 'Colours', 'Rang', 'রং'),
  animals: N('जानवर', 'Animals', 'Janwar', 'পশুপাখি'), fruits: N('फल', 'Fruits', 'Phal', 'ফল'), family: N('परिवार', 'Family', 'Parivaar', 'পরিবার'),
};
const spanish = T('es', [
  ['hi', '👋', NAMES.hi, [['hola', 'o-la', '👋', 'hello'], ['adiós', 'a-dee-os', '🚪', 'bye'], ['gracias', 'gra-see-as', '🙏', 'thanks'], ['por favor', 'por fa-vor', '😊', 'please'], ['sí', 'see', '👍', 'yes'], ['no', 'no', '👎', 'no'], ['buenos días', 'bwe-nos dee-as', '☀️', 'morning'], ['buenas noches', 'bwe-nas no-ches', '🌙', 'night']]],
  ['numbers', '1', NAMES.numbers, [['uno', 'oo-no'], ['dos', 'dos'], ['tres', 'tres'], ['cuatro', 'kwa-tro'], ['cinco', 'seen-ko'], ['seis', 'says'], ['siete', 'see-e-te'], ['ocho', 'o-cho'], ['nueve', 'nwe-ve'], ['diez', 'dee-es']]],
  ['colours', '🎨', NAMES.colours, [['rojo', 'ro-kho', '🔴', 'red'], ['azul', 'a-sool', '🔵', 'blue'], ['amarillo', 'a-ma-ree-yo', '🟡', 'yellow'], ['verde', 'ver-de', '🟢', 'green'], ['blanco', 'blan-ko', '⚪', 'white'], ['negro', 'ne-gro', '⚫', 'black'], ['naranja', 'na-ran-kha', '🟠', 'orange'], ['rosa', 'ro-sa', '🌸', 'pink']]],
  ['animals', '🐶', NAMES.animals, [['perro', 'pe-rro', '🐶', 'dog'], ['gato', 'ga-to', '🐱', 'cat'], ['vaca', 'va-ka', '🐄', 'cow'], ['pájaro', 'pa-kha-ro', '🐦', 'bird'], ['pez', 'pes', '🐟', 'fish'], ['caballo', 'ka-ba-yo', '🐴', 'horse'], ['león', 'le-on', '🦁', 'lion'], ['elefante', 'e-le-fan-te', '🐘', 'elephant']]],
  ['fruits', '🍎', NAMES.fruits, [['manzana', 'man-sa-na', '🍎', 'apple'], ['plátano', 'pla-ta-no', '🍌', 'banana'], ['uvas', 'oo-vas', '🍇', 'grapes'], ['naranja', 'na-ran-kha', '🍊', 'orangef'], ['fresa', 'fre-sa', '🍓', 'strawberry'], ['sandía', 'san-dee-a', '🍉', 'watermelon']]],
  ['family', '👪', NAMES.family, [['mamá', 'ma-ma', '👩', 'mom'], ['papá', 'pa-pa', '👨', 'dad'], ['hermano', 'er-ma-no', '👦', 'brother'], ['hermana', 'er-ma-na', '👧', 'sister'], ['abuela', 'a-bwe-la', '👵', 'grandma'], ['abuelo', 'a-bwe-lo', '👴', 'grandpa']]],
]);
const french = T('fr', [
  ['hi', '👋', NAMES.hi, [['bonjour', 'bon-zhoor', '👋', 'hello'], ['au revoir', 'o ruh-vwar', '🚪', 'bye'], ['merci', 'mer-see', '🙏', 'thanks'], ['s’il te plaît', 'seel tuh pleh', '😊', 'please'], ['oui', 'wee', '👍', 'yes'], ['non', 'noh', '👎', 'no'], ['bonne nuit', 'bon nwee', '🌙', 'night']]],
  ['numbers', '1', NAMES.numbers, [['un', 'uh', ], ['deux', 'duh'], ['trois', 'trwa'], ['quatre', 'katr'], ['cinq', 'sank'], ['six', 'sees'], ['sept', 'set'], ['huit', 'weet'], ['neuf', 'nuhf'], ['dix', 'dees']]],
  ['colours', '🎨', NAMES.colours, [['rouge', 'roozh', '🔴', 'red'], ['bleu', 'bluh', '🔵', 'blue'], ['jaune', 'zhohn', '🟡', 'yellow'], ['vert', 'vair', '🟢', 'green'], ['blanc', 'blah', '⚪', 'white'], ['noir', 'nwar', '⚫', 'black'], ['orange', 'o-ronzh', '🟠', 'orange'], ['rose', 'roz', '🌸', 'pink']]],
  ['animals', '🐶', NAMES.animals, [['chien', 'shyen', '🐶', 'dog'], ['chat', 'sha', '🐱', 'cat'], ['vache', 'vash', '🐄', 'cow'], ['oiseau', 'wa-zo', '🐦', 'bird'], ['poisson', 'pwa-son', '🐟', 'fish'], ['cheval', 'shuh-val', '🐴', 'horse'], ['lion', 'lee-on', '🦁', 'lion'], ['éléphant', 'ay-lay-fon', '🐘', 'elephant']]],
  ['fruits', '🍎', NAMES.fruits, [['pomme', 'pom', '🍎', 'apple'], ['banane', 'ba-nan', '🍌', 'banana'], ['raisin', 'ray-zan', '🍇', 'grapes'], ['orange', 'o-ronzh', '🍊', 'orangef'], ['fraise', 'frez', '🍓', 'strawberry'], ['pastèque', 'pas-tek', '🍉', 'watermelon']]],
  ['family', '👪', NAMES.family, [['maman', 'ma-mon', '👩', 'mom'], ['papa', 'pa-pa', '👨', 'dad'], ['frère', 'frair', '👦', 'brother'], ['sœur', 'sur', '👧', 'sister'], ['mamie', 'ma-mee', '👵', 'grandma'], ['papi', 'pa-pee', '👴', 'grandpa']]],
]);

// recorded voice (macOS `say` + `lame`, like scripts/gen-hindi.mjs); only missing clips are made
const VOICE = { bn: ['Piya', '118'], en: ['Samantha', '125'], es: ['Paulina', '125'], fr: ['Thomas', '125'] };
let made = 0;
const record = (track, lessons) => {
  fs.mkdirSync(`audio/${track}`, { recursive: true });
  lessons.forEach((l) => l.cards.forEach((c, i) => {
    const f = `audio/${track}/${l.id}-${i}.mp3`; c.a = f;
    if (fs.existsSync(f) && fs.statSync(f).size > 500) return;
    const aiff = `/tmp/nt-${track}.aiff`; const [v, r] = VOICE[c.vl];
    // Piya (Bangla) ignores the speed setting: add a pause after the letter and slow the clip with ffmpeg
    const text = c.vl === 'bn' ? c.s.replace('... ', ' [[slnc 450]] ') : c.s;
    execFileSync('say', ['-v', v, '-r', r, '-o', aiff, text]);
    let src = aiff;
    if (c.vl === 'bn') { src = `/tmp/nt-${track}.wav`; execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', aiff, '-filter:a', 'atempo=0.8', src]); }
    execFileSync('lame', ['--quiet', '-m', 'm', '--resample', '22.05', '-V', '7', src, f]);
    made++;
  }));
};
if (!process.argv.includes('--no-audio')) { record('bn', bangla); record('en', english); record('es', spanish); record('fr', french); }
fs.writeFileSync('data/spanish.json', JSON.stringify(spanish));
fs.writeFileSync('data/french.json', JSON.stringify(french));
fs.writeFileSync('data/bangla.json', JSON.stringify(bangla));
fs.writeFileSync('data/english.json', JSON.stringify(english));
console.log('clips made', made, 'spanish', spanish.map((l) => l.cards.length).join(','), 'french', french.map((l) => l.cards.length).join(','), 'bangla', bangla.map((l) => l.cards.length).join(','), 'english', english.map((l) => l.cards.length).join(','));
