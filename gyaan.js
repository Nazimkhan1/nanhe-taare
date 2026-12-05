// Nanhe Taare, batch B words (plan §23): every line a child hears or reads in Yoga, Feelings & habits, Science and Our World.
// Kept in one file so the whole text can be read and approved in one go. [hi, en, hinglish, bn] everywhere.
// Only emoji that old phones draw (no Emoji 13+), so nothing shows as an empty box.

const L4 = (hi, en, hinglish, bn) => [hi, en, hinglish, bn];

export const COMMON = {
  orderQ: L4('सही क्रम में छुओ: पहले क्या?', 'Touch them in the right order: what comes first?', 'Sahi kram mein chhuo: pehle kya?', 'ঠিক ক্রমে ছোঁও: আগে কী?'),
  next: L4('अगला ▶', 'Next ▶', 'Agla ▶', 'পরেরটা ▶'),
  start: L4('▶ शुरू करें', '▶ Start', '▶ Shuru karein', '▶ শুরু করি'),
  play: L4('🎮 अब खेलो', '🎮 Now play', '🎮 Ab khelo', '🎮 এবার খেলো'),
  hearPick: L4('सुनो और सही तस्वीर छुओ', 'Listen and touch the right picture', 'Suno aur sahi tasveer chhuo', 'শোনো আর ঠিক ছবিটা ছোঁও'),
  holdOn: L4('बहुत अच्छे! ऐसे ही रुके रहो…', 'Great! Hold it there…', 'Bahut achhe! Aise hi ruke raho…', 'খুব ভালো! এভাবেই থাকো…'),
};

// ---------------- Yoga
export const YOGA = {
  asan: { secs: 8, cards: [
    ['⛰️', L4('पहाड़ बनो! सीधे खड़े हो, हाथ ऊपर, लंबी साँस लो।', 'Be a mountain! Stand tall, arms up, take a big breath.', 'Pahaad bano! Seedhe khade ho, haath upar, lambi saans lo.', 'পাহাড় হও! সোজা দাঁড়াও, হাত ওপরে, লম্বা শ্বাস নাও।')],
    ['🌳', L4('पेड़ बनो! एक पैर पर खड़े हो, हाथ जोड़ो।', 'Be a tree! Stand on one foot, hands together.', 'Ped bano! Ek pair par khade ho, haath jodo.', 'গাছ হও! এক পায়ে দাঁড়াও, হাত জোড় করো।')],
    ['🦋', L4('तितली बनो! बैठकर दोनों तलवे मिलाओ, घुटने ऊपर-नीचे हिलाओ।', 'Be a butterfly! Sit, put your feet together, flap your knees.', 'Titli bano! Baithkar dono talve milao, ghutne upar-neeche hilao.', 'প্রজাপতি হও! বসে পায়ের তলা মেলাও, হাঁটু ওঠানামা করাও।')],
    ['🐱', L4('बिल्ली बनो! हाथ और घुटनों पर आओ, पीठ ऊपर गोल करो। म्याऊँ!', 'Be a cat! Hands and knees down, round your back up. Meow!', 'Billi bano! Haath aur ghutnon par aao, peeth upar gol karo. Myaaun!', 'বিড়াল হও! হাত আর হাঁটুতে ভর দাও, পিঠ গোল করে তোলো। মিয়াঁও!')],
    ['🐍', L4('साँप बनो! पेट के बल लेटो, सिर ऊपर उठाओ। स्स्स्स!', 'Be a snake! Lie on your tummy, lift your head. Sssss!', 'Saanp bano! Pet ke bal leto, sir upar uthao. Sssss!', 'সাপ হও! উপুড় হয়ে শোও, মাথা তোলো। হিসসস!')],
    ['⭐', L4('तारा बनो! पैर फैलाओ, हाथ फैलाओ, और चमको!', 'Be a star! Legs wide, arms wide, and shine!', 'Taara bano! Pair phailao, haath phailao, aur chamko!', 'তারা হও! পা ছড়াও, হাত ছড়াও, আর ঝলমল করো!')],
    ['😌', L4('अब आराम! घुटनों पर बैठकर आगे झुको, आँखें बंद करो।', 'Now rest! Kneel, fold forward, close your eyes.', 'Ab aaraam! Ghutnon par baithkar aage jhuko, aankhein band karo.', 'এবার বিশ্রাম! হাঁটু গেড়ে বসে সামনে ঝোঁকো, চোখ বন্ধ করো।')],
  ], done: L4('वाह! तुमने योग कर लिया 🧘', 'Yay! You did yoga 🧘', 'Waah! Tumne yoga kar liya 🧘', 'বাহ! তুমি যোগ করলে 🧘') },
  chalo: { secs: 10, cards: [
    ['🐸', L4('मेंढक की तरह कूदो! टर्र-टर्र!', 'Jump like a frog! Ribbit!', 'Mendhak ki tarah koodo! Tarr-tarr!', 'ব্যাঙের মতো লাফাও! গ্যাঙর-গ্যাং!')],
    ['🐘', L4('हाथी की तरह धीरे-धीरे चलो, सूँड हिलाओ!', 'Walk slowly like an elephant, swing your trunk!', 'Haathi ki tarah dheere-dheere chalo, soond hilao!', 'হাতির মতো ধীরে ধীরে হাঁটো, শুঁড় দোলাও!')],
    ['🐰', L4('खरगोश की तरह फुदको!', 'Hop like a bunny!', 'Khargosh ki tarah phudko!', 'খরগোশের মতো লাফিয়ে চলো!')],
    ['🦀', L4('केकड़े की तरह साइड में चलो!', 'Walk sideways like a crab!', 'Kekde ki tarah side mein chalo!', 'কাঁকড়ার মতো পাশে পাশে হাঁটো!')],
    ['🐧', L4('पेंगुइन की तरह डगमग चलो!', 'Waddle like a penguin!', 'Penguin ki tarah dagmag chalo!', 'পেঙ্গুইনের মতো দুলে দুলে হাঁটো!')],
    ['🦅', L4('चिड़िया की तरह पंख फैलाकर उड़ो!', 'Spread your wings and fly like a bird!', 'Chidiya ki tarah pankh phailakar udo!', 'পাখির মতো ডানা মেলে ওড়ো!')],
    ['🐻', L4('भालू की तरह हाथ-पैरों पर चलो!', 'Walk on your hands and feet like a bear!', 'Bhaalu ki tarah haath-pairon par chalo!', 'ভালুকের মতো হাত-পায়ে হাঁটো!')],
    ['🐍', L4('साँप की तरह ज़मीन पर रेंगो!', 'Wriggle on the floor like a snake!', 'Saanp ki tarah zameen par rengo!', 'সাপের মতো মাটিতে এঁকেবেঁকে চলো!')],
  ], done: L4('वाह! सारे जानवर बन गए 🐾', 'Yay! You were every animal 🐾', 'Waah! Saare janwar ban gaye 🐾', 'বাহ! সব পশু হয়ে গেলে 🐾') },
  naacho: {
    hint: L4('गाना बजे तो नाचो। गाना रुके तो स्टैच्यू बन जाओ!', 'Dance when the music plays. When it stops, freeze like a statue!', 'Gaana baje to naacho. Gaana ruke to statue ban jao!', 'গান বাজলে নাচো। গান থামলে স্ট্যাচু হয়ে যাও!'),
    dance: L4('नाचो! 💃', 'Dance! 💃', 'Naacho! 💃', 'নাচো! 💃'),
    freeze: L4('रुको! स्टैच्यू! 🧊', 'Freeze! Statue! 🧊', 'Ruko! Statue! 🧊', 'থামো! স্ট্যাচু! 🧊'),
    done: L4('वाह, क्या डांस था! 💃', 'What a dance! 💃', 'Waah, kya dance tha! 💃', 'বাহ, কী দারুণ নাচ! 💃'),
  },
  kehti: {
    rule: L4('जब "तारा कहती है" सुनो, तभी करो और ✅ दबाओ। नहीं तो 🙅 दबाओ!', 'Do it only when you hear "Taara says", then press ✅. If not, press 🙅!', 'Jab "Taara kehti hai" suno, tabhi karo aur ✅ dabao. Nahin to 🙅 dabao!', '"তারা বলছে" শুনলে তবেই করো আর ✅ টেপো। না হলে 🙅 টেপো!'),
    says: L4('तारा कहती है: ', 'Taara says: ', 'Taara kehti hai: ', 'তারা বলছে: '),
    did: L4('✅ किया!', '✅ Did it!', '✅ Kiya!', '✅ করেছি!'),
    didnt: L4('🙅 नहीं किया', '🙅 I didn’t!', '🙅 Nahin kiya', '🙅 করিনি'),
    trick: L4('अरे! तारा ने तो कहा ही नहीं था 😄', 'Oops! Taara didn’t say it 😄', 'Arre! Taara ne to kaha hi nahin tha 😄', 'আরে! তারা তো বলেইনি 😄'),
    missed: L4('तारा ने कहा था! चलो, करो 😄', 'Taara said it! Go on, do it 😄', 'Taara ne kaha tha! Chalo, karo 😄', 'তারা তো বলেছিল! চলো, করো 😄'),
    cmds: [
      ['👃', L4('नाक छुओ', 'touch your nose', 'naak chhuo', 'নাক ছোঁও')], ['👏', L4('ताली बजाओ', 'clap your hands', 'taali bajao', 'তালি দাও')],
      ['🦘', L4('कूदो', 'jump', 'koodo', 'লাফাও')], ['🙆', L4('सिर छुओ', 'touch your head', 'sir chhuo', 'মাথা ছোঁও')],
      ['🙌', L4('हाथ ऊपर करो', 'put your hands up', 'haath upar karo', 'হাত ওপরে তোলো')], ['🦶', L4('पैर की उँगलियाँ छुओ', 'touch your toes', 'pair ki ungliyan chhuo', 'পায়ের আঙুল ছোঁও')],
      ['🌀', L4('गोल घूमो', 'spin around', 'gol ghoomo', 'গোল করে ঘোরো')], ['👋', L4('हाथ हिलाओ', 'wave your hand', 'haath hilao', 'হাত নাড়ো')],
      ['👂', L4('कान पकड़ो', 'hold your ears', 'kaan pakdo', 'কান ধরো')], ['😊', L4('बड़ी सी मुस्कान दो', 'give a big smile', 'badi si muskaan do', 'বড় করে হাসো')],
    ],
  },
};

