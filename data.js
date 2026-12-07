const SURAHS_META = [
  { number: 1, name: "الفاتحة", ayahs: 7, revelation: "مكية" },
  { number: 2, name: "البقرة", ayahs: 286, revelation: "مدنية" },
  { number: 3, name: "آل عمران", ayahs: 200, revelation: "مدنية" },
  { number: 4, name: "النساء", ayahs: 176, revelation: "مدنية" },
  { number: 5, name: "المائدة", ayahs: 120, revelation: "مدنية" },
  { number: 6, name: "الأنعام", ayahs: 165, revelation: "مكية" },
  { number: 7, name: "الأعراف", ayahs: 206, revelation: "مكية" },
  { number: 8, name: "الأنفال", ayahs: 75, revelation: "مدنية" },
  { number: 9, name: "التوبة", ayahs: 129, revelation: "مدنية" },
  { number: 10, name: "يونس", ayahs: 109, revelation: "مكية" },
  { number: 11, name: "هود", ayahs: 123, revelation: "مكية" },
  { number: 12, name: "يوسف", ayahs: 111, revelation: "مكية" },
  { number: 13, name: "الرعد", ayahs: 43, revelation: "مدنية" },
  { number: 14, name: "إبراهيم", ayahs: 52, revelation: "مكية" },
  { number: 15, name: "الحجر", ayahs: 99, revelation: "مكية" },
  { number: 16, name: "النحل", ayahs: 128, revelation: "مكية" },
  { number: 17, name: "الإسراء", ayahs: 111, revelation: "مكية" },
  { number: 18, name: "الكهف", ayahs: 110, revelation: "مكية" },
  { number: 19, name: "مريم", ayahs: 98, revelation: "مكية" },
  { number: 20, name: "طه", ayahs: 135, revelation: "مكية" },
  { number: 21, name: "الأنبياء", ayahs: 112, revelation: "مكية" },
  { number: 22, name: "الحج", ayahs: 78, revelation: "مدنية" },
  { number: 23, name: "المؤمنون", ayahs: 118, revelation: "مكية" },
  { number: 24, name: "النور", ayahs: 64, revelation: "مدنية" },
  { number: 25, name: "الفرقان", ayahs: 77, revelation: "مكية" },
  { number: 26, name: "الشعراء", ayahs: 227, revelation: "مكية" },
  { number: 27, name: "النمل", ayahs: 93, revelation: "مكية" },
  { number: 28, name: "القصص", ayahs: 88, revelation: "مكية" },
  { number: 29, name: "العنكبوت", ayahs: 69, revelation: "مكية" },
  { number: 30, name: "الروم", ayahs: 60, revelation: "مكية" },
  { number: 31, name: "لقمان", ayahs: 34, revelation: "مكية" },
  { number: 32, name: "السجدة", ayahs: 30, revelation: "مكية" },
  { number: 33, name: "الأحزاب", ayahs: 73, revelation: "مدنية" },
  { number: 34, name: "سبأ", ayahs: 54, revelation: "مكية" },
  { number: 35, name: "فاطر", ayahs: 45, revelation: "مكية" },
  { number: 36, name: "يس", ayahs: 83, revelation: "مكية" },
  { number: 37, name: "الصافات", ayahs: 182, revelation: "مكية" },
  { number: 38, name: "ص", ayahs: 88, revelation: "مكية" },
  { number: 39, name: "الزمر", ayahs: 75, revelation: "مكية" },
  { number: 40, name: "غافر", ayahs: 85, revelation: "مكية" },
  { number: 41, name: "فصلت", ayahs: 54, revelation: "مكية" },
  { number: 42, name: "الشورى", ayahs: 53, revelation: "مكية" },
  { number: 43, name: "الزخرف", ayahs: 89, revelation: "مكية" },
  { number: 44, name: "الدخان", ayahs: 59, revelation: "مكية" },
  { number: 45, name: "الجاثية", ayahs: 37, revelation: "مكية" },
  { number: 46, name: "الأحقاف", ayahs: 35, revelation: "مكية" },
  { number: 47, name: "محمد", ayahs: 38, revelation: "مدنية" },
  { number: 48, name: "الفتح", ayahs: 29, revelation: "مدنية" },
  { number: 49, name: "الحجرات", ayahs: 18, revelation: "مدنية" },
  { number: 50, name: "ق", ayahs: 45, revelation: "مكية" },
  { number: 51, name: "الذاريات", ayahs: 60, revelation: "مكية" },
  { number: 52, name: "الطور", ayahs: 49, revelation: "مكية" },
  { number: 53, name: "النجم", ayahs: 62, revelation: "مكية" },
  { number: 54, name: "القمر", ayahs: 55, revelation: "مكية" },
  { number: 55, name: "الرحمن", ayahs: 78, revelation: "مدنية" },
  { number: 56, name: "الواقعة", ayahs: 96, revelation: "مكية" },
  { number: 57, name: "الحديد", ayahs: 29, revelation: "مدنية" },
  { number: 58, name: "المجادلة", ayahs: 22, revelation: "مدنية" },
  { number: 59, name: "الحشر", ayahs: 24, revelation: "مدنية" },
  { number: 60, name: "الممتحنة", ayahs: 13, revelation: "مدنية" },
  { number: 61, name: "الصف", ayahs: 14, revelation: "مدنية" },
  { number: 62, name: "الجمعة", ayahs: 11, revelation: "مدنية" },
  { number: 63, name: "المنافقون", ayahs: 11, revelation: "مدنية" },
  { number: 64, name: "التغابن", ayahs: 18, revelation: "مدنية" },
  { number: 65, name: "الطلاق", ayahs: 12, revelation: "مدنية" },
  { number: 66, name: "التحريم", ayahs: 12, revelation: "مدنية" },
  { number: 67, name: "الملك", ayahs: 30, revelation: "مكية" },
  { number: 68, name: "القلم", ayahs: 52, revelation: "مكية" },
  { number: 69, name: "الحاقة", ayahs: 52, revelation: "مكية" },
  { number: 70, name: "المعارج", ayahs: 44, revelation: "مكية" },
  { number: 71, name: "نوح", ayahs: 28, revelation: "مكية" },
  { number: 72, name: "الجن", ayahs: 28, revelation: "مكية" },
  { number: 73, name: "المزمل", ayahs: 20, revelation: "مكية" },
  { number: 74, name: "المدثر", ayahs: 56, revelation: "مكية" },
  { number: 75, name: "القيامة", ayahs: 40, revelation: "مكية" },
  { number: 76, name: "الإنسان", ayahs: 31, revelation: "مدنية" },
  { number: 77, name: "المرسلات", ayahs: 50, revelation: "مكية" },
  { number: 78, name: "النبأ", ayahs: 40, revelation: "مكية" },
  { number: 79, name: "النازعات", ayahs: 46, revelation: "مكية" },
  { number: 80, name: "عبس", ayahs: 42, revelation: "مكية" },
  { number: 81, name: "التكوير", ayahs: 29, revelation: "مكية" },
  { number: 82, name: "الانفطار", ayahs: 19, revelation: "مكية" },
  { number: 83, name: "المطففين", ayahs: 36, revelation: "مكية" },
  { number: 84, name: "الانشقاق", ayahs: 25, revelation: "مكية" },
  { number: 85, name: "البروج", ayahs: 22, revelation: "مكية" },
  { number: 86, name: "الطارق", ayahs: 17, revelation: "مكية" },
  { number: 87, name: "الأعلى", ayahs: 19, revelation: "مكية" },
  { number: 88, name: "الغاشية", ayahs: 26, revelation: "مكية" },
  { number: 89, name: "الفجر", ayahs: 30, revelation: "مكية" },
  { number: 90, name: "البلد", ayahs: 20, revelation: "مكية" },
  { number: 91, name: "الشمس", ayahs: 15, revelation: "مكية" },
  { number: 92, name: "الليل", ayahs: 21, revelation: "مكية" },
  { number: 93, name: "الضحى", ayahs: 11, revelation: "مكية" },
  { number: 94, name: "الشرح", ayahs: 8, revelation: "مكية" },
  { number: 95, name: "التين", ayahs: 8, revelation: "مكية" },
  { number: 96, name: "العلق", ayahs: 19, revelation: "مكية" },
  { number: 97, name: "القدر", ayahs: 5, revelation: "مكية" },
  { number: 98, name: "البينة", ayahs: 8, revelation: "مدنية" },
  { number: 99, name: "الزلزلة", ayahs: 8, revelation: "مدنية" },
  { number: 100, name: "العاديات", ayahs: 11, revelation: "مكية" },
  { number: 101, name: "القارعة", ayahs: 11, revelation: "مكية" },
  { number: 102, name: "التكاثر", ayahs: 8, revelation: "مكية" },
  { number: 103, name: "العصر", ayahs: 3, revelation: "مكية" },
  { number: 104, name: "الهمزة", ayahs: 9, revelation: "مكية" },
  { number: 105, name: "الفيل", ayahs: 5, revelation: "مكية" },
  { number: 106, name: "قريش", ayahs: 4, revelation: "مكية" },
  { number: 107, name: "الماعون", ayahs: 7, revelation: "مكية" },
  { number: 108, name: "الكوثر", ayahs: 3, revelation: "مكية" },
  { number: 109, name: "الكافرون", ayahs: 6, revelation: "مكية" },
  { number: 110, name: "النصر", ayahs: 3, revelation: "مدنية" },
  { number: 111, name: "المسد", ayahs: 5, revelation: "مكية" },
  { number: 112, name: "الإخلاص", ayahs: 4, revelation: "مكية" },
  { number: 113, name: "الفلق", ayahs: 5, revelation: "مكية" },
  { number: 114, name: "الناس", ayahs: 6, revelation: "مكية" }
];

