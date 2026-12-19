import type { DevotionalDocument } from '../../types/devotional';

export const hanumanChalisa: DevotionalDocument = {
  id: 'chalisa-hanuman',
  domain: 'aartipdf',
  slug: 'hanuman-chalisa-pdf',
  aliases: [
    'hanuman chalisa',
    'hanuman chalisa pdf',
    'shri hanuman chalisa',
  ],
  category: 'chalisa',
  originLanguage: 'hi',
  deitySlugs: ['hanuman'],
  festivalSlugs: ['hanuman-jayanti'],
  dayOfWeek: ['tuesday', 'saturday'],
  supportsAvartanCounter: true,
  defaultAvartanTargets: [1, 7, 11, 108],
  composer: 'Goswami Tulsidas',
  recitationMinutes: 4,
  titles: {
    hi: 'श्री हनुमान चालीसा (संपूर्ण ४० चौपाई व दोहे)',
    mr: 'श्री हनुमान चालीसा (संपूर्ण मराठी व हिंदी पाठ)',
    hinglish: 'Hanuman Chalisa (Complete 40 Chaupais + Dohas)',
    en: 'Sri Hanuman Chalisa PDF: Complete 40 Chaupais & Meaning',
  },
  seoTitles: {
    en: 'Hanuman Chalisa PDF: Full 40 Chaupais, Meaning & 7x Counter | AartiPDF',
    hi: 'हनुमान चालीसा PDF: संपूर्ण ४० चौपाई, दोहे व हिंदी अर्थ | AartiPDF',
    mr: 'श्री हनुमान चालीसा मराठी PDF: संपूर्ण पाठ व ७/११ आवर्तन | AartiPDF',
    hinglish: 'Hanuman Chalisa Lyrics in Hindi, Hinglish & Free PDF | AartiPDF',
  },
  seoDescriptions: {
    en: 'Read and download complete Sri Hanuman Chalisa PDF by Goswami Tulsidas in Hindi, Hinglish, Marathi, and English with 7x/11x recitation counter.',
    hi: 'गोस्वामी तुलसीदास रचित संपूर्ण श्री हनुमान चालीसा (दोहा व ४० चौपाई) हिंदी, मराठी, हिंग्लिश व प्रिंट-रेडी A4 PDF डाउनलोड करें।',
    mr: 'गोस्वामी तुलसीदास रचित संपूर्ण श्री हनुमान चालीसा ४० चौपाई, मराठी व हिंदी अर्थ आणि प्रिंट-रेडी A4 PDF मोफत डाउनलोड करा.',
    hinglish: 'Hanuman Chalisa full 40 chaupai aur dohe Hinglish, Hindi, English meaning ke saath padhein aur free A4 PDF download karein.',
  },
  segments: [
    {
      id: 'hc-doha-open',
      label: 'Opening Doha',
      sectionType: 'shanti_mantra',
      hi: 'श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि ।\nबरनऊँ रघुबर बिमल जसु, जो दायकु फल चारि ॥\nबुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार ।\nबल बुद्धि विद्या देहु मोहिं, हरहु कलेस विकार ॥',
      mr: 'श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि ।\nबरनऊँ रघुबर बिमल जसु, जो दायकु फल चारि ॥\nबुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार ।\nबल बुद्धि विद्या देहु मोहिं, हरहु कलेस विकार ॥',
      hinglish:
        'Shri guru charan saroj raj, nij manu mukuru sudhari,\nBarnau Raghubar bimal jasu, jo dayaku phal chari.\nBuddhihin tanu janike, sumirau Pavan-Kumar,\nBal buddhi vidya dehu mohin, harahu kales vikar.',
      en: 'Cleansing the mirror of my mind with the dust of my Guru’s lotus feet, I sing the pure glory of Lord Rama that grants life’s four blessings. Recognizing my limited intellect, I remember the son of the Wind: grant me strength, wisdom, and clarity, and remove sorrow and inner turmoil.',
    },
    {
      id: 'hc-1-10',
      label: 'Chaupais 1–10',
      hi: 'जय हनुमान ज्ञान गुन सागर । जय कपीस तिहुँ लोक उजागर ॥ १ ॥\nराम दूत अतुलित बल धामा । अंजनि-पुत्र पवनसुत नामा ॥ २ ॥\nमहाबीर बिक्रम बजरंगी । कुमति निवार सुमति के संगी ॥ ३ ॥\nकंचन बरन बिराज सुबेसा । कानन कुंडल कुंचित केसा ॥ ४ ॥\nहाथ बज्र औ ध्वजा बिराजै । काँधे मूँज जनेऊ साजै ॥ ५ ॥\nशंकर सुवन केसरीनंदन । तेज प्रताप महा जग बंदन ॥ ६ ॥\nविद्यावान गुनी अति चातुर । राम काज करिबे को आतुर ॥ ७ ॥\nप्रभु चरित्र सुनिबे को रसिया । राम लखन सीता मन बसिया ॥ ८ ॥\nसूक्ष्म रूप धरि सियहिं दिखावा । बिकट रूप धरि लंक जरावा ॥ ९ ॥\nभीम रूप धरि असुर संहारे । रामचन्द्र के काज संवारे ॥ १० ॥',
      mr: 'जय हनुमान ज्ञान गुन सागर । जय कपीस तिहुँ लोक उजागर ॥ १ ॥\nराम दूत अतुलित बल धामा । अंजनि-पुत्र पवनसुत नामा ॥ २ ॥\nमहाबीर बिक्रम बजरंगी । कुमति निवार सुमति के संगी ॥ ३ ॥\nकंचन बरन बिराज सुबेसा । कानन कुंडल कुंचित केसा ॥ ४ ॥\nहाथ बज्र औ ध्वजा बिराजै । काँधे मूँज जनेऊ साजै ॥ ५ ॥\nशंकर सुवन केसरीनंदन । तेज प्रताप महा जग बंदन ॥ ६ ॥\nविद्यावान गुनी अति चातुर । राम काज करिबे को आतुर ॥ ७ ॥\nप्रभु चरित्र सुनिबे को रसिया । राम लखन सीता मन बसिया ॥ ८ ॥\nसूक्ष्म रूप धरि सियहिं दिखावा । बिकट रूप धरि लंक जरावा ॥ ९ ॥\nभीम रूप धरि असुर संहारे । रामचन्द्र के काज संवारे ॥ १० ॥',
      hinglish:
        'Jai Hanuman gyan gun sagar, jai Kapis tihun lok ujagar. (1)\nRam doot atulit bal dhama, Anjani-putra Pavan-sut nama. (2)\nMahabir bikram bajrangi, kumati nivar sumati ke sangi. (3)\nKanchan baran biraj subesa, kanan kundal kunchit kesa. (4)\nHath bajra au dhvaja birajai, kandhe munj janeu sajai. (5)\nShankar suvan Kesarinandan, tej pratap maha jag bandan. (6)\nVidyavan guni ati chatur, Ram kaj karibe ko atur. (7)\nPrabhu charitra sunibe ko rasiya, Ram Lakhan Sita man basiya. (8)\nSukshma roop dhari Siyahi dikhava, bikat roop dhari Lank jarava. (9)\nBhim roop dhari asur sanhare, Ramchandra ke kaj sanvare. (10)',
      en: 'Victory to Hanuman, ocean of wisdom and virtue, illumined across all three worlds; Rama’s messenger, matchless abode of strength, son of Anjani and Vayu. Remover of confused thinking and friend of clarity, golden-hued with sacred thread and thunderbolt, ever eager in Rama’s service with Rama, Lakshmana, and Sita enshrined in Your heart.',
    },
    {
      id: 'hc-11-20',
      label: 'Chaupais 11–20',
      hi: 'लाय सजीवन लखन जियाये । श्री रघुबीर हरषि उर लाये ॥ ११ ॥\nरघुपति कीन्ही बहुत बड़ाई । तुम मम प्रिय भरतहि सम भाई ॥ १२ ॥\nसहस बदन तुम्हरो जस गावैं । अस कहि श्रीपति कंठ लगावैं ॥ १३ ॥\nसनकादिक ब्रह्मादि मुनीसा । नारद सारद सहित अहीसा ॥ १४ ॥\nजम कुबेर दिगपाल जहाँ ते । कबि कोबिद कहि सके कहाँ ते ॥ १५ ॥\nतुम उपकार सुग्रीवहिं कीन्हा । राम मिलाय राज पद दीन्हा ॥ १६ ॥\nतुम्हरो मंत्र बिभीषन माना । लंकेश्वर भए सब जग जाना ॥ १७ ॥\nजुग सहस्र जोजन पर भानू । लील्यो ताहि मधुर फल जानू ॥ १८ ॥\nप्रभु मुद्रिका मेलि मुख माहीं । जलधि लाँघि गये अचरज नाहीं ॥ १९ ॥\nदुर्गम काज जगत के जेते । सुगम अनुग्रह तुम्हरे तेते ॥ २० ॥',
      mr: 'लाय सजीवन लखन जियाये । श्री रघुबीर हरषि उर लाये ॥ ११ ॥\nरघुपति कीन्ही बहुत बड़ाई । तुम मम प्रिय भरतहि सम भाई ॥ १२ ॥\nसहस बदन तुम्हरो जस गावैं । अस कहि श्रीपति कंठ लगावैं ॥ १३ ॥\nसनकादिक ब्रह्मादि मुनीसा । नारद सारद सहित अहीसा ॥ १४ ॥\nजम कुबेर दिगपाल जहाँ ते । कबि कोबिद कहि सके कहाँ ते ॥ १५ ॥\nतुम उपकार सुग्रीवहिं कीन्हा । राम मिलाय राज पद दीन्हा ॥ १६ ॥\nतुम्हरो मंत्र बिभीषन माना । लंकेश्वर भए सब जग जाना ॥ १७ ॥\nजुग सहस्र जोजन पर भानू । लील्यो ताहि मधुर फल जानू ॥ १८ ॥\nप्रभु मुद्रिका मेलि मुख माहीं । जलधि लाँघि गये अचरज नाहीं ॥ १९ ॥\nदुर्गम काज जगत के जेते । सुगम अनुग्रह तुम्हरे तेते ॥ २० ॥',
      hinglish:
        'Laye sajivan Lakhan jiyaye, Shri Raghubir harashi ur laye. (11)\nRaghupati kinhi bahut badai, tum mam priya Bharatahi sam bhai. (12)\nSahas badan tumharo jas gavain, as kahi Shripati kanth lagavain. (13)\nSanakadik Brahmadi munisa, Narad Sarad sahit ahisa. (14)\nJam Kuber digpal jahan te, kabi kobid kahi sake kahan te. (15)\nTum upkar Sugrivahi kinha, Ram milay raj pad dinha. (16)\nTumharo mantra Bibhishan mana, Lankeshvar bhaye sab jag jana. (17)\nJug sahasra jojan par Bhanu, lilyo tahi madhur phal janu. (18)\nPrabhu mudrika meli mukh mahin, jaladhi langhi gaye acharaj nahin. (19)\nDurgam kaj jagat ke jete, sugam anugraha tumhare tete. (20)',
      en: 'You brought Sanjivani to revive Lakshmana and were embraced as dear as Bharata by Lord Rama; sages Sanaka, Brahma, Narada, and Sarasvati cannot fully exhaust Your praise. You united Sugriva with Rama, guided Vibhishana, leaped across the ocean with Rama’s ring, and make every daunting task achievable by Your grace.',
    },
    {
      id: 'hc-21-30',
      label: 'Chaupais 21–30',
      hi: 'राम दुआरे तुम रखवारे । होत न आज्ञा बिनु पैसारे ॥ २१ ॥\nसब सुख लहै तुम्हारी सरना । तुम रच्छक काहू को डरना ॥ २२ ॥\nआपन तेज सम्हारो आपै । तीनों लोक हाँक ते काँपै ॥ २३ ॥\nभूत पिसाच निकट नहिं आवै । महाबीर जब नाम सुनावै ॥ २४ ॥\nनासै रोग हरै सब पीरा । जपत निरंतर हनुमत बीरा ॥ २५ ॥\nसंकट तें हनुमान छुड़ावै । मन क्रम बचन ध्यान जो लावै ॥ २६ ॥\nसब पर राम तपस्वी राजा । तिन के काज सकल तुम साजा ॥ २७ ॥\nऔर मनोरथ जो कोई लावै । सोइ अमित जीवन फल पावै ॥ २८ ॥\nचारों जुग परताप तुम्हारा । है परसिद्ध जगत उजियारा ॥ २९ ॥\nसाधु संत के तुम रखवारे । असुर निकंदन राम दुलारे ॥ ३० ॥',
      mr: 'राम दुआरे तुम रखवारे । होत न आज्ञा बिनु पैसारे ॥ २१ ॥\nसब सुख लहै तुम्हारी सरना । तुम रच्छक काहू को डरना ॥ २२ ॥\nआपन तेज सम्हारो आपै । तीनों लोक हाँक ते काँपै ॥ २३ ॥\nभूत पिसाच निकट नहिं आवै । महाबीर जब नाम सुनावै ॥ २४ ॥\nनासै रोग हरै सब पीरा । जपत निरंतर हनुमत बीरा ॥ २५ ॥\nसंकट तें हनुमान छुड़ावै । मन क्रम बचन ध्यान जो लावै ॥ २६ ॥\nसब पर राम तपस्वी राजा । तिन के काज सकल तुम साजा ॥ २७ ॥\nऔर मनोरथ जो कोई लावै । सोइ अमित जीवन फल पावै ॥ २८ ॥\nचारों जुग परताप तुम्हारा । है परसिद्ध जगत उजियारा ॥ २९ ॥\nसाधु संत के तुम रखवारे । असुर निकंदन राम दुलारे ॥ ३० ॥',
      hinglish:
        'Ram duare tum rakhvare, hot na agya binu paisare. (21)\nSab sukh lahai tumhari sarna, tum rachhak kahu ko darna. (22)\nApan tej samharo apai, tino lok hank te kanpai. (23)\nBhoot pisach nikat nahin avai, Mahabir jab nam sunavai. (24)\nNasai rog harai sab pira, japat nirantar Hanumat bira. (25)\nSankat ten Hanuman chhudavai, man kram bachan dhyan jo lavai. (26)\nSab par Ram tapasvi raja, tin ke kaj sakal tum saja. (27)\nAur manorath jo koi lavai, soi amit jivan phal pavai. (28)\nCharon jug partap tumhara, hai parsiddh jagat ujiyara. (29)\nSadhu sant ke tum rakhvare, asur nikandan Ram dulare. (30)',
      en: 'Guardian at Rama’s doorway, whoever rests in Your shelter feels no fear; remembering mighty Hanuman dispels anxiety, affliction, and distress when held in thought, word, and deed. Resplendent across all four cosmic ages, You safeguard sincere seekers and fulfill worthy aspirations.',
    },
    {
      id: 'hc-31-40',
      label: 'Chaupais 31–40 & Closing Doha',
      sectionType: 'phalashruti',
      hi: 'अष्ट सिद्धि नौ निधि के दाता । अस बर दीन जानकी माता ॥ ३१ ॥\nराम रसायन तुम्हरे पासा । सदा रहो रघुपति के दासा ॥ ३२ ॥\nतुम्हरे भजन राम को पावै । जनम जनम के दुख बिसरावै ॥ ३३ ॥\nअंत काल रघुबर पुर जाई । जहाँ जन्म हरि-भक्त कहाई ॥ ३४ ॥\nऔर देवता चित्त न धरई । हनुमत सेइ सर्ब सुख करई ॥ ३५ ॥\nसंकट कटै मिटै सब पीरा । जो सुमिरै हनुमत बलबीरा ॥ ३६ ॥\nजै जै जै हनुमान गोसाईं । कृपा करहु गुरुदेव की नाईं ॥ ३७ ॥\nजो सत बार पाठ कर कोई । छूटहि बंदि महा सुख होई ॥ ३८ ॥\nजो यह पढ़ै हनुमान चालीसा । होय सिद्धि साखी गौरीसा ॥ ३९ ॥\nतुलसीदास सदा हरि चेरा । कीजै नाथ हृदय मँह डेरा ॥ ४० ॥\n\nदोहा:\nपवनतनय संकट हरन, मंगल मूरति रूप ।\nराम लखन सीता सहित, हृदय बसहु सुर भूप ॥',
      mr: 'अष्ट सिद्धि नौ निधि के दाता । अस बर दीन जानकी माता ॥ ३१ ॥\nराम रसायन तुम्हरे पासा । सदा रहो रघुपति के दासा ॥ ३२ ॥\nतुम्हरे भजन राम को पावै । जनम जनम के दुख बिसरावै ॥ ३३ ॥\nअंत काल रघुबर पुर जाई । जहाँ जन्म हरि-भक्त कहाई ॥ ३४ ॥\nऔर देवता चित्त न धरई । हनुमत सेइ सर्ब सुख करई ॥ ३५ ॥\nसंकट कटै मिटै सब पीरा । जो सुमिरै हनुमत बलबीरा ॥ ३६ ॥\nजै जै जै हनुमान गोसाईं । कृपा करहु गुरुदेव की नाईं ॥ ३७ ॥\nजो सत बार पाठ कर कोई । छूटहि बंदि महा सुख होई ॥ ३८ ॥\nजो यह पढ़ै हनुमान चालीसा । होय सिद्धि साखी गौरीसा ॥ ३९ ॥\nतुलसीदास सदा हरि चेरा । कीजै नाथ हृदय मँह डेरा ॥ ४० ॥\n\nदोहा:\nपवनतनय संकट हरन, मंगल मूरति रूप ।\nराम लखन सीता सहित, हृदय बसहु सुर भूप ॥',
      hinglish:
        'Asht siddhi nau nidhi ke data, as bar din Janaki mata. (31)\nRam rasayan tumhare pasa, sada raho Raghupati ke dasa. (32)\nTumhare bhajan Ram ko pavai, janam janam ke dukh bisravai. (33)\nAnt kal Raghubar pur jai, jahan janam Hari-bhakt kahai. (34)\nAur devata chitt na dharai, Hanumat sei sarb sukh karai. (35)\nSankat katai mitai sab pira, jo sumirai Hanumat balbira. (36)\nJai jai jai Hanuman gosain, kripa karahu gurudev ki nain. (37)\nJo sat bar path kar koi, chhutahi bandi maha sukh hoi. (38)\nJo yah padhai Hanuman Chalisa, hoy siddhi sakhi Gaurisa. (39)\nTulsidas sada Hari chera, kijai nath hriday manh dera. (40)\n\nDoha:\nPavan-tanay sankat haran, mangal murati roop,\nRam Lakhan Sita sahit, hriday basahu sur bhoop.',
      en: 'Blessed by Mother Janaki to grant the eight attainments and nine treasures, possessing the elixir of Rama’s name; singing Your praise brings peace and dissolves long-standing sorrow. Victory to Lord Hanuman, shower grace as a true teacher; reciting this Chalisa steadily brings inner freedom, witnessed by Lord Shiva Himself. O son of Vayu, remover of obstacles and auspicious form, dwell within our hearts together with Rama, Lakshmana, and Sita.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Daily morning or evening, and especially 1, 7, 11, or 108 times on Tuesdays, Saturdays, and Hanuman Jayanti.',
    whenToReciteByLocale: {
      hi: 'नित्य प्रातः या सायं, तथा विशेष रूप से मंगलवार, शनिवार और हनुमान जयंती पर १, ७, ११ या १०८ बार पाठ किया जाता है।',
      mr: 'दररोज सकाळी किंवा संध्याकाळी, आणि मंगळवार, शनिवार व हनुमान जयंतीस १, ७, ११ किंवा १०८ वेळा पठण केले जाते.',
    },
    traditionalSequenceNextSlug: 'hanuman-ji-ki-aarti-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'hanuman-ji-ki-aarti-pdf',
        label: 'Close with Hanuman Ji Ki Aarti',
        labelByLocale: {
          hi: 'हनुमान जी की आरती से समापन करें',
          mr: 'हनुमान आरती (आरती कीजै हनुमान लला की) जोडा',
        },
        url: 'https://aartipdf.in/hanuman-ji-ki-aarti-pdf',
      },
      {
        domain: 'mantrapdf',
        slug: 'sankat-mochan-hanuman-ashtak-pdf',
        label: 'Pair with Sankat Mochan Hanuman Ashtak on MantraPDF',
        labelByLocale: {
          hi: 'संकटमोचन हनुमानाष्टक (MantraPDF) जोड़ें',
          mr: 'संकटमोचन हनुमानाष्टक (MantraPDF) जोडा',
        },
        url: 'https://mantrapdf.in/sankat-mochan-hanuman-ashtak-pdf',
      },
    ],
    scienceAndMindfulnessNote: 'Rhythmic 40-couplet Awadhi recitation builds breath control, memory focus, and emotional steadiness.',
    scienceAndMindfulnessNoteByLocale: {
      hi: '४० अवधी चौपाइयों का लयबद्ध पाठ श्वास नियंत्रण, स्मरण-शक्ति और मानसिक स्थिरता बढ़ाता है।',
      mr: '४० चौपायांच्या लयबद्ध पठणामुळे श्वासाचा वेग नियमित राहतो आणि स्मरणशक्ती व धैर्य वाढते.',
    },
    sourceNote: 'Goswami Tulsidas (16th-century Awadhi devotional classic).',
    sourceNoteByLocale: {
      hi: 'गोस्वामी तुलसीदास रचित (अवधी भक्ति काव्य)।',
      mr: 'गोस्वामी तुलसीदास रचित (१६वे शतक, अवधी काव्य).',
    },
  },
  qa: [
    {
      question: 'How many Chaupais and Dohas are in the complete Hanuman Chalisa?',
      answer:
        'Sri Hanuman Chalisa contains 40 Chaupais (verses), preceded by two opening Dohas and concluded with one closing Doha.',
    },
    {
      question: 'Why do devotees recite Hanuman Chalisa 7 or 108 times?',
      answer:
        'Verse 38 mentions "Jo sat bar path kar koi" (reciting with steady devotion, traditionally practiced 7 times on Tuesdays or 108 times over a sankalpa), followed by Hanuman Ji Ki Aarti.',
    },
  ],
  qaByLocale: {
    hi: [
      {
        question: 'हनुमान चालीसा में कुल कितनी चौपाई और दोहे हैं?',
        answer:
          'श्री हनुमान चालीसा में आरंभ के २ दोहे, बीच में ४० चौपाइयाँ और अंत में १ अंतिम दोहा शामिल है।',
      },
      {
        question: 'हनुमान चालीसा का पाठ किस समय और कितनी बार करना चाहिए?',
        answer:
          'आप नित्य प्रातः या संध्या को १ बार, तथा मंगलवार-शनिवार या विशेष संकल्प में ७, ११ अथवा १०८ बार पाठ कर सकते हैं।',
      },
    ],
    mr: [
      {
        question: 'हनुमान चालीसा पठणानंतर कोणती आरती म्हणावी?',
        answer:
          'हनुमान चालीसा पठण पूर्ण झाल्यावर "आरती कीजै हनुमान लला की" ही हनुमान आरती म्हणून पूजा संपन्न करावी.',
      },
    ],
    hinglish: [
      {
        question: 'Kya is PDF mein poori 40 Chaupai aur 3 Dohe hain?',
        answer:
          'Haan, is page aur A4 PDF mein Goswami Tulsidas rachit poori 40 chaupai aur aarambh tatha antim dohe Hindi, Marathi, Hinglish aur English arth sahit diye gaye hain.',
      },
    ],
  },
};