// ---------------- Feelings & habits
const F = [['😊', L4('खुश', 'happy', 'khush', 'খুশি')], ['😢', L4('दुखी', 'sad', 'dukhi', 'দুঃখী')], ['😠', L4('गुस्सा', 'angry', 'gussa', 'রাগী')], ['😨', L4('डरा हुआ', 'scared', 'dara hua', 'ভয় পাওয়া')], ['😲', L4('हैरान', 'surprised', 'hairaan', 'অবাক')], ['😴', L4('नींद वाला', 'sleepy', 'neend wala', 'ঘুমঘুম')]];
export const MANN = {
  bhavna: {
    faces: F,
    pick: [(n) => `${n} वाला चेहरा छुओ`, (n) => `Touch the ${n} face`, (n) => `${n} wala chehra chhuo`, (n) => `${n} মুখটা ছোঁও`],
    how: L4('कैसा लगेगा?', 'How would you feel?', 'Kaisa lagega?', 'কেমন লাগবে?'),
    sits: [
      [L4('तुम्हारी आइसक्रीम गिर गई।', 'Your ice cream fell down.', 'Tumhari ice cream gir gayi.', 'তোমার আইসক্রিম পড়ে গেল।'), 1],
      [L4('आज तुम्हारा जन्मदिन है!', 'It is your birthday today!', 'Aaj tumhara janamdin hai!', 'আজ তোমার জন্মদিন!'), 0],
      [L4('किसी ने तुम्हारा खिलौना छीन लिया।', 'Someone grabbed your toy.', 'Kisi ne tumhara khilauna chheen liya.', 'কেউ তোমার খেলনা কেড়ে নিল।'), 2],
      [L4('अँधेरे में ज़ोर की आवाज़ आई।', 'A loud bang in the dark!', 'Andhere mein zor ki aawaaz aayi.', 'অন্ধকারে জোরে একটা শব্দ হলো।'), 3],
      [L4('डिब्बा खोला तो अंदर एक पिल्ला था!', 'You opened a box and found a puppy inside!', 'Dibba khola to andar ek pilla tha!', 'বাক্স খুলে দেখলে, ভেতরে একটা কুকুরছানা!'), 4],
      [L4('बहुत खेल लिया, अब रात हो गई।', 'You played a lot and now it is night.', 'Bahut khel liya, ab raat ho gayi.', 'অনেক খেলেছ, এখন রাত হয়ে গেছে।'), 5],
      [L4('दोस्त ने तुम्हें गले लगाया।', 'Your friend gave you a hug.', 'Dost ne tumhe gale lagaya.', 'বন্ধু তোমাকে জড়িয়ে ধরল।'), 0],
      [L4('तुम्हारा गुब्बारा उड़ गया।', 'Your balloon flew away.', 'Tumhara gubbaara ud gaya.', 'তোমার বেলুন উড়ে গেল।'), 1],
    ],
    tips: {
      1: L4('दुखी हो तो मम्मी-पापा को बताओ 💛', 'When you feel sad, tell Mummy or Papa 💛', 'Dukhi ho to Mummy-Papa ko batao 💛', 'মন খারাপ হলে মা-বাবাকে বলো 💛'),
      2: L4('गुस्सा आए तो 5 लंबी साँस लो 🎈', 'When you feel angry, take 5 big breaths 🎈', 'Gussa aaye to 5 lambi saans lo 🎈', 'রাগ হলে ৫ বার লম্বা শ্বাস নাও 🎈'),
      3: L4('डर लगे तो किसी बड़े का हाथ पकड़ो 🤝', 'When you feel scared, hold a grown-up’s hand 🤝', 'Dar lage to kisi bade ka haath pakdo 🤝', 'ভয় পেলে কোনো বড়র হাত ধরো 🤝'),
    },
  },
  brush: {
    hint: L4('टूथब्रश लो और तारा के साथ 2 मिनट ब्रश करो!', 'Get your toothbrush and brush for 2 minutes with Taara!', 'Toothbrush lo aur Taara ke saath 2 minute brush karo!', 'টুথব্রাশ নাও আর তারার সঙ্গে ২ মিনিট দাঁত মাজো!'),
    parts: [L4('ऊपर, बाईं तरफ़', 'Top, left side', 'Upar, baayin taraf', 'ওপরে, বাঁ দিকে'), L4('ऊपर, दाईं तरफ़', 'Top, right side', 'Upar, daayin taraf', 'ওপরে, ডান দিকে'), L4('नीचे, बाईं तरफ़', 'Bottom, left side', 'Neeche, baayin taraf', 'নিচে, বাঁ দিকে'), L4('नीचे, दाईं तरफ़', 'Bottom, right side', 'Neeche, daayin taraf', 'নিচে, ডান দিকে')],
    how: L4('छोटे-छोटे गोल घुमाओ, आगे और पीछे भी!', 'Little circles, front and back too!', 'Chhote-chhote gol ghumao, aage aur peeche bhi!', 'ছোট ছোট গোল করে ঘোরাও, সামনে আর পেছনেও!'),
    done: L4('अब कुल्ला करो! चमकते दाँत ✨', 'Now rinse! Shiny teeth ✨', 'Ab kulla karo! Chamakte daant ✨', 'এবার কুলকুচি করো! ঝকঝকে দাঁত ✨'),
  },
  haath: { steps: [
    ['💧', L4('हाथ गीले करो', 'Wet your hands', 'Haath geele karo', 'হাত ভেজাও')], ['🧼', L4('साबुन लगाओ', 'Put on soap', 'Saabun lagao', 'সাবান লাগাও')],
    ['🤲', L4('हथेलियाँ रगड़ो', 'Rub your palms', 'Hatheliyan ragdo', 'হাতের তালু ঘষো')], ['🖐️', L4('उँगलियों के बीच साफ़ करो', 'Clean between your fingers', 'Ungliyon ke beech saaf karo', 'আঙুলের ফাঁকে পরিষ্কার করো')],
    ['🚿', L4('पानी से धो लो', 'Rinse with water', 'Paani se dho lo', 'জল দিয়ে ধুয়ে ফেলো')], ['🧻', L4('तौलिये से सुखाओ', 'Dry with a towel', 'Tauliye se sukhao', 'তোয়ালে দিয়ে মোছো')],
  ], end: L4('साफ़ हाथ, खुश तारा! खाने से पहले हाथ ज़रूर धोना 🧼', 'Clean hands, happy Taara! Always wash before you eat 🧼', 'Saaf haath, khush Taara! Khaane se pehle haath zaroor dhona 🧼', 'পরিষ্কার হাত, খুশি তারা! খাওয়ার আগে হাত ধুতে ভুলো না 🧼') },
  sona: { steps: [
    ['🛁', L4('नहाओ या हाथ-मुँह धोओ', 'Bath, or wash your face and hands', 'Nahao ya haath-munh dhoo', 'স্নান করো বা হাত-মুখ ধোও')], ['👕', L4('रात के कपड़े पहनो', 'Put on night clothes', 'Raat ke kapde pehno', 'রাতের জামা পরো')],
    ['🦷', L4('ब्रश करो', 'Brush your teeth', 'Brush karo', 'দাঁত মাজো')], ['📖', L4('कहानी सुनो', 'Listen to a story', 'Kahani suno', 'গল্প শোনো')],
    ['💡', L4('बत्ती बंद, शुभ रात्रि!', 'Lights off, good night!', 'Batti band, shubh raatri!', 'আলো নেভাও, শুভ রাত্রি!')],
  ], end: L4('शुभ रात्रि! मीठे सपने 🌙', 'Good night! Sweet dreams 🌙', 'Shubh raatri! Meethe sapne 🌙', 'শুভ রাত্রি! মিষ্টি স্বপ্ন 🌙') },
  baantna: {
    hint: L4('सबको बराबर दो! दोस्त को छूकर एक-एक दो।', 'Share equally! Touch a friend to give one.', 'Sabko baraabar do! Dost ko chhookar ek-ek do.', 'সবাইকে সমান দাও! বন্ধুকে ছুঁয়ে একটা একটা দাও।'),
    first: L4('पहले बाकी दोस्तों को दो 🙂', 'Give the others first 🙂', 'Pehle baaki doston ko do 🙂', 'আগে অন্য বন্ধুদের দাও 🙂'),
    fair: L4('सबको बराबर मिला! बाँटना अच्छा है 💛', 'Everyone got the same! Sharing is kind 💛', 'Sabko baraabar mila! Baantna achha hai 💛', 'সবাই সমান পেল! ভাগ করে নেওয়া ভালো 💛'),
  },
  shukriya: {
    q: L4('क्या बोलोगे?', 'What will you say?', 'Kya bologe?', 'কী বলবে?'),
    words: [['🙏', L4('धन्यवाद', 'Thank you', 'Dhanyavaad', 'ধন্যবাদ')], ['😔', L4('सॉरी', 'Sorry', 'Sorry', 'দুঃখিত')], ['🥺', L4('प्लीज़', 'Please', 'Please', 'দয়া করে')]],
    items: [
      [L4('नानी ने तुम्हें तोहफ़ा दिया।', 'Nani gave you a present.', 'Nani ne tumhe tohfa diya.', 'দিদা তোমাকে উপহার দিল।'), 0],
      [L4('तुमसे दोस्त का खिलौना टूट गया।', 'You broke your friend’s toy by mistake.', 'Tumse dost ka khilauna toot gaya.', 'তোমার হাতে বন্ধুর খেলনা ভেঙে গেল।'), 1],
      [L4('तुम्हें पानी चाहिए। मम्मी से माँगो।', 'You want some water. Ask Mummy.', 'Tumhe paani chahiye. Mummy se maango.', 'তোমার জল চাই। মাকে বলো।'), 2],
      [L4('दोस्त ने तुम्हें अपनी पेंसिल दी।', 'A friend lent you a pencil.', 'Dost ne tumhe apni pencil di.', 'বন্ধু তোমাকে পেন্সিল দিল।'), 0],
      [L4('तुमने गलती से किसी को धक्का दे दिया।', 'You bumped into someone by mistake.', 'Tumne galti se kisi ko dhakka de diya.', 'ভুল করে কাউকে ধাক্কা দিয়ে ফেললে।'), 1],
      [L4('तुम्हें झूला झूलना है। दोस्त से बारी माँगो।', 'You want a turn on the swing. Ask your friend.', 'Tumhe jhoola jhoolna hai. Dost se baari maango.', 'দোলনায় চড়তে চাও। বন্ধুর কাছে পালা চাও।'), 2],
      [L4('दादा जी ने तुम्हें कहानी सुनाई।', 'Grandpa told you a story.', 'Dada ji ne tumhe kahani sunaayi.', 'দাদু তোমাকে গল্প শোনাল।'), 0],
      [L4('तुमने दूध गिरा दिया।', 'You spilled the milk.', 'Tumne doodh gira diya.', 'তুমি দুধ ফেলে দিলে।'), 1],
    ],
  },
  sadak: { items: [
    [L4('लाल बत्ती 🔴 हो तो क्या करें?', 'Red light 🔴. What do we do?', 'Laal batti 🔴 ho to kya karein?', 'লাল আলো 🔴 হলে কী করব?'), [['✋', L4('रुको', 'Stop', 'Ruko', 'থামো')], ['🏃', L4('दौड़ो', 'Run', 'Daudo', 'দৌড়াও')]]],
    [L4('हरी बत्ती 🟢 हो तो?', 'Green light 🟢?', 'Hari batti 🟢 ho to?', 'সবুজ আলো 🟢 হলে?'), [['🚶', L4('देखकर चलो', 'Look, then go', 'Dekhkar chalo', 'দেখে চলো')], ['🛑', L4('हमेशा रुको', 'Stop forever', 'Hamesha ruko', 'সবসময় থামো')]]],
    [L4('सड़क कहाँ से पार करें?', 'Where do we cross the road?', 'Sadak kahaan se paar karein?', 'রাস্তা কোথা দিয়ে পার হব?'), [['🦓', L4('ज़ेबरा क्रॉसिंग से', 'At the zebra crossing', 'Zebra crossing se', 'জেব্রা ক্রসিং দিয়ে')], ['🚗', L4('गाड़ियों के बीच से', 'Between the cars', 'Gaadiyon ke beech se', 'গাড়ির মাঝখান দিয়ে')]]],
    [L4('सड़क पार करने से पहले क्या करें?', 'What do we do before crossing?', 'Sadak paar karne se pehle kya karein?', 'রাস্তা পার হওয়ার আগে কী করব?'), [['👀', L4('दोनों तरफ़ देखो', 'Look both ways', 'Dono taraf dekho', 'দুদিকে দেখো')], ['📱', L4('फ़ोन देखो', 'Look at a phone', 'Phone dekho', 'ফোন দেখো')]]],
    [L4('सड़क पार करते समय किसका हाथ पकड़ें?', 'Whose hand do we hold when we cross?', 'Sadak paar karte samay kiska haath pakdein?', 'রাস্তা পার হওয়ার সময় কার হাত ধরব?'), [['🧑', L4('किसी बड़े का', 'A grown-up’s', 'Kisi bade ka', 'কোনো বড়র')], ['🧸', L4('टेडी का', 'Teddy’s', 'Teddy ka', 'টেডির')]]],
    [L4('गाड़ी में बैठकर क्या लगाएँ?', 'What do we put on in the car?', 'Gaadi mein baithkar kya lagaayein?', 'গাড়িতে বসে কী লাগাব?'), [['🔒', L4('सीट बेल्ट', 'Seat belt', 'Seat belt', 'সিট বেল্ট')], ['🎈', L4('गुब्बारा', 'A balloon', 'Gubbaara', 'বেলুন')]]],
    [L4('गेंद से कहाँ खेलें?', 'Where do we play ball?', 'Gend se kahaan khelein?', 'বল নিয়ে কোথায় খেলব?'), [['🏞️', L4('पार्क में', 'In the park', 'Park mein', 'পার্কে')], ['🛣️', L4('सड़क पर', 'On the road', 'Sadak par', 'রাস্তায়')]]],
  ] },
};

