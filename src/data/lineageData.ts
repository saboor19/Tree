import type { FigureNode, LevelMeta, LineageEdge } from '../types/lineage';

export const LEVEL_META: LevelMeta[] = [
  {
    level: 0,
    name: 'Origin',
    arabic: 'البداية',
    description: 'The creation of humanity and the first vicegerent on earth.',
  },
  {
    level: 1,
    name: 'Early Line',
    arabic: 'الأوائل',
    description: 'The earliest prophetic and righteous generations after Adam (AS).',
  },
  {
    level: 2,
    name: 'The Ark',
    arabic: 'الطوفان',
    description: 'Prophet Nuh (AS), through whose line humanity continued.',
  },
  {
    level: 3,
    name: 'Post-Flood',
    arabic: 'الأمم الأولى',
    description: 'Prophets sent to early Arabian nations and the Abrahamic trunk.',
  },
  {
    level: 4,
    name: 'Abrahamic Roots',
    arabic: 'ذرية إبراهيم',
    description: 'Ibrahim’s (AS) sons and nephew forming the great prophetic branches.',
  },
  {
    level: 5,
    name: 'Twin Branches',
    arabic: 'الفرعان',
    description: 'The line of Isma‘il (AS) toward Arabia and Ishaq (AS) toward Bani Isra’il.',
  },
  {
    level: 6,
    name: 'Tribes & Clans',
    arabic: 'الأسباط وقريش',
    description: 'The tribes of Bani Isra’il and the noble Banu Hashim of Makkah.',
  },
  {
    level: 7,
    name: 'Prophetic Era',
    arabic: 'الأنبياء',
    description: 'Great messengers of Bani Isra’il, the house of Imran, and forefathers of the Prophet ﷺ.',
  },
  {
    level: 8,
    name: 'The Seal',
    arabic: 'خاتم النبيين',
    description: 'Prophet Muhammad ﷺ, uniting and completing the prophetic message.',
  },
  {
    level: 9,
    name: 'Companions & Kin',
    arabic: 'الصحابة وآل البيت',
    description: 'Ahl al-Bayt and the Rightly Guided Caliphs who carried the legacy.',
  },
  {
    level: 10,
    name: 'Next Generation',
    arabic: 'الذرية المباركة',
    description: 'Al-Hasan and Al-Husayn (RA), grandsons of the Prophet ﷺ.',
  },
];