const ADHKAR_DATA = {
  morning: [
    {
      id: "m1",
      text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
      repeat: 1,
      note: "أذكار الصباح المأثورة"
    },
    {
      id: "m2",
      text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
      repeat: 1,
      note: "رواه الترمذي"
    },
    {
      id: "m3",
      text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
      repeat: 1,
      note: "سيد الاستغفار"
    },
    {
      id: "m4",
      text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",
      repeat: 1,
      note: "يقال عند الصباح"
    },
    {
      id: "m5",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",
      repeat: 3,
      note: "رواه مسلم"
    },
    {
      id: "m6",
      text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
      repeat: 3,
      note: "لم يضره شيء بإذن الله"
    },
    {
      id: "m7",
      text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.",
      repeat: 3,
      note: "كان حقًا على الله أن يرضيه"
    },
    {
      id: "m8",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
      repeat: 100,
      note: "حطت خطاياه وإن كانت مثل زبد البحر"
    }
  ],
  evening: [
    {
      id: "e1",
      text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
      repeat: 1,
      note: "أذكار المساء المأثورة"
    },
    {
      id: "e2",
      text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",
      repeat: 1,
      note: "رواه الترمذي"
    },
    {
      id: "e3",
      text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
      repeat: 3,
      note: "لم تضره حمة تلك الليلة"
    },
    {
      id: "e4",
      text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
      repeat: 3,
      note: "رواه أبو داود والترمذي"
    },
    {
      id: "e5",
      text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.",
      repeat: 4,
      note: "أعتقه الله من النار"
    },
    {
      id: "e6",
      text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.",
      repeat: 3,
      note: "رواه أبو داود والترمذي"
    },
    {
      id: "e7",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
      repeat: 100,
      note: "في الصباح والمساء"
    }
  ]
};