// ---------------- Science
export const VIGYAN = {
  chumbak: {
    q: L4('क्या यह चुंबक से चिपकेगा?', 'Will it stick to the magnet?', 'Kya yeh chumbak se chipkega?', 'এটা কি চুম্বকে আটকাবে?'),
    a: ['🧲', L4('चिपकेगा', 'Sticks', 'Chipkega', 'আটকাবে')], b: ['🚫', L4('नहीं चिपकेगा', 'Won’t stick', 'Nahin chipkega', 'আটকাবে না')],
    items: [
      ['📎', 'a', L4('पेपर क्लिप', 'Paper clip', 'Paper clip', 'পেপার ক্লিপ')], ['🧷', 'a', L4('सेफ़्टी पिन', 'Safety pin', 'Safety pin', 'সেফটিপিন')], ['🔩', 'a', L4('नट-बोल्ट', 'Nut and bolt', 'Nut-bolt', 'নাট-বল্টু')], ['🔧', 'a', L4('पाना', 'Spanner', 'Paana', 'রেঞ্চ')], ['⚙️', 'a', L4('लोहे का पहिया', 'Iron gear', 'Lohe ka pahiya', 'লোহার চাকা')],
      ['🍎', 'b', L4('सेब', 'Apple', 'Seb', 'আপেল')], ['✏️', 'b', L4('पेंसिल', 'Pencil', 'Pencil', 'পেন্সিল')], ['🧸', 'b', L4('टेडी', 'Teddy', 'Teddy', 'টেডি')], ['📄', 'b', L4('कागज़', 'Paper', 'Kaagaz', 'কাগজ')], ['🍃', 'b', L4('पत्ता', 'Leaf', 'Patta', 'পাতা')], ['🧦', 'b', L4('मोज़ा', 'Sock', 'Moza', 'মোজা')],
    ],
    end: L4('चुंबक लोहे की चीज़ों को अपनी ओर खींचता है! 🧲', 'A magnet pulls things made of iron! 🧲', 'Chumbak lohe ki cheezon ko apni or kheenchta hai! 🧲', 'চুম্বক লোহার জিনিস নিজের দিকে টানে! 🧲'),
  },
  tairna: {
    q: L4('पानी में डालें तो… तैरेगा या डूबेगा?', 'Into the water… will it float or sink?', 'Paani mein daalein to… tairega ya doobega?', 'জলে দিলে… ভাসবে না ডুববে?'),
    a: ['⛵', L4('तैरेगा', 'Floats', 'Tairega', 'ভাসবে')], b: ['⚓', L4('डूबेगा', 'Sinks', 'Doobega', 'ডুববে')], water: true,
    items: [
      ['🦆', 'a', L4('रबर की बत्तख', 'Rubber duck', 'Rubber ki battakh', 'রবারের হাঁস')], ['🍃', 'a', L4('पत्ता', 'Leaf', 'Patta', 'পাতা')], ['⚽', 'a', L4('गेंद', 'Ball', 'Gend', 'বল')], ['🍎', 'a', L4('सेब', 'Apple', 'Seb', 'আপেল')], ['🥥', 'a', L4('नारियल', 'Coconut', 'Naariyal', 'নারকেল')], ['🧽', 'a', L4('स्पंज', 'Sponge', 'Sponge', 'স্পঞ্জ')],
      ['🔑', 'b', L4('चाबी', 'Key', 'Chaabi', 'চাবি')], ['💍', 'b', L4('अँगूठी', 'Ring', 'Angoothi', 'আংটি')], ['🥄', 'b', L4('चम्मच', 'Spoon', 'Chammach', 'চামচ')], ['🧱', 'b', L4('ईंट', 'Brick', 'Eent', 'ইট')], ['🔩', 'b', L4('नट-बोल्ट', 'Nut and bolt', 'Nut-bolt', 'নাট-বল্টু')],
    ],
    end: L4('हल्की और हवा भरी चीज़ें तैरती हैं, भारी चीज़ें डूब जाती हैं।', 'Light things full of air float; heavy things sink.', 'Halki aur hawa bhari cheezein tairti hain, bhaari cheezein doob jaati hain.', 'হালকা আর হাওয়া-ভরা জিনিস ভাসে, ভারী জিনিস ডুবে যায়।'),
  },
  indradhanush: {
    q: L4('इंद्रधनुष में रंग भरो! सबसे ऊपर लाल।', 'Colour the rainbow! Red goes on top.', 'Indradhanush mein rang bharo! Sabse upar laal.', 'রামধনুতে রং ভরো! সবার ওপরে লাল।'),
    cols: [['#F03E3E', L4('लाल', 'Red', 'Laal', 'লাল')], ['#FD7E14', L4('नारंगी', 'Orange', 'Naarangi', 'কমলা')], ['#FCC419', L4('पीला', 'Yellow', 'Peela', 'হলুদ')], ['#40C057', L4('हरा', 'Green', 'Hara', 'সবুজ')], ['#339AF0', L4('नीला', 'Blue', 'Neela', 'আকাশি')], ['#4C3BCF', L4('जामुनी', 'Indigo', 'Jaamuni', 'গাঢ় নীল')], ['#9C36B5', L4('बैंगनी', 'Violet', 'Baingani', 'বেগুনি')]],
    mixQ: L4('दोनों रंग मिलाएँ तो कौन सा रंग बनेगा?', 'Mix the two colours. Which colour do you get?', 'Dono rang milaayein to kaun sa rang banega?', 'দুটো রং মেশালে কোন রং হবে?'),
    mix: [['#F03E3E', '#FCC419', '#FD7E14', L4('नारंगी', 'Orange', 'Naarangi', 'কমলা')], ['#339AF0', '#FCC419', '#40C057', L4('हरा', 'Green', 'Hara', 'সবুজ')], ['#F03E3E', '#339AF0', '#9C36B5', L4('बैंगनी', 'Purple', 'Baingani', 'বেগুনি')], ['#F03E3E', '#FFFFFF', '#F783AC', L4('गुलाबी', 'Pink', 'Gulaabi', 'গোলাপি')]],
    end: L4('धूप और बारिश की बूँदें मिलकर इंद्रधनुष बनाती हैं! 🌈', 'Sunshine and raindrops together make a rainbow! 🌈', 'Dhoop aur baarish ki boondein milkar indradhanush banaati hain! 🌈', 'রোদ আর বৃষ্টির ফোঁটা মিলে রামধনু তৈরি করে! 🌈'),
  },
  titli: { steps: [
    ['🥚', L4('अंडा', 'Egg', 'Anda', 'ডিম')], ['🐛', L4('इल्ली', 'Caterpillar', 'Illi', 'শুঁয়োপোকা')],
    ['cocoon', L4('कोया', 'Cocoon', 'Koya', 'গুটি')], ['🦋', L4('तितली', 'Butterfly', 'Titli', 'প্রজাপতি')],
  ], end: L4('अंडे से इल्ली निकली, खूब पत्ते खाए, कोये में सोई और तितली बनकर उड़ गई! 🦋', 'A caterpillar came out of the egg, ate lots of leaves, slept in a cocoon and flew away as a butterfly! 🦋', 'Ande se illi nikli, khoob patte khaaye, koye mein soyi aur titli bankar ud gayi! 🦋', 'ডিম থেকে শুঁয়োপোকা বেরোল, অনেক পাতা খেল, গুটিতে ঘুমোল, তারপর প্রজাপতি হয়ে উড়ে গেল! 🦋') },
  dino: {
    cards: [
      ['🦖', L4('टी-रेक्स', 'T-Rex', 'T-Rex', 'টি-রেক্স'), L4('टी-रेक्स के बड़े-बड़े दाँत थे। वो मांस खाता था।', 'T-Rex had big, big teeth. It ate meat.', 'T-Rex ke bade-bade daant the. Woh maans khaata tha.', 'টি-রেক্সের বড় বড় দাঁত ছিল। সে মাংস খেত।')],
      ['🦕', L4('लंबी गर्दन वाला', 'Long-neck dinosaur', 'Lambi gardan wala', 'লম্বা গলার ডাইনোসর'), L4('इसकी गर्दन बहुत लंबी थी। यह ऊँचे पेड़ों के पत्ते खाता था।', 'Its neck was very long. It ate leaves from tall trees.', 'Iski gardan bahut lambi thi. Yeh oonche pedon ke patte khaata tha.', 'এর গলা খুব লম্বা ছিল। সে উঁচু গাছের পাতা খেত।')],
      ['🥚', L4('डायनासोर के अंडे', 'Dinosaur eggs', 'Dinosaur ke ande', 'ডাইনোসরের ডিম'), L4('डायनासोर के बच्चे अंडों से निकलते थे, चिड़िया की तरह!', 'Baby dinosaurs hatched from eggs, like birds!', 'Dinosaur ke bachche andon se nikalte the, chidiya ki tarah!', 'ডাইনোসরের ছানারা ডিম ফুটে বেরোত, পাখির মতো!')],
      ['🦴', L4('हड्डियाँ', 'Bones', 'Haddiyan', 'হাড়'), L4('डायनासोर बहुत, बहुत पहले थे। हम उनकी हड्डियाँ ज़मीन में ढूँढते हैं।', 'Dinosaurs lived long, long ago. We find their bones in the ground.', 'Dinosaur bahut, bahut pehle the. Hum unki haddiyan zameen mein dhoondhte hain.', 'ডাইনোসর অনেক অনেক আগে ছিল। আমরা মাটিতে ওদের হাড় খুঁজে পাই।')],
      ['🐦', L4('चिड़िया', 'Birds', 'Chidiya', 'পাখি'), L4('आज की चिड़िया डायनासोर की रिश्तेदार हैं!', 'Today’s birds are dinosaurs’ cousins!', 'Aaj ki chidiya dinosaur ki rishtedaar hain!', 'আজকের পাখিরা ডাইনোসরের আত্মীয়!')],
    ],
    quiz: [
      [L4('कौन मांस खाता था?', 'Which one ate meat?', 'Kaun maans khaata tha?', 'কে মাংস খেত?'), ['🦖', '🦕'], 0],
      [L4('कौन पेड़ों के पत्ते खाता था?', 'Which one ate leaves from trees?', 'Kaun pedon ke patte khaata tha?', 'কে গাছের পাতা খেত?'), ['🦕', '🦖'], 0],
      [L4('डायनासोर के बच्चे कहाँ से निकलते थे?', 'Where did baby dinosaurs come from?', 'Dinosaur ke bachche kahaan se nikalte the?', 'ডাইনোসরের ছানারা কোথা থেকে বেরোত?'), ['🥚', '🍎', '🎁'], 0],
      [L4('आज डायनासोर के रिश्तेदार कौन हैं?', 'Which animals today are dinosaurs’ cousins?', 'Aaj dinosaur ke rishtedaar kaun hain?', 'আজ ডাইনোসরের আত্মীয় কারা?'), ['🐦', '🐟', '🐘'], 0],
      [L4('ज़मीन में खोदकर क्या मिलता है?', 'What do we dig up from the ground?', 'Zameen mein khodkar kya milta hai?', 'মাটি খুঁড়ে কী পাওয়া যায়?'), ['🦴', '🍕', '⚽'], 0],
    ],
  },
  antariksh: { cards: [
    ['☀️', L4('सूरज', 'Sun', 'Sooraj', 'সূর্য'), L4('सूरज एक बहुत बड़ा, बहुत गर्म तारा है।', 'The Sun is a very big, very hot star.', 'Sooraj ek bahut bada, bahut garam taara hai.', 'সূর্য একটা খুব বড়, খুব গরম তারা।')],
    ['🌍', L4('धरती', 'Earth', 'Dharti', 'পৃথিবী'), L4('हम धरती पर रहते हैं। धरती सूरज के चारों ओर घूमती है।', 'We live on Earth. The Earth goes around the Sun.', 'Hum dharti par rehte hain. Dharti sooraj ke chaaron or ghoomti hai.', 'আমরা পৃথিবীতে থাকি। পৃথিবী সূর্যের চারদিকে ঘোরে।')],
    ['🌙', L4('चाँद', 'Moon', 'Chaand', 'চাঁদ'), L4('चाँद धरती के चारों ओर घूमता है और रात में चमकता है।', 'The Moon goes around the Earth and shines at night.', 'Chaand dharti ke chaaron or ghoomta hai aur raat mein chamakta hai.', 'চাঁদ পৃথিবীর চারদিকে ঘোরে আর রাতে আলো দেয়।')],
    ['🪐', L4('शनि ग्रह', 'Saturn', 'Shani grah', 'শনি গ্রহ'), L4('शनि ग्रह के चारों ओर सुंदर छल्ले हैं।', 'Saturn has beautiful rings around it.', 'Shani grah ke chaaron or sundar chhalle hain.', 'শনি গ্রহের চারদিকে সুন্দর বলয় আছে।')],
    ['🚀', L4('रॉकेट', 'Rocket', 'Rocket', 'রকেট'), L4('रॉकेट अंतरिक्ष में जाता है। 3, 2, 1… उड़ान!', 'A rocket goes into space. 3, 2, 1… blast off!', 'Rocket antariksh mein jaata hai. 3, 2, 1… udaan!', 'রকেট মহাকাশে যায়। ৩, ২, ১… উড়ান!')],
    ['🧑‍🚀', L4('अंतरिक्ष यात्री', 'Astronaut', 'Antariksh yaatri', 'মহাকাশচারী'), L4('अंतरिक्ष यात्री खास कपड़े पहनकर अंतरिक्ष में जाते हैं।', 'Astronauts wear special suits to go into space.', 'Antariksh yaatri khaas kapde pehenkar antariksh mein jaate hain.', 'মহাকাশচারীরা বিশেষ পোশাক পরে মহাকাশে যায়।')],
    ['⭐', L4('तारे', 'Stars', 'Taare', 'তারা'), L4('रात के तारे बहुत, बहुत दूर के सूरज हैं।', 'The stars at night are suns very, very far away.', 'Raat ke taare bahut, bahut door ke sooraj hain.', 'রাতের তারারা অনেক অনেক দূরের সূর্য।')],
  ] },
};

