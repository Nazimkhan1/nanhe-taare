// Builds data/bangla.json (Learn Bangla) and data/english.json (English word families) for the lesson player in app.js.
// Bangla lines need a native check before a big push (plan §20).
import fs from 'node:fs';
const N = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
const bnCard = ([d, r, w, wr, e, en, hi]) => ({ d, r, w, wr, m: { en, hi, hinglish: en }, e, s: w ? `${d}। ${w}` : d, vl: 'bn' });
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
  cards: ws.map(([w, e, hi, bn]) => ({ d: w, r: `${w.slice(0, w.length - 2)} + ${f}`, m: { en: `${w.slice(0, w.length - 2)} + ${f} = ${w}`, hi, hinglish: hi, bn }, e, s: `${f}. ${w}`, vl: 'en' })) }));
fs.writeFileSync('data/bangla.json', JSON.stringify(bangla));
fs.writeFileSync('data/english.json', JSON.stringify(english));
console.log('bangla', bangla.map((l) => l.cards.length).join(','), 'english', english.map((l) => l.cards.length).join(','));
