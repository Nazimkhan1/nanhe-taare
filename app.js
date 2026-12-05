/* Nanhe Taare (नन्हे तारे · ছোট্ট তারা) — kids learning app for every child in the world (plan: MY-PLANS/kids-app).
   One page, hash routes: #welcome #ghar #seekho #khelo #likho #rang #gaao #kahani #inaam #mummy-papa.
   Everything stays on the phone (localStorage: nt-lang, nt-profile, nt-stars, nt-settings). No login, no ads. */
(() => {
  'use strict';
  const LANGS = ['hi', 'en', 'hinglish', 'bn'];
  const LNAME = { hi: 'हिंदी', en: 'English', hinglish: 'Hinglish', bn: 'বাংলা' };
  const HTML_LANG = { hi: 'hi', en: 'en-IN', hinglish: 'hi-Latn', bn: 'bn' };
  const VOICE_LANG = { hi: 'hi-IN', en: 'en-IN', hinglish: 'hi-IN', bn: 'bn-IN', es: 'es-ES', fr: 'fr-FR' };

  // Up to 4 children on one phone. Child 1 keeps the plain keys (so old data and the cloud save keep working);
  // children 2–4 get their own copy of every per-child key: nt-k2-stars, nt-k3-profile, ... Language, settings and login are shared.
  const SHARED_KEY = /^nt-(lang|settings|cloud|cloud-at|kid|offline-at)$/;
  let KID = 0; try { KID = Math.min(3, Math.max(0, +JSON.parse(localStorage.getItem('nt-kid')) || 0)); } catch (e) { /* first visit */ }
  const kkey = (k, i = KID) => (i === 0 || SHARED_KEY.test(k) || !k.startsWith('nt-') ? k : `nt-k${i + 1}-${k.slice(3)}`);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(kkey(k)); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    kidGet(i, k, d) { try { const v = localStorage.getItem(kkey(k, i)); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(kkey(k), JSON.stringify(v)); } catch (e) { /* private mode: works for this visit only */ } if (window.NTCloud && kkey(k) === k && /^nt-(profile|stars|seen|rdone|settings|hindi)$/.test(k)) window.NTCloud.changed(); },
    del(k) { try { localStorage.removeItem(kkey(k)); } catch (e) { /* ignore */ } },
  };

  // ---- language: ?lang= wins, then the saved choice, then the phone's language
  let lang = (() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) { store.set('nt-lang', q); return q; }
    const s = store.get('nt-lang', null);
    if (LANGS.includes(s)) return s;
    const n = (navigator.language || '').toLowerCase();
    return n.startsWith('bn') ? 'bn' : n.startsWith('hi') ? 'hi' : 'hi';
  })();
  const I = () => LANGS.indexOf(lang);
  const pick = (a) => a[I()];
  const speakText = (a) => a[lang === 'hinglish' ? 0 : I()]; // Hinglish is spoken by the Hindi voice from the Hindi words

  // ---- words on screen: [hi, en, hinglish, bn]
  const T = {
    app: ['नन्हे तारे', 'Nanhe Taare', 'Nanhe Taare', 'ছোট্ট তারা'],
    title: ['नन्हे तारे — छोटे बच्चों का ऐप: सीखो, खेलो, लिखो, रंग भरो | NextGrade Kids', 'Nanhe Taare (Little Stars) — the app for little kids: learn, play, write, colour | NextGrade Kids', 'Nanhe Taare — chhote bachchon ka app: seekho, khelo, likho, rang bharo | NextGrade Kids', 'ছোট্ট তারা — ছোটদের অ্যাপ: শেখো, খেলো, লেখো, রং করো | NextGrade Kids'],
    hello: ['नमस्ते', 'Hello', 'Namaste', 'নমস্কার'],
    helloSub: ['आज क्या करें?', 'What shall we do today?', 'Aaj kya karein?', 'আজ কী করবে?'],
    taaraHi: ['नमस्ते! मैं तारा हूँ। चलो खेलें!', "Hi! I'm Taara. Let's play!", 'नमस्ते! मैं तारा हूँ। चलो खेलें!', 'নমস্কার! আমি তারা। চলো খেলি!'],
    soon: ['जल्द आ रहा है 🌱', 'Coming soon 🌱', 'Jald aa raha hai 🌱', 'শিগগির আসছে 🌱'],
    soonSay: ['यह जल्द आ रहा है', 'This is coming soon', 'यह जल्द आ रहा है', 'এটা শিগগির আসছে'],
    dailyStar: ['आज आने का एक तारा! ⭐', 'A star for coming today! ⭐', 'Aaj aane ka ek taara! ⭐', 'আজ আসার জন্য একটা তারা! ⭐'],
    dailyStarSay: ['शाबाश! आज का पहला तारा', 'Well done! Your first star today', 'शाबाश! आज का पहला तारा', 'দারুণ! আজকের প্রথম তারা'],
    home: ['घर', 'Home', 'Ghar', 'বাড়ি'],
    listen: ['सुनो', 'Listen', 'Suno', 'শোনো'],
    parents: ['मम्मी-पापा', 'Parents', 'Mummy-Papa', 'মা-বাবা'],
    // welcome
    wLang: ['भाषा चुनो', 'Pick a language', 'Bhasha chuno', 'ভাষা বাছো'],
    wName: ['बच्चे का नाम (चाहें तो)', "Child's first name (optional)", 'Bachche ka naam (chahein to)', 'শিশুর নাম (চাইলে)'],
    wNamePh: ['जैसे: आरव, सारा, ज़ोया', 'e.g. Aarav, Sara, Zoya', 'jaise: Aarav, Sara, Zoya', 'যেমন: আরভ, সারা, জোয়া'],
    wAvatar: ['अपना साथी चुनो', 'Pick a buddy', 'Apna saathi chuno', 'নিজের বন্ধু বাছো'],
    wAge: ['उम्र कितनी है?', 'How old?', 'Umar kitni hai?', 'বয়স কত?'],
    years: ['साल', 'years', 'saal', 'বছর'],
    next: ['आगे ➜', 'Next ➜', 'Aage ➜', 'পরের ধাপ ➜'],
    back: ['पीछे', 'Back', 'Peeche', 'পেছনে'],
    skip: ['छोड़ो', 'Skip', 'Chhodo', 'বাদ দাও'],
    start: ['शुरू करो! 🚀', "Let's start! 🚀", 'Shuru karo! 🚀', 'শুরু করো! 🚀'],
    // inaam
    sToday: ['आज के तारे', "Today's stars", 'Aaj ke taare', 'আজকের তারা'],
    sTotal: ['कुल तारे', 'All stars', 'Kul taare', 'মোট তারা'],
    sStreak: ['लगातार दिन', 'Days in a row', 'Lagataar din', 'টানা দিন'],
    // parents
    lockTitle: ['मम्मी-पापा के लिए', 'For parents', 'Mummy-Papa ke liye', 'মা-বাবার জন্য'],
    lockQ: ['सिर्फ़ बड़ों के लिए — सही जवाब चुनें:', 'Grown-ups only — pick the right answer:', 'Sirf badon ke liye — sahi jawab chunein:', 'শুধু বড়দের জন্য — সঠিক উত্তর বাছুন:'],
    wrong: ['फिर से कोशिश करें', 'Try again', 'Phir se koshish karein', 'আবার চেষ্টা করুন'],
    pLang: ['ऐप की भाषा', 'App language', 'App ki bhasha', 'অ্যাপের ভাষা'],
    pChild: ['बच्चे की जानकारी', "Child's profile", 'Bachche ki jaankari', 'শিশুর তথ্য'],
    pKids: ['बच्चे (4 तक)', 'Children (up to 4)', 'Bachche (4 tak)', 'শিশুরা (৪ জন পর্যন্ত)'],
    kidNow: ['अभी खेल रहा है', 'playing now', 'abhi khel raha hai', 'এখন খেলছে'],
    kidAdd: ['➕ एक और बच्चा जोड़ें', '➕ Add another child', '➕ Ek aur bachcha jodein', '➕ আরেকজন শিশু যোগ করুন'],
    kidUse: ['▶️ चुनें', '▶️ Choose', '▶️ Chuno', '▶️ বেছে নিন'],
    kidDel: ['🗑️ हटाएँ', '🗑️ Remove', '🗑️ Hatayein', '🗑️ সরান'],
    kidDelQ: ['इस बच्चे के तारे, स्टिकर और सब कुछ इस फ़ोन से हट जाएगा। पक्का?', "This child's stars, stickers and everything else will be removed from this phone. Sure?", 'Is bachche ke taare, sticker aur sab kuch is phone se hat jayega. Pakka?', 'এই শিশুর তারা, স্টিকার আর সবকিছু এই ফোন থেকে মুছে যাবে। নিশ্চিত?'],
    kidCloud: ['क्लाउड सेव अभी पहले बच्चे का होता है; बाकी बच्चों का सब इसी फ़ोन में रहता है।', 'Cloud save is for the first child for now; the other children’s progress stays on this phone.', 'Cloud save abhi pehle bachche ka hota hai; baaki bachchon ka sab isi phone mein rehta hai.', 'ক্লাউড সেভ এখন শুধু প্রথম শিশুর; বাকিদের সব এই ফোনেই থাকে।'],
    kidBack: ['↩️ वापस', '↩️ Back', '↩️ Wapas', '↩️ ফিরে যাও'],
    kidWho: ['कौन खेल रहा है?', "Who's playing?", 'Kaun khel raha hai?', 'কে খেলছে?'],
    pEdit: ['नाम / साथी / उम्र बदलें', 'Change name / buddy / age', 'Naam / saathi / umar badlein', 'নাম / বন্ধু / বয়স বদলান'],
    pSound: ['आवाज़ और बोलना', 'Sounds and voice', 'Awaaz aur bolna', 'শব্দ আর কথা'],
    on: ['चालू', 'On', 'On', 'চালু'],
    off: ['बंद', 'Off', 'Off', 'বন্ধ'],
    wLearn: ['बच्चा कौन-सी भाषा सीखे?', 'Which language should your child learn?', 'Bachcha kaun-si bhasha seekhe?', 'শিশু কোন ভাষা শিখবে?'],
    wLearnSub: ['1 या 2 चुनें — पहली मुख्य भाषा, दूसरी साथ में (जैसे "गाय · cow")', 'Pick 1 or 2 — the first is the main one, the second comes along (like "cow · गाय")', '1 ya 2 chunein — pehli mukhya bhasha, doosri saath mein (jaise "गाय · cow")', '১ বা ২টি বাছুন — প্রথমটি মূল, দ্বিতীয়টি সঙ্গে (যেমন "গরু · cow")'],
    wLearnMore: ['उर्दू, पंजाबी, तमिल, गुजराती, तेलुगु, मलयालम, अरबी, चीनी जल्द 🌱', 'Urdu, Punjabi, Tamil, Gujarati, Telugu, Malayalam, Arabic, Chinese coming soon 🌱', 'Urdu, Punjabi, Tamil, Gujarati, Telugu, Malayalam, Arabi, Chinese jald 🌱', 'উর্দু, পাঞ্জাবি, তামিল, গুজরাটি, তেলুগু, মালয়ালম, আরবি, চীনা শিগগির 🌱'],
    pLearn: ['बच्चा क्या सीखे', 'What your child learns', 'Bachcha kya seekhe', 'শিশু কী শিখবে'],
    seeAll: ['सब कुछ देखो', 'See everything', 'Sab kuch dekho', 'সব দেখো'],
    ageUp: ['एक साल हो गया! क्या बच्चा अब {A} साल का है?', 'It has been a year! Is your child {A} now?', 'Ek saal ho gaya! Kya bachcha ab {A} saal ka hai?', 'এক বছর হয়ে গেল! শিশুর বয়স কি এখন {A}?'],
    ageUpBtn: ['हाँ, {A} कर दें', 'Yes, move to {A}', 'Haan, {A} kar dein', 'হ্যাঁ, {A} করে দিন'],
    pSoonH: ['मम्मी-पापा के लिए जल्द', 'Coming for parents', 'Mummy-Papa ke liye jald', 'মা-বাবার জন্য শিগগির'],
    pSoonL: [['🎁 तोहफ़े में Plus: नाना-नानी या रिश्तेदार बच्चे को साल भर का Plus दे सकें', '🎁 Gift Plus: grandparents or relatives can give a child a year of Plus', '🎁 Gift Plus: Nana-Nani ya rishtedaar bachche ko saal bhar ka Plus de sakein', '🎁 উপহারে Plus: দাদু-দিদা বা আত্মীয়রা শিশুকে এক বছরের Plus দিতে পারবেন'],
      ['🗣️ उर्दू, पंजाबी, तमिल, गुजराती, तेलुगु, मलयालम सीखना', '🗣️ Learn Urdu, Punjabi, Tamil, Gujarati, Telugu, Malayalam', '🗣️ Urdu, Punjabi, Tamil, Gujarati, Telugu, Malayalam seekhna', '🗣️ উর্দু, পাঞ্জাবি, তামিল, গুজরাটি, তেলুগু, মালয়ালম শেখা']],
    pTime: ['खेलने का समय', 'Play time', 'Khelne ka samay', 'খেলার সময়'],
    pTimeP: ['इतने मिनट लगातार खेलने के बाद तारा प्यार से "आराम का समय 😴" कहेगी। आगे खेलने के लिए मम्मी-पापा का सवाल हल करना होगा।', 'After this many minutes in a row, Taara gently says "rest time 😴". To keep playing, a grown-up answers the parent question.', 'Itne minute lagaataar khelne ke baad Taara pyaar se "aaram ka time 😴" kahegi. Aage khelne ke liye Mummy-Papa ka sawaal hal karna hoga.', 'এত মিনিট টানা খেলার পর তারা আদর করে বলবে "বিশ্রামের সময় 😴"। আরও খেলতে বড়দের প্রশ্নের উত্তর দিতে হবে।'],
    noLimit: ['कोई सीमा नहीं', 'No limit', 'Koi seema nahi', 'কোনো সীমা নেই'],
    mins: ['मिनट', 'min', 'minute', 'মিনিট'],
    calmH: ['आज बहुत अच्छा खेले! 🌙', 'You played so well today! 🌙', 'Aaj bahut achha khele! 🌙', 'আজ খুব ভালো খেললে! 🌙'],
    calmP: ['अब आँखों को आराम दो। चलो पानी पिएँ, खिड़की से बाहर देखें या किसी को गले लगाएँ। तारा भी सोने जा रही है… कल फिर मिलेंगे!', 'Now let your eyes rest. Drink some water, look out of the window or give someone a hug. Taara is going to sleep too… see you tomorrow!', 'Ab aankhon ko aaram do. Chalo paani piyein, khidki se baahar dekhein ya kisi ko gale lagayein. Taara bhi sone ja rahi hai… kal phir milenge!', 'এবার চোখকে বিশ্রাম দাও। জল খাও, জানালা দিয়ে বাইরে দেখো বা কাউকে জড়িয়ে ধরো। তারাও ঘুমোতে যাচ্ছে… কাল আবার দেখা হবে!'],
    calmBye: ['👋 बाय-बाय तारा', '👋 Bye-bye Taara', '👋 Bye-bye Taara', '👋 বাই-বাই তারা'],
    calmMore: ['🔒 मम्मी-पापा: 10 मिनट और', '🔒 Grown-up: 10 more minutes', '🔒 Mummy-Papa: 10 minute aur', '🔒 বড়রা: আরও ১০ মিনিট'],
    calmSay: ['आज बहुत अच्छा खेले! अब आँखों को आराम दो। कल फिर मिलेंगे!', 'You played so well today! Now rest your eyes. See you tomorrow!', 'आज बहुत अच्छा खेले! अब आँखों को आराम दो। कल फिर मिलेंगे!', 'আজ খুব ভালো খেললে! এবার চোখকে বিশ্রাম দাও। কাল আবার দেখা হবে!'],
    pInstall: ['फ़ोन पर ऐप की तरह लगाएँ', 'Install on the phone', 'Phone par app ki tarah lagayein', 'ফোনে অ্যাপের মতো বসান'],
    pInstallBtn: ['📲 होम स्क्रीन पर जोड़ें', '📲 Add to Home screen', '📲 Home screen par jodein', '📲 হোম স্ক্রিনে যোগ করুন'],
    pInstallP: ['Chrome में ⋮ मेनू → "होम स्क्रीन पर जोड़ें" → इंस्टॉल। iPhone (Safari): शेयर ⬆️ → "Add to Home Screen"।', 'Chrome: ⋮ menu → "Add to Home screen" → Install. iPhone (Safari): Share ⬆️ → "Add to Home Screen".', 'Chrome mein ⋮ menu → "Add to Home screen" → Install. iPhone (Safari): Share ⬆️ → "Add to Home Screen".', 'Chrome-এ ⋮ মেনু → "Add to Home screen" → Install। iPhone (Safari): শেয়ার ⬆️ → "Add to Home Screen"।'],
    pInstalled: ['✅ ऐप फ़ोन पर लगा हुआ है', '✅ The app is installed', '✅ App phone par laga hua hai', '✅ অ্যাপটি ফোনে বসানো আছে'],
    pPrivacy: ['निजता', 'Privacy', 'Privacy', 'গোপনীয়তা'],
    pPrivacyP: ['लॉग-इन ज़रूरी नहीं, इस ऐप में कोई विज्ञापन नहीं। बिना लॉग-इन बच्चे का नाम, उम्र और तारे सिर्फ़ इसी फ़ोन में रहते हैं। मम्मी-पापा चाहें तो Google से लॉग-इन करके सिर्फ़ प्रगति अपने खाते में सेव कर सकते हैं, और कभी भी मिटा सकते हैं। बच्चों वाले हिस्से में बाहर का कोई लिंक नहीं है।', "Login is optional and there are no ads in this app. Without login the child's name, age and stars stay only on this phone. Parents may log in with Google to save just the progress to their own account, and can delete it any time. The children's part has no links that leave the app.", 'Login zaroori nahi, is app mein koi ad nahi. Bina login bachche ka naam, umar aur taare sirf isi phone mein rehte hain. Mummy-Papa chahein to Google se login karke sirf pragati apne account mein save kar sakte hain, aur kabhi bhi mita sakte hain. Bachchon wale hisse mein bahar ka koi link nahi hai.', 'লগইন জরুরি নয়, এই অ্যাপে কোনো বিজ্ঞাপন নেই। লগইন ছাড়া শিশুর নাম, বয়স আর তারা শুধু এই ফোনেই থাকে। মা-বাবা চাইলে Google দিয়ে লগইন করে শুধু অগ্রগতি নিজের অ্যাকাউন্টে সেভ করতে পারেন, যখন খুশি মুছতে পারেন। শিশুদের অংশে বাইরের কোনো লিংক নেই।'],
    trH: ['🧳 सैर में क्या सीखा', '🧳 What the trips taught', '🧳 Sair mein kya seekha', '🧳 ভ্রমণে কী শিখল'],
    trNone: ['अभी कोई सैर शुरू नहीं हुई। "तारा की यात्रा" साथ में खोलें?', 'No trip started yet. Open "Taara’s Trips" together?', 'Abhi koi sair shuru nahi hui. "Taara ki Yatra" saath mein kholein?', 'এখনও কোনো ভ্রমণ শুরু হয়নি। "তারার ভ্রমণ" একসাথে খুলবেন?'],
    trAsk: ['आज बच्चे से पूछें', 'Ask your child today', 'Aaj bachche se poochhein', 'আজ শিশুকে জিজ্ঞেস করুন'],
    trTask: ['घर पर करें', 'Do at home', 'Ghar par karein', 'বাড়িতে করুন'],
    trWords: ['नए शब्द', 'New words', 'Naye shabd', 'নতুন শব্দ'],
    trStops: ['{n}/5 पड़ाव', '{n}/5 stops', '{n}/5 padaav', '{n}/5 ধাপ'],
    offH: ['📥 बिना इंटरनेट के चलाएँ', '📥 Use without internet', '📥 Bina internet ke chalayein', '📥 ইন্টারনেট ছাড়া চালান'],
    offP: ['एक बार Wi-Fi पर सब डाउनलोड कर लें: सारी आवाज़ें, तस्वीरें, पाठ और सैर। फिर सफ़र में या नेट न होने पर भी सब चलेगा।', 'Download everything once on Wi-Fi: all voices, pictures, lessons and trips. Then it all works on a journey or with no network.', 'Ek baar Wi-Fi par sab download kar lein: saari awaazein, tasveerein, paath aur sair. Phir safar mein ya net na hone par bhi sab chalega.', 'একবার Wi-Fi-তে সব ডাউনলোড করে নিন: সব আওয়াজ, ছবি, পাঠ আর ভ্রমণ। তারপর যাত্রায় বা নেট না থাকলেও সব চলবে।'],
    offBtn: ['📥 सब डाउनलोड करें', '📥 Download everything', '📥 Sab download karein', '📥 সব ডাউনলোড করুন'],
    offBusy: ['डाउनलोड हो रहा है…', 'Downloading…', 'Download ho raha hai…', 'ডাউনলোড হচ্ছে…'],
    offDone: ['बिना इंटरनेट के तैयार', 'Ready without internet', 'Bina internet ke taiyaar', 'ইন্টারনেট ছাড়া তৈরি'],
    offSome: ['कुछ फ़ाइलें नहीं आईं, Wi-Fi पर फिर से दबाएँ', 'Some files did not come; tap again on Wi-Fi', 'Kuch files nahi aayin, Wi-Fi par phir se dabayein', 'কিছু ফাইল আসেনি, Wi-Fi-তে আবার চাপুন'],
    offNo: ['इस ब्राउज़र में यह नहीं चलता', 'This browser cannot do this', 'Is browser mein yeh nahi chalta', 'এই ব্রাউজারে এটা চলে না'],
    godiH: ['👶 गोदी मोड (18 महीने+)', '👶 Lap mode (18 months+)', '👶 Godi mode (18 mahine+)', '👶 কোলের মোড (১৮ মাস+)'],
    godiP: ['छोटे बच्चे के लिए आपकी गोदी में: बस छूओ और देखो, जानवरों की आवाज़, लोरी। कोई मेन्यू नहीं, बाहर निकलने पर आपका सवाल।', 'For the littlest, on your lap: just touch and see, animal sounds, lullabies. No menus; leaving asks your question.', 'Chhote bachche ke liye aapki godi mein: bas chhoo aur dekho, janwaron ki awaaz, lori. Koi menu nahi, bahar nikalne par aapka sawaal.', 'সবচেয়ে ছোটদের জন্য আপনার কোলে: শুধু ছুঁয়ে দেখো, পশুর ডাক, ঘুমপাড়ানি গান। কোনো মেনু নেই, বেরোতে আপনার প্রশ্ন।'],
    godiOpen: ['👶 गोदी मोड खोलें', '👶 Open lap mode', '👶 Godi mode kholein', '👶 কোলের মোড খুলুন'],
    godiTouch: ['छूओ', 'Touch', 'Chhoo', 'ছোঁও'],
    godiAnimals: ['जानवर', 'Animals', 'Janwar', 'পশু'],
    godiLori: ['लोरी', 'Lullaby', 'Lori', 'ঘুমপাড়ানি'],
    godiTap: ['कहीं भी छूओ!', 'Touch anywhere!', 'Kahin bhi chhoo!', 'যেখানে খুশি ছোঁও!'],
    gpH: ['🏡 आज घर पर करो (2 मिनट, फ़ोन के बिना)', '🏡 Today at home (2 minutes, no phone)', '🏡 Aaj ghar par karo (2 minute, phone ke bina)', '🏡 আজ বাড়িতে করো (২ মিনিট, ফোন ছাড়া)'],
    gpNext: ['🔁 दूसरा खेल', '🔁 Another game', '🔁 Doosra khel', '🔁 অন্য খেলা'],
    gpPrint: ['🖨️ इस हफ़्ते का A4 कार्ड', "🖨️ This week's A4 card", '🖨️ Is hafte ka A4 card', '🖨️ এই সপ্তাহের A4 কার্ড'],
    gpSheet: ['इस हफ़्ते घर पर', 'This week at home', 'Is hafte ghar par', 'এই সপ্তাহে বাড়িতে'],
    gpFor: ['{n} के लिए', 'For {n}', '{n} ke liye', '{n}-এর জন্য'],
    gpColour: ['रंग भरो', 'Colour me', 'Rang bharo', 'রং করো'],
    gpTrace: ['बिंदुओं पर लिखो', 'Trace the dots', 'Binduon par likho', 'বিন্দুর ওপর লেখো'],
    gpTip: ['हर खेल के बाद ☐ पर ✓ लगाओ। बच्चे के साथ बैठकर, बात करते हुए खेलें।', 'Tick ☐ after each game. Play sitting together and talking.', 'Har khel ke baad ☐ par ✓ lagao. Bachche ke saath baith kar, baat karte hue khelein.', 'প্রতিটা খেলার পর ☐-এ ✓ দিন। শিশুর পাশে বসে, কথা বলতে বলতে খেলুন।'],
    wkH: ['📅 इस हफ़्ते', '📅 This week', '📅 Is hafte', '📅 এই সপ্তাহে'],
    wkMin: ['मिनट खेला', 'minutes played', 'minute khela', 'মিনিট খেলেছে'],
    wkStars: ['तारे मिले', 'stars earned', 'taare mile', 'তারা পেয়েছে'],
    wkDays: ['दिन आया', 'days active', 'din aaya', 'দিন এসেছে'],
    wkTop: ['सबसे ज़्यादा', 'Liked most', 'Sabse zyada', 'সবচেয়ে বেশি'],
    wkUp: ['पिछले हफ़्ते से ज़्यादा', 'more than last week', 'pichhle hafte se zyada', 'গত সপ্তাহের চেয়ে বেশি'],
    wkDown: ['पिछले हफ़्ते से कम', 'less than last week', 'pichhle hafte se kam', 'গত সপ্তাহের চেয়ে কম'],
    wkNone: ['इस हफ़्ते अभी कुछ नहीं खेला। आज साथ बैठकर 10 मिनट खेलें?', 'Nothing played yet this week. Sit together for 10 minutes today?', 'Is hafte abhi kuch nahi khela. Aaj saath baith kar 10 minute khelein?', 'এই সপ্তাহে এখনও কিছু খেলেনি। আজ একসাথে ১০ মিনিট খেলবেন?'],
    wkTip: ['सुझाव: इस हफ़्ते "{s}" नहीं खोला। आज साथ में आज़माएँ?', 'Idea: "{s}" was not opened this week. Try it together today?', 'Sujhaav: is hafte "{s}" nahi khola. Aaj saath mein aazmaayein?', 'পরামর্শ: এই সপ্তাহে "{s}" খোলা হয়নি। আজ একসাথে চেষ্টা করবেন?'],
    wkLong: ['रोज़ थोड़ा-थोड़ा सबसे अच्छा है: 15–30 मिनट काफ़ी हैं।', 'A little every day is best: 15–30 minutes is plenty.', 'Roz thoda-thoda sabse achha hai: 15–30 minute kaafi hain.', 'রোজ একটু একটু সবচেয়ে ভালো: ১৫–৩০ মিনিটই যথেষ্ট।'],
    pProg: ['📈 बच्चे की प्रगति', '📈 Your child’s progress', '📈 Bachche ki pragati', '📈 শিশুর অগ্রগতি'],
    pStars: ['कुल तारे', 'Total stars', 'Kul taare', 'মোট তারা'], pStreak: ['दिन लगातार', 'Day streak', 'Din lagataar', 'টানা দিন'],
    pSets: ['सीखे हुए सेट', 'Sets learned', 'Seekhe hue set', 'শেখা সেট'], pPics: ['रंगी तस्वीरें', 'Pictures coloured', 'Rangi tasveerein', 'রং করা ছবি'],
    pRecent: ['हाल में सीखा', 'Recently learned', 'Haal mein seekha', 'সম্প্রতি শিখেছে'],
    pCloud: ['☁️ प्रगति सेव करें (मर्ज़ी से)', '☁️ Save progress (optional)', '☁️ Progress save karein (marzi se)', '☁️ অগ্রগতি সেভ করুন (ইচ্ছা হলে)'],
    pCloudP: ['लॉग-इन ज़रूरी नहीं है — बिना लॉग-इन भी पूरा ऐप चलता है। Google से लॉग-इन करेंगे तो बच्चे के तारे और प्रगति आपके खाते में सेव रहेगी और दूसरे फ़ोन पर भी दिखेगी। सिर्फ़ अवतार, उम्र-समूह, भाषा और प्रगति सेव होती है — बच्चे का नाम, फ़ोटो या जगह कभी नहीं। लॉग-इन सिर्फ़ 18+ मम्मी-पापा करें।', 'Login is optional — the whole app works without it. Log in with Google to keep your child’s stars and progress in your account and see them on another phone too. Only the avatar, age group, language and progress are saved — never the child’s name, photos or location. Only a parent or guardian (18+) should log in.', 'Login zaroori nahi hai — bina login bhi poora app chalta hai. Google se login karenge to bachche ke taare aur pragati aapke account mein save rahegi aur doosre phone par bhi dikhegi. Sirf avatar, umar-samooh, bhasha aur pragati save hoti hai — bachche ka naam, photo ya jagah kabhi nahi. Login sirf 18+ Mummy-Papa karein.', 'লগইন জরুরি নয় — লগইন ছাড়াও পুরো অ্যাপ চলে। Google দিয়ে লগইন করলে শিশুর তারা আর অগ্রগতি আপনার অ্যাকাউন্টে থাকবে, অন্য ফোনেও দেখা যাবে। শুধু অবতার, বয়স-দল, ভাষা আর অগ্রগতি সেভ হয় — শিশুর নাম, ছবি বা জায়গা কখনও নয়। লগইন শুধু ১৮+ মা-বাবা করবেন।'],
    pConsent: ['मैं बच्चे का माता-पिता / अभिभावक (18+) हूँ और', 'I am the parent or legal guardian (18+) and I agree to the', 'Main bachche ka mata-pita / abhibhavak (18+) hoon aur', 'আমি শিশুর মা-বাবা / অভিভাবক (১৮+) এবং'],
    pPolicy: ['निजता नीति मानता/मानती हूँ', 'Privacy Policy', 'Privacy Policy maanta/maanti hoon', 'গোপনীয়তা নীতি মানি'],
    pPolicyLink: ['निजता नीति (Privacy Policy)', 'Privacy Policy', 'Privacy Policy', 'গোপনীয়তা নীতি (Privacy Policy)'],
    pConsentNeed: ['पहले ऊपर वाला बॉक्स चुनें ✅', 'Please tick the box first ✅', 'Pehle upar wala box chunein ✅', 'আগে উপরের বাক্সে টিক দিন ✅'],
    pLogin: ['Google से लॉग-इन', 'Log in with Google', 'Google se login', 'Google দিয়ে লগইন'],
    pLoggedAs: ['लॉग-इन:', 'Logged in:', 'Login:', 'লগইন:'], pSynced: ['आख़िरी सेव:', 'Last saved:', 'Aakhri save:', 'শেষ সেভ:'],
    pSync: ['अभी सेव करें', 'Save now', 'Abhi save karein', 'এখনই সেভ'], pLogout: ['लॉग-आउट', 'Log out', 'Logout', 'লগআউট'],
    pExport: ['मेरा डेटा डाउनलोड', 'Download my data', 'Mera data download', 'আমার ডেটা ডাউনলোড'],
    pDelCloud: ['क्लाउड का सारा डेटा मिटाएँ', 'Delete all cloud data', 'Cloud ka saara data mitayein', 'ক্লাউডের সব ডেটা মুছুন'],
    pDelCloudQ: ['क्लाउड से सारा डेटा मिटाना है? इस फ़ोन की प्रगति बनी रहेगी।', 'Delete everything saved in the cloud? This phone keeps its own progress.', 'Cloud se saara data mitana hai? Is phone ki pragati bani rahegi.', 'ক্লাউড থেকে সব ডেটা মুছবেন? এই ফোনের অগ্রগতি থাকবে।'],
    pBusy: ['एक पल…', 'One moment…', 'Ek pal…', 'এক মুহূর্ত…'], pDone: ['सेव हो गया ✓', 'Saved ✓', 'Save ho gaya ✓', 'সেভ হয়েছে ✓'],
    pErr: ['नहीं हो पाया — इंटरनेट देखें और फिर कोशिश करें', 'Could not do it — check the internet and try again', 'Nahi ho paaya — internet dekhein aur phir koshish karein', 'হয়নি — ইন্টারনেট দেখে আবার চেষ্টা করুন'],
    pReset: ['सब मिटाएँ (नाम + तारे)', 'Reset everything (name + stars)', 'Sab mitayein (naam + taare)', 'সব মুছে দিন (নাম + তারা)'],
    pResetQ: ['सच में सब मिटाना है? नाम, उम्र और सारे तारे हट जाएँगे।', 'Really reset? Name, age and all stars will be removed.', 'Sach mein sab mitana hai? Naam, umar aur saare taare hat jayenge.', 'সত্যিই সব মুছবেন? নাম, বয়স আর সব তারা মুছে যাবে।'],
    tapHear: ['कार्ड छूकर फिर सुनो', 'Tap the card to hear it again', 'Card chhoo kar phir suno', 'কার্ড ছুঁয়ে আবার শোনো'],
    setDone: ['शाबाश! पूरा सेट हो गया!', 'Well done! You finished the set!', 'Shabaash! Poora set ho gaya!', 'দারুণ! পুরো সেট শেষ!'],
    setDoneSay: ['शाबाश! पूरा सेट हो गया! यह लो एक तारा', 'Well done! You finished the set! Here is a star', 'शाबाश! पूरा सेट हो गया! यह लो एक तारा', 'দারুণ! পুরো সেট শেষ! এই নাও একটা তারা'],
    again: ['🔁 फिर से', '🔁 Again', '🔁 Phir se', '🔁 আবার'],
    otherSet: ['📚 दूसरा सेट', '📚 Another set', '📚 Doosra set', '📚 অন্য সেট'],
    pickSet: ['क्या सीखें? एक चुनो', 'What shall we learn? Pick one', 'Kya seekhein? Ek chuno', 'কী শিখবে? একটা বাছো'],
    offline: ['इंटरनेट चालू करके फिर खोलो', 'Turn on the internet and open again', 'Internet chalu karke phir kholo', 'ইন্টারনেট চালু করে আবার খোলো'],
    rangPick: ['किस तस्वीर में रंग भरें?', 'Which picture shall we colour?', 'Kis tasveer mein rang bharein?', 'কোন ছবিতে রং করবে?'],
    rangHint: ['रंग चुनो, फिर तस्वीर में छुओ', 'Pick a colour, then tap the picture', 'Rang chuno, phir tasveer mein chhuo', 'রং বাছো, তারপর ছবিতে ছোঁও'],
    rangDone: ['वाह! कितनी सुंदर तस्वीर!', 'Wow! What a beautiful picture!', 'Waah! Kitni sundar tasveer!', 'বাহ! কী সুন্দর ছবি!'],
    rangDoneSay: ['वाह! कितनी सुंदर तस्वीर! यह लो एक तारा', 'Wow! What a beautiful picture! Here is a star', 'वाह! कितनी सुंदर तस्वीर! यह लो एक तारा', 'বাহ! কী সুন্দর ছবি! এই নাও একটা তারা'],
    tUndo: ['वापस', 'Undo', 'Wapas', 'ফেরাও'], tClear: ['साफ़', 'Clear', 'Saaf', 'মোছো'], tSave: ['सेव', 'Save', 'Save', 'সেভ'], tNext: ['अगली', 'Next', 'Agli', 'পরের'],
    saveBtn: ['💾 सेव करो', '💾 Save', '💾 Save karo', '💾 সেভ করো'],
    nextPic: ['➡️ अगली तस्वीर', '➡️ Next picture', '➡️ Agli tasveer', '➡️ পরের ছবি'],
    savedOk: ['तस्वीर सेव हो गई ✅', 'Picture saved ✅', 'Tasveer save ho gayi ✅', 'ছবি সেভ হয়েছে ✅'],
    galTitle: ['मेरी गैलरी', 'My gallery', 'Meri gallery', 'আমার গ্যালারি'],
    galOne: ['1 तस्वीर', '1 picture', '1 tasveer', '1টি ছবি'],
    galCount: ['{n} तस्वीरें', '{n} pictures', '{n} tasveerein', '{n}টি ছবি'],
    galEmpty: ['गैलरी अभी खाली है। एक तस्वीर में पूरा रंग भरो, वो यहाँ दीवार पर लग जाएगी!', 'The gallery is empty. Colour a whole picture and it will go up on this wall!', 'Gallery abhi khaali hai. Ek tasveer mein poora rang bharo, woh yahan deewar par lag jayegi!', 'গ্যালারি এখন খালি। একটা পুরো ছবিতে রং করো, সেটা এখানে দেয়ালে টাঙানো হবে!'],
    galSay: ['यह रही तुम्हारी गैलरी! कितनी सुंदर तस्वीरें!', 'Here is your gallery! Such beautiful pictures!', 'यह रही तुम्हारी गैलरी! कितनी सुंदर तस्वीरें!', 'এই তোমার গ্যালারি! কী সুন্দর ছবি!'],
    galAdded: ['🖼️ गैलरी में लग गई!', '🖼️ Put up in your gallery!', '🖼️ Gallery mein lag gayi!', '🖼️ গ্যালারিতে টাঙানো হলো!'],
    galOpen: ['🖼️ मेरी गैलरी', '🖼️ My gallery', '🖼️ Meri gallery', '🖼️ আমার গ্যালারি'],
    galAgain: ['🎨 फिर से रंगो', '🎨 Colour again', '🎨 Phir se rango', '🎨 আবার রং করো'],
    galRemove: ['🗑️ हटाओ', '🗑️ Remove', '🗑️ Hatao', '🗑️ সরাও'],
    galRemoved: ['तस्वीर हटा दी', 'Picture removed', 'Tasveer hata di', 'ছবি সরানো হলো'],
    byName: ['{n} की बनाई तस्वीर', 'Coloured by {n}', '{n} ki banayi tasveer', '{n}-এর আঁকা ছবি'],
    todayPlay: ['आज का खेल', "Today's pick", 'Aaj ka khel', 'আজকের খেলা'],
    todaySay: ['चलो, आज यह करें!', "Let's do this today!", 'चलो, आज यह करें!', 'চলো, আজ এটা করি!'],
    foot1: ['नन्हे तारों के लिए खेल-खेल में सीखना ⭐', 'Learning through play for little stars ⭐', 'Nanhe taaron ke liye khel-khel mein seekhna ⭐', 'ছোট্ট তারাদের জন্য খেলতে খেলতে শেখা ⭐'],
    foot2: ['फ़्री प्लान · बिना विज्ञापन · ऑफ़लाइन भी · लॉग-इन ज़रूरी नहीं', 'Free plan · no ads · works offline · no login needed', 'Free plan · bina ad · offline bhi · login zaroori nahi', 'ফ্রি প্ল্যান · বিজ্ঞাপন নেই · অফলাইনেও · লগ-ইন লাগে না'],
    hTitle: ['हिंदी सीखो', 'Learn Hindi', 'Hindi seekho', 'হিন্দি শেখো'],
    bTitle: ['बांग्ला सीखो', 'Learn Bangla', 'Bangla seekho', 'বাংলা শেখো'],
    eTitle: ['अंग्रेज़ी पढ़ो', 'Read English', 'English padho', 'ইংরেজি পড়ো'],
    sTitle: ['स्पेनिश सीखो', 'Learn Spanish', 'Spanish seekho', 'স্প্যানিশ শেখো'],
    fTitle: ['फ़्रेंच सीखो', 'Learn French', 'French seekho', 'ফরাসি শেখো'],
    hBanner: ['अक्षर से शब्द तक, एक-एक कदम', 'Letters to words, one step at a time', 'Akshar se shabd tak, ek-ek kadam', 'অক্ষর থেকে শব্দ, এক পা এক পা করে'],
    hPick: ['एक पाठ चुनो', 'Pick a lesson', 'Ek paath chuno', 'একটা পাঠ বাছো'],
    hNextUp: ['अगला', 'Next', 'Agla', 'পরের'],
    hQuiz: ['🎯 खेलो: सुनो और चुनो', '🎯 Play: listen and pick', '🎯 Khelo: suno aur chuno', '🎯 খেলো: শোনো আর বাছো'],
    hQuizQ: ['सुनो… कौन-सा है?', 'Listen… which one is it?', 'Suno… kaun-sa hai?', 'শোনো… কোনটা?'],
    hRight: ['शाबाश!', 'Well done!', 'Shabash!', 'শাবাশ!'], hTry: ['फिर से सुनो', 'Listen again', 'Phir se suno', 'আবার শোনো'],
    hScore: ['{n} में से {k} सही', '{k} of {n} right', '{n} mein se {k} sahi', '{n}-এর মধ্যে {k} ঠিক'],
    hCards: ['कार्ड', 'cards', 'card', 'কার্ড'],
    hLessons: ['हिंदी पाठ', 'Hindi lessons', 'Hindi paath', 'হিন্দি পাঠ'],
    pBack: ['🧒 बच्चों वाले हिस्से पर लौटें', "🧒 Back to the children's part", '🧒 Bachchon wale hisse par lautein', '🧒 ছোটদের অংশে ফিরুন'],
  };
  const t = (k) => pick(T[k]);

  // ---- screens and what will come in them (plan §2) — placeholders in P1
  const N = (hi, en, hinglish, bn) => [hi, en, hinglish, bn];
  const SCREENS = [
    { id: 'seekho', e: '📚', c: 1, n: N('सीखो', 'Learn', 'Seekho', 'শেখো'), s: N('ABC · अ आ · 123', 'ABC · अ आ · 123', 'ABC · अ आ · 123', 'ABC · অ আ · ১২৩'), live: true, items: [ // [picture, name, kids set slug in data/seekho.json]
      ['ABC', N('ए बी सी', 'A B C', 'A B C', 'এ বি সি'), 'abc'], ['अ आ', N('अ आ इ ई', 'Hindi letters', 'Hindi akshar', 'হিন্দি অক্ষর'), 'hindi-varnamala'], ['অ আ', N('बांग्ला अक्षर', 'Bangla letters', 'Bangla akshar', 'অ আ ক খ'), 'bangla-bornomala'],
      ['123', N('गिनती 1–20', 'Numbers 1–20', 'Ginti 1–20', 'গোনা ১–২০'), 'ginti'], ['🎨', N('रंग', 'Colours', 'Rang', 'রং'), 'colours'], ['🔺', N('आकार', 'Shapes', 'Aakaar', 'আকার'), 'shapes'],
      ['🍎', N('फल', 'Fruits', 'Phal', 'ফল'), 'fruits'], ['🥕', N('सब्ज़ियाँ', 'Vegetables', 'Sabziyan', 'সবজি'), 'vegetables'], ['🐘', N('जानवर', 'Animals', 'Janwar', 'পশু'), 'animals'],
      ['🦜', N('पक्षी', 'Birds', 'Pakshi', 'পাখি'), 'birds'], ['🌸', N('फूल', 'Flowers', 'Phool', 'ফুল'), 'flowers'], ['👀', N('शरीर के अंग', 'Body parts', 'Sharir ke ang', 'শরীরের অঙ্গ'), 'body-parts'],
      ['🚗', N('गाड़ियाँ', 'Vehicles', 'Gaadiyan', 'গাড়ি'), 'vehicles'], ['📅', N('हफ़्ते के दिन', 'Days of the week', 'Hafte ke din', 'সপ্তাহের দিন'), 'week-days'], ['🗓️', N('महीने', 'Months', 'Mahine', 'মাস'), 'months']] },
    { id: 'khelo', e: '🧩', c: 2, n: N('खेलो', 'Play', 'Khelo', 'খেলো'), s: N('सुनो-चुनो · जोड़ी', 'Listen · Match', 'Suno-chuno · Jodi', 'শোনো · জোড়া'), items: [
      ['👂', N('सुनो और चुनो', 'Listen and pick', 'Suno aur chuno', 'শোনো আর বাছো'), '', 'khelo/pick'], ['🃏', N('जोड़ी मिलाओ', 'Match the pairs', 'Jodi milao', 'জোড়া মেলাও'), '', 'khelo/pairs'], ['🏃', N('अक्षर दौड़', 'Letter run', 'Akshar daud', 'অক্ষর দৌড়'), '', 'khelo/daud'],
      ['🔢', N('गिनो और चुनो', 'Count and pick', 'Gino aur chuno', 'গোনো আর বাছো'), '', 'khelo/count'], ['🔷', N('आकार मिलाओ', 'Match the shapes', 'Aakaar milao', 'আকার মেলাও'), '', 'khelo/shapes'], ['🐭', N('छोटा-बड़ा', 'Big and small', 'Chhota-bada', 'ছোট-বড়'), '', 'khelo/bigsmall'],
      ['🙈', N('क्या गायब हुआ?', "What's missing?", 'Kya gaayab hua?', 'কী হারিয়ে গেল?'), '', 'khelo/gayab']] },
    { id: 'likho', e: '✏️', c: 0, n: N('लिखो', 'Write', 'Likho', 'লেখো'), s: N('उंगली से लिखो', 'Write with a finger', 'Ungli se likho', 'আঙুলে লেখো'), items: [
      ['अ', N('हिंदी अक्षर लिखो', 'Write Hindi letters', 'Hindi akshar likho', 'হিন্দি অক্ষর লেখো'), '', 'likho/hindi'], ['A', N('ए बी सी लिखो', 'Write A B C', 'ABC likho', 'A B C লেখো'), '', 'likho/abc'], ['অ', N('बांग्ला अक्षर लिखो', 'Write Bangla letters', 'Bangla akshar likho', 'বাংলা অক্ষর লেখো'), '', 'likho/bangla'],
      ['1', N('गिनती लिखो', 'Write numbers', 'Ginti likho', 'সংখ্যা লেখো'), '', 'likho/ginti'], ['🪄', N('जादुई स्लेट', 'Magic slate', 'Jaadui slate', 'জাদু স্লেট'), '', 'likho/slate']] },
    { id: 'rang', e: '🖍️', c: 3, custom: true, n: N('रंग भरो', 'Colour', 'Rang Bharo', 'রং করো'), s: N('तस्वीरों में रंग', 'Colour the pictures', 'Tasveeron mein rang', 'ছবিতে রং'), items: [
      ['🐘', N('जानवर', 'Animals', 'Janwar', 'পশু')], ['🚂', N('गाड़ियाँ', 'Vehicles', 'Gaadiyan', 'গাড়ি')], ['🍉', N('फल', 'Fruits', 'Phal', 'ফল')],
      ['🪔', N('दीया', 'Diya lamp', 'Diya', 'প্রদীপ')], ['🌸', N('रंगोली', 'Rangoli', 'Rangoli', 'আলপনা')], ['🌙', N('चाँद-तारा', 'Moon and star', 'Chaand-taara', 'চাঁদ-তারা')],
      ['🎄', N('क्रिसमस ट्री', 'Christmas tree', 'Christmas tree', 'ক্রিসমাস ট্রি')], ['🪁', N('पतंग', 'Kite', 'Patang', 'ঘুড়ি')], ['🖼️', N('मेरी गैलरी', 'My gallery', 'Meri gallery', 'আমার গ্যালারি')]] },
    { id: 'gaao', e: '🎵', c: 4, n: N('गाओ', 'Sing', 'Gaao', 'গান গাও'), s: N('कविताएँ · बालगीत', 'Rhymes · songs', 'Kavitayein · baalgeet', 'ছড়া · গান'), items: [
      ['🎵', N('कविताएँ', 'Rhymes', 'Kavitayein', 'ছড়া'), '', 'gaao/kavita'], ['🥁', N('बालगीत', "Children's songs", 'Baalgeet', 'ছোটদের গান'), '', 'gaao/baalgeet'], ['🔢', N('गिनती गीत', 'Counting songs', 'Ginti geet', 'গোনার গান'), '', 'gaao/gintigeet']] },
    { id: 'kahani', e: '📖', c: 5, n: N('कहानी', 'Stories', 'Kahani', 'গল্প'), s: N('तस्वीरों वाली कहानियाँ', 'Picture stories', 'Tasveeron wali kahaniyan', 'ছবির গল্প'), items: [
      ['📖', N('चित्र कहानियाँ', 'Picture stories', 'Chitra kahaniyan', 'ছবির গল্প'), '', 'kahani/chitra'], ['🔊', N('सुनो कहानी', 'Listen to a story', 'Suno kahani', 'গল্প শোনো'), '', 'kahani/suno'], ['🌙', N('सोने से पहले की कहानी', 'Bedtime stories', 'Sone se pehle ki kahani', 'ঘুমের আগের গল্প'), '', 'kahani/sone'], ['🧒', N('मेरे नाम वाली कहानी', 'A story with my name', 'Mere naam wali kahani', 'আমার নামের গল্প'), '', 'kahani/naam']] },
    { id: 'inaam', e: '🏆', c: 3, n: N('इनाम', 'Prizes', 'Inaam', 'পুরস্কার'), s: N('तारे और स्टिकर', 'Stars and stickers', 'Taare aur sticker', 'তারা আর স্টিকার'), items: [
      ['🌟', N('स्टिकर एल्बम', 'Sticker album', 'Sticker album', 'স্টিকার অ্যালবাম'), '', 'inaam/album'], ['📜', N('सर्टिफ़िकेट', 'Certificate', 'Certificate', 'সার্টিফিকেট'), '', 'inaam/certificate']] },
    // World-wide plan (KIDS-APP-PLAN §10–§12, 2 Dec 2026): new sections, placeholders (🌱) until each is built.
    { id: 'yatra', e: '🧳', c: 1, n: N('तारा की यात्रा', 'Taara’s Trips', 'Taara ki Yatra', 'তারার ভ্রমণ'), s: N('हर महीने नई सैर', 'A new trip every month', 'Har mahine nayi sair', 'প্রতি মাসে নতুন ভ্রমণ'), items: [
      ['👵', N('तारा चली नानी के घर', 'Taara goes to Nani’s', 'Taara chali Nani ke ghar', 'তারা চলল নানির বাড়ি'), '', 'yatra/nani'], ['🏡', N('गाँव की सैर', 'Village visit', 'Gaon ki sair', 'গ্রামে বেড়ানো'), '', 'yatra/gaon'], ['🎡', N('मेला', 'The fair', 'Mela', 'মেলা'), '', 'yatra/mela'], ['🚂', N('रेल का सफ़र', 'Train journey', 'Rail ka safar', 'রেলগাড়িতে যাত্রা'), '', 'yatra/rail'],
      ['🌧️', N('बारिश का दिन', 'Rainy day', 'Baarish ka din', 'বৃষ্টির দিন'), '', 'yatra/baarish'], ['❄️', N('बर्फ़ में दिवाली', 'Diwali in the snow', 'Barf mein Diwali', 'বরফে দিওয়ালি'), '', 'yatra/barf'],
      ['🌊', N('समुद्र किनारे', 'At the seaside', 'Samundar kinare', 'সমুদ্রের ধারে'), '', 'yatra/samundar'], ['🌳', N('जंगल सफ़ारी', 'Jungle safari', 'Jungle safari', 'জঙ্গল সাফারি'), '', 'yatra/jungle']] },
    { id: 'bhasha', e: '🗣️', c: 4, n: N('भाषाएँ', 'Languages', 'Bhashayein', 'ভাষা'), s: N('अपनी और नई भाषाएँ', 'Home and new languages', 'Apni aur nayi bhashayein', 'নিজের আর নতুন ভাষা'), items: [ // 4th field = live route
      ['अ', N('हिंदी', 'Hindi', 'Hindi', 'হিন্দি'), '', 'hindi'], ['অ', N('बांग्ला', 'Bangla', 'Bangla', 'বাংলা'), '', 'bangla'], ['ا ب', N('उर्दू', 'Urdu', 'Urdu', 'উর্দু')],
      ['ਪ', N('पंजाबी', 'Punjabi', 'Punjabi', 'পাঞ্জাবি')], ['த', N('तमिल', 'Tamil', 'Tamil', 'তামিল')], ['ગ', N('गुजराती', 'Gujarati', 'Gujarati', 'গুজরাটি')],
      ['తె', N('तेलुगु', 'Telugu', 'Telugu', 'তেলুগু')], ['മ', N('मलयालम', 'Malayalam', 'Malayalam', 'মালয়ালম')], ['Ab', N('अंग्रेज़ी पढ़ो (फ़ोनिक्स)', 'English phonics', 'English padho (phonics)', 'ইংরেজি পড়ো (ফোনিক্স)'), '', 'english'],
      ['Ñ', N('स्पेनिश', 'Spanish', 'Spanish', 'স্প্যানিশ'), '', 'spanish'], ['Ç', N('फ़्रेंच', 'French', 'French', 'ফরাসি'), '', 'french'], ['ع', N('अरबी', 'Arabic', 'Arabi', 'আরবি')],
      ['中', N('चीनी', 'Chinese', 'Chinese', 'চীনা')], ['🤟', N('इशारों की भाषा', 'Sign language', 'Isharon ki bhasha', 'ইশারা ভাষা')]] },
    { id: 'ganit', e: '➕', c: 0, n: N('गणित', 'Maths', 'Ganit', 'অঙ্ক'), s: N('जोड़ो · पैटर्न · घड़ी', 'Add · patterns · clock', 'Jodo · pattern · ghadi', 'যোগ · নকশা · ঘড়ি'), items: [
      ['➕', N('जोड़ना', 'Adding', 'Jodna', 'যোগ'), '', 'ganit/add'], ['➖', N('घटाना', 'Taking away', 'Ghatana', 'বিয়োগ'), '', 'ganit/sub'], ['🔁', N('पैटर्न', 'Patterns', 'Pattern', 'নকশা মেলাও'), '', 'ganit/pattern'],
      ['🧺', N('छाँटो', 'Sorting', 'Chhanto', 'বাছাই করো'), '', 'ganit/sort'], ['📏', N('नाप-तौल', 'Measuring', 'Naap-taul', 'মাপজোখ'), '', 'ganit/naap'], ['🕐', N('घड़ी देखो', 'Tell the time', 'Ghadi dekho', 'ঘড়ি দেখো'), '', 'ganit/ghadi'],
      ['🪙', N('सिक्के और पैसे', 'Coins and money', 'Sikke aur paise', 'কয়েন আর টাকা'), '', 'ganit/sikke']] },
    { id: 'tyohaar', e: '🪔', c: 3, n: N('त्योहार', 'Festivals', 'Tyohaar', 'উৎসব'), s: N('इस महीने का त्योहार', 'This month’s festival', 'Is mahine ka tyohaar', 'এই মাসের উৎসব'), items: [
      ['⏳', N('त्योहार की उलटी गिनती', 'Festival countdown', 'Tyohaar ki ulti ginti', 'উৎসবের কাউন্টডাউন'), '', 'tyohaar/ulti'], ['🎄', N('क्रिसमस', 'Christmas', 'Christmas', 'বড়দিন'), '', 'tyohaar/christmas'], ['🍚', N('पोंगल', 'Pongal', 'Pongal', 'পোঙ্গল'), '', 'tyohaar/pongal'],
      ['🌙', N('ईद', 'Eid', 'Eid', 'ইদ'), '', 'tyohaar/eid'], ['🎨', N('होली', 'Holi', 'Holi', 'হোলি'), '', 'tyohaar/holi'], ['🌾', N('बैसाखी', 'Vaisakhi', 'Baisakhi', 'বৈশাখী'), '', 'tyohaar/vaisakhi'],
      ['🧶', N('रक्षा बंधन', 'Raksha Bandhan', 'Raksha Bandhan', 'রাখিবন্ধন'), '', 'tyohaar/rakhi'], ['🐘', N('गणेश चतुर्थी', 'Ganesh Chaturthi', 'Ganesh Chaturthi', 'গণেশ চতুর্থী'), '', 'tyohaar/ganesh'], ['🌼', N('ओणम', 'Onam', 'Onam', 'ওনাম'), '', 'tyohaar/onam'],
      ['🌸', N('दुर्गा पूजा', 'Durga Puja', 'Durga Puja', 'দুর্গাপুজো'), '', 'tyohaar/durga'], ['🪔', N('दिवाली', 'Diwali', 'Diwali', 'দিওয়ালি'), '', 'tyohaar/diwali']] },
    { id: 'parivaar', e: '👨‍👩‍👧', c: 5, n: N('परिवार', 'Family', 'Parivaar', 'পরিবার'), s: N('नानी-दादी से बात', 'Talk with Nani and Dadi', 'Nani-Dadi se baat', 'দাদু-দিদার সঙ্গে কথা'), items: [
      ['👵', N('नाना-नानी, दादा-दादी', 'Grandparents', 'Nana-Nani, Dada-Dadi', 'দাদু-দিদা, নানা-নানি'), '', 'parivaar/naani'], ['👨‍👩‍👧', N('चाचा, मामा, बुआ, मौसी', 'Uncles and aunts', 'Chacha, Mama, Bua, Mausi', 'কাকা, মামা, পিসি, মাসি'), '', 'parivaar/rishte'],
      ['🙏', N('नमस्ते, सलाम', 'Greetings', 'Namaste, Salaam', 'নমস্কার, সালাম'), '', 'parivaar/namaste'], ['📞', N('फ़ोन पर क्या बोलें', 'Phone talk with Nani', 'Phone par kya bolein', 'ফোনে কী বলবে'), '', 'parivaar/phone'],
      ['🍛', N('घर का खाना', 'Food at home', 'Ghar ka khana', 'বাড়ির খাবার'), '', 'parivaar/khana'], ['🏠', N('घर की चीज़ें', 'Things at home', 'Ghar ki cheezein', 'বাড়ির জিনিস'), '', 'parivaar/ghar'], ['🎙️', N('नानी की आवाज़', 'Nani’s voice', 'Nani ki awaaz', 'দিদার গলা'), '', 'parivaar/awaaz'], ['📹', N('नानी से बात (वीडियो कॉल खेल)', 'Nani call game', 'Nani se baat (video call khel)', 'দিদার সঙ্গে কথা (ভিডিও কল খেলা)'), '', 'parivaar/video']] },
    { id: 'duniya', e: '🌏', c: 2, n: N('दुनिया', 'Our World', 'Duniya', 'পৃথিবী'), s: N('देश · आसमान · मौसम', 'Countries · sky · weather', 'Desh · aasmaan · mausam', 'দেশ · আকাশ · আবহাওয়া'), items: [
      ['🗺️', N('देश और झंडे', 'Countries and flags', 'Desh aur jhande', 'দেশ আর পতাকা'), '', 'duniya/jhande'], ['👋', N('दुनिया का "हैलो"', 'Hello around the world', 'Duniya ka "hello"', 'নানা ভাষায় "হ্যালো"'), '', 'duniya/hello'],
      ['🌦️', N('मौसम', 'Weather and seasons', 'Mausam', 'আবহাওয়া আর ঋতু'), '', 'duniya/mausam'], ['🪐', N('सूरज, चाँद, तारे', 'Sun, moon and stars', 'Sooraj, chaand, taare', 'সূর্য, চাঁদ, তারা'), '', 'duniya/aasmaan'],
      ['🌱', N('पौधे कैसे बढ़ते हैं', 'How plants grow', 'Paudhe kaise badhte hain', 'গাছ কীভাবে বড় হয়'), '', 'duniya/paudhe'], ['🐧', N('दुनिया के जानवर', 'Animals of the world', 'Duniya ke janwar', 'পৃথিবীর পশুপাখি'), '', 'duniya/janwar'],
      ['💧', N('पानी बचाओ', 'Save water', 'Paani bachao', 'জল বাঁচাও'), '', 'duniya/paani']] },
    { id: 'mann', e: '💛', c: 4, n: N('मन और आदतें', 'Feelings & habits', 'Mann aur aadatein', 'মন আর অভ্যাস'), s: N('खुश · दुखी · ब्रश', 'Happy · sad · brushing', 'Khush · dukhi · brush', 'খুশি · দুঃখ · ব্রাশ'), items: [
      ['😊', N('मेरी भावनाएँ', 'My feelings', 'Meri bhavnayein', 'আমার অনুভূতি'), '', 'mann/bhavna'], ['🪥', N('ब्रश करो', 'Brush your teeth', 'Brush karo', 'দাঁত মাজো'), '', 'mann/brush'], ['🧼', N('हाथ धोओ', 'Wash your hands', 'Haath dho', 'হাত ধোও'), '', 'mann/haath'],
      ['🤝', N('बाँटना', 'Sharing', 'Baantna', 'ভাগ করে নেওয়া'), '', 'mann/baantna'], ['🙏', N('धन्यवाद और सॉरी', 'Thank you and sorry', 'Dhanyavaad aur sorry', 'ধন্যবাদ আর দুঃখিত'), '', 'mann/shukriya'],
      ['😴', N('सोने का समय', 'Bedtime routine', 'Sone ka samay', 'ঘুমের সময়'), '', 'mann/raat'], ['🚦', N('सड़क पर सुरक्षा', 'Road safety', 'Sadak par suraksha', 'রাস্তায় নিরাপত্তা'), '', 'mann/sadak']] },
    // For every child in the world (KIDS-APP-PLAN §14): thinking, music, movement, science, coding.
    { id: 'dimaag', e: '🧠', c: 2, n: N('दिमाग़ी खेल', 'Puzzles', 'Dimaagi khel', 'ধাঁধা'), s: N('पहेली · भूलभुलैया', 'Puzzles · mazes · logic', 'Paheli · bhool-bhulaiya', 'ধাঁধা · গোলকধাঁধা'), items: [
      ['🧩', N('जिगसॉ पहेली', 'Jigsaw', 'Jigsaw paheli', 'জিগস ধাঁধা'), '', 'dimaag/jigsaw'], ['🌀', N('भूलभुलैया', 'Mazes', 'Bhool-bhulaiya', 'গোলকধাঁধা'), '', 'dimaag/maze'], ['🔍', N('अलग कौन?', 'Odd one out', 'Alag kaun?', 'কোনটা আলাদা?'), '', 'dimaag/odd'],
      ['🧱', N('आगे क्या आएगा?', 'What comes next?', 'Aage kya aayega?', 'এরপর কী?'), '', 'dimaag/next'], ['👤', N('परछाईं मिलाओ', 'Match the shadow', 'Parchhai milao', 'ছায়া মেলাও'), '', 'dimaag/shadow'], ['🃏', N('याद रखो', 'Memory cards', 'Yaad rakho', 'মনে রাখো'), '', 'dimaag/memory']] },
    { id: 'sangeet', e: '🎹', c: 5, n: N('संगीत', 'Music', 'Sangeet', 'গান-বাজনা'), s: N('बजाओ और बनाओ', 'Play and make music', 'Bajao aur banao', 'বাজাও আর বানাও'), items: [
      ['🎹', N('पियानो', 'Piano', 'Piano', 'পিয়ানো'), '', 'sangeet/piano'], ['🥁', N('ढोल और तबला', 'Drums and tabla', 'Dhol aur tabla', 'ঢোল আর তবলা'), '', 'sangeet/drums'], ['🪈', N('बाँसुरी', 'Flute', 'Bansuri', 'বাঁশি'), '', 'sangeet/bansuri'],
      ['🐮', N('जानवरों का बैंड', 'Animal band', 'Janwaron ka band', 'পশুদের ব্যান্ড'), '', 'sangeet/band'], ['🎼', N('अपनी धुन बनाओ', 'Make your own tune', 'Apni dhun banao', 'নিজের সুর বানাও'), '', 'sangeet/tune']] },
    { id: 'yoga', e: '🤸', c: 2, n: N('योग और खेल-कूद', 'Move & yoga', 'Yoga aur khel-kood', 'যোগ আর খেলাধুলা'), s: N('तारा के साथ हिलो-डुलो', 'Move with Taara', 'Taara ke saath hilo-dulo', 'তারার সঙ্গে নড়াচড়া'), items: [
      ['🧘', N('बच्चों का योग', 'Kids yoga', 'Bachchon ka yoga', 'ছোটদের যোগ'), '', 'yoga/asan'], ['🦁', N('जानवर की तरह चलो', 'Move like animals', 'Janwar ki tarah chalo', 'পশুর মতো হাঁটো'), '', 'yoga/chalo'], ['💃', N('नाचो', 'Dance', 'Naacho', 'নাচো'), '', 'yoga/naacho'],
      ['🌬️', N('साँस का खेल', 'Breathing game', 'Saans ka khel', 'শ্বাসের খেলা'), '', 'yoga/breathe'], ['🙌', N('तारा कहती है', 'Taara says', 'Taara kehti hai', 'তারা বলে'), '', 'yoga/kehti']] },
    { id: 'vigyan', e: '🔬', c: 1, n: N('विज्ञान', 'Science', 'Vigyan', 'বিজ্ঞান'), s: N('छोटे प्रयोग', 'Little experiments', 'Chhote prayog', 'ছোট পরীক্ষা'), items: [
      ['🧲', N('चुंबक', 'Magnets', 'Chumbak', 'চুম্বক'), '', 'vigyan/chumbak'], ['🛶', N('डूबे या तैरे?', 'Sink or float?', 'Doobe ya taire?', 'ডোবে না ভাসে?'), '', 'vigyan/tairna'], ['🌈', N('इंद्रधनुष', 'Rainbow', 'Indradhanush', 'রামধনু'), '', 'vigyan/indradhanush'],
      ['🦋', N('तितली कैसे बनती है', 'How a butterfly grows', 'Titli kaise banti hai', 'প্রজাপতি কীভাবে হয়'), '', 'vigyan/titli'], ['🦖', N('डायनासोर', 'Dinosaurs', 'Dinosaur', 'ডাইনোসর'), '', 'vigyan/dino'], ['🚀', N('अंतरिक्ष', 'Space', 'Antariksh', 'মহাকাশ'), '', 'vigyan/antariksh']] },
    { id: 'coding', e: '🤖', c: 0, n: N('कोडिंग', 'Coding', 'Coding', 'কোডিং'), s: N('रोबोट को रास्ता दिखाओ', 'Guide the robot', 'Robot ko raasta dikhao', 'রোবটকে পথ দেখাও'), items: [
      ['➡️', N('तीर से चलाओ', 'Arrow steps', 'Teer se chalao', 'তীর দিয়ে চালাও'), '', 'coding/teer'], ['🔁', N('दोहराओ (लूप)', 'Repeat (loops)', 'Dohrao (loop)', 'আবার করো (লুপ)'), '', 'coding/loop'],
      ['🧭', N('रास्ता ढूँढो', 'Find the path', 'Raasta dhoondho', 'পথ খোঁজো'), '', 'coding/raasta'], ['🐛', N('गलती ढूँढो', 'Fix the mistake', 'Galti dhoondho', 'ভুল খোঁজো'), '', 'coding/galti']] },
    // Plan §16–§17 (2 Dec 2026, user: "sirf plan and card laga sakte ho"): cards only, built later.
    { id: 'sitara', e: '⭐', c: 3, n: N('आज का सितारा', 'Today’s Star', 'Aaj ka Sitara', 'আজকের তারা'), s: N('रोज़ 5 मिनट', '5 minutes a day', 'Roz 5 minute', 'রোজ ৫ মিনিট'), items: [
      ['🆕', N('आज का नया', 'Something new today', 'Aaj ka naya', 'আজকের নতুন'), '', 'sitara/aaj'], ['🔁', N('फिर से याद करो', 'Remember again', 'Phir se yaad karo', 'আবার মনে করো'), '', 'sitara/yaad'], ['🎲', N('आज का खेल', 'Today’s game', 'Aaj ka khel', 'আজকের খেলা'), '', 'sitara/khel'],
      ['🏡', N('घर पर करो', 'Do it at home', 'Ghar par karo', 'বাড়িতে করো'), '', 'sitara/ghar'], ['🌌', N('तारा का आसमान', 'Taara’s sky', 'Taara ka aasmaan', 'তারার আকাশ'), '', 'sitara/sky']] },
    { id: 'khelghar', e: '🏠', c: 0, n: N('तारा का घर', 'Taara’s House', 'Taara ka Ghar', 'তারার বাড়ি'), s: N('खुला खेल, कोई नंबर नहीं', 'Free play, no scores', 'Khula khel, koi number nahi', 'খোলা খেলা, কোনো নম্বর নেই'), items: [
      ['🧸', N('दोस्तों के साथ छुपन-छुपाई', 'Hide and seek with friends', 'Doston ke saath chhupan-chhupai', 'বন্ধুদের সঙ্গে লুকোচুরি'), '', 'khelghar/dost'], ['🍳', N('रसोई', 'Kitchen', 'Rasoi', 'রান্নাঘর'), '', 'khelghar/rasoi'], ['🛋️', N('कमरा सजाओ', 'Decorate the room', 'Kamra sajao', 'ঘর সাজাও'), '', 'khelghar/sajao'],
      ['🌻', N('बगीचा', 'Garden', 'Bagicha', 'বাগান'), '', 'khelghar/bagicha'], ['👗', N('कपड़े पहनाओ', 'Dress up', 'Kapde pehnao', 'জামা পরাও'), '', 'khelghar/kapde']] },
    { id: 'sona', e: '🌙', c: 1, n: N('सोने का समय', 'Bedtime', 'Sone ka Time', 'ঘুমের সময়'), s: N('कहानी, लोरी, शुभ रात्रि', 'Story, lullaby, good night', 'Kahani, lori, shubh ratri', 'গল্প, ঘুমপাড়ানি, শুভরাত্রি'), items: [
      ['📖', N('सोने की कहानी', 'Bedtime story', 'Sone ki kahani', 'ঘুমের গল্প'), '', 'sona/kahani'], ['🎶', N('लोरी', 'Lullaby', 'Lori', 'ঘুমপাড়ানি গান'), '', 'sona/lori'], ['⏲️', N('नींद का टाइमर', 'Sleep timer', 'Neend ka timer', 'ঘুমের টাইমার'), '', 'sona/timer'],
      ['🥱', N('तारा को भी नींद आई', 'Taara is sleepy too', 'Taara ko bhi neend aayi', 'তারারও ঘুম পেয়েছে'), '', 'sona/neend']] },
  ];
  // Order of the home tiles (SCREENS[0] must stay 'seekho': the flashcard code reads it by index).
  const HOME = ['sitara', 'yatra', 'seekho', 'bhasha', 'khelo', 'likho', 'rang', 'ganit', 'dimaag', 'gaao', 'sangeet', 'kahani', 'yoga', 'tyohaar', 'parivaar', 'duniya', 'vigyan', 'coding', 'mann', 'khelghar', 'sona', 'inaam'];
  // What the child learns (separate from the app language): 1 or 2 languages, the first is the main one.
  const LEARN = ['en', 'hi', 'bn'];
  const LEARN_N = { en: N('अंग्रेज़ी', 'English', 'English', 'ইংরেজি'), hi: N('हिंदी', 'Hindi', 'Hindi', 'হিন্দি'), bn: N('बांग्ला', 'Bangla', 'Bangla', 'বাংলা') };
  const LETTER_SET = { abc: 'en', 'hindi-varnamala': 'hi', 'bangla-bornomala': 'bn' }; // alphabet sets show only for that learning language
  // Home by age (KIDS-APP-PLAN §11): these tiles first, the rest behind "See everything".
  const AGE_HOME = {
    '2–3': ['seekho', 'rang', 'gaao', 'kahani', 'khelo', 'sangeet', 'khelghar', 'yoga', 'parivaar', 'sona', 'inaam'],
    '4–5': ['sitara', 'yatra', 'seekho', 'bhasha', 'khelo', 'dimaag', 'likho', 'rang', 'ganit', 'kahani', 'sona', 'inaam'],
    '6–7': ['sitara', 'yatra', 'bhasha', 'likho', 'ganit', 'dimaag', 'vigyan', 'coding', 'kahani', 'duniya', 'mann', 'inaam'],
  };
  const AVATARS = ['🐯', '🐰', '🐼', '🦁', '🐵', '🐘', '🦋', '🐥'];
  const AGES = ['2–3', '4–5', '6–7'];

  // ---- small helpers
  const $app = document.getElementById('app');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isEmoji = (s) => /\p{Extended_Pictographic}/u.test(s);
  const settings = () => store.get('nt-settings', { sound: true });
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

  let toastTimer;
  const toast = (msg) => {
    const el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
  };

  // gentle sounds (Web Audio, no files)
  let ac;
  const tone = (notes) => {
    if (!settings().sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      let at = ac.currentTime;
      notes.forEach(([f, d]) => {
        const o = ac.createOscillator(); const g = ac.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.18, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + d);
        o.connect(g).connect(ac.destination); o.start(at); o.stop(at + d + 0.02); at += d * 0.8;
      });
    } catch (e) { /* no audio */ }
  };
  const pop = () => tone([[660, 0.12]]);
  const chime = () => tone([[784, 0.14], [988, 0.14], [1319, 0.3]]);

  // voice (Web Speech; a female voice where the phone has one)
  const FEMALE = /lekha|piya|veena|tara|kalpana|swara|heera|neerja|google (हिन्दी|বাংলা)|female/i;
  let sayClip = null; // o.clip: a recorded mp3 to play instead of the phone voice (the phone voice is the fallback)
  // recorded lines for gyaan.js content (tools/build-say-audio.mjs): any say() whose exact text has a clip plays it
  let SAYIX = null;
  fetch('audio/say/index.json').then((r) => (r.ok ? r.json() : null)).then((j) => { if (j) SAYIX = { hi: new Set(j.hi || []), en: new Set(j.en || []), bn: new Set(j.bn || []) }; }).catch(() => {});
  const clipHash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
  const clipNorm = (s) => String(s).trim().replace(/[.।]+$/u, '').trim(); // same as tools/build-say-audio.mjs
  const sayClipOf = (v, s) => { const h = clipHash(clipNorm(s)); return SAYIX && SAYIX[v] && SAYIX[v].has(h) ? `audio/say/${v}-${h}.mp3` : null; };
  let sayTok = 0;
  const say = (text, o = {}) => { // o.lang: 'hi' | 'en' | 'bn' to pick the voice; o.onend runs when it finishes (or at once with no voice)
    const done = () => { if (o.onend) o.onend(); };
    if (sayClip) { sayClip.onended = sayClip.onerror = null; sayClip.pause(); sayClip = null; }
    if (!o.part) sayTok++;
    if (!o.clip && !o.noClip && SAYIX && text && settings().sound) {
      const v = o.lang || (lang === 'hinglish' ? 'hi' : lang); const c = sayClipOf(v, text);
      if (c) o = Object.assign({}, o, { clip: c });
      else { // "Seekho. ABC…": play the recorded pieces one after another when every piece has a clip
        const parts = String(text).split(/(?<=[।.!?…])\s+(?=\S)/u).filter((x) => clipNorm(x));
        if (parts.length > 1 && parts.every((x) => sayClipOf(v, x))) {
          const tok = sayTok; let i = 0;
          const next = () => { if (tok !== sayTok) return; if (i >= parts.length) { done(); return; } const x = parts[i++]; say(x, Object.assign({}, o, { part: true, clip: sayClipOf(v, x), onend: () => setTimeout(next, 160) })); };
          next(); return;
        }
      }
    }
    if (o.clip && settings().sound) {
      try { speechSynthesis.cancel(); } catch (e) { /* none */ }
      const a = new Audio(o.clip); sayClip = a; let fired = false;
      const fallback = () => { if (sayClip === a) { sayClip = null; say(text, Object.assign({}, o, { clip: null, noClip: true })); } };
      a.onended = () => { if (sayClip === a) sayClip = null; if (!fired) { fired = true; done(); } };
      a.onerror = fallback; a.play().catch(fallback);
      return;
    }
    if (!settings().sound || !('speechSynthesis' in window) || !text) { if (o.onend) setTimeout(done, 600); return; }
    try {
      const want = o.lang ? VOICE_LANG[o.lang] : VOICE_LANG[lang];
      const vs = speechSynthesis.getVoices().filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(want.slice(0, 2)));
      const v = vs.find((x) => x.lang.replace('_', '-') === want && FEMALE.test(x.name)) || vs.find((x) => FEMALE.test(x.name)) || vs.find((x) => x.lang.replace('_', '-') === want) || vs[0];
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = v ? v.lang : want; if (v) u.voice = v; u.rate = 0.85; u.pitch = 1.1;
      if (o.onend) { let fired = false; const once = () => { if (!fired) { fired = true; done(); } }; u.onend = once; u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') once(); }; }
      speechSynthesis.speak(u);
    } catch (e) { done(); }
  };
  const stopSay = () => { sayTok++; if (sayClip) { sayClip.onended = sayClip.onerror = null; sayClip.pause(); sayClip = null; } try { speechSynthesis.cancel(); } catch (e) { /* none */ } };
  if ('speechSynthesis' in window) speechSynthesis.getVoices();

  // ---- memory (plan §17.3): every word the child meets comes back 1, 3, 7, 14 and 30 days later ("Yaad hai?" in Aaj ka Sitara).
  // nt-mem = { "<set>|<picture>": [box, day] } — day = local day number when it is due again. Right first time → next box; wrong → tomorrow.
  const GAPS = [1, 3, 7, 14, 30];
  const dayNo = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const mem = {
    all: () => store.get('nt-mem', {}),
    seen: (set, k) => { const m = mem.all(); const id = `${set}|${k}`; if (!m[id]) { m[id] = [0, dayNo() + GAPS[0]]; store.set('nt-mem', m); } },
    result: (set, k, ok) => {
      const m = mem.all(); const id = `${set}|${k}`; const e = m[id];
      if (!ok) m[id] = [0, dayNo() + 1];
      else if (!e) m[id] = [1, dayNo() + GAPS[1]];
      else if (e[1] <= dayNo()) { const b = Math.min(e[0] + 1, GAPS.length - 1); m[id] = [b, dayNo() + GAPS[b]]; }
      else return;
      store.set('nt-mem', m);
    },
    due: (n) => Object.entries(mem.all()).filter(([, e]) => e[1] <= dayNo()).sort((a, b) => a[1][1] - b[1][1] || a[1][0] - b[1][0]).slice(0, n).map(([id]) => id),
  };

  // ---- calm ending (plan §17.3): after the parent's limit of minutes in a row, a gentle sleepy-Taara screen.
  // A break of 10+ minutes starts a new session. Only the parent question opens 10 more minutes.
  const limit = () => { const v = settings().limit; return v == null ? 15 : v; };
  const calm = (() => {
    let start = Date.now(), last = Date.now(), extra = 0, shown = false;
    const touch = () => { const now = Date.now(); if (now - last > 10 * 60e3) { start = now; extra = 0; shown = false; } last = now; };
    const show = () => {
      shown = true; stopTrip(); stopKhel(); stopCard(); stopLesson(); try { speechSynthesis.cancel(); } catch (e) { /* none */ }
      let m = document.getElementById('calm');
      if (!m) { m = document.createElement('div'); m.id = 'calm'; m.className = 'done calm'; document.body.appendChild(m); }
      m.innerHTML = `<div class="donebox"><img class="doneTaara" src="img/taara/taara-sleepy.svg" alt=""><h2>${esc(t('calmH'))}</h2><p class="sub">${esc(t('calmP'))}</p>
        <div class="wnav" style="flex-direction:column"><button class="btn" data-calm="bye">${esc(t('calmBye'))}</button><button class="btn ghost" data-calm="more" style="flex:1">${esc(t('calmMore'))}</button></div></div>`;
      m.hidden = false; say(speakText(T.calmSay));
      m.onclick = (ev) => { const b = ev.target.closest('[data-calm]'); if (!b) return; pop();
        if (b.dataset.calm === 'bye') { m.querySelector('.donebox').innerHTML = `<img class="doneTaara" src="img/taara/taara-sleep.svg" alt=""><h2>🌙 ${esc(t('calmBye').replace('👋 ', ''))}</h2><button class="btn ghost" data-calm="more" style="width:100%;margin-top:16px">${esc(t('calmMore'))}</button>`; location.replace('#ghar'); return; }
        askGate(() => { extra += 10; shown = false; m.hidden = true; }); };
    };
    setInterval(() => { if (shown || !limit() || document.hidden) return; if (route() === 'welcome' || route() === 'mummy-papa' || route() === 'sona') return; /* bedtime is already the calm end */ if (Date.now() - start >= (limit() + extra) * 60e3 && Date.now() - last < 10 * 60e3) show(); }, 20e3);
    ['pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, touch, { passive: true }));
    return { reset: () => { start = Date.now(); extra = 0; shown = false; }, touch, show };
  })();

  // ---- stars: one for coming each day (real stars come with the games in later phases)
  const stars = () => store.get('nt-stars', { date: '', today: 0, total: 0, streak: 0, last: '' });
  // ---- daily log for the parents' weekly report: { 'Y-M-D': { m: minutes, s: stars, a: { section: opens } } }, last 35 days, this phone only
  const logDay = (fn) => {
    const L = store.get('nt-log', {}); const d = today(); L[d] = L[d] || { m: 0, s: 0, a: {} }; fn(L[d]);
    const keys = Object.keys(L); if (keys.length > 35) { const cut = new Date(); cut.setDate(cut.getDate() - 35); keys.forEach((k) => { const [y, m, dd] = k.split('-').map(Number); if (new Date(y, m - 1, dd) < cut) delete L[k]; }); }
    store.set('nt-log', L);
  };
  let lastTap = 0;
  window.addEventListener('pointerdown', () => { lastTap = Date.now(); }, { passive: true });
  setInterval(() => { if (document.hidden || Date.now() - lastTap > 120e3) return; const r = route(); if (r === 'welcome' || r === 'mummy-papa') return; logDay((x) => { x.m += 1; }); }, 60e3);
  const dailyStar = () => {
    const s = stars(); const d = today();
    if (s.date === d) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    const yd = `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`;
    s.streak = s.last === yd ? s.streak + 1 : 1;
    s.last = d; s.date = d; s.today = 1; s.total += 1;
    store.set('nt-stars', s); logDay((x) => { x.s += 1; });
    setTimeout(() => { toast(t('dailyStar')); chime(); say(speakText(T.dailyStarSay)); }, 500);
  };
  const streakNow = () => { const s = stars(); const y = new Date(); y.setDate(y.getDate() - 1); return s.last === today() || s.last === `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}` ? s.streak : 0; };
  const addStar = (n = 1) => { const s = stars(); if (s.date !== today()) { s.date = today(); s.today = 0; } s.today += n; s.total += n; store.set('nt-stars', s); logDay((x) => { x.s += n; }); };
  const todayStars = () => { const s = stars(); return s.date === today() ? s.today : 0; };

  // ---- pieces
  const bar = (title, up) => `<div class="bar"><button class="round" data-act="${up ? 'up' : 'home'}" aria-label="${esc(up ? t('back') : t('home'))}">${up ? '⬅️' : '🏠'}</button><h1>${esc(title)}</h1><button class="round" data-act="speak" aria-label="${esc(t('listen'))}">🔊</button></div>`;
  const secHead = (title) => `<div class="sec"><h1>${esc(title)}</h1><button class="round sm" data-act="speak" aria-label="${esc(t('listen'))}">🔊</button></div>`;
  const footNote = () => `<p class="note"><span class="orn" aria-hidden="true">✦</span>${esc(t('foot1'))}<br>${esc(t('foot2'))}</p>`;
  const tile = (e, name, sub, cls, attrs, soon) => `<button class="tile ${cls}" ${attrs}>${soon ? '<span class="soon" aria-hidden="true">🌱</span>' : ''}<span class="e${isEmoji(e) ? '' : ' txt'}" aria-hidden="true">${esc(e)}</span><b>${esc(name)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;

  // ---- screens
  const profile = () => store.get('nt-profile', null);
  const kids = () => [0, 1, 2, 3].map((i) => ({ i, p: store.kidGet(i, 'nt-profile', null) })).filter((x) => x.i === KID || (x.p && x.p.done));
  const kidKeys = (i) => { const pre = `nt-k${i + 1}-`; const out = []; for (let j = 0; j < localStorage.length; j++) { const k = localStorage.key(j); if (k && k.startsWith(pre)) out.push(k); } return out; };
  const useKid = (i, hash = '#ghar') => { try { localStorage.setItem('nt-kid', JSON.stringify(i)); } catch (e) { /* ignore */ } location.hash = hash; location.reload(); };
  const addKid = () => { const free = [1, 2, 3].find((i) => !(store.kidGet(i, 'nt-profile', null) || {}).done); if (free == null) return; kidKeys(free).forEach((k) => localStorage.removeItem(k)); useKid(free, '#welcome'); };
  const delKid = (i) => { if (!i) return; kidKeys(i).forEach((k) => localStorage.removeItem(k)); if (i === KID) useKid(0, '#mummy-papa'); else render(); };
  const learnLangs = () => { const p = profile() || {}; const l = Array.isArray(p.learn) ? p.learn.filter((x) => LEARN.includes(x)) : []; return l.length ? l : (lang === 'bn' ? ['bn', 'en'] : ['hi', 'en']); };
  const setVisible = (slug) => !LETTER_SET[slug] || learnLangs().includes(LETTER_SET[slug]);
  const toggleLearn = (arr, l) => (arr.includes(l) ? (arr.length > 1 ? arr.filter((x) => x !== l) : arr) : [...arr, l].slice(-2));
  const learnRow = (arr, attr) => `<div class="row">${LEARN.map((l) => { const i = arr.indexOf(l); return `<button class="choice${i >= 0 ? ' on' : ''}" ${attr}="${l}">${i >= 0 ? `${i + 1}. ` : ''}${esc(pick(LEARN_N[l]))}</button>`; }).join('')}</div>`;
  let showAll = false;
  let wStep = 0; let wDraft = null;

  const renderWelcome = () => {
    const p = wDraft || (wDraft = Object.assign({ name: '', av: AVATARS[0], age: '' }, profile() || {}, { learn: learnLangs() }));
    const dots = `<div class="dots">${[0, 1, 2, 3].map((i) => `<i class="${i === wStep ? 'on' : ''}"></i>`).join('')}</div>`;
    let body = '';
    if (wStep === 0) {
      body = `<h2>🌐 ${esc(t('wLang'))}</h2><div class="choices">${LANGS.map((l) => `<button class="choice${l === lang ? ' on' : ''}" data-lang="${l}">${esc(LNAME[l])}</button>`).join('')}</div>
        <div class="wnav"><button class="btn" data-w="next">${esc(t('next'))}</button></div>`;
    } else if (wStep === 1) {
      body = `<h2>🗣️ ${esc(t('wLearn'))}</h2><p class="sub">${esc(t('wLearnSub'))}</p>${learnRow(p.learn, 'data-wlearn')}<p class="sub" style="margin-top:10px">${esc(t('wLearnMore'))}</p>
        <div class="wnav"><button class="btn ghost" data-w="back">${esc(t('back'))}</button><button class="btn" data-w="next">${esc(t('next'))}</button></div>`;
    } else if (wStep === 2) {
      body = `<h2>${esc(t('wName'))}</h2><input class="namein" id="nm" maxlength="20" autocomplete="off" enterkeyhint="done" placeholder="${esc(t('wNamePh'))}" value="${esc(p.name)}">
        <h2 style="margin-top:18px">${esc(t('wAvatar'))}</h2><div class="avatars">${AVATARS.map((a) => `<button class="choice${a === p.av ? ' on' : ''}" data-av="${a}">${a}</button>`).join('')}</div>
        <div class="wnav"><button class="btn ghost" data-w="back">${esc(t('back'))}</button><button class="btn" data-w="next">${esc(t('next'))}</button></div>`;
    } else {
      body = `<h2>🎂 ${esc(t('wAge'))}</h2><div class="choices" style="grid-template-columns:1fr">${AGES.map((a) => `<button class="choice${a === p.age ? ' on' : ''}" data-age="${a}">${a} ${esc(t('years'))}</button>`).join('')}</div>
        <div class="wnav"><button class="btn ghost" data-w="back">${esc(t('back'))}</button><button class="btn" data-w="done">${esc(t('start'))}</button></div>`;
    }
    $app.innerHTML = `<div class="bar"><span class="brand"><img src="icons/taara.svg" alt="" width="44" height="44">${esc(t('app'))}</span><button class="starpill" data-w="skip">${esc(t('skip'))} ⏭</button></div>
      <button class="taara" data-act="taara" aria-label="Taara"><img src="img/taara/taara-happy.svg" alt=""></button>
      <div class="wbox">${body}${dots}</div>${KID && !(profile() || {}).done ? `<button class="btn ghost" style="width:100%;margin-top:14px" data-kid="0">${esc(t('kidBack'))}</button>` : ''}`;
  };

  const finishWelcome = () => {
    const nm = document.getElementById('nm');
    if (nm) wDraft.name = nm.value.trim().slice(0, 20);
    const old = profile() || {};
    const d = new Date(); const ageSetAt = wDraft.age && wDraft.age !== old.age ? `${d.getFullYear()}-${d.getMonth() + 1}` : (old.ageSetAt || '');
    store.set('nt-profile', { name: wDraft.name || '', av: wDraft.av || AVATARS[0], age: wDraft.age || '', learn: wDraft.learn || learnLangs(), ageSetAt, done: true });
    wDraft = null; wStep = 0;
    if (location.hash === '#ghar') render(); else location.replace('#ghar');
  };

  const seekhoSub = () => { const l = learnLangs(); return [l.includes('en') && 'ABC', l.includes('hi') && 'अ आ', l.includes('bn') && 'অ আ', '123'].filter(Boolean).join(' · '); };
  const homeTiles = (age) => {
    const first = AGE_HOME[age] || HOME; const rest = HOME.filter((id) => !first.includes(id));
    const grid = (ids) => `<div class="tiles">${ids.map((id) => SCREENS.find((x) => x.id === id)).map((s) => tile(s.e, pick(s.n), s.id === 'seekho' ? seekhoSub() : pick(s.s), `c${s.c}`, `data-go="${s.id}"`, false)).join('')}</div>`;
    return grid(first) + (!rest.length ? '' : showAll ? `<div style="height:14px"></div>${grid(rest)}` : `<button class="parentlink seeall" data-act="all">➕ ${esc(t('seeAll'))}</button>`);
  };
  const renderGhar = () => {
    dailyStar();
    const p = profile() || {};
    const name = p.name ? `, ${p.name}` : '';
    const ks = kids();
    $app.innerHTML = `${ks.length > 1 ? `<div class="kidrow" role="group" aria-label="${esc(t('kidWho'))}">${ks.map((k) => `<button class="kidb${k.i === KID ? ' on' : ''}" data-kid="${k.i}"><span>${(k.p && k.p.av) || '🧒'}</span><small>${esc((k.p && k.p.name) || String(k.i + 1))}</small></button>`).join('')}</div>` : ''}<button class="taara" data-act="taara" aria-label="Taara"><img src="img/taara/taara-happy.svg" alt=""></button>
      <p class="hello">${esc(t('hello'))}${esc(name)}! ${p.av || '👋'}</p>
      <p class="sub">${esc(t('helloSub'))}</p>
      ${learnLangs().includes('hi') && p.age !== '2–3' ? `<button class="hbanner" data-go="hindi"><span class="hb-l" aria-hidden="true">अ आ</span><span class="hb-t"><b>${esc(t('hTitle'))}</b><small>${esc(t('hBanner'))}</small></span><span class="hb-p">${hindiDone()}/9 ✓</span></button>` : ''}
      ${homeTiles(p.age)}
      <button class="parentlink" data-go="mummy-papa">🔒 ${esc(t('parents'))}</button>${footNote()}`;
  };

  const renderSection = (s) => {
    let extra = '';
    if (s.id === 'inaam') {
      const st = stars();
      extra = `<div class="stats"><div class="stat"><b>${todayStars()}</b><span>${esc(t('sToday'))}</span></div><div class="stat"><b>${st.total}</b><span>${esc(t('sTotal'))}</span></div><div class="stat"><b>${streakNow()}</b><span>${esc(t('sStreak'))}</span></div></div>`;
    }
    $app.innerHTML = `${secHead(pick(s.n))}${extra}<p class="sub">${esc(s.live || s.items.some((it) => it[3]) ? t('pickSet') : t('soon'))}</p>
      <div class="tiles">${s.items.map(([e, n, slug, to], k) => (s.live && !setVisible(slug) ? '' : tile(e, pick(n), s.live && seen()[slug] ? '⭐' : '', `c${(s.c + k) % 6}`, s.live ? `data-set="${slug}" data-k="${k}"` : to ? `data-go="${to}"` : `data-item="${k}"`, !s.live && !to))).join('')}</div>${footNote()}`;
  };

  // Parental gate (Apple Kids / Google Families / COPPA): a multiplication question with 4 choices that a 2–7-year-old
  // cannot solve; it guards the parents' screen, login, and saving/sharing a picture (the share sheet leaves the app).
  const gateQ = () => {
    const a = 3 + Math.floor(Math.random() * 7); const b = 6 + Math.floor(Math.random() * 4); const ans = a * b;
    const opts = new Set([ans]);
    while (opts.size < 4) { const o = ans + (Math.floor(Math.random() * 5) - 2) * (Math.random() < 0.5 ? a : b); if (o > 0 && o !== ans) opts.add(o); }
    return { a, b, ans, opts: [...opts].sort(() => Math.random() - 0.5) };
  };
  const gateHtml = (q, attr) => `<h2>🔒 ${esc(t('lockQ'))}</h2><p class="q">${q.a} × ${q.b} = ?</p>
        <div class="choices">${q.opts.map((o) => `<button class="choice" ${attr}="${o}">${o}</button>`).join('')}</div>`;
  let gateCb = null; let gateQs = null;
  const askGate = (cb) => { // small modal; cb runs only after the right answer
    gateCb = cb; gateQs = gateQ();
    let m = document.getElementById('gate');
    if (!m) {
      m = document.createElement('div'); m.id = 'gate'; m.className = 'gate'; document.body.appendChild(m);
      m.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-gans]'); if (!b) { if (ev.target === m) closeGate(); return; }
        const v = b.dataset.gans; if (v === 'x') { closeGate(); return; }
        if (+v === gateQs.ans) { const cb = gateCb; closeGate(); chime(); if (cb) cb(); } else { toast(t('wrong')); askGate(gateCb); }
      });
    }
    m.innerHTML = `<div class="wbox lock" role="dialog" aria-modal="true">${gateHtml(gateQs, 'data-gans')}<button class="closex" data-gans="x" aria-label="✕">✕</button></div>`;
    m.hidden = false;
  };
  const closeGate = () => { const m = document.getElementById('gate'); if (m) m.hidden = true; gateCb = null; };
  let unlocked = false; let lockQ = null;
  const newLock = () => {
    lockQ = gateQ();
  };
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; if (location.hash === '#mummy-papa' && unlocked) render(); });
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;

  // a year after the age band was set, offer the next one (the parent decides; the app never moves on its own)
  const ageUpPanel = (p) => {
    const i = AGES.indexOf(p.age); if (i < 0 || i >= AGES.length - 1 || !p.ageSetAt) return '';
    const [y, m] = p.ageSetAt.split('-').map(Number); const d = new Date();
    if ((d.getFullYear() - y) * 12 + (d.getMonth() + 1 - m) < 12) return '';
    const A = AGES[i + 1];
    return `<div class="panel"><h3>🎂 ${esc(t('ageUp').replace('{A}', A))}</h3><div class="row"><button class="choice on" data-ageup="${A}">${esc(t('ageUpBtn').replace('{A}', A))}</button></div></div>`;
  };
  const renderParents = () => {
    if (!unlocked) {
      if (!lockQ) newLock();
      $app.innerHTML = `${secHead(t('lockTitle'))}<div class="wbox lock">${gateHtml(lockQ, 'data-ans')}</div>`;
      return;
    }
    const p = profile() || {}; const snd = settings().sound;
    $app.innerHTML = `${secHead(t('lockTitle'))}
      ${weekPanel()}
      ${tripPanel()}
      ${gpPanel()}
      ${godiPanel()}
      ${offPanel()}
      ${cloudPanel()}
      <div class="panel"><h3>🌐 ${esc(t('pLang'))}</h3><div class="row">${LANGS.map((l) => `<button class="choice${l === lang ? ' on' : ''}" data-plang="${l}">${esc(LNAME[l])}</button>`).join('')}</div></div>
      <div class="panel"><h3>🧒 ${esc(t('pKids'))}</h3>${kids().map((k) => { const q = k.p || {}; return `<div class="kidline${k.i === KID ? ' on' : ''}"><span class="kidav">${q.av || '🧒'}</span><span class="kidtx"><b>${esc(q.name || '—')}</b><small>${q.age ? `${esc(q.age)} ${esc(t('years'))} · ` : ''}⭐ ${(store.kidGet(k.i, 'nt-stars', {}) || {}).total || 0}${k.i === KID ? ` · ${esc(t('kidNow'))}` : ''}</small></span>${k.i === KID ? `<button class="choice" data-act="edit">✏️</button>` : `<button class="choice" data-kid="${k.i}">${esc(t('kidUse'))}</button>`}${k.i ? `<button class="choice danger" data-kiddel="${k.i}" aria-label="${esc(t('kidDel'))}">🗑️</button>` : ''}</div>`; }).join('')}
        <p><small>✏️ ${esc(t('pEdit'))}</small></p>${kids().length < 4 ? `<div class="row"><button class="choice on" data-act="addkid">${esc(t('kidAdd'))}</button></div>` : ''}${kids().length > 1 ? `<p><small>☁️ ${esc(t('kidCloud'))}</small></p>` : ''}</div>
      <div class="panel"><h3>🗣️ ${esc(t('pLearn'))}</h3><p>${esc(t('wLearnSub'))}</p>${learnRow(learnLangs(), 'data-plearn')}</div>
      ${ageUpPanel(p)}
      <div class="panel"><h3>🔊 ${esc(t('pSound'))}</h3><div class="row"><button class="choice${snd ? ' on' : ''}" data-snd="1">${esc(t('on'))}</button><button class="choice${snd ? '' : ' on'}" data-snd="0">${esc(t('off'))}</button></div></div>
      <div class="panel"><h3>⏰ ${esc(t('pTime'))}</h3><p>${esc(t('pTimeP'))}</p><div class="row">${[15, 30, 45, 0].map((m) => `<button class="choice${limit() === m ? ' on' : ''}" data-limit="${m}">${m ? `${m} ${esc(t('mins'))}` : esc(t('noLimit'))}</button>`).join('')}</div></div>
      <div class="panel"><h3>🌱 ${esc(t('pSoonH'))}</h3><ul class="soonlist">${T.pSoonL.map((x) => `<li>${esc(pick(x))}</li>`).join('')}</ul></div>
      <div class="panel"><h3>📲 ${esc(t('pInstall'))}</h3>${standalone() ? `<p>${esc(t('pInstalled'))}</p>` : `${installEvt ? `<div class="row" style="margin-bottom:10px"><button class="choice on" data-act="install">${esc(t('pInstallBtn'))}</button></div>` : ''}<p>${esc(t('pInstallP'))}</p>`}</div>
      ${progressPanel()}
      <div class="panel"><h3>🛡️ ${esc(t('pPrivacy'))}</h3><p>${esc(t('pPrivacyP'))}</p><div class="row"><button class="choice danger" data-act="reset">🗑️ ${esc(t('pReset'))}</button></div></div>
      <button class="btn" style="width:100%" data-act="home">${esc(t('pBack'))}</button>
      <div class="about" id="about"></div>`;
  };

  // ---- progress summary + optional cloud login (cloud.js is loaded only when needed) ----
  let cloudBusy = false;
  // ---- "Ghar par karo": a 2-minute game without the phone, and a printable A4 card for the week (data/gharpar.json, 21 games)
  let GP = null; let gpOff = 0;
  const gpPanel = () => {
    if (!GP) { fetch('data/gharpar.json?v=1').then((r) => r.json()).then((d) => { GP = d; if (route() === 'mummy-papa' && unlocked) render(); }).catch(() => {}); return ''; }
    const g = GP[(dayNo() + gpOff) % GP.length];
    return `<div class="panel gpp"><h3>${esc(t('gpH'))}</h3><div class="gpcard"><span class="gpe" aria-hidden="true">${g.e}</span><div><b>${esc(pick(g.n))}</b><p>${esc(pick(g.d))}</p><span class="chip">${esc(pick(g.k))}</span></div></div>
      <div class="row"><button class="choice" data-act="gpnext">${esc(t('gpNext'))}</button><button class="choice on" data-act="gpprint">${esc(t('gpPrint'))}</button></div></div>`;
  };
  const gpPrint = () => {
    if (!GP) return;
    const p = profile() || {}; const start = Math.floor(dayNo() / 7) * 7; const dl = lang === 'hinglish' ? 'en-IN' : HTML_LANG[lang] || 'hi';
    const week = Array.from({ length: 7 }, (_, i) => { const dt = new Date(); dt.setDate(dt.getDate() + i); return { dt, g: GP[(start + i) % GP.length] }; });
    const pics = PICS(); const pic = pics[Math.floor(dayNo() / 7) % pics.length];
    const L = learnLangs()[0]; const first = (p.name || '').trim().charAt(0);
    const letters = L === 'bn' ? ['অ', 'আ', 'ক', 'খ', 'গ'] : L === 'hi' ? ['अ', 'आ', 'क', 'ख', 'ग'] : ['A', 'B', 'C', 'a', 'b'];
    const sameScript = { bn: /[\u0980-\u09FF]/, hi: /[\u0900-\u097F]/ }[L] || /[A-Za-z]/;
    if (first && sameScript.test(first) && !letters.includes(first)) letters[0] = first.toUpperCase();
    const trace = letters.map((c) => `<svg viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="78" text-anchor="middle" font-size="80" font-family="'Baloo 2','Noto Sans Devanagari','Noto Sans Bengali',sans-serif" fill="none" stroke="#9a8a78" stroke-width="2.2" stroke-dasharray="2 5" stroke-linecap="round">${esc(c)}</text></svg>`).join('');
    let el = document.getElementById('printsheet'); if (!el) { el = document.createElement('div'); el.id = 'printsheet'; document.body.appendChild(el); }
    el.innerHTML = `<header><img src="icons/taara.svg" alt="" width="54" height="54"><div><h1>${esc(t('gpSheet'))}</h1><p>${p.name ? esc(t('gpFor').replace('{n}', p.name)) : ''} ${p.av || ''}</p></div><span>⭐ Nanhe Taare</span></header>
      <div class="psgrid">${week.map((w) => `<div class="psbox"><i>☐</i><small>${esc(w.dt.toLocaleDateString(dl, { weekday: 'long' }))}</small><b>${w.g.e} ${esc(pick(w.g.n))}</b><p>${esc(pick(w.g.d))}</p></div>`).join('')}
      <div class="psbox pspic"><small>${esc(t('gpColour'))}</small>${pic ? picSvg(pic, [], false) : ''}</div></div>
      <div class="pstrace"><small>${esc(t('gpTrace'))}</small><div>${trace}</div></div>
      <footer>${esc(t('gpTip'))} · nanhe-taare.nextgrade.in</footer>`;
    const done = () => { el.innerHTML = ''; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => window.print(), 300);
  };
  // ---- Godi mode (lap mode, 18 months+): one big thing on the screen, no menus; leaving asks the parent question
  const GODI_ANIMALS = [
    ['🐄', N('गाय', 'Cow', 'Gaay', 'গরু'), N('मूँ… मूँ…', 'Moo, moo!', 'Moo… moo…', 'হাম্বা… হাম্বা…')],
    ['🐕', N('कुत्ता', 'Dog', 'Kutta', 'কুকুর'), N('भौं भौं!', 'Woof woof!', 'Bhau bhau!', 'ঘেউ ঘেউ!')],
    ['🐈', N('बिल्ली', 'Cat', 'Billi', 'বিড়াল'), N('म्याऊँ!', 'Meow!', 'Myaaun!', 'মিয়াও!')],
    ['🐐', N('बकरी', 'Goat', 'Bakri', 'ছাগল'), N('मैं… मैं…', 'Maa… maa…', 'Main… main…', 'ম্যা… ম্যা…')],
    ['🦆', N('बत्तख', 'Duck', 'Battakh', 'হাঁস'), N('क्वैक क्वैक!', 'Quack quack!', 'Quack quack!', 'প্যাঁক প্যাঁক!')],
    ['🐓', N('मुर्ग़ा', 'Rooster', 'Murga', 'মোরগ'), N('कुकड़ूँ कूँ!', 'Cock-a-doodle-doo!', 'Kukdoon koon!', 'কোঁকর কোঁ!')],
    ['🦁', N('शेर', 'Lion', 'Sher', 'সিংহ'), N('ग्र्र्र्र!', 'Roar!', 'Grrrr!', 'হালুম!')],
    ['🐸', N('मेंढक', 'Frog', 'Mendhak', 'ব্যাঙ'), N('टर्र टर्र!', 'Ribbit ribbit!', 'Tarr tarr!', 'ঘ্যাঙর ঘ্যাং!')],
    ['🐦', N('चिड़िया', 'Bird', 'Chidiya', 'পাখি'), N('चीं चीं!', 'Tweet tweet!', 'Cheen cheen!', 'কিচিরমিচির!')],
    ['🐝', N('मधुमक्खी', 'Bee', 'Madhumakkhi', 'মৌমাছি'), N('भिन् भिन्!', 'Buzz buzz!', 'Bhin bhin!', 'ভন ভন!')],
  ];
  let godiMode = 'touch'; let godiI = 0;
  const PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319];
  const renderGodi = () => {
    const tabs = [['touch', '🌈', 'godiTouch'], ['animals', '🐄', 'godiAnimals'], ['lori', '🌙', 'godiLori']];
    const a = GODI_ANIMALS[godiI % GODI_ANIMALS.length];
    $app.innerHTML = `<div class="godi ${godiMode}" id="godi">
      <div class="godibar">${tabs.map(([m, e, k]) => `<button class="godit${m === godiMode ? ' on' : ''}" data-godi="${m}" aria-label="${esc(t(k))}">${e}</button>`).join('')}<button class="godix" data-godi="exit" aria-label="✕">🔒</button></div>
      ${godiMode === 'animals' ? `<button class="godian" data-godi="animal"><span class="godiem">${a[0]}</span><b>${esc(pick(a[1]))}</b><i>${esc(pick(a[2]))}</i></button>` : `<p class="goditap">${esc(t('godiTap'))}</p>`}</div>`;
  };
  const godiTouch = (e) => {
    const box = document.getElementById('godi'); if (!box || godiMode !== 'touch' || e.target.closest('.godibar')) return;
    const b = box.getBoundingClientRect(); const k = Math.floor(Math.random() * 8);
    const sp = document.createElement('i'); sp.className = 'godisp'; sp.textContent = ['⭐', '🌟', '🌸', '🎈', '💖', '🌈', '🦋', '🍭'][k];
    sp.style.cssText = `left:${e.clientX - b.left}px;top:${e.clientY - b.top}px;--r:${Math.round(Math.random() * 60 - 30)}deg`;
    box.appendChild(sp); setTimeout(() => sp.remove(), 1600);
    box.style.setProperty('--h', `${Math.round(Math.random() * 360)}`);
    tone([[PENTA[Math.floor((1 - (e.clientY - b.top) / b.height) * 7.99)] || 659, 0.22]]);
    const tip = box.querySelector('.goditap'); if (tip) tip.remove();
  };
  const godiAct = (m) => {
    if (m === 'exit') { askGate(() => { godiMode = 'touch'; unlocked = true; go('mummy-papa'); }); return; }
    if (m === 'lori') { go('sona/lori'); return; }
    if (m === 'animal') {
      const a = GODI_ANIMALS[godiI % GODI_ANIMALS.length]; const el = document.querySelector('.godian');
      if (el && el.classList.contains('said')) { godiI += 1; renderGodi(); const n = GODI_ANIMALS[godiI % GODI_ANIMALS.length]; say(speakText(n[1])); return; }
      if (el) el.classList.add('said'); chime(); say(`${speakText(a[1])}. ${speakText(a[2])}`); return;
    }
    godiMode = m; renderGodi(); if (m === 'animals') say(speakText(GODI_ANIMALS[godiI % GODI_ANIMALS.length][1]));
  };
  $app.addEventListener('pointerdown', godiTouch);
  // ---- parents: what the trips taught (from nt-trips + the trip files; the questions and tasks are the trips' own texts)
  const TRIP_CACHE = {};
  const trTx = (o) => (o ? o[lang === 'hinglish' ? 'hinglish' : lang === 'hi' ? 'hi' : 'en'] || o.en || '' : '');
  const tripPanel = () => {
    const pr = store.get('nt-trips', {}); const ids = Object.keys(pr).filter((id) => Object.keys((pr[id] || {}).done || {}).length || (pr[id] || {}).page);
    if (!ids.length) return `<div class="panel"><h3>${esc(t('trH'))}</h3><p>${esc(t('trNone'))}</p><div class="row"><button class="choice on" data-go="yatra">🧳 ${esc(pick(SCREENS.find((x) => x.id === 'yatra').n))}</button></div></div>`;
    const miss = ids.filter((id) => !TRIP_CACHE[id]);
    if (miss.length) { Promise.all(miss.map((id) => fetch(`data/trips/${id}.json?v=1`).then((r) => r.json()).then((j) => { TRIP_CACHE[id] = j; }).catch(() => { TRIP_CACHE[id] = null; }))).then(() => { if (route() === 'mummy-papa' && unlocked) render(); }); return ''; }
    const list = ids.filter((id) => TRIP_CACHE[id]).sort((a, b) => ((pr[b] || {}).at || 0) - ((pr[a] || {}).at || 0));
    if (!list.length) return '';
    const last = TRIP_CACHE[list[0]]; const asks = (last.parents && last.parents.ask) || []; const ask = asks.length ? asks[dayNo() % asks.length] : null;
    const words = list.filter((id) => (pr[id].done || {}).words).flatMap((id) => Object.entries(TRIP_CACHE[id].words || {}).filter(([k, w]) => w.hi && w.en && !['aaru', 'taara', 'gudiya', 'sam', 'zoya'].includes(k)).map(([, w]) => w).map((w) => (lang === 'en' ? w.en : lang === 'hinglish' ? (w.hinglish || w.hi) : w.hi))).slice(0, 14);
    return `<div class="panel trp"><h3>${esc(t('trH'))}</h3>
      <div class="trlist">${list.map((id) => { const j = TRIP_CACHE[id]; const n = Object.keys(pr[id].done || {}).length; return `<button class="trrow" data-go="yatra"><img src="${j.dir}${n >= 5 ? j.sticker : j.cover}" alt="" width="44" height="44"><span><b>${esc(trTx(j.title))}</b><small>${esc(t('trStops').replace('{n}', Math.min(n, 5)))}${n >= 5 ? ' · 🏅' : ''}</small></span><i style="--p:${Math.min(n, 5) * 20}%"></i></button>`; }).join('')}</div>
      ${ask ? `<p class="wktip">💬 <b>${esc(t('trAsk'))}:</b> ${esc(trTx(ask))}</p>` : ''}
      ${last.task ? `<p class="wktip">🏡 <b>${esc(t('trTask'))}:</b> ${esc(trTx(last.task))}</p>` : ''}
      ${words.length ? `<p><b>${esc(t('trWords'))}:</b> ${words.map(esc).join(' · ')}</p>` : ''}</div>`;
  };
  // ---- Download for offline: the service worker fetches every file in data/offline.json (+ the Learn voices for this child's languages)
  let offProg = null;
  const offPanel = () => {
    const at = store.get('nt-offline-at', null);
    const btn = offProg ? `${t('offBusy')} ${Math.round((offProg.done / Math.max(offProg.total, 1)) * 100)}%` : t('offBtn');
    return `<div class="panel"><h3>${esc(t('offH'))}</h3><p>${esc(t('offP'))}</p><div class="row"><button class="choice on" id="offbtn" data-act="offline"${offProg ? ' disabled' : ''}>${esc(btn)}</button></div>${at && !offProg ? `<p><small>✅ ${esc(t('offDone'))} · ${esc(new Date(at).toLocaleDateString())}</small></p>` : ''}</div>`;
  };
  const goOffline = async () => {
    const sw = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!sw) { toast(t('offNo')); return; }
    offProg = { done: 0, total: 1 }; render();
    try {
      const [list, seek] = await Promise.all([fetch(`data/offline.json?t=${Date.now()}`).then((r) => r.json()), loadSeekho()]);
      const voices = new Set([...learnLangs(), lang === 'bn' ? 'bn' : lang === 'en' ? 'en' : 'hi']);
      const remote = [...new Set((JSON.stringify(seek).match(/https:\/\/nextgrade\.in\/assets\/kids-audio\/[a-z]+\/[^"]+?\.mp3/g) || []))].filter((u) => voices.has(u.split('/')[5]));
      // only this child's voices: audio/say and audio/trips are named <voice>-<hash>.mp3, lessons sit in audio/<voice>/
      const mine = Object.entries(list.audio).flatMap(([k, fs]) => (k === 'say' || k === 'trips' ? fs.filter((f) => voices.has(f.split('/').pop().split('-')[0])) : ['hi', 'en', 'bn'].includes(k) && !voices.has(k) ? [] : fs));
      const urls = [...list.app, ...mine, ...remote];
      offProg = { done: 0, total: urls.length }; render();
      sw.postMessage({ type: 'offline', urls });
    } catch (e) { offProg = null; toast(t('offSome')); render(); }
  };
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', (e) => {
    const d = e.data || {}; if (d.type !== 'offline' || !offProg) return;
    offProg = { done: d.done, total: d.total };
    const b = document.getElementById('offbtn'); if (b) b.textContent = `${t('offBusy')} ${Math.round((d.done / Math.max(d.total, 1)) * 100)}%`;
    if (d.end) { offProg = null; if (d.bad) toast(t('offSome')); else { store.set('nt-offline-at', Date.now()); toast(`✅ ${t('offDone')}`); chime(); } if (route() === 'mummy-papa') render(); }
  });
  const godiPanel = () => `<div class="panel"><h3>${esc(t('godiH'))}</h3><p>${esc(t('godiP'))}</p><div class="row"><button class="choice on" data-go="godi">${esc(t('godiOpen'))}</button></div></div>`;
  const weekPanel = () => {
    const L = store.get('nt-log', {}); const key = (dt) => `${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`;
    const days = Array.from({ length: 14 }, (_, i) => { const dt = new Date(); dt.setDate(dt.getDate() - 13 + i); return { dt, x: L[key(dt)] || { m: 0, s: 0, a: {} } }; });
    const wk = days.slice(7); const prev = days.slice(0, 7);
    const sum = (arr, f) => arr.reduce((n, d) => n + f(d.x), 0);
    const mins = sum(wk, (x) => x.m); const pmins = sum(prev, (x) => x.m); const st = sum(wk, (x) => x.s); const act = wk.filter((d) => d.x.m || d.x.s || Object.keys(d.x.a).length).length;
    const opens = {}; wk.forEach((d) => Object.entries(d.x.a).forEach(([k, v]) => { opens[k] = (opens[k] || 0) + v; }));
    const sec = (id) => SCREENS.find((x) => x.id === id);
    const top = Object.entries(opens).filter(([k]) => sec(k) && k !== 'inaam').sort((a, b) => b[1] - a[1]).slice(0, 3);
    const ageList = (AGE_HOME[(profile() || {}).age] || HOME).filter((id) => sec(id) && id !== 'inaam');
    const miss = ageList.find((id) => !opens[id]);
    const maxM = Math.max(30, ...wk.map((d) => d.x.m));
    const dl = lang === 'hinglish' ? 'en-IN' : HTML_LANG[lang] || 'hi';
    const bars = wk.map((d, i) => `<div class="wkday${i === 6 ? ' now' : ''}"><i style="height:${Math.round((d.x.m / maxM) * 100)}%"${d.x.m ? '' : ' class="z"'}></i><b>${d.x.m || ''}</b><small>${esc(d.dt.toLocaleDateString(dl, { weekday: 'narrow' }))}</small></div>`).join('');
    const trend = pmins && mins !== pmins ? `<span class="wktrend ${mins > pmins ? 'up' : 'down'}">${mins > pmins ? '▲' : '▼'} ${esc(t(mins > pmins ? 'wkUp' : 'wkDown'))}</span>` : '';
    return `<div class="panel wkp"><h3>${esc(t('wkH'))}</h3>
      ${act ? `<div class="wkstats"><div><b>${mins}</b><span>${esc(t('wkMin'))}</span></div><div><b>⭐ ${st}</b><span>${esc(t('wkStars'))}</span></div><div><b>${act}/7</b><span>${esc(t('wkDays'))}</span></div></div>${trend}
      <div class="wkbars" aria-hidden="true">${bars}</div>
      ${top.length ? `<p><b>${esc(t('wkTop'))}:</b> ${top.map(([k]) => `${sec(k).e} ${esc(pick(sec(k).n))}`).join(' · ')}</p>` : ''}
      ${miss ? `<p class="wktip">💡 ${esc(t('wkTip').replace('{s}', pick(sec(miss).n)))}</p>` : ''}${mins / Math.max(act, 1) > 45 ? `<p class="wktip">🌙 ${esc(t('wkLong'))}</p>` : ''}`
      : `<p>${esc(t('wkNone'))}</p>`}</div>`;
  };
  const progressPanel = () => {
    const st = stars(), seenMap = store.get('nt-seen', {}), rd = store.get('nt-rdone', {});
    const pics = Array.isArray(rd) ? rd.length : Object.keys(rd).length;
    const recent = Object.entries(seenMap).sort((a, b) => (String(b[1]) > String(a[1]) ? 1 : -1)).slice(0, 4).map(([k]) => k);
    const name = (slug) => { const it = SCREENS[0].items.find((x) => x[3] === slug || x[2] === slug); return it ? pick(it[1]) : slug; };
    return `<div class="panel"><h3>${esc(t('pProg'))}</h3><div class="row pstats">
      <span class="chip">⭐ ${st.total || 0} ${esc(t('pStars'))}</span><span class="chip">🔥 ${streakNow()} ${esc(t('pStreak'))}</span>
      <span class="chip">📚 ${Object.keys(seenMap).length} ${esc(t('pSets'))}</span><span class="chip">अ ${hindiDone()}/9 ${esc(t('hLessons'))}</span><span class="chip">🎨 ${pics} ${esc(t('pPics'))}</span></div>
      ${recent.length ? `<p>${esc(t('pRecent'))}: ${recent.map((k) => esc(name(k))).join(' · ')}</p>` : ''}</div>`;
  };
  const cloudPanel = () => {
    const u = window.NTCloud && window.NTCloud.user();
    if (!u) return `<div class="panel"><h3>${esc(t('pCloud'))}</h3><p>${esc(t('pCloudP'))}</p><label class="consent"><input type="checkbox" id="consent"><span>${esc(t('pConsent'))} <a href="privacy.html">${esc(t('pPolicy'))}</a></span></label><div class="row"><button class="choice on" data-act="login"${cloudBusy ? ' disabled' : ''}>${cloudBusy ? esc(t('pBusy')) : `<b>G</b> ${esc(t('pLogin'))}`}</button></div></div>`;
    const at = window.NTCloud.lastSync();
    return `<div class="panel"><h3>${esc(t('pCloud'))}</h3><p>✅ ${esc(t('pLoggedAs'))} <b>${esc(u.name || u.email)}</b><br><small>${esc(u.email)}${at ? ` · ${esc(t('pSynced'))} ${esc(new Date(at).toLocaleString())}` : ''}</small></p>
      <div class="row"><button class="choice on" data-act="sync"${cloudBusy ? ' disabled' : ''}>☁️ ${esc(t('pSync'))}</button><button class="choice" data-act="export">⬇️ ${esc(t('pExport'))}</button><button class="choice" data-act="logout">${esc(t('pLogout'))}</button></div>
      <div class="row" style="margin-top:8px"><button class="choice danger" data-act="delcloud">🗑️ ${esc(t('pDelCloud'))}</button></div></div>`;
  };
  const loadCloud = () => (window.NTCloud ? Promise.resolve() : import('./cloud.js?v=3'));
  const cloudDo = async (fn, okMsg) => {
    cloudBusy = true; render();
    try { await loadCloud(); await fn(); if (okMsg) toast(okMsg); } catch (e) { if (!(e && e.code === 'auth/popup-closed-by-user')) toast(t('pErr')); console.warn('[cloud]', e && (e.code || e.message)); }
    cloudBusy = false; render();
  };
  // a phone that logged in before refreshes quietly in the background
  if (store.get('nt-cloud', 0)) loadCloud().then(() => window.NTCloud.start()).then((ok) => { if (ok) render(); }).catch(() => {});

  // ---- the parents' / Google text under the home screen
  const ABOUT = {
    hi: { h: 'मम्मी-पापा के लिए: नन्हे तारे क्या है?', p: ['नन्हे तारे 2 से 7 साल के बच्चों के लिए NextGrade का ऐप है, दुनिया भर के परिवारों के लिए। इसमें तस्वीरों और आवाज़ के साथ अक्षर, गिनती, रंग और जानवरों की पहचान है, छोटे-छोटे खेल हैं, उंगली से लिखने की स्लेट है और रंग भरने की किताब है।', 'हर बटन बड़ा है और छूते ही अपना नाम बोलता है, ताकि जो बच्चे अभी पढ़ना नहीं जानते, वे भी ख़ुद ऐप चला सकें। हमारी साथी "तारा" हर अच्छे काम पर ⭐ देती है।'], fh: 'ऐप में क्या-क्या होगा', f: ['सीखो — ABC, अ आ, অ আ, 123, रंग, आकार, फल, सब्ज़ियाँ, जानवर, पक्षी, गाड़ियाँ', 'खेलो — सुनो और चुनो, जोड़ी मिलाओ, गिनो और चुनो, छोटा-बड़ा, क्या गायब हुआ', 'लिखो — अक्षर और गिनती पर उंगली चलाकर लिखना, जादुई स्लेट', 'रंग भरो — जानवर, गाड़ी, फल और त्योहारों (दीया, रंगोली, चाँद-तारा, पतंग) की तस्वीरें', 'गाओ और कहानी — पुरानी लोक-कविताएँ और छोटी चित्र-कहानियाँ', 'इनाम — तारे, स्टिकर एल्बम और सर्टिफ़िकेट'], now: 'हर हिस्सा तैयार है; हर महीने नई सैर और नए खेल जुड़ते हैं।', sh: 'सुरक्षित और सादा', s: 'ऐप में कोई विज्ञापन और कोई ट्रैकिंग नहीं। बच्चे का नाम सिर्फ़ इसी फ़ोन में रहता है; लॉग-इन मर्ज़ी से है और सिर्फ़ मम्मी-पापा के लिए। मम्मी-पापा वाला हिस्सा गुणा के एक सवाल से बंद रहता है, ताकि बच्चे से गलती से सेटिंग न बदले।', ih: 'फ़ोन पर ऐप की तरह कैसे लगाएँ', i: 'Android पर Chrome में यह पेज खोलें → ऊपर ⋮ मेनू → "होम स्क्रीन पर जोड़ें" → इंस्टॉल। iPhone पर Safari में शेयर ⬆️ → "Add to Home Screen"। एक बार खुलने के बाद ऐप बिना इंटरनेट भी खुलता है।', faq: [['क्या नन्हे तारे फ़्री है?', 'फ़्री प्लान हमेशा फ़्री है, बिना विज्ञापन: सीखो के सारे कार्ड, हिंदी के पहले पाठ, कुछ कहानियाँ, गाने, खेल और रंग भरना। नन्हे तारे Plus में सारी सैर, हर महीने नई सैर और बाकी सब है, 7 दिन के फ़्री ट्रायल के साथ। हर देश के लिए सही कीमत: pricing.html'], ['किस उम्र के बच्चों के लिए है?', '2 से 7 साल। शुरू में उम्र चुनते हैं (2–3, 4–5, 6–7), ताकि आगे खेल और सवाल उसी हिसाब से आएँ।'], ['कौन-कौन सी भाषाएँ हैं?', 'हिंदी, English, Hinglish (रोमन में हिंदी) और বাংলা। भाषा मम्मी-पापा वाले हिस्से से कभी भी बदल सकते हैं।'], ['क्या बच्चे की जानकारी कहीं जाती है?', 'बिना लॉग-इन: नहीं, सब इसी फ़ोन के ब्राउज़र में रहता है। लॉग-इन करने पर सिर्फ़ तारे और प्रगति (नाम नहीं) आपके खाते में सेव होती है, किसी को बेची या दिखाई नहीं जाती, और "क्लाउड का सारा डेटा मिटाएँ" से तुरंत मिट जाती है। पूरी जानकारी: privacy.html']], more: 'NextGrade पर और:', l1: 'बच्चों के फ़्लैशकार्ड (आवाज़ के साथ)', l2: 'होम' },
    en: { h: 'For parents: what is Nanhe Taare?', p: ['Nanhe Taare ("little stars") is a NextGrade app for children aged 2 to 7, made for families all over the world. It has letters, numbers, colours and animals with pictures and a voice, small games, a slate to write on with a finger, and a colouring book.', 'Every button is big and says its name when touched, so children who cannot read yet can use the app on their own. Our buddy "Taara" gives a ⭐ for every good try.'], fh: 'What the app will have', f: ['Learn — ABC, Hindi अ आ, Bangla অ আ, 123, colours, shapes, fruits, vegetables, animals, birds, vehicles', "Play — listen and pick, match the pairs, count and pick, big and small, what's missing", 'Write — trace letters and numbers with a finger, magic slate', 'Colour — animals, vehicles, fruits and festival pictures (diya, rangoli, moon and star, kite)', 'Sing and stories — old folk rhymes and short picture stories', 'Prizes — stars, a sticker album and a certificate'], now: 'Every part is ready; a new trip and new games are added every month.', sh: 'Safe and simple', s: "No ads and no tracking in the app. The child's name stays only on this phone; login is optional and only for parents. The parents' part is locked behind a multiplication question, so a child cannot change settings by mistake.", ih: 'How to install it like an app', i: 'On Android, open this page in Chrome → ⋮ menu at the top → "Add to Home screen" → Install. On iPhone, Safari → Share ⬆️ → "Add to Home Screen". After the first open, the app opens without internet too.', faq: [['Is Nanhe Taare free?', 'The free plan stays free, with no ads: all Learn cards, the first Hindi lessons, a set of stories, songs, games and colouring. Nanhe Taare Plus adds every trip, a new trip each month and everything else, with a 7-day free trial. Fair prices for each country: pricing.html'], ['Which age is it for?', '2 to 7 years. You pick the age at the start (2–3, 4–5, 6–7) so later games and questions match it.'], ['Which languages are there?', "Hindi, English, Hinglish (Hindi in Roman letters) and Bengali. Change it any time in the parents' part."], ["Does my child's data go anywhere?", 'Without login, no: everything stays in this phone\'s browser. With the optional parent login, only stars and progress (never the name) are saved to your account, never sold or shared, and "Delete all cloud data" removes them at once. Full details: privacy.html']], more: 'More on NextGrade:', l1: 'Kids flashcards (with voice)', l2: 'Home' },
    hinglish: { h: 'Mummy-Papa ke liye: Nanhe Taare kya hai?', p: ['Nanhe Taare 2 se 7 saal ke bachchon ke liye NextGrade ka app hai, duniya bhar ke parivaaron ke liye. Ismein tasveeron aur awaaz ke saath akshar, ginti, rang aur janwaron ki pehchaan hai, chhote-chhote khel hain, ungli se likhne ki slate hai aur rang bharne ki kitaab hai.', 'Har button bada hai aur chhoote hi apna naam bolta hai, taaki jo bachche abhi padhna nahi jaante, woh bhi khud app chala sakein. Hamari saathi "Taara" har achhe kaam par ⭐ deti hai.'], fh: 'App mein kya-kya hoga', f: ['Seekho — ABC, अ आ, অ আ, 123, rang, aakaar, phal, sabziyan, janwar, pakshi, gaadiyan', 'Khelo — suno aur chuno, jodi milao, gino aur chuno, chhota-bada, kya gaayab hua', 'Likho — akshar aur ginti par ungli chala kar likhna, jaadui slate', 'Rang Bharo — janwar, gaadi, phal aur tyohaaron (diya, rangoli, chaand-taara, patang) ki tasveerein', 'Gaao aur Kahani — purani lok-kavitayein aur chhoti chitra-kahaniyan', 'Inaam — taare, sticker album aur certificate'], now: 'Har hissa taiyaar hai; har mahine nayi sair aur naye khel judte hain.', sh: 'Surakshit aur saada', s: 'App mein koi ad aur koi tracking nahi. Bachche ka naam sirf isi phone mein rehta hai; login marzi se hai aur sirf Mummy-Papa ke liye. Mummy-Papa wala hissa guna ke ek sawaal se band rehta hai, taaki bachche se galti se setting na badle.', ih: 'Phone par app ki tarah kaise lagayein', i: 'Android par Chrome mein yeh page kholein → upar ⋮ menu → "Add to Home screen" → Install. iPhone par Safari mein Share ⬆️ → "Add to Home Screen". Ek baar khulne ke baad app bina internet bhi khulta hai.', faq: [['Kya Nanhe Taare free hai?', 'Free plan hamesha free hai, bina ad: Seekho ke saare card, Hindi ke pehle paath, kuch kahaniyan, gaane, khel aur rang bharna. Nanhe Taare Plus mein saari sair, har mahine nayi sair aur baaki sab hai, 7 din ke free trial ke saath. Har desh ke liye sahi keemat: pricing.html'], ['Kis umar ke bachchon ke liye hai?', '2 se 7 saal. Shuru mein umar chunte hain (2–3, 4–5, 6–7), taaki aage khel aur sawaal usi hisaab se aayein.'], ['Kaun-kaun si bhashayein hain?', 'Hindi, English, Hinglish aur Bangla. Bhasha Mummy-Papa wale hisse se kabhi bhi badal sakte hain.'], ['Kya bachche ki jaankari kahin jaati hai?', 'Bina login: nahi, sab isi phone ke browser mein rehta hai. Login karne par sirf taare aur pragati (naam nahi) aapke account mein save hoti hai, kisi ko bechi ya dikhayi nahi jaati, aur "Cloud ka saara data mitayein" se turant mit jaati hai. Poori jaankari: privacy.html']], more: 'NextGrade par aur:', l1: 'Bachchon ke flashcard (awaaz ke saath)', l2: 'Home' },
    bn: { h: 'মা-বাবার জন্য: ছোট্ট তারা কী?', p: ['ছোট্ট তারা (নন্হে তারে) ২ থেকে ৭ বছরের শিশুদের জন্য NextGrade-এর অ্যাপ, সারা পৃথিবীর পরিবারের জন্য। এতে ছবি আর আওয়াজের সঙ্গে অক্ষর, সংখ্যা, রং আর পশুপাখি চেনা, ছোট ছোট খেলা, আঙুলে লেখার স্লেট আর রং করার বই আছে।', 'প্রতিটি বোতাম বড়, ছুঁলেই নিজের নাম বলে — তাই যে শিশুরা এখনও পড়তে পারে না, তারাও নিজে অ্যাপ চালাতে পারে। আমাদের বন্ধু "তারা" প্রতিটি ভালো চেষ্টায় একটা ⭐ দেয়।'], fh: 'অ্যাপে কী কী থাকবে', f: ['শেখো — ABC, অ আ, हिंदी अ आ, ১২৩, রং, আকার, ফল, সবজি, পশু, পাখি, গাড়ি', 'খেলো — শোনো আর বাছো, জোড়া মেলাও, গোনো আর বাছো, ছোট-বড়, কী হারিয়ে গেল', 'লেখো — অক্ষর আর সংখ্যার ওপর আঙুল চালিয়ে লেখা, জাদু স্লেট', 'রং করো — পশু, গাড়ি, ফল আর উৎসবের ছবি (প্রদীপ, আলপনা, চাঁদ-তারা, ঘুড়ি)', 'গান আর গল্প — পুরোনো লোকছড়া আর ছোট ছবির গল্প', 'পুরস্কার — তারা, স্টিকার অ্যালবাম আর সার্টিফিকেট'], now: 'সব অংশ তৈরি; প্রতি মাসে নতুন ভ্রমণ আর নতুন খেলা যোগ হয়।', sh: 'নিরাপদ আর সহজ', s: 'অ্যাপে কোনো বিজ্ঞাপন বা ট্র্যাকিং নেই। শিশুর নাম শুধু এই ফোনেই থাকে; লগইন ইচ্ছা হলে, শুধু মা-বাবার জন্য। মা-বাবার অংশটি একটা গুণের প্রশ্ন দিয়ে বন্ধ থাকে, যাতে শিশু ভুল করে সেটিং বদলে না ফেলে।', ih: 'ফোনে অ্যাপের মতো কীভাবে বসাবেন', i: 'Android-এ Chrome-এ এই পেজ খুলুন → ওপরে ⋮ মেনু → "Add to Home screen" → Install। iPhone-এ Safari → শেয়ার ⬆️ → "Add to Home Screen"। একবার খোলার পর অ্যাপ ইন্টারনেট ছাড়াও খোলে।', faq: [['ছোট্ট তারা কি ফ্রি?', 'ফ্রি প্ল্যান সবসময় ফ্রি, বিজ্ঞাপন ছাড়া: শেখো-র সব কার্ড, হিন্দির প্রথম পাঠ, কিছু গল্প, গান, খেলা আর রং করা। ছোট্ট তারা Plus-এ সব ভ্রমণ, প্রতি মাসে নতুন ভ্রমণ আর বাকি সব আছে, ৭ দিনের ফ্রি ট্রায়াল সহ। প্রতিটি দেশের জন্য ন্যায্য দাম: pricing.html'], ['কোন বয়সের শিশুদের জন্য?', '২ থেকে ৭ বছর। শুরুতে বয়স বাছা হয় (২–৩, ৪–৫, ৬–৭), যাতে পরে খেলা আর প্রশ্ন সেই মতো আসে।'], ['কোন কোন ভাষা আছে?', 'হিন্দি, ইংরেজি, হিংলিশ আর বাংলা। মা-বাবার অংশ থেকে যেকোনো সময় ভাষা বদলানো যায়।'], ['শিশুর তথ্য কি কোথাও যায়?', 'লগইন ছাড়া: না, সব এই ফোনের ব্রাউজারেই থাকে। লগইন করলে শুধু তারা আর অগ্রগতি (নাম নয়) আপনার অ্যাকাউন্টে সেভ হয়, কাউকে বিক্রি বা দেখানো হয় না, "ক্লাউডের সব ডেটা মুছুন" টিপলেই মুছে যায়। বিস্তারিত: privacy.html']], more: 'NextGrade-এ আরও:', l1: 'ছোটদের ফ্ল্যাশকার্ড (আওয়াজসহ)', l2: 'হোম' },
  };
  const NG = 'https://nextgrade.in';
  const KIDS_HREF = { hi: `${NG}/kids/`, en: `${NG}/en/kids/`, hinglish: `${NG}/hinglish/kids/`, bn: `${NG}/bn/kids/` };
  const HOME_HREF = { hi: `${NG}/`, en: `${NG}/en/`, hinglish: `${NG}/hinglish/`, bn: `${NG}/bn/` };
  const renderAbout = () => {
    const a = ABOUT[lang];
    const box = document.getElementById('about'); if (!box) return;
    box.innerHTML = `<h2>${esc(a.h)}</h2>${a.p.map((x) => `<p>${esc(x)}</p>`).join('')}
      <h3>${esc(a.fh)}</h3><ul>${a.f.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(a.now)}</p>
      <h3>🛡️ ${esc(a.sh)}</h3><p>${esc(a.s)}</p><h3>📲 ${esc(a.ih)}</h3><p>${esc(a.i)}</p>
      <h3>❓ FAQ</h3>${a.faq.map(([q, ans]) => `<details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join('')}
      <p class="foot"><a href="privacy.html">🛡️ ${esc(t('pPolicyLink'))}</a> · <a href="pricing.html">${esc(pick(['कीमत', 'Pricing', 'Keemat', 'দাম']))}</a> · <a href="terms.html">${esc(pick(['शर्तें', 'Terms', 'Sharten', 'শর্তাবলি']))}</a> · <a href="refund.html">${esc(pick(['रिफ़ंड', 'Refunds', 'Refund', 'রিফান্ড']))}</a></p>
      <p class="foot">${esc(a.more)} <a href="${KIDS_HREF[lang]}">${esc(a.l1)}</a> · <a href="${HOME_HREF[lang]}">${esc(a.l2)}</a> · © NextGrade</p>`;
  };

  // ---- Seekho: big flashcards with the recorded voice from nextgrade.in (same clips as nextgrade.in/kids/)
  let SEEKHO = null; let card = null; let clip = null;
  const seen = () => store.get('nt-seen', {});
  const loadSeekho = () => SEEKHO ? Promise.resolve(SEEKHO) : fetch('data/seekho.json').then((r) => r.json()).then((j) => (SEEKHO = j));
  const stopCard = () => { card = null; clipTok++; if (clip) { clip.pause(); clip = null; } };
  // Word cards follow the learning languages: big word in the main one, the second one below ("गाय · cow"), both spoken.
  // Alphabet sets (ABC, अ आ, অ আ) stay as they are.
  const cardText = (it) => {
    if (!card || LETTER_SET[card.slug]) return it[lang];
    const [a, b] = learnLangs(); const A = it[a] || it[lang]; const B = b && it[b];
    return Object.assign({}, A, { sub: B ? B.big : '', audio2: B ? B.audio : '', say2: B ? B.say : '', vl2: b });
  };
  let clipTok = 0;
  const playCard = () => {
    if (!card || !settings().sound) return;
    const c = cardText(card.set.items[card.i]); const tok = ++clipTok;
    if (clip) clip.pause();
    try { speechSynthesis.cancel(); } catch (e) { /* none */ }
    const second = () => { if (tok !== clipTok || !c.audio2 || !card) return; setTimeout(() => { if (tok !== clipTok) return; clip = new Audio(c.audio2); clip.play().catch(() => {}); }, 350); };
    clip = new Audio(c.audio);
    clip.onended = second;
    clip.play().catch(() => say(c.say));
    clip.onerror = () => say(c.say);
    const nx = card.set.items[card.i + 1]; if (nx) { const n = cardText(nx); [n.audio, n.audio2].filter(Boolean).forEach((u) => { const pre = new Audio(); pre.preload = 'auto'; pre.src = u; }); }
  };
  const drawCard = (dir) => {
    const { set, i, k } = card; const it = set.items[i]; const c = cardText(it);
    if (!LETTER_SET[card.slug] && (it.e || it.img)) mem.seen(card.slug, it.e || it.img); // comes back in "Yaad hai?"
    const im = c.img || it.img;
    const pic = im ? `<img src="${esc(im)}" alt="" width="150" height="150">` : `<span class="${isEmoji(c.e || it.e) ? '' : 'txt'}">${esc(c.e || it.e)}</span>`;
    document.getElementById('cardbox').innerHTML = `
      <button class="fcard c${k % 6}b ${dir ? `in-${dir}` : ''}" data-card="tap" aria-label="${esc(c.big)}"><span class="pic">${pic}</span><b class="big">${esc(c.big)}</b>${c.sub && c.sub !== c.big ? `<span class="small">${esc(c.sub)}</span>` : ''}</button>
      <p class="hint">👆 ${esc(t('tapHear'))}</p>`;
    playCard();
  };
  const renderCards = (slug) => {
    const k = SCREENS[0].items.findIndex((x) => x[2] === slug);
    if (k < 0) { location.replace('#seekho'); return; }
    const name = pick(SCREENS[0].items[k][1]);
    $app.innerHTML = `${bar(name, true)}<div id="cardbox"><p class="sub" style="margin-top:40px">⏳</p></div>
      <div class="cnav"><button class="navb" data-card="prev" aria-label="${esc(t('back'))}">◀</button><button class="navb mid" data-card="tap" aria-label="${esc(t('listen'))}">🔊</button><button class="navb go" data-card="next" aria-label="${esc(t('next'))}">▶</button></div>
      <div class="done" id="done" hidden></div>`;
    loadSeekho().then((all) => {
      const set = all.find((x) => x.slug === slug);
      if (!set || route() !== 'seekho' || subRoute() !== slug) return;
      card = { set, i: 0, k, slug }; drawCard('');
    }).catch(() => { document.getElementById('cardbox').innerHTML = `<p class="sub" style="margin-top:40px">📶 ${esc(t('offline'))}</p>`; });
  };
  const finishSet = () => {
    const p = profile() || {}; const sn = seen(); const firstToday = sn[card.slug] !== today();
    sn[card.slug] = today(); store.set('nt-seen', sn);
    if (firstToday) addStar(1);
    chime(); say(speakText(T.setDoneSay));
    const box = document.getElementById('done'); box.hidden = false;
    box.innerHTML = `<div class="donebox"><div class="burst" aria-hidden="true">${'⭐🌟✨🎉⭐🌟✨🎈'.match(/\p{Extended_Pictographic}/gu).map((x, j) => `<i style="--a:${j * 45}deg">${x}</i>`).join('')}</div>
      <img class="doneTaara" src="img/taara/taara-jump.svg" alt=""><h2>${esc(t('setDone'))}</h2>${p.name ? `<p class="sub">${esc(p.name)} ${p.av || ''}</p>` : ''}
      ${firstToday ? '<p class="plus">+1 ⭐</p>' : ''}<div class="wnav"><button class="btn ghost" data-card="again">${esc(t('again'))}</button><button class="btn" data-card="other">${esc(t('otherSet'))}</button></div></div>`;
  };
  const cardAct = (a) => {
    if (!card && a !== 'other') return;
    if (a === 'tap') { const el = document.querySelector('.fcard'); if (el) { el.classList.remove('boing', 'in-l', 'in-r'); void el.offsetWidth; el.classList.add('boing'); } playCard(); }
    else if (a === 'next') { if (card.i < card.set.items.length - 1) { card.i++; drawCard('r'); } else finishSet(); }
    else if (a === 'prev') { if (card.i > 0) { card.i--; drawCard('l'); } }
    else if (a === 'again') { document.getElementById('done').hidden = true; card.i = 0; drawCard('r'); }
    else if (a === 'other') up('seekho');
  };
  // swipe left / right on the card
  let sx = null;
  $app.addEventListener('touchstart', (e) => { sx = e.target.closest('.fcard') ? e.touches[0].clientX : null; }, { passive: true });
  $app.addEventListener('touchend', (e) => { if (sx == null || !les || les.quiz || !e.target.closest('.hcard')) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) { pop(); hAct(dx < 0 ? 'next' : 'prev'); } }, { passive: true });
  $app.addEventListener('touchend', (e) => { if (sx == null || !card) { if (!les) sx = null; return; } const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) { pop(); cardAct(dx < 0 ? 'next' : 'prev'); } }, { passive: true });

  // Taara's faces (img/taara, scripts/gen-taara.mjs): show one for a moment, then back to happy. Errors get 'curious', never 'sad' (plan §17.3.5).
  const taaraFace = (img, face, ms = 0) => { if (!img) return; img.src = `img/taara/taara-${face}.svg`; clearTimeout(img._t); if (ms) img._t = setTimeout(() => { img.src = 'img/taara/taara-happy.svg'; }, ms); };
  // ---- Learn Hindi track (data/hindi.json, recorded Hindi voice in audio/hi): lesson cards → "listen and pick" quiz
  // the same lesson player also runs the Bangla track (data/bangla.json) and English word families (data/english.json)
  const TRACKS = { hindi: { key: 'nt-hindi', title: 'hTitle' }, bangla: { key: 'nt-bangla', title: 'bTitle' }, english: { key: 'nt-english', title: 'eTitle' }, spanish: { key: 'nt-spanish', title: 'sTitle' }, french: { key: 'nt-french', title: 'fTitle' } };
  const TR = () => (TRACKS[route()] ? route() : 'hindi');
  const TRC = {}; let les = null; let hclip = null;
  const hprog = () => store.get(TRACKS[TR()].key, {});
  const hindiDone = () => Object.keys(store.get('nt-hindi', {})).length;
  const loadHindi = () => { const k = TR(); return TRC[k] ? Promise.resolve(TRC[k]) : fetch(`data/${k}.json?v=2`).then((r) => r.json()).then((j) => (TRC[k] = j)); };
  const stopLesson = () => { les = null; if (hclip) { hclip.pause(); hclip = null; } };
  const hplay = (c) => { if (!settings().sound || !c) return; if (hclip) hclip.pause(); try { speechSynthesis.cancel(); } catch (e) { /* none */ } if (!c.a) { say(c.s, { lang: c.vl || 'hi' }); return; } hclip = new Audio(c.a); hclip.play().catch(() => say(c.s, { lang: c.vl || 'hi' })); };
  const mean = (c) => c.m[lang] || (lang === 'bn' ? c.m.bn : c.m.en) || c.m.en;
  const renderHindiHub = () => {
    $app.innerHTML = `${secHead(t(TRACKS[TR()].title))}<p class="sub">${esc(t('hPick'))}</p><div class="lessons" id="lessons"><p class="sub">⏳</p></div>${footNote()}`;
    loadHindi().then((all) => {
      if (!TRACKS[route()] || subRoute()) return;
      const pr = hprog(); const nextI = all.findIndex((l) => !pr[l.id]);
      document.getElementById('lessons').innerHTML = all.map((l, i) => `<button class="lesson c${i % 6}${pr[l.id] ? ' done' : ''}${i === nextI ? ' next' : ''}" data-hl="${l.id}">
        <span class="ln">${i + 1}</span><span class="le${isEmoji(l.e) ? '' : ' txt'}" aria-hidden="true">${esc(l.e)}</span><span class="lt"><b>${esc(l.name[lang])}</b><small>${l.cards.length} ${esc(t('hCards'))}${pr[l.id] || i === nextI ? ' · ' : ''}${pr[l.id] ? `${'⭐'.repeat(Math.max(1, Math.round(pr[l.id].best / 2)))}` : i === nextI ? `▶ ${esc(t('hNextUp'))}` : ''}</small></span>${pr[l.id] ? '<span class="lok" aria-hidden="true">✓</span>' : ''}</button>`).join('');
    }).catch(() => { document.getElementById('lessons').innerHTML = `<p class="sub">📶 ${esc(t('offline'))}</p>`; });
  };
  const renderLesson = (id) => {
    $app.innerHTML = `${bar(t(TRACKS[TR()].title), true)}<div id="hbox"><p class="sub" style="margin-top:40px">⏳</p></div><div id="hnav"></div><div class="done" id="done" hidden></div>`;
    loadHindi().then((all) => {
      const k = all.findIndex((l) => l.id === id);
      if (k < 0) { location.replace(`#${TR()}`); return; }
      if (!TRACKS[route()] || subRoute() !== id) return;
      les = { l: all[k], k, i: 0, quiz: null }; drawH('');
    });
  };
  const drawH = (dir) => {
    const { l, i, k } = les; const c = l.cards[i];
    const pic = c.img ? `<img src="${esc(c.img)}" alt="" width="150" height="150">` : `<span class="${isEmoji(c.e) ? '' : 'txt'}">${esc(c.e)}</span>`;
    const word = c.w ? `<span class="hw"><b>${esc(c.w)}</b> · ${esc(c.wr)} · ${esc(mean(c))}</span>` : (c.m && c.m.en ? `<span class="hw">${esc(mean(c))}</span>` : '');
    document.getElementById('hbox').innerHTML = `<p class="hstep">${esc(l.name[lang])} · ${i + 1}/${l.cards.length}</p>
      <button class="fcard hcard c${k % 6}b ${dir ? `in-${dir}` : ''}" data-hc="tap" aria-label="${esc(c.d)}"><span class="hd">${esc(c.d)}</span><span class="hr">${esc(c.r)}</span>${c.h && lang !== 'hi' ? `<span class="hh">${esc(c.h)}</span>` : ''}<span class="pic sm">${pic}</span>${word}</button>
      <p class="hint">👆 ${esc(t('tapHear'))}</p>`;
    document.getElementById('hnav').innerHTML = `<div class="cnav"><button class="navb" data-hc="prev" aria-label="${esc(t('back'))}">◀</button><button class="navb mid" data-hc="tap" aria-label="${esc(t('listen'))}">🔊</button><button class="navb go" data-hc="next" aria-label="${esc(t('next'))}">▶</button></div>`;
    hplay(c);
  };
  // quiz: 5 rounds, hear one card, pick it from 3
  const startQuiz = () => {
    const cs = les.l.cards.filter((c) => c.d); const order = cs.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(5, cs.length));
    les.quiz = { order, n: 0, right: 0, miss: false }; drawQ();
  };
  const drawQ = () => {
    const q = les.quiz; const c = q.order[q.n];
    const others = les.l.cards.filter((x) => x.d !== c.d).sort(() => Math.random() - 0.5).slice(0, 2);
    const opts = [c, ...others].sort(() => Math.random() - 0.5);
    q.miss = false;
    document.getElementById('hbox').innerHTML = `<img class="qtaara" id="qtaara" src="img/taara/taara-happy.svg" alt=""><p class="hstep">${esc(t('hQuiz'))} · ${q.n + 1}/${q.order.length}</p>
      <button class="qhear" data-hc="qplay">🔊 ${esc(t('hQuizQ'))}</button>
      <div class="qopts">${opts.map((o) => `<button class="qopt" data-hq="${esc(o.d)}">${esc(o.d)}</button>`).join('')}</div>`;
    document.getElementById('hnav').innerHTML = '';
    hplay(c);
  };
  const answerQ = (b, d) => {
    const q = les.quiz; const c = q.order[q.n];
    if (d !== c.d) { q.miss = true; taaraFace(document.getElementById('qtaara'), 'curious', 1500); b.classList.add('no'); tone([[220, 0.18]]); toast(t('hTry')); setTimeout(() => hplay(c), 400); return; }
    if (!q.miss) q.right++;
    b.classList.add('yes'); taaraFace(document.getElementById('qtaara'), 'laugh'); chime(); toast(t('hRight'));
    setTimeout(() => { if (!les || !les.quiz) return; q.n++; if (q.n < q.order.length) drawQ(); else finishLesson(); }, 900);
  };
  const finishLesson = () => {
    const { l, quiz } = les; const pr = hprog(); const old = pr[l.id];
    const score = Math.round((quiz.right / quiz.order.length) * 10);
    const firstToday = !old || old.d !== today();
    pr[l.id] = { d: today(), best: Math.max(score, old ? old.best : 0) }; store.set(TRACKS[TR()].key, pr);
    const plus = firstToday ? (quiz.right === quiz.order.length ? 2 : 1) : 0; if (plus) addStar(plus);
    say(speakText(T.setDoneSay));
    const p = profile() || {}; const box = document.getElementById('done'); box.hidden = false;
    box.innerHTML = `<div class="donebox"><div class="burst" aria-hidden="true">${'⭐🌟✨🎉⭐🌟✨🎈'.match(/\p{Extended_Pictographic}/gu).map((x, j) => `<i style="--a:${j * 45}deg">${x}</i>`).join('')}</div>
      <img class="doneTaara" src="img/taara/taara-jump.svg" alt=""><h2>${esc(t('setDone'))}</h2>${p.name ? `<p class="sub">${esc(p.name)} ${p.av || ''}</p>` : ''}
      <p class="sub">${esc(t('hScore').replace('{k}', quiz.right).replace('{n}', quiz.order.length))}</p>${plus ? `<p class="plus">+${plus} ⭐</p>` : ''}
      <div class="wnav"><button class="btn ghost" data-hc="again">${esc(t('again'))}</button><button class="btn" data-hc="hub">📚 ${esc(t(TRACKS[TR()].title))}</button></div></div>`;
  };
  const hAct = (a) => {
    if (!les) return;
    if (a === 'tap') { const el = document.querySelector('.hcard'); if (el) { el.classList.remove('boing', 'in-l', 'in-r'); void el.offsetWidth; el.classList.add('boing'); } hplay(les.l.cards[les.i]); }
    else if (a === 'next') { if (les.i < les.l.cards.length - 1) { les.i++; drawH('r'); } else startQuiz(); }
    else if (a === 'prev') { if (les.i > 0) { les.i--; drawH('l'); } }
    else if (a === 'qplay' && les.quiz) hplay(les.quiz.order[les.quiz.n]);
    else if (a === 'again') { document.getElementById('done').hidden = true; les.i = 0; les.quiz = null; drawH('r'); }
    else if (a === 'hub') up(TR());
  };

  // ---- Rang Bharo: tap an area to fill it; every picture remembers its colours on this phone
  const PICS = () => window.NT_PICS || [];
  const COLS = () => window.NT_COLORS || [];
  let rcol = store.get('nt-rcol', 0); let rundo = []; let rpic = null;
  const fillsOf = (id) => store.get(`nt-fill-${id}`, []);
  const picSvg = (p, fills, big) => {
    let k = -1;
    const parts = p[2].join('').replace(/data-r fill="#fff"/g, () => { k++; return `data-r="${k}" fill="${fills[k] || '#fff'}"`; });
    return `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" ${big ? `role="img" aria-label="${esc(pick(p[1]))}"` : 'aria-hidden="true"'}><rect width="300" height="300" fill="#fff"/>${parts}</svg>`;
  };
  const isDone = (id) => { const p = PICS().find((x) => x[0] === id); const f = fillsOf(id); const n = (p[2].join('').match(/data-r/g) || []).length; return n > 0 && f.length >= n && f.slice(0, n).every((c) => c && c.toLowerCase() !== '#fff' && c.toLowerCase() !== '#ffffff'); };
  // Meri gallery: every finished picture is kept as a snapshot (newest first), so the child can colour it again
  const GAL_MAX = 40;
  const gallery = () => {
    if (store.get('nt-gallery', null) === null) { // first visit: hang the pictures already finished before the gallery existed
      const rd = store.get('nt-rdone', {});
      store.set('nt-gallery', PICS().filter((p) => rd[p[0]] && isDone(p[0])).map((p) => ({ p: p[0], f: fillsOf(p[0]), d: rd[p[0]] })));
    }
    return store.get('nt-gallery', []).filter((g) => PICS().some((p) => p[0] === g.p));
  };
  const addToGallery = (id, fills) => {
    gallery(); const g = store.get('nt-gallery', []); const key = fills.join();
    if (g.some((x) => x.p === id && x.f.join() === key)) return false;
    g.unshift({ p: id, f: fills, d: today() }); store.set('nt-gallery', g.slice(0, GAL_MAX)); return true;
  };
  const galN = (n) => (n === 1 ? t('galOne') : t('galCount').replace('{n}', n));
  const galDate = (d) => { const [y, m, dd] = d.split('-').map(Number); try { return new Date(y, m - 1, dd).toLocaleDateString(lang === 'bn' ? 'bn-IN' : lang === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'short' }); } catch (e) { return d; } };
  const renderGallery = () => {
    const g = gallery(); const P = (id) => PICS().find((x) => x[0] === id);
    $app.innerHTML = `${bar(t('galTitle'), true)}
      ${g.length ? `<p class="sub">${esc(galN(g.length))}</p><div class="gwall">${g.map((x, i) => `<button class="gframe" data-gal="${i}" style="--tilt:${[-2.5, 1.8, -1.2, 2.4, -1.9, 1.1][i % 6]}deg"><span class="gpin" aria-hidden="true"></span>${picSvg(P(x.p), x.f, false)}<b>${esc(pick(P(x.p)[1]))}</b><small>${esc(galDate(x.d))}</small></button>`).join('')}</div>`
        : `<div class="gempty"><img src="img/taara/taara-wave.svg" alt="" width="120" height="120"><p>${esc(t('galEmpty'))}</p><button class="btn" data-act="up">🖍️ ${esc(pick(SCREENS.find((s) => s.id === 'rang').n))}</button></div>`}
      <div class="done" id="done" hidden></div>`;
    say(speakText(g.length ? T.galSay : T.galEmpty));
  };
  const galShow = (i) => {
    const x = gallery()[i]; if (!x) return; const p = PICS().find((q) => q[0] === x.p);
    const box = document.getElementById('done'); box.hidden = false;
    box.innerHTML = `<div class="donebox gbig"><div class="gbigpic">${picSvg(p, x.f, true)}</div><h2>${esc(pick(p[1]))}</h2><p class="sub">${esc(galDate(x.d))}</p>
      <div class="wnav"><button class="btn ghost" data-gt="save" data-i="${i}">${esc(t('saveBtn'))}</button><button class="btn" data-gt="again" data-i="${i}">${esc(t('galAgain'))}</button></div>
      <button class="btn ghost gdel" data-gt="del" data-i="${i}">${esc(t('galRemove'))}</button><button class="closex" data-gt="close" aria-label="✕">✕</button></div>`;
    say(speakText(p[1]));
  };
  const galTool = (a, i) => {
    const all = gallery(); const x = all[i];
    if (a === 'close' || !x) { document.getElementById('done').hidden = true; return; }
    const p = PICS().find((q) => q[0] === x.p);
    if (a === 'save') askGate(() => savePng(p, x.f));
    else if (a === 'again') { store.set(`nt-fill-${x.p}`, []); go(`rang/${x.p}`); }
    else if (a === 'del') askGate(() => { const keep = all.filter((_, j) => j !== i); store.set('nt-gallery', keep); toast(t('galRemoved')); renderGallery(); });
  };
  const renderRangHub = () => {
    const done = store.get('nt-rdone', {}); const gn = gallery().length;
    $app.innerHTML = `${secHead(pick(SCREENS.find((s) => s.id === 'rang').n))}<p class="sub">${esc(t('rangPick'))}</p>
      <button class="galcard" data-gallery="1"><span class="galic" aria-hidden="true">🖼️</span><span><b>${esc(t('galTitle'))}</b><small>${esc(gn ? galN(gn) : '✨')}</small></span>${gallery().slice(0, 3).map((x) => `<i class="galmini">${picSvg(PICS().find((q) => q[0] === x.p), x.f, false)}</i>`).join('')}</button>
      <div class="pics">${PICS().map((p) => `<button class="picc" data-pic="${p[0]}">${done[p[0]] ? '<span class="pstar" aria-hidden="true">⭐</span>' : ''}${picSvg(p, fillsOf(p[0]), false)}<b>${esc(pick(p[1]))}</b></button>`).join('')}</div>${footNote()}`;
  };
  const colorClip = (c) => `https://nextgrade.in/assets/kids-audio/${lang === 'bn' ? 'bn' : lang === 'en' ? 'en' : 'hi'}/colours-${c[1]}.mp3`;
  const sayColor = (c) => { if (!settings().sound) return; if (clip) clip.pause(); clip = new Audio(colorClip(c)); clip.play().catch(() => say(speakText(c[2]))); };
  const paintPalette = () => {
    const c = COLS()[rcol];
    document.getElementById('palette').innerHTML = COLS().map((x, i) => `<button class="sw${i === rcol ? ' on' : ''}" data-rc="${i}" style="--c:${x[0]}" aria-label="${esc(pick(x[2]))}"></button>`).join('');
    const cur = document.getElementById('curc'); if (cur) { cur.style.setProperty('--c', c[0]); cur.textContent = pick(c[2]); }
  };
  const rangColor = (i) => { rcol = i; store.set('nt-rcol', i); paintPalette(); sayColor(COLS()[i]); };
  const renderBoard = (id) => {
    const p = PICS().find((x) => x[0] === id);
    if (!p) { location.replace('#rang'); return; }
    rpic = p; rundo = [];
    $app.innerHTML = `${bar(pick(p[1]), true)}
      <div class="rangwrap"><div class="board" id="board">${picSvg(p, fillsOf(id), true)}</div><div class="rangside">
      <p class="curline"><span class="curc" id="curc"></span><span>${esc(t('rangHint'))}</span></p>
      <div class="palette" id="palette"></div>
      <div class="tools"><button class="tool" data-rt="undo">↩️<small>${esc(t('tUndo'))}</small></button><button class="tool" data-rt="clear">🧽<small>${esc(t('tClear'))}</small></button><button class="tool" data-rt="save">💾<small>${esc(t('tSave'))}</small></button><button class="tool go" data-rt="next">➡️<small>${esc(t('tNext'))}</small></button></div></div></div>
      <div class="done" id="done" hidden></div>`;
    paintPalette();
  };
  const saveFills = () => store.set(`nt-fill-${rpic[0]}`, [...document.querySelectorAll('#board [data-r]')].map((el) => el.getAttribute('fill')));
  const checkDone = () => {
    if (!isDone(rpic[0])) return;
    const rd = store.get('nt-rdone', {}); const first = rd[rpic[0]] !== today();
    rd[rpic[0]] = today(); store.set('nt-rdone', rd);
    if (first) addStar(1);
    const hung = addToGallery(rpic[0], fillsOf(rpic[0]));
    chime(); setTimeout(() => say(speakText(T.rangDoneSay)), 250);
    const box = document.getElementById('done'); box.hidden = false;
    box.innerHTML = `<div class="donebox"><div class="burst" aria-hidden="true">${['⭐', '🌟', '✨', '🎨', '⭐', '🌈', '✨', '🖍️'].map((x, j) => `<i style="--a:${j * 45}deg">${x}</i>`).join('')}</div>
      <div class="mini">${picSvg(rpic, fillsOf(rpic[0]), false)}</div><h2>${esc(t('rangDone'))}</h2>${first ? '<p class="plus">+1 ⭐</p>' : ''}${hung ? `<p class="ghung">${esc(t('galAdded'))}</p>` : ''}
      <div class="wnav"><button class="btn ghost" data-rt="gallery">${esc(t('galOpen'))}</button><button class="btn" data-rt="next">${esc(t('nextPic'))}</button></div>
      <button class="btn ghost gdel" data-rt="again">${esc(t('galAgain'))}</button><button class="closex" data-rt="close" aria-label="✕">✕</button></div>`;
  };
  const savePng = (pic = rpic, fills = null) => {
    const p = profile() || {};
    const svg = (!fills && document.querySelector('#board svg')) || new DOMParser().parseFromString(picSvg(pic, fills || fillsOf(pic[0]), true), 'image/svg+xml').documentElement;
    const img = new Image();
    img.onload = () => {
      const W = 1080; const H = 1240; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
      g.fillStyle = '#FFF7E6'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect(60, 60, 960, 960, 48); g.fill();
      g.drawImage(img, 90, 90, 900, 900);
      g.fillStyle = '#3B2A1A'; g.textAlign = 'center'; g.font = '800 64px "Baloo 2", "Noto Sans Devanagari", "Noto Sans Bengali", sans-serif';
      g.fillText(p.name ? t('byName').replace('{n}', p.name) : pick(pic[1]), W / 2, 1110);
      g.fillStyle = '#7A6650'; g.font = '700 36px "Baloo 2", sans-serif'; g.fillText('⭐ Nanhe Taare · nanhe-taare.nextgrade.in', W / 2, 1180);
      c.toBlob((blob) => {
        const name = `nanhe-taare-${pic[0]}.png`; const file = new File([blob], name, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).then(() => toast(t('savedOk'))).catch(() => {}); return; }
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast(t('savedOk'));
      }, 'image/png');
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  };
  const rangTool = (a) => {
    const board = document.getElementById('board');
    if (a === 'undo') { const u = rundo.pop(); if (u) { u.forEach(([el, f]) => el.setAttribute('fill', f)); saveFills(); tone([[330, 0.1]]); } }
    else if (a === 'clear') { const els = [...board.querySelectorAll('[data-r]')]; if (els.some((el) => el.getAttribute('fill') !== '#fff')) { rundo.push(els.map((el) => [el, el.getAttribute('fill')])); els.forEach((el) => el.setAttribute('fill', '#fff')); saveFills(); tone([[260, 0.2]]); } }
    else if (a === 'save') askGate(() => savePng());
    else if (a === 'gallery') go('rang/gallery');
    else if (a === 'again') { store.set(`nt-fill-${rpic[0]}`, []); renderBoard(rpic[0]); }
    else if (a === 'close') document.getElementById('done').hidden = true;
    else if (a === 'next') { const ps = PICS(); const i = ps.findIndex((x) => x[0] === rpic[0]); location.replace(`#rang/${ps[(i + 1) % ps.length][0]}`); }
  };
  // filling: tap (pointerdown feels instant on phones) — a little splash where the finger touched
  $app.addEventListener('pointerdown', (e) => {
    const el = e.target.closest && e.target.closest('#board [data-r]'); if (!el || !rpic) return;
    const col = COLS()[rcol][0];
    if (el.getAttribute('fill') === col) return;
    rundo.push([[el, el.getAttribute('fill')]]); if (rundo.length > 60) rundo.shift();
    el.setAttribute('fill', col); saveFills();
    tone([[420 + Math.random() * 420, 0.1]]); if (navigator.vibrate) navigator.vibrate(12);
    const b = document.getElementById('board').getBoundingClientRect();
    const sp = document.createElement('i'); sp.className = 'splash'; sp.style.cssText = `left:${e.clientX - b.left}px;top:${e.clientY - b.top}px;--c:${col}`;
    document.getElementById('board').appendChild(sp); setTimeout(() => sp.remove(), 600);
    checkDone();
  });

  // ---- bottom bar (like desi-games): hidden on the welcome steps and inside a card set / picture (full focus there)
  const NAV = [['ghar', '🏠', 'home'], ['seekho', '📚'], null, ['rang', '🖍️'], ['inaam', '🏆']];
  const $nav = document.getElementById('nav');
  const $top = document.getElementById('top');
  const renderTop = () => {
    const snd = settings().sound;
    $top.innerHTML = `<span class="brand"><img src="icons/taara.svg" alt="" width="40" height="40"><span><b>${esc(t('app'))}</b><small>by NextGrade</small></span></span>
      <button class="hpill" data-h="stars" aria-label="${esc(t('sToday'))}">⭐ ${todayStars()}</button>
      <button class="hpill round-h" data-h="snd" aria-label="${esc(t('pSound'))}">${snd ? '🔊' : '🔇'}</button>
`; // language is changed only in Mummy-Papa (behind the parental gate), so a child can't switch it by accident
  };
  $top.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset; pop();
    if (d.h === 'stars') { if (route() !== 'inaam') { if (route() === 'ghar') go('inaam'); else location.replace('#inaam'); } return; }
    if (d.h === 'snd') { store.set('nt-settings', Object.assign(settings(), { sound: !settings().sound })); renderTop(); return; }
    if (d.h === 'lang') { const m = document.getElementById('langmenu'); m.hidden = !m.hidden; return; }
    if (d.hl) { setLang(d.hl); say(LNAME[d.hl]); render(); }
  });
  const renderNav = (r) => {
    const show = r !== 'welcome' && r !== 'godi' && !subRoute();
    $nav.hidden = !show; $top.hidden = !show; document.body.classList.toggle('hasnav', show);
    if (!show) return;
    renderTop();
    $nav.innerHTML = NAV.map((n) => n ? `<button class="nb${n[0] === r ? ' on' : ''}" data-nav="${n[0]}"><span class="ni" aria-hidden="true">${n[1]}</span><span>${esc(n[2] ? t(n[2]) : pick(SCREENS.find((s) => s.id === n[0]).n))}</span></button>`
      : `<button class="play" data-nav="today" aria-label="${esc(t('todayPlay'))}"><img src="icons/taara.svg" alt=""></button>`).join('');
  };
  $nav.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-nav]'); if (!b) return;
    const id = b.dataset.nav; const r = route(); pop();
    if (id === 'today' && !store.get('nt-sky', []).includes(today())) { chime(); say(speakText(T.todaySay)); go('sitara/aaj'); return; } // the daily path first
    if (id === 'today') { // after today's path: Taara picks something to do: a flashcard set or a picture to colour
      const sets = SCREENS[0].items.filter((x) => setVisible(x[2])).map((x) => `seekho/${x[2]}`); const pics = PICS().map((p) => `rang/${p[0]}`);
      const all = [...sets, ...pics]; const to = all[Math.floor(Math.random() * all.length)];
      chime(); say(speakText(T.todaySay)); go(to); return;
    }
    if (id === r) return;
    if (id !== 'ghar') { const s = SCREENS.find((x) => x.id === id); if (s) say(speakText(s.n)); }
    if (id === 'ghar') goHome(); else if (r === 'ghar') go(id); else location.replace(`#${id}`);
  });

  // ---- router
  const ROUTES = ['welcome', 'ghar', 'mummy-papa', 'godi', 'hindi', 'bangla', 'english', 'spanish', 'french', ...SCREENS.map((s) => s.id)];
  const route = () => { const h = location.hash.slice(1).split('/')[0]; return ROUTES.includes(h) ? h : 'ghar'; };
  const subRoute = () => location.hash.slice(1).split('/')[1] || '';
  const curHash = () => location.hash || '#ghar';
  const navStack = []; // hashes we came from inside the app, so 🏠 / ⬅️ can use the real Back (Android back button stays in step)

  let lastSec = '';
  function render() {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t('title');
    let r = route();
    if (r !== 'welcome' && !(profile() || {}).done) r = 'welcome';
    if (r !== 'mummy-papa') { unlocked = false; lockQ = null; }
    if (r !== lastSec && SCREENS.some((x) => x.id === r)) logDay((x) => { x.a[r] = (x.a[r] || 0) + 1; });
    lastSec = r;
    if (navStack.length && navStack[navStack.length - 1] === curHash()) navStack.pop();
    if (r !== 'seekho' || !subRoute()) stopCard();
    if (!TRACKS[r] || !subRoute()) stopLesson();
    if (r !== 'yatra' || !subRoute()) stopTrip();
    if (!GAME_SECS.includes(r) || !subRoute()) stopKhel();
    if (r === 'welcome') renderWelcome();
    else if (r === 'ghar') renderGhar();
    else if (r === 'mummy-papa') renderParents();
    else if (r === 'godi') renderGodi();
    else if (r === 'seekho' && subRoute()) renderCards(subRoute());
    else if (TRACKS[r]) { if (subRoute()) renderLesson(subRoute()); else renderHindiHub(); }
    else if (r === 'rang') { if (subRoute() === 'gallery') renderGallery(); else if (subRoute()) renderBoard(subRoute()); else renderRangHub(); }
    else if (r === 'yatra' && subRoute()) renderTrip();
    else if (GAME_SECS.includes(r) && subRoute()) renderKhel(r, subRoute());
    else renderSection(SCREENS.find((s) => s.id === r));
    renderAbout();
    renderNav(r);
    window.scrollTo(0, 0);
  }

  // ---- Taara's Trips: trip.js is loaded only when a trip opens; it gets a small API and draws inside #trip
  let tripMod = null;
  const stopTrip = () => { if (tripMod) tripMod.unmount(); };
  const TRIP_API = { say, stopSay, tone, pop, chime, toast, store, addStar, profile, settings, esc, taaraFace, lang: () => lang, up: (to) => up(to) };
  const renderTrip = () => {
    $app.innerHTML = '<div id="trip"></div>';
    const el = document.getElementById('trip'); const parts = location.hash.slice(1).split('/');
    import('./trip.js?v=4').then((m) => { tripMod = m; if (el.isConnected) m.mount(TRIP_API, el, parts[1], parts[2] || ''); }).catch(() => { el.innerHTML = `<p class="sub" style="margin-top:60px">${esc(t('soon'))}</p>`; });
  };

  // ---- mini-games (khel.js, loaded only when a game opens); the game's title is its tile's name
  const GAME_SECS = ['khelo', 'dimaag', 'ganit', 'sangeet', 'likho', 'yoga', 'inaam', 'sitara', 'coding', 'mann', 'vigyan', 'duniya', 'sona', 'gaao', 'kahani', 'tyohaar', 'parivaar', 'khelghar'];
  // games in khel2.js (plan §23 batch A); the rest are in khel.js
  const K2 = ['gayab', 'jigsaw', 'maze', 'teer', 'loop', 'raasta', 'galti', 'ghadi', 'sikke', 'naap', 'hindi', 'abc', 'bangla', 'ginti', 'certificate', 'bansuri', 'band', 'asan', 'chalo', 'naacho', 'kehti', 'bhavna', 'brush', 'haath', 'baantna', 'shukriya', 'raat', 'sadak', 'chumbak', 'tairna', 'indradhanush', 'titli', 'dino', 'antariksh', 'jhande', 'hello', 'mausam', 'aasmaan', 'paudhe', 'janwar', 'paani', 'timer', 'neend', 'kahani', 'lori', 'sone', 'chitra', 'naam', 'suno', 'kavita', 'baalgeet', 'gintigeet', 'christmas', 'diwali', 'holi', 'eid', 'vaisakhi', 'onam', 'pongal', 'durga', 'rakhi', 'ganesh', 'ulti', 'naani', 'rishte', 'namaste', 'phone', 'khana', 'ghar', 'awaaz', 'video'];
  const K3 = ['rasoi', 'sajao', 'bagicha', 'kapde', 'dost', 'daud']; // ghar.js
  let khel2Mod = null;
  let gharMod = null;
  let khelMod = null;
  const stopKhel = () => { if (khelMod) khelMod.unmount(); if (khel2Mod) khel2Mod.unmount(); if (gharMod) gharMod.unmount(); };
  const KHEL_API = Object.assign({}, TRIP_API, { gate: (cb) => askGate(cb), loadSeekho, learnLangs, mem, secInfo: (sec) => { const x = SCREENS.find((y) => y.id === sec); return { e: x.e, n: pick(x.n) }; }, items: (sec) => ((SCREENS.find((x) => x.id === sec) || { items: [] }).items.filter((x) => sec !== 'seekho' || setVisible(x[2])).map(([e, n, slug, to]) => ({ e, n: pick(n), slug, to }))), seen, setName: (slug) => { const it = SCREENS[0].items.find((x) => x[2] === slug); return it ? pick(it[1]) : ''; } });
  const renderKhel = (sec, g) => {
    const it = (SCREENS.find((s) => s.id === sec) || { items: [] }).items.find((x) => x[3] === `${sec}/${g}`);
    if (!it) { location.replace(`#${sec}`); return; }
    $app.innerHTML = '<div id="trip"></div>';
    const el = document.getElementById('trip');
    (K3.includes(g) ? import('./ghar.js?v=1').then((m) => { gharMod = m; return m; }) : K2.includes(g) ? import('./khel2.js?v=7').then((m) => { khel2Mod = m; return m; }) : import('./khel.js?v=2').then((m) => { khelMod = m; return m; })).then((m) => { if (el.isConnected) m.mount(KHEL_API, el, sec, g, pick(it[1])); }).catch(() => { el.innerHTML = `<p class="sub" style="margin-top:60px">${esc(t('soon'))}</p>`; });
  };

  const go = (id) => { navStack.push(curHash()); location.hash = id; };
  const up = (to) => { const h = `#${to}`; if (navStack.length && navStack[navStack.length - 1] === h) history.back(); else location.replace(h); };
  const goHome = () => up('ghar');
  const setLang = (l) => { lang = l; store.set('nt-lang', l); const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(history.state, '', u); };

  $app.addEventListener('click', (ev) => {
    if (ev.target.closest('#trip')) return; // the trip player handles its own taps
    const b = ev.target.closest('button'); if (!b) return;
    const d = b.dataset; const r = route();
    pop();
    if (d.go) { const s = SCREENS.find((x) => x.id === d.go); if (s) say(speakText(s.n)); go(d.go); return; }
    if (d.item != null) { const s = SCREENS.find((x) => x.id === r); const n = s.items[+d.item][1]; say(`${speakText(n)}. ${speakText(T.soonSay)}`); toast(`${pick(n)} — ${t('soon')}`); return; }
    if (d.act === 'home') { goHome(); return; }
    if (d.act === 'up') { up(r); return; }
    if (d.pic) { go(`rang/${d.pic}`); return; }
    if (d.rc != null) { rangColor(+d.rc); return; }
    if (d.rt) { rangTool(d.rt); return; }
    if (d.gallery) { say(speakText(T.galTitle)); go('rang/gallery'); return; }
    if (d.gal != null) { galShow(+d.gal); return; }
    if (d.gt) { galTool(d.gt, +d.i); return; }
    if (d.set) { const it = SCREENS[0].items[+d.k]; say(speakText(it[1])); go(`seekho/${d.set}`); return; }
    if (d.card) { cardAct(d.card); return; }
    if (d.hl) { pop(); go(`${TR()}/${d.hl}`); return; }
    if (d.hc) { hAct(d.hc); return; }
    if (d.hq != null) { answerQ(b, d.hq); return; }
    if (d.act === 'speak' && card) { playCard(); return; }
    if (d.act === 'speak' && TRACKS[r]) { if (les) hAct(les.quiz ? 'qplay' : 'tap'); else say(speakText(T[TRACKS[r].title])); return; }
    if (d.act === 'speak' && r === 'rang') { if (subRoute() === 'gallery') { say(speakText(gallery().length ? T.galSay : T.galEmpty)); return; } const pc = subRoute() && PICS().find((x) => x[0] === subRoute()); say(pc ? speakText(pc[1]) : speakText(T.rangPick)); return; }
    if (d.act === 'speak') { const s = SCREENS.find((x) => x.id === r); say(s ? `${speakText(s.n)}. ${speakText(s.s)}` : speakText(T.lockTitle)); return; }
    if (d.act === 'taara') { b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle'); taaraFace(b.querySelector('img'), 'laugh', 1400); chime(); say(speakText(T.taaraHi)); return; }
    // welcome
    if (d.lang) { setLang(d.lang); say(LNAME[d.lang]); render(); return; }
    if (d.av) { wDraft.av = d.av; const nm = document.getElementById('nm'); if (nm) wDraft.name = nm.value; render(); return; }
    if (d.age) { wDraft.age = d.age; render(); return; }
    if (d.wlearn) { wDraft.learn = toggleLearn(wDraft.learn, d.wlearn); say(speakText(LEARN_N[d.wlearn])); render(); return; }
    if (d.plearn) { const p = profile() || {}; p.learn = toggleLearn(learnLangs(), d.plearn); store.set('nt-profile', p); render(); return; }
    if (d.ageup) { const p = profile() || {}; const dt = new Date(); p.age = d.ageup; p.ageSetAt = `${dt.getFullYear()}-${dt.getMonth() + 1}`; store.set('nt-profile', p); render(); return; }
    if (d.act === 'all') { showAll = true; render(); return; }
    if (d.w === 'next') { const nm = document.getElementById('nm'); if (nm) wDraft.name = nm.value; wStep = Math.min(3, wStep + 1); render(); return; }
    if (d.w === 'back') { const nm = document.getElementById('nm'); if (nm) wDraft.name = nm.value; wStep = Math.max(0, wStep - 1); render(); return; }
    if (d.w === 'done' || d.w === 'skip') { finishWelcome(); return; }
    // parents
    if (d.ans) { if (+d.ans === lockQ.ans) { unlocked = true; chime(); } else { toast(t('wrong')); newLock(); } render(); return; }
    if (d.plang) { setLang(d.plang); render(); return; }
    if (d.limit != null) { store.set('nt-settings', Object.assign(settings(), { limit: +d.limit })); calm.reset(); render(); return; }
    if (d.snd) { store.set('nt-settings', Object.assign(settings(), { sound: d.snd === '1' })); render(); return; }
    if (d.kid != null) { const i = +d.kid; if (i !== KID) useKid(i); return; }
    if (d.kiddel != null) { if (confirm(t('kidDelQ'))) delKid(+d.kiddel); return; }
    if (d.act === 'addkid') { addKid(); return; }
    if (d.godi) { godiAct(d.godi); return; }
    if (d.act === 'offline') { goOffline(); return; }
    if (d.act === 'gpnext') { gpOff += 1; render(); return; }
    if (d.act === 'gpprint') { gpPrint(); return; }
    if (d.act === 'edit') { wDraft = null; wStep = 0; location.hash = 'welcome'; return; }
    if (d.act === 'install' && installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; render(); }); return; }
    if (d.act === 'login') { const c = document.getElementById('consent'); if (c && !c.checked) { toast(t('pConsentNeed')); c.focus(); return; } }
    if (d.act === 'login') { cloudDo(() => window.NTCloud.login(), t('pDone')); return; }
    if (d.act === 'sync') { cloudDo(() => window.NTCloud.syncNow(), t('pDone')); return; }
    if (d.act === 'logout') { cloudDo(() => window.NTCloud.logout()); return; }
    if (d.act === 'export') { cloudDo(async () => { const j = await window.NTCloud.exportJson(); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(j, null, 2)], { type: 'application/json' })); a.download = 'nanhe-taare-my-data.json'; a.click(); }); return; }
    if (d.act === 'delcloud') { if (confirm(t('pDelCloudQ'))) cloudDo(() => window.NTCloud.deleteAll(), t('pDone')); return; }
    if (d.act === 'reset') { if (confirm(t('pResetQ'))) { ['nt-profile', 'nt-stars', 'nt-settings'].forEach(store.del); wDraft = null; wStep = 0; location.replace('#welcome'); } }
  });
  $app.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.id === 'nm') { ev.target.blur(); wDraft.name = ev.target.value; wStep = 3; render(); } });

  window.addEventListener('hashchange', render);
  render();

  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => {}));
})();