// ---------------- Our world
export const DUNIYA = {
  jhande: { cards: [
    ['🇮🇳', L4('भारत', 'India', 'Bharat', 'ভারত'), null, '🐅'], ['🇧🇩', L4('बांग्लादेश', 'Bangladesh', 'Bangladesh', 'বাংলাদেশ'), null, '🛶'], ['🇳🇵', L4('नेपाल', 'Nepal', 'Nepal', 'নেপাল'), null, '🏔️'],
    ['🇯🇵', L4('जापान', 'Japan', 'Japan', 'জাপান'), null, '🗻'], ['🇨🇳', L4('चीन', 'China', 'Cheen', 'চীন'), null, '🐼'], ['🇺🇸', L4('अमेरिका', 'USA', 'America', 'আমেরিকা'), null, '🗽'],
    ['🇬🇧', L4('ब्रिटेन', 'UK', 'Britain', 'ব্রিটেন'), null, '💂'], ['🇫🇷', L4('फ़्रांस', 'France', 'France', 'ফ্রান্স'), null, '🗼'], ['🇧🇷', L4('ब्राज़ील', 'Brazil', 'Brazil', 'ব্রাজিল'), null, '⚽'],
    ['🇦🇺', L4('ऑस्ट्रेलिया', 'Australia', 'Australia', 'অস্ট্রেলিয়া'), null, '🦘'], ['🇨🇦', L4('कनाडा', 'Canada', 'Canada', 'কানাডা'), null, '🍁'], ['🇰🇪', L4('केन्या', 'Kenya', 'Kenya', 'কেনিয়া'), null, '🦒'],
    ['🇪🇬', L4('मिस्र', 'Egypt', 'Misr', 'মিশর'), null, '🐫'], ['🇸🇦', L4('सऊदी अरब', 'Saudi Arabia', 'Saudi Arab', 'সৌদি আরব'), null, '🌴'], ['🇦🇪', L4('यूएई', 'UAE', 'UAE', 'আমিরাত'), null, '🏙️'],
    ['🇿🇦', L4('दक्षिण अफ़्रीका', 'South Africa', 'Dakshin Africa', 'দক্ষিণ আফ্রিকা'), null, '🦁'],
  ] },
  hello: {
    hint: L4('दुनिया भर के बच्चे "हैलो" कैसे बोलते हैं? छूकर सुनो!', 'How do children around the world say "hello"? Touch to hear!', 'Duniya bhar ke bachche "hello" kaise bolte hain? Chhookar suno!', 'সারা পৃথিবীর ছোটরা কীভাবে "হ্যালো" বলে? ছুঁয়ে শোনো!'),
    q: L4('यह किस भाषा का "हैलो" है?', 'Which language is this "hello" in?', 'Yeh kis bhasha ka "hello" hai?', 'এটা কোন ভাষার "হ্যালো"?'),
    // [script letter, hello, how to say it, voice language, language name]
    items: [
      ['अ', 'नमस्ते', 'Namaste', 'hi-IN', L4('हिंदी', 'Hindi', 'Hindi', 'হিন্দি')], ['A', 'Hello', 'Hello', 'en-GB', L4('अंग्रेज़ी', 'English', 'Angrezi', 'ইংরেজি')],
      ['অ', 'নমস্কার', 'Nomoshkar', 'bn-IN', L4('बांग्ला', 'Bangla', 'Bangla', 'বাংলা')], ['ا', 'السلام علیکم', 'Assalaam alaikum', 'ur-PK', L4('उर्दू', 'Urdu', 'Urdu', 'উর্দু')],
      ['த', 'வணக்கம்', 'Vanakkam', 'ta-IN', L4('तमिल', 'Tamil', 'Tamil', 'তামিল')], ['Ñ', '¡Hola!', 'Ola', 'es-ES', L4('स्पेनिश', 'Spanish', 'Spanish', 'স্প্যানিশ')],
      ['Ç', 'Bonjour', 'Bonzhoor', 'fr-FR', L4('फ़्रेंच', 'French', 'French', 'ফরাসি')], ['あ', 'こんにちは', 'Konnichiwa', 'ja-JP', L4('जापानी', 'Japanese', 'Japani', 'জাপানি')],
      ['中', '你好', 'Ni hao', 'zh-CN', L4('चीनी', 'Chinese', 'Cheeni', 'চীনা')], ['ع', 'مرحبا', 'Marhaba', 'ar-SA', L4('अरबी', 'Arabic', 'Arabi', 'আরবি')],
      ['J', 'Jambo', 'Jambo', 'sw-KE', L4('स्वाहिली', 'Swahili', 'Swahili', 'সোয়াহিলি')],
    ],
  },
  mausam: {
    names: [['☀️', L4('धूप', 'sunny', 'dhoop', 'রোদ')], ['🌧️', L4('बारिश', 'rainy', 'baarish', 'বৃষ্টি')], ['❄️', L4('बर्फ़', 'snowy', 'barf', 'বরফ')], ['☁️', L4('बादल', 'cloudy', 'baadal', 'মেঘলা')], ['🌬️', L4('तेज़ हवा', 'windy', 'tez hawa', 'ঝোড়ো হাওয়া')], ['⛈️', L4('तूफ़ान', 'stormy', 'toofaan', 'ঝড়')]],
    pick: [(n) => `${n} वाली तस्वीर छुओ`, (n) => `Touch the ${n} picture`, (n) => `${n} wali tasveer chhuo`, (n) => `${n}-এর ছবিটা ছোঁও`],
    items: [
      [L4('धूप बहुत तेज़ है ☀️। क्या पहनें?', 'It is very sunny ☀️. What should we wear?', 'Dhoop bahut tez hai ☀️. Kya pehnein?', 'খুব রোদ ☀️। কী পরব?'), [['🧢', L4('टोपी', 'A cap', 'Topi', 'টুপি')], ['🧣', L4('मफ़लर', 'A scarf', 'Muffler', 'মাফলার')], ['🧤', L4('दस्ताने', 'Gloves', 'Dastaane', 'দস্তানা')]]],
      [L4('बारिश हो रही है 🌧️। क्या लें?', 'It is raining 🌧️. What do we take?', 'Baarish ho rahi hai 🌧️. Kya lein?', 'বৃষ্টি পড়ছে 🌧️। কী নেব?'), [['☂️', L4('छाता', 'An umbrella', 'Chhaata', 'ছাতা')], ['🕶️', L4('धूप का चश्मा', 'Sunglasses', 'Dhoop ka chashma', 'রোদচশমা')], ['🪁', L4('पतंग', 'A kite', 'Patang', 'ঘুড়ি')]]],
      [L4('बहुत ठंड है, बर्फ़ गिर रही है ❄️। क्या पहनें?', 'It is very cold and snowing ❄️. What do we wear?', 'Bahut thand hai, barf gir rahi hai ❄️. Kya pehnein?', 'খুব ঠান্ডা, বরফ পড়ছে ❄️। কী পরব?'), [['🧥', L4('गरम कोट', 'A warm coat', 'Garam coat', 'গরম কোট')], ['🩳', L4('निकर', 'Shorts', 'Nikar', 'হাফপ্যান্ট')]]],
      [L4('तेज़ हवा चल रही है 🌬️। क्या उड़ाएँ?', 'It is very windy 🌬️. What can we fly?', 'Tez hawa chal rahi hai 🌬️. Kya udaayein?', 'জোরে হাওয়া দিচ্ছে 🌬️। কী ওড়াব?'), [['🪁', L4('पतंग', 'A kite', 'Patang', 'ঘুড়ি')], ['🛶', L4('नाव', 'A boat', 'Naav', 'নৌকা')]]],
      [L4('बहुत गर्मी है। क्या पिएँ?', 'It is very hot. What should we drink?', 'Bahut garmi hai. Kya piyein?', 'খুব গরম। কী খাব?'), [['💧', L4('पानी', 'Water', 'Paani', 'জল')], ['☕', L4('गरम चाय', 'Hot tea', 'Garam chai', 'গরম চা')]]],
      [L4('बारिश के बाद धूप निकली। आसमान में क्या दिखेगा?', 'Rain, then sunshine. What may we see in the sky?', 'Baarish ke baad dhoop nikli. Aasmaan mein kya dikhega?', 'বৃষ্টির পর রোদ উঠল। আকাশে কী দেখা যাবে?'), [['🌈', L4('इंद्रधनुष', 'A rainbow', 'Indradhanush', 'রামধনু')], ['⛄', L4('बर्फ़ का पुतला', 'A snowman', 'Barf ka putla', 'বরফের পুতুল')]]],
    ],
  },
  aasmaan: {
    q: L4('यह दिन में या रात में?', 'Day or night?', 'Yeh din mein ya raat mein?', 'এটা দিনে না রাতে?'),
    a: ['☀️', L4('दिन', 'Day', 'Din', 'দিন')], b: ['🌙', L4('रात', 'Night', 'Raat', 'রাত')],
    items: [
      ['🌞', 'a', L4('सूरज चमक रहा है', 'The Sun is shining', 'Sooraj chamak raha hai', 'সূর্য উঠেছে')], ['🐓', 'a', L4('मुर्ग़ा बोला कुकड़ूँ-कूँ', 'The rooster crows', 'Murga bola kukdoon-koon', 'মোরগ ডাকল কুকুরু-কু')], ['🏫', 'a', L4('स्कूल जाना', 'Going to school', 'School jaana', 'স্কুলে যাওয়া')], ['🌻', 'a', L4('सूरजमुखी खिला', 'Sunflower open', 'Soorajmukhi khila', 'সূর্যমুখী ফুটেছে')], ['🌈', 'a', L4('इंद्रधनुष', 'Rainbow', 'Indradhanush', 'রামধনু')],
      ['🦉', 'b', L4('उल्लू जागा', 'The owl wakes up', 'Ullu jaaga', 'পেঁচা জেগেছে')], ['⭐', 'b', L4('तारे चमके', 'Stars shine', 'Taare chamke', 'তারা ঝলমল')], ['🦇', 'b', L4('चमगादड़ उड़े', 'Bats fly', 'Chamgaadad ude', 'বাদুড় ওড়ে')], ['🛌', 'b', L4('सोने का समय', 'Bedtime', 'Sone ka samay', 'ঘুমের সময়')], ['🌃', 'b', L4('शहर की बत्तियाँ', 'City lights', 'Shehar ki battiyan', 'শহরের আলো')],
    ],
    end: L4('दिन में सूरज, रात में चाँद और तारे! धरती घूमती है, इसलिए दिन-रात होते हैं।', 'The Sun by day, the Moon and stars by night! The Earth spins, so we get day and night.', 'Din mein sooraj, raat mein chaand aur taare! Dharti ghoomti hai, isliye din-raat hote hain.', 'দিনে সূর্য, রাতে চাঁদ আর তারা! পৃথিবী ঘোরে, তাই দিন-রাত হয়।'),
  },
  paudhe: { steps: [
    ['🌰', L4('बीज', 'Seed', 'Beej', 'বীজ')], ['🌱', L4('अंकुर', 'Sprout', 'Ankur', 'অঙ্কুর')], ['🌿', L4('पौधा', 'Plant', 'Paudha', 'চারাগাছ')], ['🌻', L4('फूल', 'Flower', 'Phool', 'ফুল')],
  ], end: L4('बीज को पानी और धूप मिली, अंकुर निकला, पौधा बड़ा हुआ और फूल खिल गया! 🌻', 'The seed got water and sunshine, a sprout came up, the plant grew and a flower bloomed! 🌻', 'Beej ko paani aur dhoop mili, ankur nikla, paudha bada hua aur phool khil gaya! 🌻', 'বীজ জল আর রোদ পেল, অঙ্কুর বেরোল, গাছ বড় হলো আর ফুল ফুটল! 🌻') },
  janwar: {
    q: L4('यह कहाँ रहता है?', 'Where does it live?', 'Yeh kahaan rehta hai?', 'এ কোথায় থাকে?'),
    homes: [['🧊', L4('बर्फ़ में', 'Ice and snow', 'Barf mein', 'বরফে')], ['🏜️', L4('रेगिस्तान में', 'Desert', 'Registaan mein', 'মরুভূমিতে')], ['🌴', L4('जंगल में', 'Jungle', 'Jungle mein', 'জঙ্গলে')], ['🌊', L4('समुद्र में', 'Sea', 'Samundar mein', 'সমুদ্রে')]],
    items: [
      ['🐧', 0, L4('पेंगुइन', 'Penguin', 'Penguin', 'পেঙ্গুইন')], ['🐫', 1, L4('ऊँट', 'Camel', 'Oont', 'উট')], ['🦂', 1, L4('बिच्छू', 'Scorpion', 'Bichchhu', 'কাঁকড়াবিছে')],
      ['🐒', 2, L4('बंदर', 'Monkey', 'Bandar', 'বানর')], ['🐅', 2, L4('बाघ', 'Tiger', 'Baagh', 'বাঘ')], ['🦜', 2, L4('तोता', 'Parrot', 'Tota', 'টিয়া')],
      ['🐠', 3, L4('मछली', 'Fish', 'Machhli', 'মাছ')], ['🐙', 3, L4('ऑक्टोपस', 'Octopus', 'Octopus', 'অক্টোপাস')], ['🐳', 3, L4('व्हेल', 'Whale', 'Whale', 'তিমি')], ['🦈', 3, L4('शार्क', 'Shark', 'Shark', 'হাঙর')],
    ],
  },
  paani: {
    q: L4('यह अच्छी आदत है या पानी की बर्बादी?', 'Is this a good habit, or does it waste water?', 'Yeh achhi aadat hai ya paani ki barbaadi?', 'এটা ভালো অভ্যাস, না জল নষ্ট?'),
    a: ['✅', L4('अच्छी आदत', 'Good habit', 'Achhi aadat', 'ভালো অভ্যাস')], b: ['❌', L4('पानी बर्बाद', 'Wastes water', 'Paani barbaad', 'জল নষ্ট')],
    items: [
      ['🚰', 'a', L4('ब्रश करते समय नल बंद', 'Tap off while brushing', 'Brush karte samay nal band', 'দাঁত মাজার সময় কল বন্ধ')], ['🌱', 'a', L4('बचा पानी पौधों को', 'Leftover water for the plants', 'Bacha paani paudhon ko', 'বাকি জল গাছকে')],
      ['🔧', 'a', L4('टपकता नल ठीक कराओ', 'Get the dripping tap fixed', 'Tapakta nal theek karao', 'ফুটো কল সারাও')], ['🥛', 'a', L4('जितना पीना, उतना ही पानी लो', 'Pour only what you will drink', 'Jitna peena, utna hi paani lo', 'যতটা খাবে, ততটাই জল নাও')],
      ['🚿', 'b', L4('बहुत देर तक शावर', 'A very long shower', 'Bahut der tak shower', 'অনেকক্ষণ ধরে শাওয়ার')], ['💦', 'b', L4('नल खुला छोड़ देना', 'Leaving the tap running', 'Nal khula chhod dena', 'কল খোলা রেখে দেওয়া')],
      ['🚗', 'b', L4('खुले पाइप से गाड़ी धोना', 'Washing the car with a running hose', 'Khule pipe se gaadi dhona', 'খোলা পাইপে গাড়ি ধোয়া')],
    ],
    end: L4('पानी बहुत कीमती है। हर बूँद बचाओ! 💧', 'Water is precious. Save every drop! 💧', 'Paani bahut keemti hai. Har boond bachao! 💧', 'জল খুব দামি। প্রতিটি ফোঁটা বাঁচাও! 💧'),
  },
};

