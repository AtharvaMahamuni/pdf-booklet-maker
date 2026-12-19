import type { DeityMeta } from '../types/devotional';

export const DEITIES: DeityMeta[] = [
  {
    slug: 'ganesh',
    name: { hi: 'श्री गणेश', mr: 'श्री गणेश', en: 'Lord Ganesha' },
    summary:
      'Marathi classic Sukhkarta Dukhharta and Hindi classic Jai Ganesh Deva with side-by-side variant tabs and instant A4 PDF printouts.',
    summaryByLocale: {
      hi: 'प्रसिद्ध मराठी गणपति आरती "सुखकर्ता दुःखहर्ता" एवं हिंदी "जय गणेश देवा" स्पष्ट पाठ व प्रिंट-रेडी A4 PDF के साथ।',
      mr: 'समर्थ रामदास स्वामी रचित "सुखकर्ता दुःखहर्ता" व हिंदी "जय गणेश देवा" आरती मराठी बाळबोध A4 PDF सह.',
    },
    recommendedDay: 'Tuesday & Chaturthi',
    recommendedDayByLocale: {
      hi: 'मंगलवार एवं चतुर्थी',
      mr: 'मंगळवार आणि संकष्टी चतुर्थी',
    },
    guideNote:
      'Every traditional Hindu Aarti sequence begins with Lord Ganesha before lighting camphor or singing Aartis for Shiva, Devi, or Vishnu.',
    guideNoteByLocale: {
      hi: 'प्रत्येक पारंपरिक हिंदू आरती क्रम का प्रारंभ शिव, देवी या विष्णु आरती से पूर्व प्रथम पूज्य श्री गणेश की आरती से होता है।',
      mr: 'प्रत्येक पारंपरिक आरती क्रमाची सुरुवात शंकर, देवी किंवा विष्णू आरतीपूर्वी प्रथम पूज्य श्री गणपतीच्या आरतीने होते.',
    },
    qa: [
      {
        question: 'Ganesh Ji Ki Aarti kitni aur kaunsi hoti hai (Jai Ganesh Deva vs Sukhkarta Dukhharta)?',
        answer:
          'Families commonly sing "Jai Ganesh Jai Ganesh Deva" across North India and "Sukhkarta Dukhharta" (by Samartha Ramdas Swami) in Marathi homes. Both honor the same Lord Ganesha and can be switched side by side here.',
      },
      {
        question: 'Ganesh Ji Ki Aarti ke baad kya bolna chahiye?',
        answer:
          'Close with Mantra Pushpanjali ("Om Yajnena Yajnamayajanta") while holding flowers, offer flowers at the feet of Ganesha, and bow respectfully.',
      },
    ],
  },
  {
    slug: 'shiva',
    name: { hi: 'भगवान शिव', mr: 'भगवान शिव', en: 'Lord Shiva' },
    summary:
      'Lavthavti Vikrala (Samartha Ramdas) and Om Jai Shiv Omkara paired for Mondays, Pradosh, and Mahashivratri.',
    summaryByLocale: {
      hi: 'सोमवार, प्रदोष और महाशिवरात्रि हेतु समर्थ रामदास रचित "लवथवती विक्राळा" तथा हिंदी "ॐ जय शिव ओंकारा" आरती संग्रह।',
      mr: 'सोमवार, प्रदोष व महाशिवरात्रीसाठी समर्थ रामदास स्वामींची "लवथवती विक्राळा" आणि "ॐ जय शिव ओंकारा" आरती PDF सह.',
    },
    recommendedDay: 'Monday & Pradosh',
    recommendedDayByLocale: {
      hi: 'सोमवार एवं प्रदोष व्रत',
      mr: 'सोमवार आणि प्रदोष',
    },
    guideNote:
      'After Monday Abhishek or evening Pradosh worship, families sing either the Hindi Om Jai Shiv Omkara or the Marathi Lavthavti Vikrala Shiv Aarti.',
    guideNoteByLocale: {
      hi: 'सोमवार अभिषेक या प्रदोष संध्या पूजा के उपरांत परिवार में हिंदी "ॐ जय शिव ओंकारा" अथवा मराठी "लवथवती विक्राळा" शिव आरती गाई जाती है।',
      mr: 'सोमवारच्या अभिषेकानंतर किंवा प्रदोष पूजेनंतर घरोघरी "लवथवती विक्राळा" किंवा "ॐ जय शिव ओंकारा" ही शिव आरती म्हटली जाते.',
    },
    qa: [
      {
        question: 'Which Shiv Aarti is used in Marathi vs Hindi pujas?',
        answer:
          'Marathi households traditionally sing Lavthavti Vikrala (composed by Samartha Ramdas Swami), while Hindi pujas sing Om Jai Shiv Omkara.',
      },
    ],
  },
  {
    slug: 'devi',
    name: { hi: 'माँ दुर्गा / देवी', mr: 'श्री दुर्गा देवी', en: 'Maa Durga & Devi' },
    summary:
      'Durge Durghat Bhari and closing Mantra Pushpanjali formatted for Navratri, Tuesdays, Fridays, and home puja sequences.',
    summaryByLocale: {
      hi: 'नवरात्रि, मंगलवार व शुक्रवार पूजा हेतु जय अम्बे गौरी, दुर्गे दुर्घट भारी और समापन मंत्रपुष्पांजलि PDF संग्रह।',
      mr: 'नवरात्री, मंगळवार व शुक्रवारच्या पूजेसाठी "दुर्गे दुर्घट भारी", "जय अंबे गौरी" व मंत्रपुष्पांजली मराठी PDF स्वरूपात.',
    },
    recommendedDay: 'Friday & Navratri',
    recommendedDayByLocale: {
      hi: 'शुक्रवार एवं नवरात्रि',
      mr: 'शुक्रवार आणि नवरात्री',
    },
    guideNote:
      'Sing Durge Durghat Bhari on Fridays and during Navratri, then stand with fresh flowers for Mantra Pushpanjali at the conclusion of Aarti.',
    guideNoteByLocale: {
      hi: 'शुक्रवार व नवरात्रि में दुर्गे दुर्घट भारी तथा जय अम्बे गौरी गाकर अंत में हाथ में पुष्प लेकर मंत्रपुष्पांजलि का उच्चारण करें।',
      mr: 'शुक्रवारी आणि नवरात्रीत देवीची आरती म्हणून शेवटी हातात फुले घेऊन मंत्रपुष्पांजली म्हणावी.',
    },
    qa: [
      {
        question: 'What comes after Devi Aarti in standard puja order?',
        answer:
          'After Devi Aarti, devotees chant Mantra Pushpanjali while holding flowers and akshata, then offer them at the altar.',
      },
    ],
  },
  {
    slug: 'hanuman',
    name: { hi: 'श्री हनुमान जी', mr: 'श्री हनुमान / मारुती', en: 'Lord Hanuman' },
    summary:
      'Hanuman Chalisa (40 Chaupais) and Hanuman Ji Ki Aarti (Aarti Kije Hanuman Lala Ki) formatted for Tuesday and Saturday worship.',
    summaryByLocale: {
      hi: 'मंगलवार व शनिवार पूजा हेतु संपूर्ण ४० चौपाई श्री हनुमान चालीसा तथा आरती कीजै हनुमान लला की प्रिंट PDF सहित।',
      mr: 'मंगळवार व शनिवारच्या पूजेसाठी संपूर्ण ४० चौपाई हनुमान चालीसा आणि आरती कीजै हनुमान लला की मराठी PDF सह.',
    },
    recommendedDay: 'Tuesday & Saturday',
    recommendedDayByLocale: {
      hi: 'मंगलवार एवं शनिवार',
      mr: 'मंगळवार आणि शनिवार',
    },
    guideNote:
      'Recite Goswami Tulsidas’s Sri Hanuman Chalisa first, followed by Sankat Mochan Ashtak (on MantraPDF.in) and Aarti Kije Hanuman Lala Ki.',
    guideNoteByLocale: {
      hi: 'मंगलवार व शनिवार को गोस्वामी तुलसीदास रचित श्री हनुमान चालीसा का पाठ कर अंत में हनुमान जी की आरती करना पारंपरिक क्रम है।',
      mr: 'मंगळवार आणि शनिवारी प्रथम हनुमान चालीसा म्हणून नंतर आरती कीजै हनुमान लला की म्हणावी.',
    },
    qa: [
      {
        question: 'Which prayers come in a complete Hanuman puja PDF booklet?',
        answer:
          'Start with Ganesh Aarti or invocation, recite all 40 verses of Hanuman Chalisa, and close with Aarti Kije Hanuman Lala Ki and Mantra Pushpanjali.',
      },
    ],
  },
  {
    slug: 'lakshmi',
    name: { hi: 'माँ लक्ष्मी', mr: 'श्री महालक्ष्मी', en: 'Maa Lakshmi' },
    summary:
      'Om Jai Lakshmi Mata Aarti and Om Jai Jagdish Hare formatted for Friday Shukravar and Diwali Lakshmi-Ganesh Puja.',
    summaryByLocale: {
      hi: 'शुक्रवार व दीपावली लक्ष्मी-गणेश पूजन हेतु "ॐ जय लक्ष्मी माता" तथा "ॐ जय जगदीश हरे" आरती प्रिंट PDF सहित।',
      mr: 'शुक्रवार व दिवाळी लक्ष्मीपूजनासाठी "ॐ जय लक्ष्मी माता" आणि "ॐ जय जगदीश हरे" आरती मराठी PDF स्वरूपात.',
    },
    recommendedDay: 'Friday & Diwali',
    recommendedDayByLocale: {
      hi: 'शुक्रवार एवं दीपावली',
      mr: 'शुक्रवार आणि दिवाळी',
    },
    guideNote:
      'During Diwali and Friday pujas, recite Ganesh Aarti first, offer Sri Suktam (on MantraPDF.in), sing Om Jai Lakshmi Mata, and close with Mantra Pushpanjali.',
    guideNoteByLocale: {
      hi: 'दीपावली और शुक्रवार पूजन में पहले गणेश आरती व श्री सूक्तम पाठ करें, फिर ॐ जय लक्ष्मी माता आरती गाकर मंत्रपुष्पांजलि से समापन करें।',
      mr: 'दिवाळी व शुक्रवारच्या पूजेत प्रथम गणपती आरती व श्री सूक्त पठण करून नंतर ॐ जय लक्ष्मी माता आरती व मंत्रपुष्पांजली म्हणावी.',
    },
    qa: [
      {
        question: 'Which Aartis are essential for Diwali Lakshmi Pujan?',
        answer:
          'Diwali household puja traditionally includes Ganesh Ji Ki Aarti (Jai Ganesh Deva or Sukhkarta Dukhharta), Laxmi Ji Ki Aarti (Om Jai Lakshmi Mata), and Mantra Pushpanjali.',
      },
    ],
  },
  {
    slug: 'krishna',
    name: { hi: 'श्री कृष्ण / बांके बिहारी', mr: 'श्रीकृष्ण / विष्णू', en: 'Lord Krishna & Banke Bihari' },
    summary:
      'Aarti Kunj Bihari Ki and Om Jai Jagdish Hare formatted for Janmashtami, Ekadashi, and daily sandhya worship.',
    summaryByLocale: {
      hi: 'जन्माष्टमी, एकादशी व संध्या पूजन हेतु "आरती कुंजबिहारी की" और "ॐ जय जगदीश हरे" प्रिंट-रेडी PDF सहित।',
      mr: 'जन्माष्टमी, एकादशी आणि सायंकाळच्या पूजेसाठी "आरती कुंजबिहारी की" व "ॐ जय जगदीश हरे" मराठी PDF स्वरूपात.',
    },
    recommendedDay: 'Wednesday & Ekadashi',
    recommendedDayByLocale: {
      hi: 'बुधवार, एकादशी एवं जन्माष्टमी',
      mr: 'बुधवार, एकादशी आणि गोकुळाष्टमी',
    },
    guideNote:
      'Pair Vrindavan’s beloved Aarti Kunj Bihari Ki with Satyanarayan/Vishnu Aarti Om Jai Jagdish Hare and BhajanPDF’s Achyutam Keshavam for satsang evenings.',
    guideNoteByLocale: {
      hi: 'भजन संध्या में BhajanPDF के अच्युतम केशवम भजन के साथ वृंदावन की आरती कुंजबिहारी की और ॐ जय जगदीश हरे आरती गाएँ।',
      mr: 'भजन संध्येला अच्युतम केशवम नंतर आरती कुंजबिहारी की आणि ॐ जय जगदीश हरे आरती म्हणावी.',
    },
    qa: [
      {
        question: 'What is the traditional order for Janmashtami puja at home?',
        answer:
          'Sing Krishna bhajans (Achyutam Keshavam, Shri Krishna Govind Hare Murari), perform Aarti Kunj Bihari Ki (or Om Jai Jagdish Hare), and conclude with Mantra Pushpanjali.',
      },
    ],
  },
];