export const FIGURES: FigureNode[] = [
  // LEVEL 0
  {
    id: 'adam',
    name: 'Adam',
    arabicName: 'آدم',
    honorific: 'AS',
    title: 'First Human & Prophet',
    level: 0,
    category: 'messenger',
    rank: 'nabi',
    rankNote: 'Identified in authentic hadith as the first prophet (nabi mukallam); Nuh (AS) is the first messenger (rasul) sent after polytheism emerged.',
    era: 'Origin of Humanity',
    region: 'Makkah & Earth',
    monogram: 'آ',
    summary:
      'Created directly by Allah from clay and honored as the first human being, the first prophet, and the father of all mankind (Abul-Bashar).',
    genealogyNote:
      'All human lineage originates with Adam and Hawwa (AS). The Qur’an explicitly affirms humanity’s single shared origin (An-Nisa 4:1).',
    keyPoints: [
      'Taught the names of all things by Allah (Al-Baqarah 2:31).',
      'Repented sincerely after slipping in Paradise and was accepted by Allah.',
      'Established tawhid (monotheism) for his children from the very beginning.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Al-Baqarah 2:30–37',
          arabic: 'إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً',
          summary:
            'Allah announces to the angels the appointment of Adam as a vicegerent on earth, teaches him the names, commands the angels to prostrate in honor, and accepts Adam’s repentance.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'An-Nisa 4:1',
          summary:
            'Reminds all people that their Lord created them from a single soul (Adam) and from it created its mate, spreading forth multitudes of men and women.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih Muslim',
          reference: 'Book of Faith / Prophetic Narrations',
          summary:
            'Authentic narrations identify Adam (AS) as a prophet spoken to by Allah (nabiyyun mukallam) and describe his creation on Friday.',
          authenticity: 'Sahih',
        },
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets',
          summary:
            'Describes the immense stature of Adam (AS) when first created and the greeting of peace (salam) taught to him and his progeny.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Vol. 1',
          summary:
            'Classical historians recount the earliest human generations descending from Adam (AS), emphasizing that exact time spans between Adam and later prophets are not decisively fixed in revelation.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: null,
  },

  // LEVEL 1
  {
    id: 'shith',
    name: 'Shith (Seth)',
    arabicName: 'شيث',
    honorific: 'AS',
    title: 'Son of Adam & Carrier of Trust',
    level: 1,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Regarded in prophetic tradition and classical history as a prophet (nabi) who carried forward Adam’s (AS) guidance.',
    era: 'Early Humanity',
    region: 'Early Settlements',
    monogram: 'ش',
    summary:
      'Born after the tragedy of Habil and Qabil, Shith (AS) is regarded in prophetic tradition and classical history as the righteous son who carried forward Adam’s (AS) lineage and guidance.',
    genealogyNote:
      'Not named in the Qur’an; identified in authenticated narrations and unanimous classical Islamic histories as a prophet and direct son of Adam (AS).',
    keyPoints: [
      'Known by a name meaning “Gift of Allah.”',
      'Received scriptures (suhuf) according to hadith reports cited by classical scholars.',
      'The surviving human lineage through Nuh (AS) is traced historically through him.',
    ],
    evidence: {
      quran: [],
      hadith: [
        {
          source: 'Musnad Ahmad / Ibn Hibban (cited by Ibn Kathir)',
          reference: 'Narrations on Suhuf',
          summary:
            'Reports state that Allah revealed scrolls (suhuf) to Shith (AS), confirming his status as a prophet following Adam (AS). Scholars note variations in grading among chains for the exact count of scrolls.',
          authenticity: 'Reported in Hadith Literature',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Qisas al-Anbiya',
          reference: 'Story of Shith',
          summary:
            'Records that Adam (AS) entrusted his legacy to Shith (AS), and that mankind’s continuous genealogical line to Nuh (AS) descends through Shith.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'adam',
  },
  {
    id: 'idris',
    name: 'Idris',
    arabicName: 'إدريس',
    honorific: 'AS',
    title: 'The Truthful Prophet',
    level: 1,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Explicitly called a truthful prophet (siddiqan nabiyya) in Surah Maryam 19:56.',
    era: 'Early Generations (Pre-Flood)',
    region: 'Ancient Near East',
    monogram: 'إ',
    summary:
      'Praised in the Qur’an as a truthful prophet raised to a lofty station. He called his people to devotion, knowledge, and steadfast obedience to Allah.',
    genealogyNote:
      'The Qur’an does not fix the exact number of generations separating Adam, Idris, and Nuh (AS). Classical historians commonly place Idris in the generations between Shith and Nuh.',
    keyPoints: [
      'Explicitly praised as “siddiqan nabiyya” (a man of truth, a prophet) in Maryam 19:56.',
      'Encountered by the Prophet Muhammad ﷺ in the fourth heaven during the Mi‘raj.',
      'Associated historically with early writing and learning.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Maryam 19:56–57',
          arabic: 'وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا',
          summary:
            'Commends Idris as deeply truthful and a prophet whom Allah raised to a high station.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Anbiya 21:85',
          summary:
            'Lists Idris alongside Isma‘il and Dhul-Kifl among those distinguished by patience and righteousness.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari & Sahih Muslim',
          reference: 'Hadith of Al-Isra wal-Mi‘raj',
          summary:
            'During the Night Journey, the Prophet ﷺ met Idris (AS) in the fourth heaven, who welcomed him as a righteous brother and prophet.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Vol. 1',
          summary:
            'Mentions classical genealogical reports placing Idris (AS) as an ancestor of Nuh (AS) via the line of Shith, while noting exact generation counts come from historical chronicles.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'adam',
  },

  // LEVEL 2
  {
    id: 'nuh',
    name: 'Nuh (Noah)',
    arabicName: 'نوح',
    honorific: 'AS',
    title: 'First Messenger to Humanity & Builder of the Ark',
    level: 2,
    category: 'messenger',
    rank: 'rasul-ulu-al-azm',
    rankNote: 'First messenger (rasul) sent to humanity after idolatry arose, and one of the five Ulu al-‘Azm (Messengers of Firm Resolve).',
    era: 'Pre-Flood & Deluge',
    region: 'Mesopotamia / Mount Judi',
    monogram: 'ن',
    summary:
      'One of the five Ulu al-‘Azm (Messengers of Firm Resolve). He preached tawhid for 950 years with extraordinary patience before Allah saved him and the believers aboard the Ark.',
    genealogyNote:
      'The Qur’an states that Allah made the offspring of Nuh (AS) the survivors who populated the earth after the Flood (As-Saffat 37:77). Multiple generations separate him from Adam (AS).',
    keyPoints: [
      'Recognized in authentic hadith as the first messenger sent after polytheism arose.',
      'Preached 950 years (Al-‘Ankabut 29:14).',
      'Known in classical tradition as the “Second Father of Humanity.”',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Nuh 71:1–28',
          arabic: 'إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ',
          summary:
            'An entire Surah dedicated to Nuh’s tireless call to his people day and night, privately and publicly.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'As-Saffat 37:77',
          summary:
            'Affirms that Allah made Nuh’s descendants the ones who remained and continued humanity.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Hud 11:25–48',
          summary:
            'Details the building of the Ark, the Flood, and its resting upon Mount Judi.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Hadith of the Intercession (Shafa‘ah)',
          summary:
            'People will come to Nuh (AS) on the Day of Judgment addressing him as “the first messenger Allah sent to the people of the earth.”',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'At-Tabari — Tarikh al-Rusul wal-Muluk',
          reference: 'Vol. 1',
          summary:
            'Records that humanity after the Flood descended through Nuh’s three surviving sons: Sam, Ham, and Yafith.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'shith',
  },

  // LEVEL 3
  {
    id: 'hud',
    name: 'Hud',
    arabicName: 'هود',
    honorific: 'AS',
    title: 'Prophet to the People of ‘Ad',
    level: 3,
    category: 'messenger',
    rank: 'rasul',
    rankNote: 'Sent as a messenger (rasul) specifically to the people of ‘Ad (Hud 11:50).',
    era: 'Early Post-Flood Arabia',
    region: 'Al-Ahqaf (Southern Arabia)',
    monogram: 'ه',
    summary:
      'Sent to the powerful, towering civilization of ‘Ad in southern Arabia, calling them away from arrogance and idolatry toward gratitude and worship of Allah alone.',
    genealogyNote:
      'The Qur’an calls him “their brother Hud” (a kinsman of ‘Ad). Classical genealogists trace ‘Ad and Hud through the line of Sam, son of Nuh (AS).',
    keyPoints: [
      'A Surah (Surah Hud, 11) is named in his honor.',
      'Challenged the hubris of ‘Ad who boasted, “Who is stronger than us in might?”',
      'Saved by Allah alongside the believers when a fierce wind destroyed the defiant.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Hud 11:50–60',
          arabic: 'وَإِلَىٰ عَادٍ أَخَاهُمْ هُودًا',
          summary:
            'Relates Hud’s message of pure monotheism and his warning against stubborn pride.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Ahqaf 46:21–25',
          summary:
            'Describes the region of the wind-curved sandhills where Hud warned his people.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sunan at-Tirmidhi / Ibn Kathir',
          reference: 'Narrations on the Surah of Hud',
          summary:
            'Classic prophetic remarks cite the weighty warnings contained in Surah Hud and its sister Surahs.',
          authenticity: 'Hasan / Cited in Tafsir',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Story of Hud',
          summary:
            'Traces Hud (AS) among the early Arab prophets descending from Sam ibn Nuh.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'nuh',
  },
  {
    id: 'salih',
    name: 'Salih',
    arabicName: 'صالح',
    honorific: 'AS',
    title: 'Prophet to the People of Thamud',
    level: 3,
    category: 'messenger',
    rank: 'rasul',
    rankNote: 'Sent as a messenger (rasul) specifically to the people of Thamud (Ash-Shu‘ara 26:143).',
    era: 'Post-Flood Arabia',
    region: 'Al-Hijr (Northern Arabia)',
    monogram: 'ص',
    summary:
      'Sent to Thamud, successors to ‘Ad who carved grand dwellings into stone mountains. He presented the miraculous she-camel as a clear sign from Allah.',
    genealogyNote:
      'Historically placed in the Sam ibn Nuh lineage among the ancient Arab prophets (al-‘Arab al-ba’idah), after the era of ‘Ad.',
    keyPoints: [
      'Warned Thamud not to harm the miraculous she-camel (Naqatullah).',
      'Saved by Allah with his faithful followers before the devastating blast (sayhah).',
      'The Prophet ﷺ passed by Al-Hijr on the Tabuk expedition and reminded companions to reflect with humility.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Ash-Shu‘ara 26:141–159',
          arabic: 'إِذْ قَالَ لَهُمْ أَخُوهُمْ صَالِحٌ أَلَا تَتَّقُونَ',
          summary:
            'Captures Salih’s tender yet firm call to gratitude and warning against corruption.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Hijr 15:80–84',
          summary:
            'Recounts the dwellers of the rocky tract who carved secure homes yet rejected the truth.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets (Al-Hijr)',
          summary:
            'Records the Prophet ﷺ instructing his companions passing the ruins of Thamud not to enter carelessly lest a similar calamity strike them.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Qisas al-Anbiya',
          reference: 'Story of Salih',
          summary:
            'Links Thamud and Salih (AS) chronologically after ‘Ad within the ancient Arabian branch descending from Sam ibn Nuh.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'nuh',
  },
  {
    id: 'ibrahim',
    name: 'Ibrahim (Abraham)',
    arabicName: 'إبراهيم',
    honorific: 'AS',
    title: 'Khalilullah — Father of the Prophets',
    level: 3,
    category: 'messenger',
    rank: 'rasul-ulu-al-azm',
    rankNote: 'One of the five Ulu al-‘Azm (Messengers of Firm Resolve), honored as Khalilullah (Friend of Allah) and recipient of the Suhuf (Scrolls).',
    era: 'Early 2nd Millennium BCE',
    region: 'Ur, Harran, Levant, Makkah & Egypt',
    monogram: 'إب',
    summary:
      'One of the five Ulu al-‘Azm and honored with the title Khalilullah (Friend of Allah). Through his sons Isma‘il and Ishaq, the great prophetic lines of both Bani Isra’il and Arabia emerge.',
    genealogyNote:
      'The Qur’an states Ibrahim’s father was Azar (Al-An‘am 6:74). Classical sources note multiple generations between Nuh (AS) and Ibrahim (AS) via the line of Sam. In Jewish and Christian texts his father is named Terah (Tarikh), which classical Muslim exegetes note may have been either his given name or title.',
    keyPoints: [
      'Rejected idolatry through reason and revelation; saved unharmed from the fire.',
      'Raised the foundations of the Ka‘bah in Makkah together with his son Isma‘il (AS).',
      'Established the rites of Hajj and the pure monotheistic way (Millat Ibrahim).',
    ],
    timeRegion: {
      approximateWindow: 'c. 2000 – 1800 BCE (approximate)',
      eraLabel: 'Middle Bronze Age · Abrahamic Patriarchal Era',
      calendarNote:
        'Exact calendar dates are not specified in the Qur’an or Hadith. Historical timelines estimate the early 2nd millennium BCE based on comparative Near Eastern chronology.',
      primaryRegions: [
        'Mesopotamia (Ancient Babylon / Ur)',
        'Upper Mesopotamia (Harran)',
        'The Levant / Canaan (Al-Quds & Hebron)',
        'Egypt',
        'Arabian Hijaz (Makkah)',
      ],
      keyPlaces: [
        'Ur (birthplace in classical tradition)',
        'Harran (migration stop)',
        'Al-Khalil / Hebron (later residence & burial)',
        'Makkah, Ka‘bah & Maqam Ibrahim',
      ],
      longevityNote:
        'Traditional Islamic histories and Genesis 25:7 both describe Ibrahim living an exceptionally long life (175 years in the Biblical text; classical Islamic historians report similar lengthy spans without fixing an exact number from revelation).',
    },
    relations: [
      {
        targetId: 'nuh',
        name: 'Nuh (Noah)',
        arabicName: 'نوح',
        role: 'Prophetic Ancestor (via Sam)',
        kind: 'predecessor',
        note: 'Descends from Nuh (AS) across multiple generations.',
      },
      {
        name: 'Azar (Terah)',
        arabicName: 'آزر',
        role: 'Father',
        kind: 'parent',
        note: 'Named Azar in the Qur’an (Al-An‘am 6:74) and Terah in Genesis 11.',
      },
      {
        name: 'Sarah',
        arabicName: 'سارة',
        role: 'Wife · Mother of Ishaq (AS)',
        kind: 'spouse',
        note: 'Honored with glad tidings of Ishaq and Ya‘qub (AS) in old age (Hud 11:71).',
      },
      {
        name: 'Hajar (Hagar)',
        arabicName: 'هاجر',
        role: 'Wife · Mother of Isma‘il (AS)',
        kind: 'spouse',
        note: 'Settled in Makkah where Zamzam sprang forth; her stride between Safa and Marwah is honored in Hajj.',
      },
      {
        targetId: 'lut',
        name: 'Lut (Lot)',
        arabicName: 'لوط',
        role: 'Nephew & Contemporary Prophet',
        kind: 'kin',
        note: 'Believed in Ibrahim immediately (Al-‘Ankabut 29:26) and migrated with him.',
      },
      {
        targetId: 'ismail',
        name: 'Isma‘il (Ishmael)',
        arabicName: 'إسماعيل',
        role: 'Firstborn Son · Co-builder of the Ka‘bah',
        kind: 'child',
        note: 'Forefather of the Prophet Muhammad ﷺ.',
      },
      {
        targetId: 'ishaq',
        name: 'Ishaq (Isaac)',
        arabicName: 'إسحاق',
        role: 'Son · Ancestor of Bani Isra’il',
        kind: 'child',
        note: 'Forefather of Ya‘qub, Yusuf, Musa, Dawud, and ‘Isa (AS).',
      },
      {
        targetId: 'yaqub',
        name: 'Ya‘qub (Jacob)',
        arabicName: 'يعقوب',
        role: 'Grandson',
        kind: 'successor',
      },
      {
        targetId: 'muhammad',
        name: 'Muhammad ibn ‘Abdullah',
        arabicName: 'محمد ﷺ',
        role: 'Final Prophet & Direct Descendant',
        kind: 'successor',
        note: 'Answer to Ibrahim’s prayer in Al-Baqarah 2:129.',
      },
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Al-Baqarah 2:124–129',
          arabic: 'إِنِّي جَاعِلُكَ لِلنَّاسِ إِمَامًا',
          summary:
            'Allah appoints Ibrahim as a leader for mankind, and Ibrahim and Isma‘il raise the foundations of the House (Ka‘bah), praying for a messenger from their offspring.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'An-Nisa 4:125',
          summary:
            'Declares that Allah took Ibrahim as an intimate friend (Khalil).',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'As-Saffat 37:99–113',
          summary:
            'Narrates the great test of sacrifice, its redemption, and the glad tidings of Ishaq.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-A‘la 87:19',
          summary:
            'Refers explicitly to the earlier scriptures revealed to Ibrahim: “Suhuf Ibrahim wa Musa” (Scrolls of Ibrahim and Musa).',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets',
          summary:
            'The Prophet ﷺ honored Ibrahim (AS) as “Khayr al-Bariyyah” (best of creation in his era) and recalled seeing him leaning against al-Bayt al-Ma‘mur in the seventh heaven.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Vol. 1',
          summary:
            'Summarizes the Abrahamic migration from Mesopotamia to the Levant, Egypt, and Makkah, clarifying scholarly notes on the name Terah vs. Azar.',
          authenticity: 'Classical History',
        },
      ],
      comparative: [
        {
          tradition: 'Jewish',
          source: 'Torah (Tanakh) — Genesis',
          reference: 'Genesis 11:26 – 25:10',
          nameInTradition: 'Avraham Avinu (אַבְרָהָם אָבִינוּ — Abraham our Father)',
          summary:
            'Recounts Abram’s journey from Ur of the Chaldeans through Harran to Canaan, the covenant of circumcision, the births of Ishmael (through Hagar) and Isaac (through Sarah), and the binding test (Akedah) on Mount Moriah.',
          alignmentNote:
            'Shared monotheistic patriarch, migration, covenant, and test of faith. Key difference: Jewish tradition identifies the tested son as Isaac, whereas the majority Islamic view identifies Isma‘il (AS).',
        },
        {
          tradition: 'Jewish',
          source: 'Midrash Rabbah (Genesis Rabbah)',
          reference: 'Bereshit Rabbah 38:13',
          nameInTradition: 'Avraham',
          summary:
            'Preserves a famous rabbinic narrative in which young Abraham smashed the idols in his father Terah’s shop and argued for a single unseen Creator—closely paralleling the scene later narrated in Surah Al-Anbiya 21:57–67.',
          alignmentNote:
            'Midrash is classical Jewish commentary rather than Torah revelation; Muslims affirm the Qur’anic account as primary.',
        },
        {
          tradition: 'Christian',
          source: 'New Testament — Epistles',
          reference: 'Romans 4:1–25 · Hebrews 11:8–19 · James 2:23',
          nameInTradition: 'Abraham, “Friend of God”',
          summary:
            'Celebrates Abraham as the enduring model of faith and obedience, explicitly calling him “God’s friend” in James 2:23—echoing the Qur’anic honorific Khalilullah (An-Nisa 4:125).',
          alignmentNote:
            'Christian theology interprets Abraham’s covenant spiritually through Jesus Christ; Islam presents Ibrahim (AS) as a pure hanif (monotheist) whose way is restored in the Qur’an.',
        },
      ],
    },
    primaryParentId: 'nuh',
  },

  // LEVEL 4
  {
    id: 'lut',
    name: 'Lut (Lot)',
    arabicName: 'لوط',
    honorific: 'AS',
    title: 'Prophet to Sodom & Gomorrah',
    level: 4,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Explicitly identified as a messenger/prophet sent to the people of the cities; categorized in classical summaries as a prophet continuing Abrahamic guidance.',
    era: 'Contemporary of Ibrahim (AS)',
    region: 'Dead Sea Region (Jordan Valley)',
    monogram: 'ل',
    summary:
      'A steadfast believer and prophet who stood alone defending moral dignity and hospitality in a deeply corrupt society. He believed in Ibrahim’s (AS) message from the very outset.',
    genealogyNote:
      'Connected to Ibrahim (AS) via a collateral kinship edge: classical sources uniformly identify Lut as the nephew of Ibrahim (son of his brother Haran).',
    keyPoints: [
      'Responded immediately to Ibrahim’s call (Al-‘Ankabut 29:26).',
      'Migrated toward the Jordan Valley where he was sent as a prophet.',
      'Saved by Allah with his faithful family before the cities were overturned.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Al-‘Ankabut 29:26',
          arabic: 'فَآمَنَ لَهُ لُوطٌ',
          summary:
            'States directly that Lut believed in Ibrahim and accompanied him in migration for the sake of Allah.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Hud 11:77–83',
          summary:
            'Describes the angelic visitors, Lut’s distress to protect his guests, and the deliverance of his household.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets',
          summary:
            'The Prophet ﷺ spoke warmly of Lut’s (AS) humility and sincere reliance upon Allah.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'At-Tabari & Ibn Kathir',
          reference: 'Genealogy of Lut',
          summary:
            'Identify Lut (AS) as the son of Haran, brother of Ibrahim (AS), making him Ibrahim’s nephew.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'ibrahim',
  },
  {
    id: 'ismail',
    name: 'Isma‘il (Ishmael)',
    arabicName: 'إسماعيل',
    honorific: 'AS',
    title: 'Builder of the Ka‘bah & Forefather of the Prophet ﷺ',
    level: 4,
    category: 'messenger',
    rank: 'rasul',
    rankNote: 'Explicitly called both a messenger and a prophet (rasulan nabiyya) in Surah Maryam 19:54.',
    era: 'Abrahamic Era',
    region: 'Makkah (Hijaz)',
    monogram: 'إس',
    summary:
      'The elder son of Ibrahim (AS) and Hajar. Left in the barren valley of Makkah as part of Allah’s plan, where Zamzam gushed forth and the Sacred House was raised anew.',
    genealogyNote:
      'Direct son of Ibrahim (AS). Both authentic hadith and the Qur’an anchor the Arab lineage of the Prophet Muhammad ﷺ back to Isma‘il (AS).',
    keyPoints: [
      'Demonstrated remarkable submission to Allah during the test of sacrifice (As-Saffat 37:102).',
      'Built the Ka‘bah alongside his father Ibrahim (AS).',
      'Praised as faithful to his promise (sadiq al-wa‘d) in Maryam 19:54.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Maryam 19:54–55',
          arabic: 'إِنَّهُ كَانَ صَادِقَ الْوَعْدِ وَكَانَ رَسُولًا نَّبِيًّا',
          summary:
            'Honors Isma‘il as true to his promise, a messenger and prophet who enjoined prayer and charity on his household.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Baqarah 2:127',
          summary:
            'Shows Isma‘il standing side-by-side with Ibrahim raising the foundations of the Ka‘bah.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Story of Hajar & Zamzam',
          summary:
            'A rich narration detailing how Hajar ran between Safa and Marwah, the miracle of Zamzam, the settlement of the Jurhum tribe, and Isma‘il’s marriage among them.',
          authenticity: 'Sahih',
        },
        {
          source: 'Sahih Muslim',
          reference: 'Book of Virtues',
          summary:
            'Affirms that Allah chose the progeny of Isma‘il, then Kinanah, then Quraysh, then Banu Hashim, and chose Muhammad ﷺ from Banu Hashim.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Hisham — As-Sirah an-Nabawiyyah',
          reference: 'Opening Lineage',
          summary:
            'Connects the lineage of Isma‘il (AS) to the Adnani Arabs of Makkah, noting that intermediate names before Adnan vary among historians.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'ibrahim',
  },
  {
    id: 'ishaq',
    name: 'Ishaq (Isaac)',
    arabicName: 'إسحاق',
    honorific: 'AS',
    title: 'Prophet & Ancestor of Bani Isra’il',
    level: 4,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Explicitly named a prophet from among the righteous (nabiyyan minas-salihin) in As-Saffat 37:112.',
    era: 'Abrahamic Era',
    region: 'Canaan (Al-Quds / Hebron)',
    monogram: 'إش',
    summary:
      'Born as a miraculous gift to Ibrahim (AS) and Sarah in their old age. Through his son Ya‘qub (AS), the illustrious chain of the prophets of Bani Isra’il unfolded.',
    genealogyNote:
      'Direct son of Ibrahim (AS) and father of Ya‘qub (AS), as explicitly confirmed in Hud 11:71.',
    keyPoints: [
      'Called a “knowledgeable boy” (ghulamin ‘alim) in Adh-Dhariyat 51:28.',
      'Granted blessing and made a leader guiding by Allah’s command (Al-Anbiya 21:72–73).',
      'Root of the noble lineage including Ya‘qub, Yusuf, Musa, Dawud, Sulayman, and Isa (AS).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Hud 11:71',
          arabic: 'فَبَشَّرْنَاهَا بِإِسْحَاقَ وَمِن وَرَاءِ إِسْحَاقَ يَعْقُوبَ',
          summary:
            'Gives Sarah the glad tidings of Ishaq and, after him, his son Ya‘qub.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'As-Saffat 37:112–113',
          summary:
            'Confirms Allah’s blessing upon Ibrahim and Ishaq as a prophet from among the righteous.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets',
          summary:
            'The Prophet ﷺ honored Yusuf (AS) as “the noble one, son of the noble one, son of the noble one, son of the noble one: Yusuf ibn Ya‘qub ibn Ishaq ibn Ibrahim.”',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Vol. 1',
          summary:
            'Records Ishaq’s life in the Levant continuing his father Ibrahim’s prophetic stewardship.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'ibrahim',
  },

  // LEVEL 5
  {
    id: 'adnan',
    name: 'Adnan & Quraysh Line',
    arabicName: 'عدنان وقريش',
    honorific: 'Bridge',
    title: 'Agreed Historical Ancestor of the Prophet ﷺ',
    level: 5,
    category: 'bridge',
    rank: 'bridge',
    rankNote: 'Agreed classical genealogical ancestor connecting Quraysh toward Isma‘il (AS); not a prophet.',
    era: 'Pre-Islamic Arabia',
    region: 'Makkah / Hijaz',
    monogram: 'ع',
    summary:
      'Adnan is the ancestor through whom all classical scholars and genealogists unanimously agree the lineage of the Prophet Muhammad ﷺ traces from Quraysh toward Isma‘il (AS).',
    genealogyNote:
      'Important scholarly note: Many generations separate Isma‘il (AS) from Adnan. Classical scholars emphasize that authentic lineage reports are solid from Muhammad ﷺ back to Adnan, while names between Adnan and Isma‘il differ.',
    keyPoints: [
      'Unanimous point of agreement in classical Arabic genealogy.',
      'Leads through Ma‘add, Nizar, Mudar, Ilyas, Kinanah, Fihr (Quraysh), and Qusayy.',
      'Represents the bridge connecting the Abrahamic promise to the Makkan era.',
    ],
    evidence: {
      quran: [],
      hadith: [
        {
          source: 'Sahih Muslim',
          reference: 'Book of Virtues',
          summary:
            'Confirms the chosen sequence: progeny of Isma‘il → Kinanah → Quraysh → Banu Hashim → Muhammad ﷺ.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Hisham — As-Sirah an-Nabawiyyah',
          reference: 'Genealogy Chapter',
          summary:
            'Documents the exact 21-generation chain from the Prophet ﷺ back to Adnan, noting classical caution regarding claims beyond Adnan.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'ismail',
  },
  {
    id: 'yaqub',
    name: 'Ya‘qub (Jacob)',
    arabicName: 'يعقوب',
    honorific: 'AS',
    title: 'Isra’il — Father of the Twelve Tribes',
    level: 5,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Prophet (nabi) and patriarch of Bani Isra’il (Maryam 19:49).',
    era: 'Patriarchal Era',
    region: 'Canaan & Egypt',
    monogram: 'ي',
    summary:
      'Also known as Isra’il (“Servant of Allah”). Through his twelve sons emerged the tribes of Bani Isra’il (Al-Asbat). Renowned for his “beautiful patience” (sabr jamil).',
    genealogyNote:
      'Direct son of Ishaq (AS) and grandson of Ibrahim (AS), explicitly confirmed across the Qur’an and Sahih al-Bukhari.',
    keyPoints: [
      'Modeled unwavering trust in Allah even through decades of separation from Yusuf (AS).',
      'On his deathbed, confirmed his sons’ commitment to the worship of Allah alone (Al-Baqarah 2:133).',
      'Father of Yusuf, Lawi, Yahudha, Binyamin, and their brothers.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Al-Baqarah 2:132–133',
          arabic: 'وَوَصَّىٰ بِهَا إِبْرَاهِيمُ بَنِيهِ وَيَعْقُوبُ',
          summary:
            'Records Ya‘qub’s final testament urging his sons to live and die solely in submission to Allah.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Yusuf 12:83–86',
          summary:
            'Captures his iconic phrase: “I only complain of my suffering and my grief to Allah.”',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets',
          summary:
            'Praises the four-generation prophetic chain from Ibrahim to Ishaq to Ya‘qub to Yusuf (AS).',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Vol. 1',
          summary:
            'Details the family’s migration from Canaan to Egypt after the joyful reunion with Yusuf (AS).',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'ishaq',
  },

  // LEVEL 6
  {
    id: 'hashim',
    name: 'Hashim ibn ‘Abd Manaf',
    arabicName: 'هاشم بن عبد مناف',
    honorific: 'History',
    title: 'Great-Grandfather of the Prophet ﷺ',
    level: 6,
    category: 'bridge',
    rank: 'bridge',
    rankNote: 'Historical leader of Banu Hashim and great-grandfather of the Prophet ﷺ; not a prophet.',
    era: 'Late 5th / Early 6th Century CE',
    region: 'Makkah',
    monogram: 'ها',
    summary:
      'Eponymous ancestor of Banu Hashim, honored across Arabia for feeding pilgrims, upholding the sanctity of Makkah, and establishing the winter and summer trade caravans.',
    genealogyNote:
      'Direct descendant of the Adnan–Quraysh line (several generations below Fihr/Quraysh). Great-grandfather of the Prophet Muhammad ﷺ.',
    keyPoints: [
      'Instituted the two annual trade journeys referenced historically alongside Surah Quraysh.',
      'Known for extraordinary generosity during famine.',
      'Father of ‘Abd al-Muttalib (born Shaybah in Yathrib/Madinah).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an (Context)',
          reference: 'Quraysh 106:1–4',
          summary:
            'Surah Quraysh recalls the security and winter-summer trade journeys historically organized under Hashim and his brothers.',
          authenticity: 'Historical Tafsir Context',
        },
      ],
      hadith: [
        {
          source: 'Sahih Muslim',
          reference: 'Book of Virtues',
          summary:
            'Confirms Allah chose Banu Hashim from among Quraysh.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Hisham — As-Sirah an-Nabawiyyah',
          reference: 'Banu Hashim Chapter',
          summary:
            'Records Hashim’s honored stewardship of Siqayah and Rifadah (providing water and food to pilgrims).',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'adnan',
  },
  {
    id: 'yusuf',
    name: 'Yusuf (Joseph)',
    arabicName: 'يوسف',
    honorific: 'AS',
    title: 'The Noble Prophet & Minister of Egypt',
    level: 6,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Noble prophet (nabi) and minister of Egypt; honored in the Qur’an and authentic hadith.',
    era: 'Ancient Egypt',
    region: 'Canaan & Egypt',
    monogram: 'يو',
    summary:
      'Celebrated in Surah Yusuf (“the best of stories”). Betrayed by his brothers, enslaved, imprisoned unjustly, and ultimately elevated to lead Egypt’s treasury—where he forgave his brothers with grace.',
    genealogyNote:
      'Direct son of Ya‘qub (AS) and honored across four consecutive prophetic generations.',
    keyPoints: [
      'Called “Al-Karim ibn al-Karim ibn al-Karim ibn al-Karim” in Sahih al-Bukhari.',
      'Protected Egypt from severe seven-year famine through wise stewardship.',
      'Exemplified pure forgiveness: “No blame will there be upon you today” (Yusuf 12:92).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Yusuf 12:1–111',
          arabic: 'نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ',
          summary:
            'An entire Surah narrating his complete journey from childhood dream to moral triumph and family reunion.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets',
          summary:
            'When asked who was the most noble of people, the Prophet ﷺ honored Yusuf (AS) for his unmatched four-generation prophetic lineage.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Story of Yusuf',
          summary:
            'Notes that the descendants of Ya‘qub flourished in Egypt for generations following Yusuf’s stewardship.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'yaqub',
  },
  {
    id: 'lawi',
    name: 'Lawi (Levi) Line',
    arabicName: 'لاوي',
    honorific: 'Bridge',
    title: 'Tribal Ancestor of Musa & Harun (AS)',
    level: 6,
    category: 'bridge',
    rank: 'bridge',
    rankNote: 'Son of Ya‘qub (AS) and tribal ancestor bridge toward Musa and Harun (AS).',
    era: 'Tribes of Bani Isra’il',
    region: 'Egypt',
    monogram: 'لا',
    summary:
      'Son of Ya‘qub (AS) and ancestor of the Levitical line through which Prophet Musa (AS) and Prophet Harun (AS) descended across several generations in Egypt.',
    genealogyNote:
      'Tribal bridge node based on classical Islamic histories and Tafsir. The Qur’an names Musa and Harun directly as prophets from Bani Isra’il without listing the intermediate names back to Lawi.',
    keyPoints: [
      'One of the twelve sons of Ya‘qub (AS).',
      'Lineage bridge leading to ‘Imran, father of Musa and Harun (AS).',
      'Distinguished from the later ‘Imran, father of Maryam (AS).',
    ],
    evidence: {
      quran: [],
      hadith: [],
      historical: [
        {
          source: 'Ibn Kathir — Qisas al-Anbiya',
          reference: 'Lineage of Musa',
          summary:
            'Records the genealogy commonly cited by historians: Musa ibn ‘Imran ibn Qahith ibn ‘Azir ibn Lawi ibn Ya‘qub (AS).',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'yaqub',
  },
  {
    id: 'yahudha',
    name: 'Yahudha (Judah) Line',
    arabicName: 'يهوذا',
    honorific: 'Bridge',
    title: 'Tribal Ancestor of Dawud & Sulayman (AS)',
    level: 6,
    category: 'bridge',
    rank: 'bridge',
    rankNote: 'Son of Ya‘qub (AS) and tribal ancestor bridge toward Dawud and Sulayman (AS).',
    era: 'Tribes of Bani Isra’il',
    region: 'Canaan / Jerusalem',
    monogram: 'يه',
    summary:
      'Son of Ya‘qub (AS) and ancestor of the royal prophetic line of Bani Isra’il culminating in Prophet Dawud (AS) and Prophet Sulayman (AS).',
    genealogyNote:
      'Tribal bridge node established in classical Tafsir and histories to show how the Davidic line connects back to Ya‘qub (AS).',
    keyPoints: [
      'Forefather of the tribe from which Dawud and Sulayman (AS) arose.',
      'Represents continuity across centuries between Ya‘qub and the Kingdom in Al-Quds.',
    ],
    evidence: {
      quran: [],
      hadith: [],
      historical: [
        {
          source: 'At-Tabari & Ibn Kathir',
          reference: 'Lineage of Dawud',
          summary:
            'Trace Dawud ibn Isha (Jesse) through generations back to Yahudha ibn Ya‘qub (AS).',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'yaqub',
  },

  // LEVEL 7
  {
    id: 'abdul-muttalib',
    name: '‘Abd al-Muttalib',
    arabicName: 'عبد المطلب',
    honorific: 'History',
    title: 'Grandfather of the Prophet ﷺ',
    level: 7,
    category: 'bridge',
    rank: 'bridge',
    rankNote: 'Leader of Makkah and grandfather of the Prophet ﷺ; not a prophet.',
    era: 'c. 497–578 CE',
    region: 'Makkah',
    monogram: 'عم',
    summary:
      'Son of Hashim and revered leader of Quraysh. He rediscovered and dug the well of Zamzam, confronted Abrahah’s army during the Year of the Elephant, and lovingly raised his orphaned grandson Muhammad ﷺ.',
    genealogyNote:
      'Direct son of Hashim ibn ‘Abd Manaf and father of ‘Abdullah, the father of the Prophet Muhammad ﷺ.',
    keyPoints: [
      'Rediscovered the well of Zamzam after a series of dreams.',
      'Famously declared before Abrahah: “The House has a Lord who will protect it.”',
      'Cared for the Prophet ﷺ with deep affection after the passing of Aminah.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an (Historical Event)',
          reference: 'Al-Fil 105:1–5',
          summary:
            'Records the miraculous defeat of the Army of the Elephant during ‘Abd al-Muttalib’s leadership of Makkah.',
          authenticity: 'Historical Tafsir Context',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari & Sahih Muslim',
          reference: 'Battle of Hunayn',
          summary:
            'The Prophet ﷺ affirmed his lineage openly: “I am the Prophet, no lie; I am the son of ‘Abd al-Muttalib.”',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Hisham — As-Sirah an-Nabawiyyah',
          reference: 'Year of the Elephant',
          summary:
            'Richly narrates the rediscovery of Zamzam and ‘Abd al-Muttalib’s guardianship of the young Prophet ﷺ.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'hashim',
  },
  {
    id: 'musa',
    name: 'Musa (Moses)',
    arabicName: 'موسى',
    honorific: 'AS',
    title: 'Kalimullah — Speaker with Allah',
    level: 7,
    category: 'messenger',
    rank: 'rasul-ulu-al-azm',
    rankNote: 'One of the five Ulu al-‘Azm; explicitly called both rasul and nabi (Maryam 19:51) and recipient of the Tawrah.',
    era: 'Era of Pharaoh (Egypt / Sinai)',
    region: 'Egypt, Midian & Sinai',
    monogram: 'مو',
    summary:
      'The most frequently mentioned prophet in the Qur’an and one of the five Ulu al-‘Azm. Allah spoke to him directly at Mount Tur, revealed the Tawrah, and delivered Bani Isra’il from Pharaoh’s tyranny.',
    genealogyNote:
      'From the line of Lawi ibn Ya‘qub (AS); brother of Prophet Harun (AS) and son-in-law/student of the righteous sage of Midian (widely identified historically with Shu‘ayb).',
    keyPoints: [
      'Honored with the title Kalimullah — the one to whom Allah spoke directly (An-Nisa 4:164).',
      'Received the Tawrah (Torah) as guidance and light.',
      'Asked Allah to appoint his brother Harun (AS) to share his mission.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Ta-Ha 20:9–36',
          arabic: 'وَاصْطَنَعْتُكَ لِنَفْسِي',
          summary:
            'Recounts the calling at the sacred valley of Tuwa and Musa’s heartfelt du‘a for his mission and his brother Harun.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'An-Nisa 4:164',
          summary:
            'Confirms explicitly: “And Allah spoke to Moses directly.”',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Hadith of Al-Isra wal-Mi‘raj',
          summary:
            'Records Musa’s (AS) compassionate counsel to the Prophet ﷺ in the sixth heaven, urging him to ask Allah to lighten the daily prayers for this Ummah.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Story of Musa',
          summary:
            'Documents the chronology from Musa’s infancy in Egypt through his years in Midian and the Exodus across the sea.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'lawi',
  },
  {
    id: 'harun',
    name: 'Harun (Aaron)',
    arabicName: 'هارون',
    honorific: 'AS',
    title: 'Prophet & Brother of Musa',
    level: 7,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Granted as a prophet (nabi) to support his brother Musa (AS) (Maryam 19:53).',
    era: 'Era of Pharaoh (Egypt / Sinai)',
    region: 'Egypt & Sinai',
    monogram: 'هار',
    summary:
      'Gifted with eloquence and calm wisdom, Harun (AS) was appointed by Allah as a prophet and supportive helper to his brother Musa (AS) in confronting Pharaoh and guiding Bani Isra’il.',
    genealogyNote:
      'Brother of Musa (AS) from the Levitical line of Bani Isra’il. Connected here under the Lawi line and linked to Musa by a brotherhood/kinship edge.',
    keyPoints: [
      'Appointed explicitly in response to Musa’s prayer (Maryam 19:53).',
      'Shared the confrontation before Pharaoh with dignity and poise.',
      'Met by the Prophet ﷺ in the fifth heaven during Al-Isra wal-Mi‘raj.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Maryam 19:53',
          arabic: 'وَوَهَبْنَا لَهُ مِن رَّحْمَتِنَا أَخَاهُ هَارُونَ نَبِيًّا',
          summary:
            'Affirms that Allah granted Musa his brother Harun as a prophet out of His mercy.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Qasas 28:34–35',
          summary:
            'Notes Harun’s eloquence in speech and Allah’s strengthening of both brothers.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari & Sahih Muslim',
          reference: 'Virtues of Ali / Mi‘raj',
          summary:
            'The Prophet ﷺ honored Harun’s supportive position alongside Musa (AS) and greeted him during the Night Journey.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Qisas al-Anbiya',
          reference: 'Story of Harun',
          summary:
            'Records Harun’s senior years alongside Musa (AS) and his passing in the wilderness before the entry into the Holy Land.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'lawi',
  },
  {
    id: 'dawud',
    name: 'Dawud (David)',
    arabicName: 'داوود',
    honorific: 'AS',
    title: 'Prophet-King & Recipient of the Zabur',
    level: 7,
    category: 'messenger',
    rank: 'rasul',
    rankNote: 'Prophet-king and messenger (rasul) who received the Zabur (Psalms) (Al-Isra 17:55).',
    era: 'c. 10th Century BCE',
    region: 'Al-Quds (Jerusalem)',
    monogram: 'دا',
    summary:
      'United prophethood and righteous kingship. Known for his breathtaking devotion, fasting, justice, mastery over iron, and the revelation of the Zabur (Psalms).',
    genealogyNote:
      'From the line of Yahudha ibn Ya‘qub (AS) via multiple generations.',
    keyPoints: [
      'Defeated Jalut (Goliath) as a young believer relying upon Allah (Al-Baqarah 2:251).',
      'Mountains and birds echoed his glorification (tasbih) of Allah.',
      'His fast—alternating every other day—is praised in Sahih al-Bukhari as the most beloved fast.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Sad 38:17–26',
          arabic: 'وَاذْكُرْ عَبْدَنَا دَاوُودَ ذَا الْأَيْدِ',
          summary:
            'Honors Dawud as a man of strength who constantly turned back to Allah in repentance and judged with truth.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Isra 17:55',
          summary:
            'Affirms: “And to Dawud We gave the Zabur (Psalms).”',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of Fasting',
          summary:
            'Identifies the prayer and fasting of Dawud (AS) as the most beloved to Allah.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Story of Dawud',
          summary:
            'Describes Dawud’s righteous governance in Al-Quds and the lineage passing directly to his son Sulayman (AS).',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'yahudha',
  },
  {
    id: 'sulayman',
    name: 'Sulayman (Solomon)',
    arabicName: 'سليمان',
    honorific: 'AS',
    title: 'Prophet-King of Unmatched Wisdom',
    level: 7,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Prophet-king who inherited Dawud’s (AS) wisdom and prophethood.',
    era: 'c. 10th Century BCE',
    region: 'Al-Quds (Jerusalem)',
    monogram: 'سل',
    summary:
      'Son and heir of Dawud (AS), blessed with extraordinary wisdom, speech of birds, command over the wind, and a kingdom unlike any after him—yet always remaining a humble, grateful servant of Allah.',
    genealogyNote:
      'Direct son of Prophet Dawud (AS), explicitly confirmed in An-Naml 27:16 and Sad 38:30.',
    keyPoints: [
      'Smiled in awe and gratitude upon hearing the warning of a tiny ant (An-Naml 27:19).',
      'Led the Queen of Sheba (Bilqis) to recognize the One True Lord.',
      'Repeatedly called “ni‘mal-‘abd” (an excellent servant, ever turning to Allah).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'An-Naml 27:15–44',
          arabic: 'وَوَرِثَ سُلَيْمَانُ دَاوُودَ',
          summary:
            'Affirms Sulayman inherited Dawud’s prophetic legacy and wisdom, and recounts the story of the ant and the Queen of Sheba.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Sad 38:30–40',
          summary:
            'Celebrates Sulayman’s deep humility and Allah’s granting of a unique kingdom.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih Muslim',
          reference: 'Book of the Prophets',
          summary:
            'Mentions Sulayman’s (AS) dedication to building Bait al-Maqdis and his sincere prayers for those who worship in it.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Qisas al-Anbiya',
          reference: 'Story of Sulayman',
          summary:
            'Notes the splendor and justice of Sulayman’s reign and the passing of prophetic guidance through Bani Isra’il afterward.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'dawud',
  },
  {
    id: 'maryam',
    name: 'Maryam bint ‘Imran',
    arabicName: 'مريم بنت عمران',
    honorific: 'AS',
    title: 'Chosen Above Women of All Worlds',
    level: 7,
    category: 'righteous',
    rank: 'righteous',
    rankNote: 'Honored as Siddiqah (truthful, righteous) in Al-Ma’idah 5:75 and chosen above women of all worlds (Aal-‘Imran 3:42).',
    era: 'Late 1st Century BCE',
    region: 'Al-Quds / Nazareth',
    monogram: 'مر',
    summary:
      'The only woman named directly in the Qur’an, with an entire Surah bearing her name. Devoted entirely to the worship of Allah from childhood, under the guardianship of Prophet Zakariyya (AS), she was miraculously chosen to bear Prophet ‘Isa (AS).',
    genealogyNote:
      'Daughter of ‘Imran from the noble line of Bani Isra’il (linked in Surah Aal-‘Imran and Maryam). Connected under the Yahudha/Bani Isra’il heritage as a later era bridge.',
    keyPoints: [
      'Chosen and purified above the women of all worlds (Aal-‘Imran 3:42).',
      'Miraculously provided with sustenance in the sanctuary (mihrab).',
      'Exemplified unmatched purity, courage, and trust in Allah.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Aal-‘Imran 3:35–47',
          arabic: 'إِنَّ اللَّهَ اصْطَفَاكِ وَطَهَّرَكِ',
          summary:
            'Describes the vow of Maryam’s mother, her devoted upbringing under Zakariyya, and the angelic annunciation of ‘Isa.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Maryam 19:16–34',
          summary:
            'Relates the miraculous birth of ‘Isa (AS) and Maryam’s serene reliance on Allah.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari & Sahih Muslim',
          reference: 'Book of the Prophets',
          summary:
            'The Prophet ﷺ named Maryam bint ‘Imran among the finest and most perfected women in human history.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Story of Maryam & Zakariyya',
          summary:
            'Clarifies that the ‘Imran who fathered Maryam is distinct from the earlier ‘Imran who fathered Musa and Harun (AS).',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'yahudha',
  },
  {
    id: 'zakariyya',
    name: 'Zakariyya (Zechariah)',
    arabicName: 'زكريا',
    honorific: 'AS',
    title: 'Guardian of Maryam & Father of Yahya',
    level: 7,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Prophet (nabi) and devoted guardian of Maryam (AS) in the sanctuary.',
    era: 'Late 1st Century BCE',
    region: 'Al-Quds (Jerusalem)',
    monogram: 'زك',
    summary:
      'An elder prophet and devoted servant of the sanctuary in Jerusalem who cared for Maryam (AS). Inspired by the miracles he witnessed around her, he prayed quietly for a righteous heir and was gifted Yahya (AS).',
    genealogyNote:
      'From the priestly/prophetic heritage of Bani Isra’il. Connected here via kinship/guardianship to Maryam (AS).',
    keyPoints: [
      'Called upon Allah in secret with deep humility (Maryam 19:3).',
      'Witnessed unseasonal fruit miraculously provided to Maryam (AS).',
      'Blessed with Prophet Yahya (AS) despite advanced age.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Maryam 19:2–11',
          arabic: 'إِذْ نَادَىٰ رَبَّهُ نِدَاءً خَفِيًّا',
          summary:
            'Records Zakariyya’s tender prayer for a righteous successor and the glad tidings of Yahya.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih Muslim',
          reference: 'Book of Virtues',
          summary:
            'Notes simply and warmly that Zakariyya (AS) was a humble carpenter.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Qisas al-Anbiya',
          reference: 'Zakariyya & Yahya',
          summary:
            'Connects Zakariyya’s guardianship of Maryam to the broader prophetic lineage of Bani Isra’il.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'maryam',
  },
  {
    id: 'yahya',
    name: 'Yahya (John)',
    arabicName: 'يحيى',
    honorific: 'AS',
    title: 'Prophet of Purity & Wisdom',
    level: 7,
    category: 'prophet',
    rank: 'nabi',
    rankNote: 'Prophet (nabi) granted wisdom, tenderness, and purity from youth (Maryam 19:12).',
    era: 'Early 1st Century CE',
    region: 'Palestine / Jordan',
    monogram: 'يح',
    summary:
      'Miraculous son of Zakariyya (AS), granted wisdom while still a child. Revered for his gentleness, purity, deep compassion for parents, and steadfast commitment to truth.',
    genealogyNote:
      'Direct son of Prophet Zakariyya (AS), confirmed explicitly in Maryam 19:7 and Al-Anbiya 21:90.',
    keyPoints: [
      'Given a unique name no one bore before him (Maryam 19:7).',
      'Granted wisdom (hukm), tenderness, and purity from youth.',
      'Met by the Prophet ﷺ in the second heaven alongside ‘Isa (AS).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Maryam 19:12–15',
          arabic: 'يَا يَحْيَىٰ خُذِ الْكِتَابَ بِقُوَّةٍ',
          summary:
            'Allah commands Yahya to hold fast to the scripture and grants him peace on the day he was born, dies, and is resurrected.',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari & Sahih Muslim',
          reference: 'Hadith of Al-Isra wal-Mi‘raj',
          summary:
            'The Prophet ﷺ met Yahya (AS) and ‘Isa (AS) together in the second heaven as maternal cousins.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Story of Yahya',
          summary:
            'Highlights his unwavering courage in upholding Allah’s moral law.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'zakariyya',
  },
  {
    id: 'isa',
    name: '‘Isa ibn Maryam (Jesus)',
    arabicName: 'عيسى ابن مريم',
    honorific: 'AS',
    title: 'Al-Masih — Messenger of the Injil',
    level: 7,
    category: 'messenger',
    rank: 'rasul-ulu-al-azm',
    rankNote: 'One of the five Ulu al-‘Azm; messenger (rasul) of Allah, Messiah, and recipient of the Injil.',
    era: 'Early 1st Century CE',
    region: 'Palestine / Al-Quds',
    monogram: 'عي',
    summary:
      'One of the five Ulu al-‘Azm. Born miraculously without a father to the virgin Maryam (AS), he received the Injil, healed the sick by Allah’s permission, and foretold the coming of the final Messenger Ahmad ﷺ.',
    genealogyNote:
      'Miraculous virgin birth explicitly confirmed in the Qur’an: he is always honored as ‘Isa ibn Maryam (son of Maryam), linked to his mother Maryam (AS).',
    keyPoints: [
      'Spoke from the cradle affirming his servitude to Allah (Maryam 19:30).',
      'Confirmed the Tawrah and received the Injil (Gospel).',
      'Foretold the coming of a messenger named Ahmad (As-Saff 61:6).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Maryam 19:30–34',
          arabic: 'قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا',
          summary:
            'Records ‘Isa’s first miraculous words in the cradle testifying to pure monotheism and prophethood.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'As-Saff 61:6',
          summary:
            '‘Isa gives glad tidings of a messenger to come after him named Ahmad (Muhammad ﷺ).',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of the Prophets',
          summary:
            'The Prophet ﷺ declared: “Both in this world and in the Hereafter, I am the nearest of all people to ‘Isa ibn Maryam. The prophets are paternal brothers; their mothers are different, but their religion is one.”',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Story of ‘Isa',
          summary:
            'Records the interval (fatrah) of nearly six centuries between the raising of ‘Isa (AS) and the mission of Muhammad ﷺ.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'maryam',
  },

  // LEVEL 8
  {
    id: 'muhammad',
    name: 'Muhammad ibn ‘Abdullah',
    arabicName: 'محمد بن عبد الله',
    honorific: 'ﷺ',
    title: 'Khatam an-Nabiyyin — Mercy to the Worlds',
    level: 8,
    category: 'messenger',
    rank: 'rasul-ulu-al-azm',
    rankNote: 'Seal of the Prophets (Khatam an-Nabiyyin), final Messenger (rasul) to all humanity, and leader of the Ulu al-‘Azm.',
    era: '570–632 CE',
    region: 'Makkah & Al-Madinah',
    monogram: 'م',
    summary:
      'The final Prophet and Messenger sent to all of humanity, recipient of the Noble Qur’an. Through him, the pure monotheistic message of Adam, Nuh, Ibrahim, Musa, and ‘Isa reached its timeless completion.',
    genealogyNote:
      'Son of ‘Abdullah ibn ‘Abd al-Muttalib ibn Hashim, uniting the noble house of Banu Hashim and Quraysh with the lineage of Isma‘il ibn Ibrahim (AS).',
    keyPoints: [
      'Sent as Rahmatan lil-‘Alamin (Mercy to all the worlds, Al-Anbiya 21:107).',
      'Confirmed and safeguarded all previous revelations through the Qur’an.',
      'Transformed society in 23 years through mercy, justice, ethics, and unwavering tawhid.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'Al-Ahzab 33:40',
          arabic: 'مَّا كَانَ مُحَمَّدٌ أَبَا أَحَدٍ مِّن رِّجَالِكُمْ وَلَٰكِن رَّسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ',
          summary:
            'Explicitly proclaims Muhammad ﷺ as the Messenger of Allah and the Seal of the Prophets.',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Anbiya 21:107',
          summary:
            'Declares: “And We have not sent you, [O Muhammad], except as a mercy to the worlds.”',
          authenticity: 'Primary Revelation',
        },
        {
          source: 'Qur’an',
          reference: 'Al-Qalam 68:4',
          summary:
            'Attests to his sublime character: “And indeed, you are of a great moral character.”',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari & Sahih Muslim',
          reference: 'Book of Virtues',
          summary:
            'Describes the parable of the completed building: previous prophets laid its beautiful bricks, and Muhammad ﷺ is the final cornerstone completing the house of prophethood.',
          authenticity: 'Sahih',
        },
        {
          source: 'Sahih Muslim',
          reference: 'Book of Virtues',
          summary:
            'Affirms his noble lineage through Isma‘il, Kinanah, Quraysh, and Banu Hashim.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Hisham — As-Sirah an-Nabawiyyah',
          reference: 'Complete Biography',
          summary:
            'Documents his birth in the Year of the Elephant (c. 570 CE), revelation at age 40 in Cave Hira, Hijrah to Madinah (622 CE), and Farewell Pilgrimage (632 CE).',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'abdul-muttalib',
  },

  // LEVEL 9
  {
    id: 'fatimah',
    name: 'Fatimah bint Muhammad',
    arabicName: 'فاطمة بنت محمد',
    honorific: 'RA',
    title: 'Sayyidat Nisa’ Ahl al-Jannah',
    level: 9,
    category: 'ahl-al-bayt',
    rank: 'ahl-al-bayt',
    rankNote: 'Daughter of the Prophet ﷺ and leader of the women of Paradise.',
    era: 'c. 605–632 CE',
    region: 'Makkah & Al-Madinah',
    monogram: 'فا',
    summary:
      'Beloved youngest daughter of the Prophet ﷺ and Khadijah bint Khuwaylid (RA). Known as Az-Zahra, she carried the prophetic lineage forward through her sons Al-Hasan and Al-Husayn (RA).',
    genealogyNote:
      'Direct biological daughter of the Prophet Muhammad ﷺ and wife of ‘Ali ibn Abi Talib (RA).',
    keyPoints: [
      'Honored by the Prophet ﷺ as a part of himself (bid‘ah minni).',
      'Chief of the women of Paradise alongside Maryam, Asiyah, and Khadijah (RA).',
      'Mother of Al-Hasan, Al-Husayn, Zaynab, and Umm Kulthum (RA).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an (Ahl al-Bayt)',
          reference: 'Al-Ahzab 33:33',
          summary:
            'The verse of purification (Ayat al-Tathir), understood in authentic hadith to encompass Fatimah, ‘Ali, Al-Hasan, and Al-Husayn.',
          authenticity: 'Primary Revelation / Tafsir',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of Companions’ Virtues',
          summary:
            'The Prophet ﷺ famously said: “Fatimah is a part of me; whoever angers her angers me.”',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Hisham & Ibn Kathir',
          reference: 'Ahl al-Bayt',
          summary:
            'Note her marriage to ‘Ali ibn Abi Talib (RA) in 2 AH and her passing six months after her father ﷺ.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'muhammad',
  },
  {
    id: 'ali',
    name: '‘Ali ibn Abi Talib',
    arabicName: 'علي بن أبي طالب',
    honorific: 'RA',
    title: '4th Caliph & Gate of Knowledge',
    level: 9,
    category: 'caliph',
    rank: 'caliph',
    rankNote: 'Cousin, son-in-law of the Prophet ﷺ, Ahl al-Bayt, and 4th Rightly Guided Caliph.',
    era: 'c. 600–661 CE',
    region: 'Makkah, Madinah & Kufa',
    monogram: 'عل',
    summary:
      'First youth to embrace Islam, raised in the household of the Prophet ﷺ. Renowned for unmatched courage, eloquence, judicial wisdom, and deep spiritual insight. Married Fatimah (RA) and served as the 4th Rightly Guided Caliph.',
    genealogyNote:
      'First cousin of the Prophet ﷺ (son of Abu Talib ibn ‘Abd al-Muttalib) and son-in-law through marriage to Fatimah (RA).',
    keyPoints: [
      'Slept in the Prophet’s bed on the night of the Hijrah to return trusts safely.',
      'One of the ten promised Paradise (al-‘Asharah al-Mubashsharin).',
      'Served as Caliph (656–661 CE), remembered for austere justice and eloquence.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an (Ahl al-Bayt)',
          reference: 'Al-Ahzab 33:33',
          summary:
            'Included among Ahl al-Bayt in the authentic Hadith of the Cloak (Sahih Muslim).',
          authenticity: 'Primary Revelation / Tafsir',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari & Sahih Muslim',
          reference: 'Virtues of ‘Ali',
          summary:
            'The Prophet ﷺ compared ‘Ali’s closeness to him to Harun’s closeness to Musa (except there is no prophet after him).',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'At-Tabari & Ibn Kathir',
          reference: 'Caliphate of ‘Ali',
          summary:
            'Chronicled his early stewardship, judicial verdicts, and caliphate from Kufa.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'muhammad',
  },
  {
    id: 'abu-bakr',
    name: 'Abu Bakr as-Siddiq',
    arabicName: 'أبو بكر الصديق',
    honorific: 'RA',
    title: '1st Rightly Guided Caliph',
    level: 9,
    category: 'caliph',
    rank: 'caliph',
    rankNote: 'Closest companion of the Prophet ﷺ and 1st Rightly Guided Caliph.',
    era: '573–634 CE',
    region: 'Makkah & Al-Madinah',
    monogram: 'أب',
    summary:
      'Closest lifelong companion of the Prophet ﷺ, first adult man to accept Islam, companion in the Cave of Thawr during the Hijrah, and the first Rightly Guided Caliph who preserved unity and initiated the compilation of the Qur’an.',
    genealogyNote:
      'Connected via spiritual succession and kinship (father-in-law of the Prophet ﷺ through ‘A’ishah bint Abi Bakr RA).',
    keyPoints: [
      'Explicitly honored in the Qur’an as “the second of the two” in the cave (At-Tawbah 9:40).',
      'Called As-Siddiq for immediately testifying to Al-Isra wal-Mi‘raj.',
      'Authorized the first unified manuscript compilation of the Qur’an (Mushaf).',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an',
          reference: 'At-Tawbah 9:40',
          arabic: 'ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ',
          summary:
            'Records the Prophet ﷺ reassuring his companion in the cave: “Do not grieve; indeed Allah is with us.”',
          authenticity: 'Primary Revelation',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Virtues of Abu Bakr',
          summary:
            'The Prophet ﷺ named Abu Bakr as the most devoted companion in fellowship and generosity, and led the prayer through him in his final illness.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Caliphate of Abu Bakr',
          summary:
            'Documents his steady leadership (632–634 CE) safeguarding the young Muslim community.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'muhammad',
  },
  {
    id: 'umar',
    name: '‘Umar ibn al-Khattab',
    arabicName: 'عمر بن الخطاب',
    honorific: 'RA',
    title: 'Al-Faruq — 2nd Rightly Guided Caliph',
    level: 9,
    category: 'caliph',
    rank: 'caliph',
    rankNote: 'Companion, Al-Faruq, and 2nd Rightly Guided Caliph.',
    era: 'c. 584–644 CE',
    region: 'Makkah & Al-Madinah',
    monogram: 'عمر',
    summary:
      'Known as Al-Faruq (the Criterion between truth and falsehood). His conversion brought open strength to the early Muslims, and his ten-year caliphate established enduring institutions of justice, welfare, and governance.',
    genealogyNote:
      'Connected via spiritual succession and kinship (father-in-law of the Prophet ﷺ through Hafsah bint ‘Umar RA).',
    keyPoints: [
      'Established the Hijri calendar, public treasury (Bayt al-Mal), and judicial standards.',
      'Revered for remarkable humility, justice, and accountability.',
      'One of the ten promised Paradise.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an (Occasions of Revelation)',
          reference: 'Al-Baqarah 2:125',
          summary:
            'Authentic hadith record several verses aligning with ‘Umar’s devout suggestions (muwafaqat ‘Umar), including praying at Maqam Ibrahim.',
          authenticity: 'Authenticated Tafsir Context',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Virtues of ‘Umar',
          summary:
            'The Prophet ﷺ recognized ‘Umar’s extraordinary insight (muhaddath / inspired intuition) and saw his palace in Paradise.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'At-Tabari & Ibn Kathir',
          reference: 'Caliphate of ‘Umar',
          summary:
            'Record his peaceful entry into Al-Quds (Jerusalem) and the famous Covenant protecting its residents and sacred sites.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'muhammad',
  },
  {
    id: 'uthman',
    name: '‘Uthman ibn ‘Affan',
    arabicName: 'عثمان بن عفان',
    honorific: 'RA',
    title: 'Dhu an-Nurayn — 3rd Rightly Guided Caliph',
    level: 9,
    category: 'caliph',
    rank: 'caliph',
    rankNote: 'Companion, Dhu an-Nurayn, and 3rd Rightly Guided Caliph.',
    era: '576–656 CE',
    region: 'Makkah & Al-Madinah',
    monogram: 'عث',
    summary:
      'Celebrated for immense generosity and modesty. Honored as Dhu an-Nurayn (“Possessor of Two Lights”) for marrying two daughters of the Prophet ﷺ, Ruqayyah and then Umm Kulthum (RA). Preserved the standardized Mushaf for the entire Ummah.',
    genealogyNote:
      'Connected via spiritual succession and marriage kinship (son-in-law of the Prophet ﷺ).',
    keyPoints: [
      'Purchased the well of Rumah so every resident of Madinah could drink freely.',
      'Standardized and distributed the official copies of the Qur’an (Mushaf al-‘Uthmani).',
      'One of the ten promised Paradise.',
    ],
    evidence: {
      quran: [],
      hadith: [
        {
          source: 'Sahih Muslim',
          reference: 'Virtues of ‘Uthman',
          summary:
            'Records the Prophet ﷺ remarking on ‘Uthman’s profound modesty: “Should I not feel shy before a man whom even the angels feel shy before?”',
          authenticity: 'Sahih',
        },
        {
          source: 'Sahih al-Bukhari',
          reference: 'Compilation of the Qur’an',
          summary:
            'Documents ‘Uthman’s decisive service uniting the Ummah upon the single canonical recension of the Qur’an.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Caliphate of ‘Uthman',
          summary:
            'Chronicles his twelve-year caliphate (644–656 CE) and enduring gift of the preserved Qur’an.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'muhammad',
  },

  // LEVEL 10
  {
    id: 'hasan',
    name: 'Al-Hasan ibn ‘Ali',
    arabicName: 'الحسن بن علي',
    honorific: 'RA',
    title: 'Grandson of the Prophet ﷺ & Peacemaker',
    level: 10,
    category: 'ahl-al-bayt',
    rank: 'ahl-al-bayt',
    rankNote: 'Elder grandson of the Prophet ﷺ and Sayyid of the youth of Paradise.',
    era: '624–670 CE',
    region: 'Al-Madinah & Kufa',
    monogram: 'حس',
    summary:
      'Beloved elder grandson of the Prophet ﷺ, honored as a master of the youth of Paradise. Renowned for choosing reconciliation over bloodshed to unite the Muslim community—fulfilling his grandfather’s prophecy.',
    genealogyNote:
      'Direct son of Fatimah bint Muhammad (RA) and ‘Ali ibn Abi Talib (RA), continuing the direct biological line of the Prophet ﷺ.',
    keyPoints: [
      'The Prophet ﷺ foretold: “Allah will reconcile two great groups of Muslims through him.”',
      'Voluntarily relinquished political leadership in 41 AH (Year of Unity) to stop civil strife.',
      'Revered across the entire Ummah for gentleness, generosity, and foresight.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an (Ahl al-Bayt)',
          reference: 'Al-Ahzab 33:33',
          summary:
            'Encompassed among Ahl al-Bayt in the authentic Hadith of the Cloak.',
          authenticity: 'Primary Revelation / Tafsir',
        },
      ],
      hadith: [
        {
          source: 'Sahih al-Bukhari',
          reference: 'Book of Peacemaking',
          summary:
            'The Prophet ﷺ lovingly held Al-Hasan on the minbar and said: “This son of mine is a sayyid (leader), and perhaps Allah will reconcile two large factions of Muslims through him.”',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'Ibn Kathir — Al-Bidayah wa’n-Nihayah',
          reference: 'Year 41 AH',
          summary:
            'Celebrates the historic reconciliation achieved by Al-Hasan (RA) ending the era of civil war.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'fatimah',
  },
  {
    id: 'husayn',
    name: 'Al-Husayn ibn ‘Ali',
    arabicName: 'الحسين بن علي',
    honorific: 'RA',
    title: 'Grandson of the Prophet ﷺ & Master of Martyrs',
    level: 10,
    category: 'ahl-al-bayt',
    rank: 'ahl-al-bayt',
    rankNote: 'Younger grandson of the Prophet ﷺ and Sayyid of the youth of Paradise.',
    era: '626–680 CE',
    region: 'Al-Madinah & Karbala',
    monogram: 'حسين',
    summary:
      'Beloved younger grandson of the Prophet ﷺ, honored alongside his brother as Sayyid Shabab Ahl al-Jannah (Master of the Youth of Paradise). Remembered timelessly for his principled stand for justice and dignity at Karbala.',
    genealogyNote:
      'Direct son of Fatimah bint Muhammad (RA) and ‘Ali ibn Abi Talib (RA), continuing the direct biological line of the Prophet ﷺ.',
    keyPoints: [
      'Deeply loved by the Prophet ﷺ: “Husayn is from me and I am from Husayn.”',
      'Co-honored as a leader of the youth of Paradise.',
      'His martyrdom at Karbala (61 AH / 680 CE) stands as an enduring moral symbol of conscience.',
    ],
    evidence: {
      quran: [
        {
          source: 'Qur’an (Ahl al-Bayt)',
          reference: 'Al-Ahzab 33:33',
          summary:
            'Encompassed among Ahl al-Bayt in the authentic Hadith of the Cloak.',
          authenticity: 'Primary Revelation / Tafsir',
        },
      ],
      hadith: [
        {
          source: 'Jami‘ at-Tirmidhi (Sahih / Hasan)',
          reference: 'Virtues of Al-Hasan & Al-Husayn',
          summary:
            'Records the Prophet’s words honoring both grandsons as “the masters of the youth of Paradise” and his sweet basil blossoms in this world.',
          authenticity: 'Sahih',
        },
      ],
      historical: [
        {
          source: 'At-Tabari & Ibn Kathir',
          reference: 'Year 61 AH',
          summary:
            'Chronicle Al-Husayn’s steadfast courage and martyrdom in Muharram 61 AH (680 CE) at Karbala.',
          authenticity: 'Classical History',
        },
      ],
    },
    primaryParentId: 'fatimah',
  },
];

export const EDGES: LineageEdge[] = [
  // Structural tree edges
  { id: 'adam-shith', from: 'adam', to: 'shith', type: 'direct', label: 'Son', structural: true },
  { id: 'adam-idris', from: 'adam', to: 'idris', type: 'bridge', label: 'Early Descendant', note: 'Multiple generations (exact count not fixed)', structural: true },
  { id: 'shith-nuh', from: 'shith', to: 'nuh', type: 'direct', label: 'Direct Line', note: 'Multiple generations', structural: true },

  { id: 'nuh-hud', from: 'nuh', to: 'hud', type: 'bridge', label: 'Sam / ‘Ad Line', note: 'Historical Arab prophetic line', structural: true },
  { id: 'nuh-salih', from: 'nuh', to: 'salih', type: 'bridge', label: 'Sam / Thamud Line', note: 'Historical Arab prophetic line', structural: true },
  { id: 'nuh-ibrahim', from: 'nuh', to: 'ibrahim', type: 'direct', label: 'Descendant', note: 'Via Sam ibn Nuh (multiple generations)', structural: true },

  { id: 'ibrahim-lut', from: 'ibrahim', to: 'lut', type: 'collateral', label: 'Nephew & Contemporary', structural: true },
  { id: 'ibrahim-ismail', from: 'ibrahim', to: 'ismail', type: 'direct', label: 'Firstborn Son', structural: true },
  { id: 'ibrahim-ishaq', from: 'ibrahim', to: 'ishaq', type: 'direct', label: 'Son', structural: true },

  { id: 'ismail-adnan', from: 'ismail', to: 'adnan', type: 'bridge', label: 'Arab Ancestor Line', note: 'Generations between Isma‘il and Adnan vary historically', structural: true },
  { id: 'ishaq-yaqub', from: 'ishaq', to: 'yaqub', type: 'direct', label: 'Son', structural: true },

  { id: 'adnan-hashim', from: 'adnan', to: 'hashim', type: 'direct', label: 'Quraysh Line', note: 'Multiple generations', structural: true },
  { id: 'yaqub-yusuf', from: 'yaqub', to: 'yusuf', type: 'direct', label: 'Son', structural: true },
  { id: 'yaqub-lawi', from: 'yaqub', to: 'lawi', type: 'direct', label: 'Son (Tribe)', structural: true },
  { id: 'yaqub-yahudha', from: 'yaqub', to: 'yahudha', type: 'direct', label: 'Son (Tribe)', structural: true },

  { id: 'hashim-abdul-muttalib', from: 'hashim', to: 'abdul-muttalib', type: 'direct', label: 'Son', structural: true },
  { id: 'lawi-musa', from: 'lawi', to: 'musa', type: 'direct', label: 'Levitical Line', note: 'Multiple generations', structural: true },
  { id: 'lawi-harun', from: 'lawi', to: 'harun', type: 'direct', label: 'Levitical Line', note: 'Multiple generations', structural: true },
  { id: 'yahudha-dawud', from: 'yahudha', to: 'dawud', type: 'direct', label: 'Royal Line', note: 'Multiple generations', structural: true },
  { id: 'dawud-sulayman', from: 'dawud', to: 'sulayman', type: 'direct', label: 'Son', structural: true },
  { id: 'yahudha-maryam', from: 'yahudha', to: 'maryam', type: 'bridge', label: 'Bani Isra’il Line', note: 'Later generations via ‘Imran', structural: true },
  { id: 'maryam-zakariyya', from: 'maryam', to: 'zakariyya', type: 'kinship', label: 'Guardian / Kin', structural: true },
  { id: 'zakariyya-yahya', from: 'zakariyya', to: 'yahya', type: 'direct', label: 'Son', structural: true },
  { id: 'maryam-isa', from: 'maryam', to: 'isa', type: 'direct', label: 'Miraculous Birth', note: 'Son of Maryam (AS)', structural: true },

  { id: 'abdul-muttalib-muhammad', from: 'abdul-muttalib', to: 'muhammad', type: 'direct', label: 'Grandson (via ‘Abdullah)', structural: true },

  { id: 'muhammad-fatimah', from: 'muhammad', to: 'fatimah', type: 'direct', label: 'Daughter', structural: true },
  { id: 'muhammad-ali', from: 'muhammad', to: 'ali', type: 'kinship', label: 'Cousin & Son-in-Law', structural: true },
  { id: 'muhammad-abu-bakr', from: 'muhammad', to: 'abu-bakr', type: 'succession', label: 'Companion & 1st Caliph', structural: true },
  { id: 'muhammad-umar', from: 'muhammad', to: 'umar', type: 'succession', label: 'Companion & 2nd Caliph', structural: true },
  { id: 'muhammad-uthman', from: 'muhammad', to: 'uthman', type: 'succession', label: 'Son-in-Law & 3rd Caliph', structural: true },

  { id: 'fatimah-hasan', from: 'fatimah', to: 'hasan', type: 'direct', label: 'Son', structural: true },
  { id: 'fatimah-husayn', from: 'fatimah', to: 'husayn', type: 'direct', label: 'Son', structural: true },

  // Cross-lineage / kinship edges (non-structural, drawn gracefully when both endpoints are visible)
  { id: 'idris-nuh-kin', from: 'idris', to: 'nuh', type: 'bridge', label: 'Early Ancestor (Hist.)', structural: false },
  { id: 'musa-harun-bro', from: 'musa', to: 'harun', type: 'collateral', label: 'Brothers', structural: false },
  { id: 'ali-hasan', from: 'ali', to: 'hasan', type: 'direct', label: 'Father', structural: false },
  { id: 'ali-husayn', from: 'ali', to: 'husayn', type: 'direct', label: 'Father', structural: false },
  { id: 'fatimah-ali-marriage', from: 'fatimah', to: 'ali', type: 'kinship', label: 'Married', structural: false },
  { id: 'isa-muhammad-prophecy', from: 'isa', to: 'muhammad', type: 'succession', label: 'Foretold Ahmad ﷺ', structural: false },
];

export const FIGURES_BY_ID = new Map(FIGURES.map((f) => [f.id, f]));

export const STRUCTURAL_CHILDREN = new Map<string, string[]>();
for (const edge of EDGES) {
  if (!edge.structural) continue;
  const arr = STRUCTURAL_CHILDREN.get(edge.from) ?? [];
  arr.push(edge.to);
  STRUCTURAL_CHILDREN.set(edge.from, arr);
}

export function getAllDescendants(nodeId: string): string[] {
  const result: string[] = [];
  const stack = [...(STRUCTURAL_CHILDREN.get(nodeId) ?? [])];
  while (stack.length > 0) {
    const id = stack.pop()!;
    result.push(id);
    const children = STRUCTURAL_CHILDREN.get(id);
    if (children) stack.push(...children);
  }
  return result;
}

export function getAncestorsPath(nodeId: string): Set<string> {
  const set = new Set<string>();
  let current = FIGURES_BY_ID.get(nodeId);
  while (current) {
    set.add(current.id);
    if (!current.primaryParentId) break;
    current = FIGURES_BY_ID.get(current.primaryParentId);
  }
  return set;
}