// ---------------- Bedtime (no story text here: the story and the lullaby words wait for the user's OK)
export const SONA = {
  timerQ: L4('कितनी देर धीमा संगीत बजे?', 'How long should the soft music play?', 'Kitni der dheema sangeet baje?', 'কতক্ষণ আস্তে গান বাজবে?'),
  mins: [(n) => `${n} मिनट`, (n) => `${n} min`, (n) => `${n} minute`, (n) => `${n} মিনিট`],
  night: L4('आँखें बंद करो… तारे तुम्हारे साथ हैं 🌙', 'Close your eyes… the stars are with you 🌙', 'Aankhein band karo… taare tumhare saath hain 🌙', 'চোখ বন্ধ করো… তারারা তোমার সঙ্গে আছে 🌙'),
  stop: L4('⏹ बंद करो', '⏹ Stop', '⏹ Band karo', '⏹ বন্ধ করো'),
  gn: L4('शुभ रात्रि 🌙', 'Good night 🌙', 'Shubh raatri 🌙', 'শুভ রাত্রি 🌙'),
  sleepyH: L4('तारा को नींद आ रही है! उसे सुलाने में मदद करो।', 'Taara is sleepy! Help her get ready for bed.', 'Taara ko neend aa rahi hai! Use sulaane mein madad karo.', 'তারার ঘুম পাচ্ছে! ওকে ঘুম পাড়াতে সাহায্য করো।'),
  steps: [
    ['🥛', L4('गरम दूध पिलाओ', 'Give her warm milk', 'Garam doodh pilao', 'গরম দুধ খাওয়াও')],
    ['🦷', L4('दाँत ब्रश करवाओ', 'Help her brush her teeth', 'Daant brush karwao', 'দাঁত মাজিয়ে দাও')],
    ['📖', L4('छोटी सी कहानी सुनाओ', 'Tell her a little story', 'Chhoti si kahani sunao', 'ছোট্ট একটা গল্প শোনাও')],
    ['🛏️', L4('कंबल ओढ़ाओ', 'Tuck her in', 'Kambal odhao', 'কম্বল গায়ে দাও')],
    ['💡', L4('बत्ती बंद करो', 'Turn off the light', 'Batti band karo', 'আলো নেভাও')],
  ],
  slept: [(n) => `तारा सो गई… शुभ रात्रि${n ? `, ${n}` : ''}! अब तुम भी आराम करो 💛`, (n) => `Taara is asleep… good night${n ? `, ${n}` : ''}! Now you rest too 💛`, (n) => `Taara so gayi… shubh raatri${n ? `, ${n}` : ''}! Ab tum bhi aaraam karo 💛`, (n) => `তারা ঘুমিয়ে পড়েছে… শুভ রাত্রি${n ? `, ${n}` : ''}! এবার তুমিও বিশ্রাম নাও 💛`],
};