const RUQYAH_DATA = [
  {
    id: "r1",
    title: "سورة الفاتحة",
    text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ (1) الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ (2) الرَّحْمَٰنِ الرَّحِيمِ (3) مَالِكِ يَوْمِ الدِّينِ (4) إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ (5) اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ (6) صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ (7).",
    repeat: 3,
    note: "الرقية بها ثابتة في الصحيحين"
  },
  {
    id: "r2",
    title: "آية الكرسي (البقرة: ٢٥٥)",
    text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",
    repeat: 1,
    note: "حرز عظيم بإذن الله"
  },
  {
    id: "r3",
    title: "المعوذات (الإخلاص والفلق والناس)",
    text: "قُلْ هُوَ اللَّهُ أَحَدٌ * اللَّهُ الصَّمَدُ * لَمْ يَلِدْ وَلَمْ يُولَدْ * وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ. / قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ * مِنْ شَرِّ مَا خَلَقَ * وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ * وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ * وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ. / قُلْ أَعُوذُ بِرَبِّ النَّاسِ * مَلِكِ النَّاسِ * إِلَٰهِ النَّاسِ * مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ * الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ * مِنَ الْجِنَّةِ وَالنَّاسِ.",
    repeat: 3,
    note: "تكفيك من كل شيء"
  },
  {
    id: "r4",
    title: "دعاء الشفاء المأثور",
    text: "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.",
    repeat: 3,
    note: "متفق عليه"
  },
  {
    id: "r5",
    title: "رقية النبي صلى الله عليه وسلم",
    text: "بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ.",
    repeat: 3,
    note: "رواه مسلم"
  }
];
