// Learn Hindi track (ROADMAP Phase 1, step 1): 9 short lessons, letter → matra → words, explained in English for
// children of Indian families abroad, with a recorded Hindi voice (macOS "Lekha", same voice as nextgrade.in/kids).
//   node scripts/gen-hindi.mjs          → data/hindi.json + audio/hi/*.mp3 (only missing clips are recorded)
// Needs macOS `say` + `lame`. Each clip is a few KB (mono 22 kHz), so the app stays small.
// Card: d = Devanagari (big), r = how to say it in Roman letters, h = English sound hint, w = example word,
// wr = its Roman spelling, m = meaning { en, bn }, e = picture (emoji), s = what the voice says.
import { writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const L = (id, e, name, cards) => ({ id, e, name, cards });
const N = (hi, en, hinglish, bn) => ({ hi, en, hinglish, bn });
// letter card: [letter, roman, hint, word, wordRoman, meaningEn, meaningBn, emoji]
const lt = ([d, r, h, w, wr, en, bn, e]) => ({ d, r, h, w, wr, m: { en, bn }, e, s: w ? `${d}। ${w}` : d });
// word card: [word, roman, meaningEn, meaningBn, emoji]
const wd = ([d, r, en, bn, e]) => ({ d, r, m: { en, bn }, e, s: d });

const LESSONS = [
  L('swar', 'अ', N('स्वर: अ से अः', 'Vowels: अ to अः', 'Swar: अ se अः', 'স্বরবর্ণ: অ থেকে অঃ'), [
    ['अ', 'a', 'short “a”, as in about', 'अनानास', 'anaanaas', 'pineapple', 'আনারস', '🍍'],
    ['आ', 'aa', 'long “aa”, as in father', 'आम', 'aam', 'mango', 'আম', '🥭'],
    ['इ', 'i', 'short “i”, as in sit', 'इंजन', 'injan', 'engine', 'ইঞ্জিন', '🚂'],
    ['ई', 'ee', 'long “ee”, as in see', 'ईंट', 'eent', 'brick', 'ইট', '🧱'],
    ['उ', 'u', 'short “u”, as in put', 'उल्लू', 'ulloo', 'owl', 'পেঁচা', '🦉'],
    ['ऊ', 'oo', 'long “oo”, as in moon', 'ऊन', 'oon', 'wool', 'উল', '🧶'],
    ['ऋ', 'ri', '“ri”, as in the start of rhythm', 'ऋषि', 'rishi', 'wise old sage', 'ঋষি', '👴'],
    ['ए', 'e', '“e”, as in they', 'एक', 'ek', 'one', 'এক', '1️⃣'],
    ['ऐ', 'ai', '“ai”, as in bat', 'ऐनक', 'ainak', 'glasses', 'চশমা', '👓'],
    ['ओ', 'o', '“o”, as in go', 'ओस', 'os', 'dew drops', 'শিশির', '💧'],
    ['औ', 'au', '“au”, as in saw', 'औरत', 'aurat', 'woman', 'মহিলা', '👩'],
    ['अं', 'an', 'a soft “n” through the nose, as in hung', 'अंगूर', 'angoor', 'grapes', 'আঙুর', '🍇'],
    ['अः', 'ah', '“a” with a little breath “h” at the end', '', '', '', '', 'अः'],
  ].map(lt)),
  L('vyanjan-1', 'क', N('व्यंजन: क से ञ', 'Consonants: क to ञ', 'Vyanjan: क se ञ', 'ব্যঞ্জন: क থেকে ञ'), [
    ['क', 'ka', '“k”, as in skip', 'कमल', 'kamal', 'lotus', 'পদ্ম', '🪷'],
    ['ख', 'kha', '“k” with a puff of air', 'खरगोश', 'khargosh', 'rabbit', 'খরগোশ', '🐇'],
    ['ग', 'ga', '“g”, as in go', 'गाय', 'gaay', 'cow', 'গরু', '🐄'],
    ['घ', 'gha', '“g” with a puff of air', 'घड़ी', 'ghadi', 'clock', 'ঘড়ি', '⏰'],
    ['ङ', 'nga', '“ng”, as in sing', '', '', '', '', 'ङ'],
    ['च', 'cha', '“ch”, as in chair', 'चम्मच', 'chammach', 'spoon', 'চামচ', '🥄'],
    ['छ', 'chha', '“ch” with a puff of air', 'छाता', 'chhaata', 'umbrella', 'ছাতা', '☂️'],
    ['ज', 'ja', '“j”, as in jam', 'जहाज़', 'jahaaz', 'ship', 'জাহাজ', '🚢'],
    ['झ', 'jha', '“j” with a puff of air', 'झंडा', 'jhanda', 'flag', 'পতাকা', '🚩'],
    ['ञ', 'nya', '“ny”, as in canyon', '', '', '', '', 'ञ'],
  ].map(lt)),
  L('vyanjan-2', 'ट', N('व्यंजन: ट से न', 'Consonants: ट to न', 'Vyanjan: ट se न', 'ব্যঞ্জন: ट থেকে न'), [
    ['ट', 'ṭa', 'hard “t”: tongue curled back, as in top', 'टमाटर', 'tamaatar', 'tomato', 'টমেটো', '🍅'],
    ['ठ', 'ṭha', 'hard “t” with a puff of air', 'ठेला', 'thela', 'handcart', 'ঠেলাগাড়ি', '🛒'],
    ['ड', 'ḍa', 'hard “d”: tongue curled back, as in dog', 'डमरू', 'damroo', 'little drum', 'ডমরু', '🥁'],
    ['ढ', 'ḍha', 'hard “d” with a puff of air', 'ढोल', 'dhol', 'big drum', 'ঢোল', '🪘'],
    ['ण', 'ṇa', 'hard “n”: tongue curled back', '', '', '', '', 'ण'],
    ['त', 'ta', 'soft “t”: tongue touches the teeth', 'तारा', 'taara', 'star', 'তারা', '⭐'],
    ['थ', 'tha', 'soft “t” with a puff of air (not “th” in the)', 'थाली', 'thaali', 'plate', 'থালা', '🍽️'],
    ['द', 'da', 'soft “d”: tongue touches the teeth', 'दरवाज़ा', 'darwaaza', 'door', 'দরজা', '🚪'],
    ['ध', 'dha', 'soft “d” with a puff of air', 'धनुष', 'dhanush', 'bow', 'ধনুক', '🏹'],
    ['न', 'na', '“n”, as in nose', 'नल', 'nal', 'water tap', 'কল', '🚰'],
  ].map(lt)),
  L('vyanjan-3', 'प', N('व्यंजन: प से ज्ञ', 'Consonants: प to ज्ञ', 'Vyanjan: प se ज्ञ', 'ব্যঞ্জন: प থেকে ज्ञ'), [
    ['प', 'pa', '“p”, as in spin', 'पतंग', 'patang', 'kite', 'ঘুড়ি', '🪁'],
    ['फ', 'pha', '“p” with a puff of air (often said “f”)', 'फल', 'phal', 'fruit', 'ফল', '🍉'],
    ['ब', 'ba', '“b”, as in ball', 'बतख', 'batakh', 'duck', 'হাঁস', '🦆'],
    ['भ', 'bha', '“b” with a puff of air', 'भालू', 'bhaaloo', 'bear', 'ভালুক', { img: 'img/kids/bear.svg' }],
    ['म', 'ma', '“m”, as in mother', 'मछली', 'machhli', 'fish', 'মাছ', '🐟'],
    ['य', 'ya', '“y”, as in yes', 'योग', 'yog', 'yoga', 'যোগ', '🧘'],
    ['र', 'ra', 'a light, tapped “r”', 'रेल', 'rel', 'train', 'রেল', '🚆'],
    ['ल', 'la', '“l”, as in leaf', 'लाल', 'laal', 'red', 'লাল', '🔴'],
    ['व', 'va', 'between “v” and “w”', 'वन', 'van', 'forest', 'বন', '🌳'],
    ['श', 'sha', '“sh”, as in ship', 'शेर', 'sher', 'lion', 'সিংহ', { img: 'img/kids/lion.svg' }],
    ['ष', 'ṣha', '“sh” with the tongue curled back', 'षट्कोण', 'shatkon', 'hexagon', 'ষড়ভুজ', '⬡'],
    ['स', 'sa', '“s”, as in sun', 'सेब', 'seb', 'apple', 'আপেল', '🍎'],
    ['ह', 'ha', '“h”, as in hat', 'हाथी', 'haathi', 'elephant', 'হাতি', '🐘'],
    ['क्ष', 'ksha', 'क + ष joined: “ksh”', 'कक्षा', 'kaksha', 'classroom', 'শ্রেণিকক্ষ', '🏫'],
    ['त्र', 'tra', 'त + र joined: “tr”', 'त्रिशूल', 'trishool', 'trident', 'ত্রিশূল', '🔱'],
    ['ज्ञ', 'gya', 'ज + ञ joined: said “gy”', 'ज्ञान', 'gyaan', 'knowledge', 'জ্ঞান', '📚'],
  ].map(lt)),
  L('matra', 'का', N('मात्राएँ: का कि की', 'Vowel signs: का कि की', 'Matraein: का कि की', 'মাত্রা: का कि की'), [
    ['क', 'ka', 'a letter alone already says “a”', '', '', '', '', 'क'],
    ['का', 'kaa', 'क + ा (aa sign after the letter)', 'काला', 'kaala', 'black', 'কালো', '⚫'],
    ['कि', 'ki', 'क + ि (short i sign comes BEFORE the letter)', 'किताब', 'kitaab', 'book', 'বই', '📖'],
    ['की', 'kee', 'क + ी (long ee sign after the letter)', 'कीड़ा', 'keeda', 'bug', 'পোকা', '🐛'],
    ['कु', 'ku', 'क + ु (short u sign under the letter)', 'कुत्ता', 'kutta', 'dog', 'কুকুর', '🐕'],
    ['कू', 'koo', 'क + ू (long oo sign under the letter)', 'कूलर', 'koolar', 'cooler fan', 'কুলার', '🌀'],
    ['के', 'ke', 'क + े (e sign on top)', 'केला', 'kela', 'banana', 'কলা', '🍌'],
    ['कै', 'kai', 'क + ै (ai sign: two lines on top)', 'कैमरा', 'kaimra', 'camera', 'ক্যামেরা', '📷'],
    ['को', 'ko', 'क + ो (o sign: ा with a line on top)', 'कोयल', 'koyal', 'cuckoo bird', 'কোকিল', '🐦'],
    ['कौ', 'kau', 'क + ौ (au sign: ा with two lines on top)', 'कौआ', 'kauaa', 'crow', 'কাক', '🐦‍⬛'],
    ['कं', 'kan', 'क + ं (dot on top = soft nose “n”)', 'कंघी', 'kanghi', 'comb', 'চিরুনি', '🪮'],
  ].map(lt)),
  L('shabd-1', 'घर', N('पहले शब्द', 'First words', 'Pehle shabd', 'প্রথম শব্দ'), [
    ['घर', 'ghar', 'house', 'বাড়ি', '🏠'], ['जल', 'jal', 'water', 'জল', '💧'], ['बस', 'bas', 'bus', 'বাস', '🚌'],
    ['कप', 'kap', 'cup', 'কাপ', '☕'], ['कमल', 'kamal', 'lotus', 'পদ্ম', '🪷'], ['मटर', 'matar', 'peas', 'মটর', '🫛'],
    ['नमक', 'namak', 'salt', 'নুন', '🧂'], ['सड़क', 'sadak', 'road', 'রাস্তা', '🛣️'], ['शहर', 'shahar', 'city', 'শহর', '🏙️'],
    ['बतख', 'batakh', 'duck', 'হাঁস', '🦆'],
  ].map(wd)),
  L('shabd-2', 'आम', N('मात्रा वाले शब्द', 'Words with vowel signs', 'Matra wale shabd', 'মাত্রা দেওয়া শব্দ'), [
    ['आम', 'aam', 'mango', 'আম', '🥭'], ['नाक', 'naak', 'nose', 'নাক', '👃'], ['कान', 'kaan', 'ear', 'কান', '👂'],
    ['दूध', 'doodh', 'milk', 'দুধ', '🥛'], ['पानी', 'paani', 'water', 'জল', '🚰'], ['रोटी', 'roti', 'flatbread', 'রুটি', '🫓'],
    ['चाय', 'chaay', 'tea', 'চা', '🍵'], ['केला', 'kela', 'banana', 'কলা', '🍌'], ['मोर', 'mor', 'peacock', 'ময়ূর', '🦚'],
    ['फूल', 'phool', 'flower', 'ফুল', '🌸'], ['चिड़िया', 'chidiya', 'little bird', 'পাখি', '🐦'], ['बिल्ली', 'billi', 'cat', 'বিড়াল', '🐈'],
  ].map(wd)),
  L('parivaar', '🙏', N('परिवार और नमस्ते', 'Family and greetings', 'Parivaar aur namaste', 'পরিবার আর নমস্কার'), [
    ['नमस्ते', 'namaste', 'hello (with folded hands)', 'নমস্কার', '🙏'], ['धन्यवाद', 'dhanyavaad', 'thank you', 'ধন্যবাদ', '😊'],
    ['माँ', 'maa', 'mother', 'মা', '👩'], ['पापा', 'papa', 'father', 'বাবা', '👨'],
    ['दादा', 'daada', 'grandfather (father’s father)', 'ঠাকুরদা', '👴'], ['दादी', 'daadi', 'grandmother (father’s mother)', 'ঠাকুমা', '👵'],
    ['नाना', 'naana', 'grandfather (mother’s father)', 'দাদু', '👴'], ['नानी', 'naani', 'grandmother (mother’s mother)', 'দিদিমা', '👵'],
    ['भैया', 'bhaiya', 'big brother', 'দাদা', '👦'], ['दीदी', 'didi', 'big sister', 'দিদি', '👧'],
    ['प्यार', 'pyaar', 'love', 'ভালোবাসা', '❤️'], ['खाना', 'khaana', 'food', 'খাবার', '🍛'],
  ].map(wd)),
  L('ginti', '१', N('हिंदी गिनती 1–10', 'Hindi numbers 1–10', 'Hindi ginti 1–10', 'হিন্দি সংখ্যা ১–১০'), [
    ['एक', 'ek', 'one · 1', 'এক', '१'], ['दो', 'do', 'two · 2', 'দুই', '२'], ['तीन', 'teen', 'three · 3', 'তিন', '३'],
    ['चार', 'chaar', 'four · 4', 'চার', '४'], ['पाँच', 'paanch', 'five · 5', 'পাঁচ', '५'], ['छह', 'chhah', 'six · 6', 'ছয়', '६'],
    ['सात', 'saat', 'seven · 7', 'সাত', '७'], ['आठ', 'aath', 'eight · 8', 'আট', '८'], ['नौ', 'nau', 'nine · 9', 'নয়', '९'],
    ['दस', 'das', 'ten · 10', 'দশ', '१०'],
  ].map(wd)),
];

// ---- record the voice (only clips that are missing) ----
mkdirSync('audio/hi', { recursive: true });
let made = 0;
for (const l of LESSONS) {
  l.cards.forEach((c, i) => {
    if (typeof c.e === 'object') { c.img = c.e.img; c.e = ''; }
    const f = `audio/hi/${l.id}-${i}.mp3`;
    c.a = f;
    if (existsSync(f) && statSync(f).size > 1000) return;
    const aiff = `/tmp/nt-${l.id}-${i}.aiff`;
    execFileSync('say', ['-v', 'Lekha', '-r', '135', '-o', aiff, c.s]);
    execFileSync('lame', ['--quiet', '-m', 'm', '--resample', '22.05', '-V', '7', aiff, f]);
    made++;
  });
}
writeFileSync('data/hindi.json', JSON.stringify(LESSONS));
console.log(`${LESSONS.length} lessons, ${LESSONS.reduce((n, l) => n + l.cards.length, 0)} cards, ${made} clips recorded`);