// Bedtime story + lullaby: approved by the user on 5 Dec 2026 ("OK"). {n} = the child's name.
export const STORY = {
  title: L4('तारा और चाँद की चादर', 'Taara and the Moon’s Blanket', 'Taara aur Chaand ki Chaadar', 'তারা আর চাঁদের চাদর'),
  friend: L4('नन्हे दोस्त', 'little friend', 'nanhe dost', 'ছোট্ট বন্ধু'),
  pages: [
    ['sunset', L4('आसमान में शाम हो गई। सूरज दादा बोले, "शुभ रात्रि, तारा!" और पहाड़ के पीछे सो गए।', 'Evening came to the sky. Grandpa Sun said, "Good night, Taara!" and went to sleep behind the hill.', 'Aasmaan mein shaam ho gayi. Sooraj Dada bole, "Shubh raatri, Taara!" aur pahaad ke peeche so gaye.', 'আকাশে সন্ধে নামল। সূর্যদাদু বললেন, "শুভ রাত্রি, তারা!" আর পাহাড়ের পেছনে ঘুমিয়ে পড়লেন।')],
    ['yawn', L4('तारा ने जम्हाई ली, "आ…ह!" पर तारा अभी सोना नहीं चाहती थी।', 'Taara yawned, "Aaah!" But Taara did not want to sleep yet.', 'Taara ne jamhaai li, "Aa…h!" Par Taara abhi sona nahin chaahti thi.', 'তারা হাই তুলল, "আ…হ!" কিন্তু তারা এখনই ঘুমোতে চাইছিল না।')],
    ['moon', L4('"चाँद मामा, चलो खेलें!" तारा ने कहा।', '"Uncle Moon, let’s play!" said Taara.', '"Chaand Mama, chalo khelein!" Taara ne kaha.', '"চাঁদমামা, চলো খেলি!" তারা বলল।')],
    ['moon2', L4('चाँद मामा मुस्कुराए, "चलो, पहले सबको शुभ रात्रि बोलते हैं।"', 'Uncle Moon smiled. "First, let’s say good night to everyone."', 'Chaand Mama muskuraaye, "Chalo, pehle sabko shubh raatri bolte hain."', 'চাঁদমামা হাসলেন, "চলো, আগে সবাইকে শুভ রাত্রি বলি।"')],
    ['bird', L4('पेड़ पर चिड़िया अपने घोंसले में बैठी थी। "शुभ रात्रि, चिड़िया!" चिड़िया ने पंख समेटे और सो गई।', 'A little bird sat in her nest in a tree. "Good night, little bird!" The bird folded her wings and fell asleep.', 'Ped par chidiya apne ghonsle mein baithi thi. "Shubh raatri, chidiya!" Chidiya ne pankh samete aur so gayi.', 'গাছে পাখি তার বাসায় বসে ছিল। "শুভ রাত্রি, পাখি!" পাখি ডানা গুটিয়ে ঘুমিয়ে পড়ল।')],
    ['cow', L4('खेत में गाय बैठी थी। "शुभ रात्रि, गाय!" गाय ने आँखें बंद कीं और सो गई।', 'A cow sat in the field. "Good night, cow!" The cow closed her eyes and fell asleep.', 'Khet mein gaay baithi thi. "Shubh raatri, gaay!" Gaay ne aankhein band keen aur so gayi.', 'মাঠে গরু বসে ছিল। "শুভ রাত্রি, গরু!" গরু চোখ বুজল আর ঘুমিয়ে পড়ল।')],
    ['frog', L4('तालाब में मेंढक टर्र-टर्र कर रहा था। "शुभ रात्रि, मेंढक!" "टर्र…" और मेंढक भी सो गया।', 'A frog in the pond went ribbit, ribbit. "Good night, frog!" "Ribbit…" And the frog fell asleep too.', 'Taalaab mein mendhak tarr-tarr kar raha tha. "Shubh raatri, mendhak!" "Tarr…" aur mendhak bhi so gaya.', 'পুকুরে ব্যাঙ ডাকছিল গ্যাঙর-গ্যাং। "শুভ রাত্রি, ব্যাঙ!" "গ্যাঙর…" আর ব্যাঙও ঘুমিয়ে পড়ল।')],
    ['window', L4('एक घर की खिड़की में देखा, {n} कंबल में आराम से लेटे हैं। "शुभ रात्रि, {n}!" {n} ने धीरे से कहा, "शुभ रात्रि, तारा।"', 'In a window, {n} lay snug under a blanket. "Good night, {n}!" {n} whispered, "Good night, Taara."', 'Ek ghar ki khidki mein dekha, {n} kambal mein aaraam se lete hain. "Shubh raatri, {n}!" {n} ne dheere se kaha, "Shubh raatri, Taara."', 'একটা বাড়ির জানলায় দেখা গেল, {n} কম্বল গায়ে আরাম করে শুয়ে আছে। "শুভ রাত্রি, {n}!" {n} আস্তে বলল, "শুভ রাত্রি, তারা।"')],
    ['blanket', L4('अब सब सो गए थे। चाँद मामा ने अपनी चाँदी जैसी चादर फैलाई और पूरी दुनिया को ओढ़ा दी।', 'Now everyone was asleep. Uncle Moon spread his silver blanket over the whole wide world.', 'Ab sab so gaye the. Chaand Mama ne apni chaandi jaisi chaadar phailaayi aur poori duniya ko odha di.', 'এখন সবাই ঘুমিয়ে পড়েছে। চাঁদমামা তাঁর রুপোলি চাদর বিছিয়ে সারা পৃথিবীকে ঢেকে দিলেন।')],
    ['sleep', L4('तारा की आँखें भारी हो गईं। "चाँद मामा… कल फिर खेलेंगे…" और तारा भी चमकते-चमकते सो गई।', 'Taara’s eyes grew heavy. "Uncle Moon… let’s play tomorrow…" And Taara fell asleep, still twinkling.', 'Taara ki aankhein bhaari ho gayin. "Chaand Mama… kal phir khelenge…" aur Taara bhi chamakte-chamakte so gayi.', 'তারার চোখ ভারী হয়ে এল। "চাঁদমামা… কাল আবার খেলব…" আর তারাও ঝিকমিক করতে করতে ঘুমিয়ে পড়ল।')],
    ['night', L4('शुभ रात्रि। 🌙', 'Good night. 🌙', 'Shubh raatri. 🌙', 'শুভ রাত্রি। 🌙')],
  ],
};
export const LORI_WORDS = {
  title: L4('सो जा, नन्हा तारा', 'Sleep Now, Little Star', 'So ja, nanha taara', 'ঘুমো ঘুমো, ছোট্ট তারা'),
  lines: [
    L4('सो जा, सो जा, नन्हा तारा,', 'Sleep now, sleep now, little star,', 'So ja, so ja, nanha taara,', 'ঘুমো ঘুমো, ছোট্ট তারা,'),
    L4('चाँद ने ओढ़ा कंबल प्यारा।', 'The moon has tucked you where you are.', 'Chaand ne odha kambal pyaara.', 'চাঁদের আলোয় ভরল পাড়া।'),
    L4('हवा भी धीरे गाती है,', 'The wind is singing soft and low,', 'Hawa bhi dheere gaati hai,', 'বাতাস গাইছে মিষ্টি সুরে,'),
    L4('नींद की परियाँ आती हैं।', 'The dreams are coming, here they go.', 'Neend ki pariyan aati hain.', 'ঘুমপরিরা আসছে উড়ে।'),
    L4('आँखें मूँदो, हाथ में हाथ,', 'Close your eyes and hold my hand,', 'Aankhein moondo, haath mein haath,', 'চোখ দুটি বোজো, হাতে হাত,'),
    L4('सपनों में हम होंगे साथ।', 'We’ll meet again in dreamland.', 'Sapnon mein hum honge saath.', 'স্বপ্নে দেখা হবে সারারাত।'),
    L4('सुबह सूरज जब आएगा,', 'When the morning sun comes through,', 'Subah sooraj jab aayega,', 'সকালে সূর্য যখন আসবে,'),
    L4('तारा फिर से मुस्काएगा।', 'Taara will smile again with you.', 'Taara phir se muskaayega.', 'তারা আবার মিষ্টি হাসবে।'),
  ],
  play: L4('▶ लोरी बजाओ', '▶ Play the lullaby', '▶ Lori bajao', '▶ ঘুমপাড়ানি বাজাও'),
  pause: L4('⏸ रोको', '⏸ Pause', '⏸ Roko', '⏸ থামাও'),
  read: L4('🔊 बोलकर सुनाओ', '🔊 Read it aloud', '🔊 Bolkar sunao', '🔊 পড়ে শোনাও'),
  sing: L4('गाना बजेगा, तुम साथ में गाओ। मम्मी-पापा भी गा सकते हैं 💛', 'The tune plays, you sing along. Mummy and Papa can sing too 💛', 'Gaana bajega, tum saath mein gaao. Mummy-Papa bhi gaa sakte hain 💛', 'সুর বাজবে, তুমি সঙ্গে গাও। মা-বাবাও গাইতে পারে 💛'),
};
export const STORY_UI = {
  auto: L4('▶ पूरी कहानी सुनो', '▶ Hear the whole story', '▶ Poori kahani suno', '▶ পুরো গল্প শোনো'),
  end: L4('कहानी खत्म। अब आँखें बंद… 🌙', 'The end. Now close your eyes… 🌙', 'Kahani khatam. Ab aankhein band… 🌙', 'গল্প শেষ। এবার চোখ বন্ধ… 🌙'),
  lori: L4('🎶 लोरी सुनो', '🎶 Hear the lullaby', '🎶 Lori suno', '🎶 ঘুমপাড়ানি শোনো'),
  again: L4('🔁 फिर से', '🔁 Again', '🔁 Phir se', '🔁 আবার'),
};

