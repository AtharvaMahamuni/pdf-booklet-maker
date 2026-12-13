import type { DeityMeta } from '../types/devotional';

export const DEITIES: DeityMeta[] = [
  {
    slug: 'ganesh',
    name: { hi: 'श्री गणेश', mr: 'श्री गणेश', en: 'Lord Ganesha' },
    summary:
      'Marathi classic Sukhkarta Dukhharta and Hindi classic Jai Ganesh Deva with side-by-side variant tabs and instant A4 PDF printouts.',
    recommendedDay: 'Tuesday & Chaturthi',
    guideNote:
      'Every traditional Hindu Aarti sequence begins with Lord Ganesha before lighting camphor or singing Aartis for Shiva, Devi, or Vishnu.',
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
    recommendedDay: 'Monday & Pradosh',
    guideNote:
      'After Monday Abhishek or evening Pradosh worship, families sing either the Hindi Om Jai Shiv Omkara or the Marathi Lavthavti Vikrala Shiv Aarti.',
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
    recommendedDay: 'Friday & Navratri',
    guideNote:
      'Sing Durge Durghat Bhari on Fridays and during Navratri, then stand with fresh flowers for Mantra Pushpanjali at the conclusion of Aarti.',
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
    recommendedDay: 'Tuesday & Saturday',
    guideNote:
      'Recite Goswami Tulsidas’s Sri Hanuman Chalisa first, followed by Sankat Mochan Ashtak (on MantraPDF.in) and Aarti Kije Hanuman Lala Ki.',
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
    recommendedDay: 'Friday & Diwali',
    guideNote:
      'During Diwali and Friday pujas, recite Ganesh Aarti first, offer Sri Suktam (on MantraPDF.in), sing Om Jai Lakshmi Mata, and close with Mantra Pushpanjali.',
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
    recommendedDay: 'Wednesday & Ekadashi',
    guideNote:
      'Pair Vrindavan’s beloved Aarti Kunj Bihari Ki with Satyanarayan/Vishnu Aarti Om Jai Jagdish Hare and BhajanPDF’s Achyutam Keshavam for satsang evenings.',
    qa: [
      {
        question: 'What is the traditional order for Janmashtami puja at home?',
        answer:
          'Sing Krishna bhajans (Achyutam Keshavam, Shri Krishna Govind Hare Murari), perform Aarti Kunj Bihari Ki (or Om Jai Jagdish Hare), and conclude with Mantra Pushpanjali.',
      },
    ],
  },
];