// ---------------- Songs + stories, approved by the user on 5 Dec 2026 ("Ok"). Our own words and tunes.
// Song line: [words, picture, tune phrase, rest beats after it (time to do the action)]
export const SONGS = {
  kavita: { title: L4('लाल टमाटर', 'Red, Red Tomato', 'Laal Tamatar', 'লাল টমেটো'), beat: 380, lines: [
    [L4('लाल-लाल टमाटर, गोल-मटोल,', 'Red, red tomato, round and bright,', 'Laal-laal tamatar, gol-matol,', 'লাল টুকটুক টমেটো গোল,'), '🍅', 0],
    [L4('बोला मुझसे, "मुझको तोल!"', 'Said, "Please weigh me, am I light?"', 'Bola mujhse, "Mujhko tol!"', 'বলল আমায়, "আমায় তোল!"'), '⚖️', 1],
    [L4('तराज़ू पर जब बैठ गया,', 'He sat upon the scale, and whee!', 'Taraazu par jab baith gaya,', 'দাঁড়িপাল্লায় যেই না বসল,'), '🍅', 2],
    [L4('धम्म से नीचे लुढ़क गया!', 'He rolled right off, as quick can be!', 'Dhamm se neeche ludhak gaya!', 'ধপাস করে নিচে খসল!'), '💥', 3],
    [L4('हँस के बोले आलू भाई,', 'Potato laughed, "Oh brother dear,', 'Hans ke bole Aaloo Bhai,', 'আলুভাই হেসে কয়,'), '🥔', 0],
    [L4('"भैया, चोट तो नहीं आई?"', 'Are you hurt? I’m right here!"', '"Bhaiya, chot to nahin aayi?"', '"চোট লাগেনি তো, ভাই, নিশ্চয়?"'), '🤗', 1],
    [L4('टमाटर बोला, "ना रे ना,', 'Tomato said, "No, no, not me!', 'Tamatar bola, "Na re na,', 'টমেটো বলে, "না রে না,'), '🍅', 2],
    [L4('चलो, मिलकर बनाएँ खाना!"', 'Let’s cook a meal for you and me!"', 'Chalo, milkar banaayein khaana!"', 'চলো সবাই করি রান্না!"'), '🍲', 3],
  ] },
  baalgeet: { title: L4('आओ खेलें तारा के साथ', 'Come and Play with Taara', 'Aao Khelein Taara ke Saath', 'এসো খেলি তারার সঙ্গে'), beat: 400, drum: true, lines: [
    [L4('तारा बोली, "आओ खेलें!"', 'Taara said, "Come, let’s play!"', 'Taara boli, "Aao khelein!"', 'তারা বলল, "এসো খেলি!"'), '⭐', 3],
    [L4('हाथ हिलाओ, हिल-हिल-हिल!', 'Wave your hands, wave-wave-wave!', 'Haath hilao, hil-hil-hil!', 'হাত নাড়ো, নাড়ো-নাড়ো-নাড়ো!'), '👋', 0, 4],
    [L4('ताली बजाओ, ताली-ताली!', 'Clap your hands, clap-clap-clap!', 'Taali bajao, taali-taali!', 'তালি দাও, তালি-তালি!'), '👏', 2, 4],
    [L4('हम हैं नन्हे तारे, चमकें सारे-सारे!', 'We are little stars, shining near and far!', 'Hum hain nanhe taare, chamkein saare-saare!', 'আমরা ছোট্ট তারা, ঝলমল করি সারা!'), '🌟', 4],
    [L4('पैर पटको, धम-धम-धम!', 'Stamp your feet, stamp-stamp-stamp!', 'Pair patko, dham-dham-dham!', 'পা ঠোকো, ধপ-ধপ-ধপ!'), '🦶', 0, 4],
    [L4('गोल घूमो, घूम-घूम-घूम!', 'Spin around, round-round-round!', 'Gol ghoomo, ghoom-ghoom-ghoom!', 'গোল করে ঘোরো, ঘোরো-ঘোরো!'), '🌀', 2, 4],
    [L4('हम हैं नन्हे तारे, चमकें सारे-सारे!', 'We are little stars, shining near and far!', 'Hum hain nanhe taare, chamkein saare-saare!', 'আমরা ছোট্ট তারা, ঝলমল করি সারা!'), '🌟', 4],
    [L4('ऊपर कूदो, कूद-कूद-कूद!', 'Jump up high, jump-jump-jump!', 'Upar koodo, kood-kood-kood!', 'ওপরে লাফাও, লাফ-লাফ-লাফ!'), '🦘', 0, 4],
    [L4('धीरे बैठो… श्श्श्श…', 'Now sit down slowly… shhh…', 'Dheere baitho… shhh…', 'আস্তে বসো… শশশ…'), '🤫', 5],
  ], chorus: [3, 6] },
  gintigeet: { title: L4('तारे गिनो', 'Count the Stars', 'Taare Gino', 'তারা গোনো'), beat: 380, count: true, lines: [
    [L4('एक तारा चमका, टिम-टिम-टिम,', 'One little star went twinkle, twink,', 'Ek taara chamka, tim-tim-tim,', 'এক তারা জ্বলে, মিটমিট-মিট,'), '1', 0],
    [L4('दो तारे आए, झिलमिल-झिम।', 'Two little stars came, wink-wink-wink.', 'Do taare aaye, jhilmil-jhim.', 'দুই তারা এল, ঝিকমিক-ঝিক।'), '2', 1],
    [L4('तीन तारे बोले, "हम भी हैं यहाँ!"', 'Three little stars said, "We’re here too!"', 'Teen taare bole, "Hum bhi hain yahaan!"', 'তিন তারা বলে, "আমরাও আছি!"'), '3', 2],
    [L4('चार तारे पूछें, "चाँद है कहाँ?"', 'Four little stars asked, "Moon, where are you?"', 'Chaar taare poochhein, "Chaand hai kahaan?"', 'চার তারা বলে, "চাঁদ, কোথায় আছ?"'), '4', 3],
    [L4('पाँच तारे मिलकर गाएँ गाना,', 'Five little stars all sang a song,', 'Paanch taare milkar gaayein gaana,', 'পাঁচ তারা মিলে গায় গান,'), '5', 0],
    [L4('छह तारे बोले, "हमें भी आना!"', 'Six little stars said, "Can we come along?"', 'Chhah taare bole, "Humein bhi aana!"', 'ছয় তারা এসে ধরে তান।'), '6', 1],
    [L4('सात तारे खेलें छुपन-छुपाई,', 'Seven little stars played hide-and-seek,', 'Saat taare khelein chhupan-chhupaai,', 'সাত তারা খেলে লুকোচুরি,'), '7', 2],
    [L4('आठ तारे ढूँढें, "कहाँ हो भाई?"', 'Eight little stars said, "Let me peek!"', 'Aath taare dhoondhein, "Kahaan ho bhai?"', 'আট তারা খোঁজে ঘুরি ঘুরি।'), '8', 3],
    [L4('नौ तारे चमके, जैसे दीये,', 'Nine little stars shone like a light,', 'Nau taare chamke, jaise diye,', 'নয় তারা জ্বলে প্রদীপের মতো,'), '9', 0],
    [L4('दस तारे बोले, "हम सब तुम्हारे लिए!"', 'Ten little stars said, "We shine for you tonight!"', 'Das taare bole, "Hum sab tumhare liye!"', 'দশ তারা বলে, "আমরা তোমার, যত!"'), '10', 4],
  ] },
};
export const SONG_UI = {
  play: L4('▶ गाना बजाओ', '▶ Play the song', '▶ Gaana bajao', '▶ গান বাজাও'),
  pause: L4('⏸ रोको', '⏸ Pause', '⏸ Roko', '⏸ থামাও'),
  read: L4('🔊 बोलकर सुनाओ', '🔊 Read it aloud', '🔊 Bolkar sunao', '🔊 পড়ে শোনাও'),
  hint: L4('गाना बजेगा, तुम साथ में गाओ और करके दिखाओ!', 'The song plays: sing along and do the actions!', 'Gaana bajega, tum saath mein gaao aur karke dikhao!', 'গান বাজবে, তুমি সঙ্গে গাও আর করে দেখাও!'),
  done: L4('वाह, कितना सुंदर गाया! 🎵', 'Lovely singing! 🎵', 'Waah, kitna sundar gaaya! 🎵', 'বাহ, কী সুন্দর গাইলে! 🎵'),
};
export const STORIES = {
  meethu: { art: 'meethu', title: L4('मीठू का नया घोंसला', 'Meethu’s New Nest', 'Meethu ka Naya Ghonsla', 'মিঠুর নতুন বাসা'),
    ask: L4('मम्मी-पापा पूछें: तुमने कभी किसी की मदद की है? 💛', 'Mummy or Papa, ask: have you ever helped someone? 💛', 'Mummy-Papa poochhein: tumne kabhi kisi ki madad ki hai? 💛', 'মা-বাবা জিজ্ঞেস করুন: তুমি কখনো কাউকে সাহায্য করেছ? 💛'),
    pages: [
      ['tree', L4('एक बड़े आम के पेड़ पर मीठू तोता रहता था। मीठू को गाना बहुत पसंद था।', 'Meethu the parrot lived in a big mango tree. Meethu loved to sing.', 'Ek bade aam ke ped par Meethu tota rehta tha. Meethu ko gaana bahut pasand tha.', 'একটা বড় আমগাছে থাকত মিঠু টিয়া। মিঠু গান গাইতে খুব ভালোবাসত।')],
      ['rain', L4('एक दिन ज़ोर की बारिश आई। हवा चली, सर्र-सर्र! मीठू का घोंसला उड़ गया।', 'One day a big rain came. The wind blew, whoosh-whoosh! Meethu’s nest flew away.', 'Ek din zor ki baarish aayi. Hawa chali, sarr-sarr! Meethu ka ghonsla ud gaya.', 'একদিন খুব জোরে বৃষ্টি এল। হাওয়া বইল, সাঁই-সাঁই! মিঠুর বাসা উড়ে গেল।')],
      ['wet', L4('मीठू भीग गया। "अब मैं कहाँ रहूँगा?" मीठू उदास हो गया।', 'Meethu got all wet. "Where will I live now?" Meethu felt sad.', 'Meethu bheeg gaya. "Ab main kahaan rahunga?" Meethu udaas ho gaya.', 'মিঠু ভিজে গেল। "এখন আমি কোথায় থাকব?" মিঠুর মন খারাপ হয়ে গেল।')],
      ['squirrel', L4('गिलहरी आई। "उदास मत हो, मीठू! मैं तिनके लाती हूँ।"', 'Squirrel came. "Don’t be sad, Meethu! I’ll bring some twigs."', 'Gilehri aayi. "Udaas mat ho, Meethu! Main tinke laati hoon."', 'কাঠবিড়ালি এল। "মন খারাপ কোরো না, মিঠু! আমি খড়কুটো আনছি।"')],
      ['helpers', L4('चिड़िया आई, "मैं नरम पत्ते लाती हूँ!" हाथी आया, "मैं सूँड से सब ऊपर पहुँचाता हूँ!"', 'Little Bird came, "I’ll bring soft leaves!" Elephant came, "I’ll lift everything up with my trunk!"', 'Chidiya aayi, "Main naram patte laati hoon!" Haathi aaya, "Main soond se sab upar pahunchaata hoon!"', 'চড়ুই এল, "আমি নরম পাতা আনছি!" হাতি এল, "আমি শুঁড় দিয়ে সব ওপরে তুলে দিচ্ছি!"')],
      ['build', L4('सबने मिलकर नया घोंसला बनाया, पहले से भी सुंदर।', 'Together they built a new nest, even prettier than before.', 'Sabne milkar naya ghonsla banaya, pehle se bhi sundar.', 'সবাই মিলে নতুন বাসা বানাল, আগের চেয়েও সুন্দর।')],
      ['sing', L4('मीठू बहुत खुश हुआ। उसने सबके लिए एक प्यारा गाना गाया।', 'Meethu was so happy. He sang a lovely song for everyone.', 'Meethu bahut khush hua. Usne sabke liye ek pyaara gaana gaaya.', 'মিঠু খুব খুশি হলো। সে সবার জন্য একটা মিষ্টি গান গাইল।')],
      ['end', L4('मिलकर काम करें, तो हर मुश्किल आसान! 💛', 'When we work together, every hard thing becomes easy! 💛', 'Milkar kaam karein, to har mushkil aasaan! 💛', 'সবাই মিলে কাজ করলে সব কঠিন কাজ সহজ! 💛')],
    ] },
  beej: { art: 'beej', title: L4('{n} और जादुई बीज', '{n} and the Magic Seed', '{n} aur Jaadui Beej', '{n} আর জাদুর বীজ'),
    friend: L4('नन्हे दोस्त', 'Little Friend', 'Nanhe dost', 'ছোট্ট বন্ধু'),
    pages: [
      ['seed', L4('एक सुबह {n} को बगीचे में एक चमकता हुआ बीज मिला। ✨', 'One morning, {n} found a shiny seed in the garden. ✨', 'Ek subah {n} ko bagiche mein ek chamakta hua beej mila. ✨', 'এক সকালে {n} বাগানে একটা ঝকঝকে বীজ খুঁজে পেল। ✨')],
      ['taara', L4('तारा बोली, "{n}, यह जादुई बीज है! इसे मिट्टी में लगाओ।"', 'Taara said, "{n}, this is a magic seed! Plant it in the soil."', 'Taara boli, "{n}, yeh jaadui beej hai! Ise mitti mein lagao."', 'তারা বলল, "{n}, এটা জাদুর বীজ! মাটিতে পুঁতে দাও।"')],
      ['plant', L4('{n} ने गड्ढा खोदा, बीज लगाया और पानी डाला। "बढ़ जा, बीज, बढ़ जा!"', '{n} dug a hole, planted the seed and gave it water. "Grow, little seed, grow!"', '{n} ne gaddha khoda, beej lagaya aur paani daala. "Badh ja, beej, badh ja!"', '{n} গর্ত খুঁড়ল, বীজ পুঁতল আর জল দিল। "বড় হ, বীজ, বড় হ!"')],
      ['night', L4('रात को चाँद ने बीज को देखा और मुस्कुराया।', 'At night, the Moon looked at the seed and smiled.', 'Raat ko chaand ne beej ko dekha aur muskuraaya.', 'রাতে চাঁদ বীজটাকে দেখে হাসল।')],
      ['tree', L4('सुबह {n} ने खिड़की खोली… वाह! वहाँ एक बड़ा पेड़ था!', 'In the morning, {n} opened the window… wow! There stood a big tree!', 'Subah {n} ne khidki kholi… waah! Wahaan ek bada ped tha!', 'সকালে {n} জানলা খুলল… বাহ! সেখানে একটা বড় গাছ!')],
      ['fruits', L4('पेड़ पर लाल, पीले, नीले, हरे, रंग-बिरंगे फल लगे थे!', 'The tree was full of fruits: red, yellow, blue, green, every colour!', 'Ped par laal, peele, neele, hare, rang-birange phal lage the!', 'গাছে লাল, হলুদ, নীল, সবুজ, রংবেরঙের ফল ধরেছে!')],
      ['share', L4('{n} ने फल तोड़े और सब दोस्तों को बाँटे। सब खुश हो गए।', '{n} picked the fruits and shared them with all the friends. Everyone was happy.', '{n} ne phal tode aur sab doston ko baante. Sab khush ho gaye.', '{n} ফল পাড়ল আর সব বন্ধুকে ভাগ করে দিল। সবাই খুশি হলো।')],
      ['end', L4('पेड़ ने धीरे से कहा, "जो बाँटता है, उसका बगीचा सबसे बड़ा होता है।" 🌳', 'The tree whispered, "The one who shares has the biggest garden of all." 🌳', 'Ped ne dheere se kaha, "Jo baant-ta hai, uska bagicha sabse bada hota hai." 🌳', 'গাছ আস্তে বলল, "যে ভাগ করে, তার বাগানই সবচেয়ে বড়।" 🌳')],
    ] },
};
export const LISTEN = {
  h: L4('कौन सी कहानी सुनोगे? आँखें बंद करके सुनो 🎧', 'Which story shall we hear? Close your eyes and listen 🎧', 'Kaun si kahani sunoge? Aankhein band karke suno 🎧', 'কোন গল্প শুনবে? চোখ বন্ধ করে শোনো 🎧'),
  end: L4('कहानी खत्म! कैसी लगी? 💛', 'The end! Did you like it? 💛', 'Kahani khatam! Kaisi lagi? 💛', 'গল্প শেষ! কেমন লাগল? 💛'),
};
