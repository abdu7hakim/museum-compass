export type LessonBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'callout'; text: string }
  | { type: 'table'; label?: string; caption?: string; headers: string[]; rows: string[][] }

export type WeeklyLesson = {
  id: string
  weekNumber: string
  eyebrow: string
  title: string
  summary: string
  docxTitle: string
  docxHref: string
  docxSizeLabel: string
  moduleTag: string
  documentTitle: string
  objective: string
  keyTerms: string[]
  blocks: LessonBlock[]
}

export const weeklyLessons: WeeklyLesson[] = [
  {
    "id": "week-01",
    "weekNumber": "001",
    "eyebrow": "KIRISH",
    "title": "1-hafta · Kursga kirish",
    "summary": "Talaba muzey pedagogikasining predmeti va vazifalarini izohlay oladi, muzeyning o‘rganish muhiti sifatidagi o‘ziga xosligini ko‘rsatib beradi, sohaga oid me’yoriy hujjatlarni biladi va kursning 12 haftalik tuzilishi bilan tanishadi.",
    "docxTitle": "01-hafta_Kursga_kirish.docx",
    "docxHref": "/materials/01-hafta_Kursga_kirish.docx",
    "docxSizeLabel": "43 KB",
    "moduleTag": "1-MAVZU",
    "documentTitle": "MUZEY PEDAGOGIKASI VA «MUZEY–KOMPAS» KURSIGA KIRISH",
    "objective": "Talaba muzey pedagogikasining predmeti va vazifalarini izohlay oladi, muzeyning o‘rganish muhiti sifatidagi o‘ziga xosligini ko‘rsatib beradi, sohaga oid me’yoriy hujjatlarni biladi va kursning 12 haftalik tuzilishi bilan tanishadi.",
    "keyTerms": [
      "muzey",
      "muzey pedagogikasi",
      "eksponat",
      "ekspozitsiya",
      "muzey kommunikatsiyasi",
      "elektron portfolio"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Muzey tushunchasi va uning ta’limiy vazifasi"
      },
      {
        "type": "paragraph",
        "text": "Muzey insoniyat va muayyan xalqning moddiy hamda ma’naviy madaniyatini asl ashyolar orqali saqlaydigan, o‘rganadigan va namoyish etadigan ijtimoiy-madaniy institutdir. Xalqaro muzeylar kengashi (ICOM) 2022-yilda qabul qilgan ta’rifda muzeyning jamiyatga xizmat qilishi, ochiq va inklyuziv bo‘lishi, ta’lim, zavq, mulohaza va bilim almashinuvi uchun turli tajribalarni taqdim etishi alohida ta’kidlangan [1]. Demak, zamonaviy muzey faqat buyum saqlanadigan joy emas, odamlar o‘rtasida madaniy muloqot kechadigan makondir."
      },
      {
        "type": "paragraph",
        "text": "Respublikamiz qonunchiligida ham muzeyning ta’limiy vazifasi aniq belgilangan. «Muzeylar to‘g‘risida»gi Qonunga ko‘ra, madaniy, ma’rifiy va ta’lim faoliyatini amalga oshirish muzeylarni tashkil etishning asosiy maqsadlaridan biridir; davlat muzeylari esa muzey ashyolaridan ilmiy, madaniy, ma’rifiy va ta’lim maqsadlarida foydalanilishini ta’minlashi shart [2]. «Ta’lim to‘g‘risida»gi Qonunda ta’lim va tarbiyaga milliy hamda umuminsoniy qadriyatlarni singdirish ta’lim sohasining asosiy prinsiplaridan biri sifatida mustahkamlangan [3]."
      },
      {
        "type": "paragraph",
        "text": "So‘nggi yillarda qabul qilingan hujjatlar bu yo‘nalishni amaliy jihatdan mustahkamladi. Vazirlar Mahkamasining 975-son qarori bilan 2017–2027-yillarda davlat muzeylari faoliyatini takomillashtirish dasturi tasdiqlandi [4]. Prezidentning PQ-261-son qarorida muzeylar faoliyatini raqamlashtirish, noyob ashyolarning 3D ko‘rinishlarini elektron katalogga joylashtirish hamda o‘quvchi va talabalarning muzeylarga tashriflarini qamrab oluvchi «Moziyga sayohat» dasturi nazarda tutilgan [5]. Oliy ta’lim tizimini 2030-yilgacha rivojlantirish konsepsiyasida esa amaliy ko‘nikmalarni shakllantirishga yo‘naltirilgan ta’limga o‘tish va ma’naviy-ma’rifiy ishlar ta’sirchanligini oshirish vazifasi qo‘yilgan [6]."
      },
      {
        "type": "heading",
        "text": "2. Muzey pedagogikasining predmeti va vazifalari"
      },
      {
        "type": "paragraph",
        "text": "Muzey pedagogikasi muzey vositasida ta’lim va tarbiya berishning nazariyasi va amaliyotidir. B.A.Stolyarov uni pedagogika, psixologiya va muzeyshunoslik tutashuvida shakllangan fanlararo soha sifatida talqin qiladi [7]. Uning predmeti – muzey muhitida kechadigan pedagogik jarayon, ya’ni inson bilan muzey predmeti, ekspozitsiya va muzey xodimi o‘rtasidagi o‘zaro ta’sir."
      },
      {
        "type": "paragraph",
        "text": "Muzey pedagogikasining asosiy vazifalari quyidagilardan iborat:"
      },
      {
        "type": "paragraph",
        "text": "– madaniy merosni ta’lim oluvchiga tushunarli shaklda yetkazish va unga qadriyatli munosabatni shakllantirish;"
      },
      {
        "type": "paragraph",
        "text": "– muzey predmetini mustaqil «o‘qish», ya’ni undagi belgilarni kuzatish, talqin qilish va manbalar bilan tekshirish ko‘nikmasini rivojlantirish;"
      },
      {
        "type": "paragraph",
        "text": "– muzeyda turli qarashlar o‘rtasida muloqotni tashkil etish;"
      },
      {
        "type": "paragraph",
        "text": "– muzey materialini maktab darslari va tarbiyaviy ishlar bilan bog‘lash;"
      },
      {
        "type": "paragraph",
        "text": "– muzey resurslaridan foydalanadigan o‘qituvchilarni tayyorlash."
      },
      {
        "type": "paragraph",
        "text": "M.Yu.Yuxnevich muzeyning madaniy-ta’limiy faoliyatida ekskursiya, ma’ruza, konsultatsiya, to‘garak, klub, tanlov, uchrashuv, kecha, bayram va o‘yin kabi bazaviy shakllarni ajratadi [8]. Bo‘lajak o‘qituvchilar bilan ishlashda bu shakllar talabaning faollik darajasiga qarab tanlanadi: ma’ruzada talaba asosan tinglovchi bo‘lsa, to‘garak, tanlov va o‘yinda faol ishtirokchiga aylanadi."
      },
      {
        "type": "heading",
        "text": "3. Muzey qanday o‘rganish muhiti?"
      },
      {
        "type": "paragraph",
        "text": "Muzeydagi o‘rganishni tushuntiruvchi uchta nazariy qarash platformamiz uchun tayanch hisoblanadi. G.Hein konstruktivistik yondashuvida muzey tashrif buyuruvchiga tayyor bilim bermaydi: bilim shaxsning avvalgi tajribasi yangi taassurot bilan to‘qnashgan joyda quriladi [9]. J.Falk va L.Dierking muzeydagi o‘rganishni shaxsiy, ijtimoiy-madaniy va jismoniy kontekstlarning o‘zaro ta’siri bilan izohlaydi: talabaning qiziqishi va oldingi bilimi, guruhdagi muloqot hamda ekspozitsiya makonining o‘zi natijaga birdek ta’sir qiladi [10]. E.Hooper-Greenhill esa zamonaviy muzeyni bilim uzatuvchi muassasa emas, ma’no birgalikda yaratiladigan kommunikatsiya makoni deb biladi [11]."
      },
      {
        "type": "paragraph",
        "text": "Ushbu qarashlardan muhim amaliy xulosa kelib chiqadi: muzeyga borishning o‘zi o‘rganishni kafolatlamaydi. Talaba eksponat yonidagi yorliqni o‘qib, ekskursovodni tinglab qaytsa, muzey tajribasi bir martalik taassurot bo‘lib qoladi. Muzey haqiqiy o‘rganish muhitiga aylanishi uchun talaba savol qo‘yishi, kuzatishi, bahslashishi va oxirida biror mahsulot yaratishi kerak."
      },
      {
        "type": "table",
        "label": "1.1-jadval",
        "caption": "Auditoriya va muzey mashg‘ulotlarining qiyosiy tavsifi",
        "headers": [
          "Ko‘rsatkich",
          "Auditoriya mashg‘uloti",
          "Muzey mashg‘uloti"
        ],
        "rows": [
          [
            "Bilim manbai",
            "Darslik, ma’ruza, ikkilamchi matn",
            "Asl obyekt, ekspozitsiya, birlamchi manba"
          ],
          [
            "Talabaning roli",
            "Ko‘proq axborotni qabul qiluvchi",
            "Kuzatuvchi, tadqiqotchi, talqin qiluvchi"
          ],
          [
            "O‘qituvchining roli",
            "Bilimni bayon etuvchi",
            "Fasilitator, muloqotni yo‘naltiruvchi"
          ],
          [
            "Muloqot turi",
            "Asosan «o‘qituvchi – talaba»",
            "«Talaba – obyekt – guruh – muzey xodimi»"
          ],
          [
            "Idrok kanallari",
            "Asosan og‘zaki va vizual",
            "Vizual, makoniy, hissiy, ba’zan taktil"
          ],
          [
            "Natija",
            "Bilim va reproduktiv ko‘nikma",
            "Talqin, shaxsiy pozitsiya, pedagogik mahsulot"
          ],
          [
            "Baholash asosi",
            "Javobning to‘g‘riligi",
            "Dalil, jarayon, mahsulot va refleksiya"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Bu qiyos auditoriya mashg‘ulotini kamsitish uchun berilmagan. Nazariy bilim auditoriyada tizimlashtiriladi, muzey esa uni madaniy voqelik bilan sinab ko‘rish maydoniga aylanadi. Ikki muhit bir-birini to‘ldirgandagina kutilgan natijaga erishiladi."
      },
      {
        "type": "heading",
        "text": "4. Nima uchun muzey pedagogikasi bo‘lajak o‘qituvchiga kerak?"
      },
      {
        "type": "paragraph",
        "text": "Bo‘lajak o‘qituvchi muzeyda bir vaqtning o‘zida ikki pozitsiyada turadi. U o‘rganuvchi sifatida eksponat bilan ishlaydi va shu bilan birga bo‘lajak o‘qituvchi sifatida bu ishning qanday tashkil etilganini kuzatadi. Ekspozitsiyaning tuzilishi, yorliq matnining ixchamligi, muzey pedagogining savol berish usuli unga metodik namuna bo‘ladi. A.Cuenca va L.Gilbert muzeydagi amaliyotni maktab sinfiga o‘xshash (analog) o‘rganish maydoni deb baholaydi: talaba unda o‘qitish tajribasini sinfdan tashqarida, ammo unga yaqin sharoitda orttiradi [12]."
      },
      {
        "type": "paragraph",
        "text": "O‘zbekistonning muzey tarmog‘i bu jihatdan katta imkoniyatlarga ega: O‘zbekiston tarixi davlat muzeyi, Temuriylar tarixi davlat muzeyi, Amaliy san’at va hunarmandchilik tarixi davlat muzeyi, Alisher Navoiy nomidagi Davlat adabiyot muzeyi, I.V.Savitskiy nomidagi Qoraqalpog‘iston Respublikasi Davlat san’at muzeyi, Xiva, Buxoro va Samarqanddagi muzey-qo‘riqxonalar, viloyat o‘lkashunoslik muzeylari va maktab muzeylari. Bo‘lajak o‘qituvchilarning aksariyati o‘zi tahsil olgan hududda ishlashini hisobga olsak, mahalliy muzey va mahalla tarixiga oid materiallar ular uchun eng ko‘p murojaat qilinadigan manbaga aylanadi."
      },
      {
        "type": "heading",
        "text": "5. Kurs qanday tuzilgan?"
      },
      {
        "type": "paragraph",
        "text": "Kurs 12 haftaga mo‘ljallangan va «MUZEY–KOMPAS» modelining K–O–M–P–A–S algoritmi asosida qurilgan. Har bir hafta nazariy mavzu, real yoki virtual muzeydagi amaliy topshiriq va elektron portfolioga yuklanadigan mahsulotdan iborat. Mashg‘ulotlar uch qismli tuzilishga ega: tashrifdan oldin (virtual kolleksiya va savollar), tashrif davomida (obyektni kuzatish va muloqot) va tashrifdan keyin (mahsulot yaratish va refleksiya)."
      },
      {
        "type": "table",
        "label": "1.2-jadval",
        "caption": "Kursning 12 haftalik tuzilishi",
        "headers": [
          "Hafta",
          "Mavzu",
          "K–O–M–P–A–S bosqichi",
          "Asosiy mahsulot"
        ],
        "rows": [
          [
            "1",
            "Muzey pedagogikasi va kursga kirish",
            "K – kontekst va diagnostika",
            "Kirish diagnostikasi"
          ],
          [
            "2",
            "«MUZEY–KOMPAS» modeli va K–O–M–P–A–S algoritmi",
            "K",
            "Individual o‘quv savoli"
          ],
          [
            "3",
            "Ijtimoiy-madaniy kompetentlik, madaniy identitet va stereotiplar",
            "K",
            "Madaniy avtobiografiya"
          ],
          [
            "4",
            "Muzey obyektini daliliy o‘qish",
            "O – obyektni daliliy o‘qish",
            "Obyekt tahlili protokoli"
          ],
          [
            "5",
            "Talqin, sukut va ko‘p ovozlilik",
            "O",
            "Qarshi-yorliq"
          ],
          [
            "6",
            "«MULOQOT–7» fasilitativ texnologiyasi",
            "M – madaniyatlararo muloqot",
            "Muloqot xaritasi"
          ],
          [
            "7",
            "Muzeyda dala mashg‘uloti: didaktik imkoniyatlar va hamkorlik",
            "M",
            "Dala kundaligi"
          ],
          [
            "8",
            "Virtual muzey va raqamli obyekt pasporti",
            "P – partisipativ mini-kuratorlik",
            "Raqamli obyekt pasporti"
          ],
          [
            "9",
            "Hamkorlikdagi kuratorlik va ekspozitsiyani loyihalash",
            "P",
            "Ekspozitsiya prototipi"
          ],
          [
            "10",
            "Etika, huquq, qulaylik va sifat tekshiruvi",
            "A – aks-refleksiya va baholash",
            "Qayta ishlangan mahsulot"
          ],
          [
            "11",
            "Pedagogik transfer va maktabda pilot sinov",
            "S – sinf va hamjamiyatga transfer",
            "Pilot bayonnomasi, mikrodars"
          ],
          [
            "12",
            "Baholash va refleksiya: kompetentlik profili",
            "S",
            "Portfolio himoyasi, transfer kartasi"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Birinchi haftada kirish diagnostikasi o‘tkaziladi. U baho qo‘yish uchun emas, sizning boshlang‘ich tajribangiz va qiziqishlaringizni aniqlash, topshiriqlarni shunga moslashtirish uchun kerak. Kurs yakunidagi natijalar aynan shu boshlang‘ich profil bilan solishtiriladi."
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Muzey pedagogikasi muzey muhitida ta’lim-tarbiyani tashkil etish nazariyasi va amaliyotidir. Bo‘lajak o‘qituvchi uchun uning ahamiyati shundaki, muzey asl obyekt bilan ishlash, turli qarashlar o‘rtasida muloqot qilish va o‘rganilganni pedagogik mahsulotga aylantirish imkonini beradi. Kurs shu imkoniyatlarni 12 hafta davomida bosqichma-bosqich ro‘yobga chiqarishga qaratilgan."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Muzey pedagogikasining predmeti nima va u qaysi fanlar tutashuvida shakllangan?"
      },
      {
        "type": "paragraph",
        "text": "2. «Muzeylar to‘g‘risida»gi Qonunda muzeyning ta’limiy vazifasi qanday belgilangan?"
      },
      {
        "type": "paragraph",
        "text": "3. G.Hein, J.Falk – L.Dierking va E.Hooper-Greenhill qarashlarining umumiy jihati nimada?"
      },
      {
        "type": "paragraph",
        "text": "4. Nima uchun muzeyga bir martalik tashrif kompetentlikni rivojlantirishga yetarli emas?"
      },
      {
        "type": "paragraph",
        "text": "5. Bo‘lajak o‘qituvchi muzeyda qaysi ikki pozitsiyada bo‘ladi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Platformadagi kirish diagnostikasini bajaring. So‘ng o‘z hududingizdagi bitta muzey haqida 1 betlik tavsif tayyorlang: muzey profili, asosiy ekspozitsiyalari, faningizga oid 3 ta eksponat va ulardan darsda foydalanish g‘oyasi."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. International Council of Museums (ICOM). Museum Definition. Prague, 24 August 2022 [Elektron manba]. URL: https://icom.museum/en/resources/standards-guidelines/museum-definition/."
      },
      {
        "type": "paragraph",
        "text": "2. O‘zbekiston Respublikasining «Muzeylar to‘g‘risida»gi Qonuni, O‘RQ-177-son, 12.09.2008 (O‘RQ-732-son Qonun bilan kiritilgan o‘zgartish va qo‘shimchalar bilan, 26.11.2021) // Qonun hujjatlari ma’lumotlari milliy bazasi (lex.uz)."
      },
      {
        "type": "paragraph",
        "text": "3. O‘zbekiston Respublikasining «Ta’lim to‘g‘risida»gi Qonuni, O‘RQ-637-son, 23.09.2020 // Qonun hujjatlari ma’lumotlari milliy bazasi (lex.uz)."
      },
      {
        "type": "paragraph",
        "text": "4. O‘zbekiston Respublikasi Vazirlar Mahkamasining 2017-yil 11-dekabrdagi 975-son qarori // lex.uz."
      },
      {
        "type": "paragraph",
        "text": "5. O‘zbekiston Respublikasi Prezidentining «Muzeylarda xizmatlar sohasini rivojlantirish chora-tadbirlari to‘g‘risida»gi PQ-261-son qarori, 27.05.2022 // lex.uz."
      },
      {
        "type": "paragraph",
        "text": "6. O‘zbekiston Respublikasi Prezidentining «O‘zbekiston Respublikasi oliy ta’lim tizimini 2030-yilgacha rivojlantirish konsepsiyasini tasdiqlash to‘g‘risida»gi PF-5847-son Farmoni, 08.10.2019 // lex.uz."
      },
      {
        "type": "paragraph",
        "text": "7. Столяров Б.А. Музейная педагогика: история, теория, практика: учебное пособие. Москва: Высшая школа, 2004."
      },
      {
        "type": "paragraph",
        "text": "8. Юхневич М.Ю. Я поведу тебя в музей: учебное пособие по музейной педагогике. Москва: Российский институт культурологии, 2001."
      },
      {
        "type": "paragraph",
        "text": "9. Hein G.E. Learning in the Museum. London; New York: Routledge, 1998."
      },
      {
        "type": "paragraph",
        "text": "10. Falk J.H., Dierking L.D. Learning from Museums: Visitor Experiences and the Making of Meaning. Walnut Creek, CA: AltaMira Press, 2000."
      },
      {
        "type": "paragraph",
        "text": "11. Hooper-Greenhill E. Museums and Education: Purpose, Pedagogy, Performance. London; New York: Routledge, 2007."
      },
      {
        "type": "paragraph",
        "text": "12. Cuenca A., Gilbert L. The museum internship as an analogous learning space for preservice teacher education // Teaching and Teacher Education. 2019. Vol. 82. P. 86–95. DOI: 10.1016/j.tate.2019.03.010."
      }
    ]
  },
  {
    "id": "week-02",
    "weekNumber": "002",
    "eyebrow": "METODOLOGIYA",
    "title": "2-hafta · «MUZEY–KOMPAS» modeli va algoritmi",
    "summary": "Talaba «MUZEY–KOMPAS» modelining bloklari, yondashuvlari va tamoyillarini izohlay oladi, model subyektlarining vazifalarini farqlaydi va K–O–M–P–A–S algoritmining olti bosqichini tushuntira oladi.",
    "docxTitle": "02-hafta_MUZEY-KOMPAS_modeli_va_algoritm.docx",
    "docxHref": "/materials/02-hafta_MUZEY-KOMPAS_modeli_va_algoritm.docx",
    "docxSizeLabel": "45 KB",
    "moduleTag": "2-MAVZU",
    "documentTitle": "«MUZEY–KOMPAS» MODELI VA K–O–M–P–A–S ALGORITMI",
    "objective": "Talaba «MUZEY–KOMPAS» modelining bloklari, yondashuvlari va tamoyillarini izohlay oladi, model subyektlarining vazifalarini farqlaydi va K–O–M–P–A–S algoritmining olti bosqichini tushuntira oladi.",
    "keyTerms": [
      "pedagogik model",
      "blok",
      "metodologik yondashuv",
      "tamoyil",
      "subyekt",
      "RACI matritsasi",
      "algoritm",
      "iterativlik",
      "transfer"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Model nima uchun «kompas» deb nomlangan?"
      },
      {
        "type": "paragraph",
        "text": "Pedagogik model – pedagogik jarayonning maqsadi, mazmuni, ishtirokchilari, vositalari va natijasi o‘rtasidagi bog‘liqlikni soddalashtirilgan holda aks ettiruvchi tizim. «MUZEY–KOMPAS» bo‘lajak o‘qituvchilarda ijtimoiy-madaniy kompetentlikni muzey pedagogikasi vositasida rivojlantirishning tashkiliy-funksional modelidir. Nomdagi «kompas» metaforasi muzey obyekti bitta yakuniy ma’noga emas, dalil, qadriyat, turli ovozlar va pedagogik mas’uliyat o‘rtasida yo‘nalish topishga xizmat qilishini anglatadi."
      },
      {
        "type": "paragraph",
        "text": "Model alohida mashg‘ulot algoritmi yoki metodlar to‘plami emas. U «nima uchun, kim bilan, qanday sharoitda, qaysi jarayon va qanday dalil asosida?» degan savollarga javob beradi. MULOQOT–7 va V-MAKON–6 esa ushbu modelni amalga oshiradigan dialogik va raqamli texnologiyalardir [1; 2]."
      },
      {
        "type": "heading",
        "text": "2. Modelning tuzilishi"
      },
      {
        "type": "paragraph",
        "text": "Model beshta o‘zaro bog‘liq blokdan hamda ularni birlashtiruvchi teskari aloqa mexanizmidan iborat."
      },
      {
        "type": "table",
        "label": "2.1-jadval",
        "caption": "«MUZEY–KOMPAS» modelining bloklari",
        "headers": [
          "Blok",
          "Mazmuni",
          "Javob beradigan savol"
        ],
        "rows": [
          [
            "1. Maqsadli",
            "Ijtimoiy buyurtma, normativ asos, maqsad va vazifalar",
            "Nima uchun?"
          ],
          [
            "2. Metodologik",
            "5 komponent, 6 yondashuv, 5 tamoyil, pedagogik va psixologik omillar",
            "Qanday ilmiy asosda?"
          ],
          [
            "3. Tashkiliy-subyektli",
            "Universitet o‘qituvchisi, muzey pedagogi, talaba, maktab ustozi, IT va qulaylik mutaxassisi; rollar matritsasi",
            "Kim bilan?"
          ],
          [
            "4. Jarayon-texnologik",
            "K–O–M–P–A–S algoritmi, MULOQOT–7, V-MAKON–6, shakllar, vositalar, pedagogik shartlar",
            "Qanday?"
          ],
          [
            "5. Diagnostik-natijaviy",
            "5 mezon, 20 ko‘rsatkich, IMK, 4 daraja",
            "Qanday dalil bilan?"
          ],
          [
            "Teskari aloqa va barqarorlashtirish",
            "Talaba, muzey, maktab va ekspert fikri asosida qayta tahrir; keyingi sikl",
            "Qanday takomillashadi?"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Ijtimoiy buyurtma shundan iborat: madaniy xilma-xillik, axborot oqimining ko‘pligi va bahsli tarixiy talqinlar sharoitida jamiyatga dalilga tayangan, hurmatli muloqotni tashkil eta oladigan o‘qituvchi kerak. Modelning maqsadi – bo‘lajak o‘qituvchilarning ijtimoiy-madaniy kompetentligini muzey obyektlari bilan real va virtual faoliyat jarayonida daliliy talqin, hurmatli muloqot, hamkorlikdagi kuratorlik, autentik baholash va pedagogik transfer birligi asosida rivojlantirish. Maqsadning normativ asosini «Ta’lim to‘g‘risida»gi va «Muzeylar to‘g‘risida»gi qonunlar, PF-5847-son Farmon va PQ-261-son qaror tashkil etadi [3; 4; 5; 6]."
      },
      {
        "type": "heading",
        "text": "3. Metodologik yondashuvlar"
      },
      {
        "type": "paragraph",
        "text": "– Kompetensiyaviy yondashuv natijani talabaning real vaziyatdagi harakati va mahsuloti orqali belgilaydi [7; 8]."
      },
      {
        "type": "paragraph",
        "text": "– Aksiologik-madaniy yondashuv madaniy merosni «muzlatilgan qadriyat» emas, avlodlar, guruhlar va bugungi fuqarolik mas’uliyati o‘rtasidagi jonli munosabat sifatida ko‘radi."
      },
      {
        "type": "paragraph",
        "text": "– Germenevtik yondashuv obyektni moddiy belgi, tarixiy kontekst, hamjamiyat ovozi va bugungi tomoshabin tajribasi o‘rtasida yuzaga keladigan ma’no sifatida o‘qishni nazarda tutadi [9; 10]."
      },
      {
        "type": "paragraph",
        "text": "– Faoliyatli-loyihaviy yondashuv A.N.Leontev faoliyat nazariyasiga tayanadi: shaxs faoliyatda rivojlanadi, uning sifatlari faoliyat mahsulida namoyon bo‘ladi [11]."
      },
      {
        "type": "paragraph",
        "text": "– Fasilitativ-dialogik yondashuv o‘qituvchini tayyor bilim beruvchi emas, ishtirokchilar ovozini muvozanatlashtiruvchi va bahsni dalilga qaytaruvchi fasilitator sifatida belgilaydi [12; 13]."
      },
      {
        "type": "paragraph",
        "text": "– Raqamli-konstruktivistik yondashuv virtual muzeyda kontentni tomosha qilishdan ko‘ra uni tanlash, tekshirish va qayta loyihalashni ustuvor qo‘yadi [14; 15]."
      },
      {
        "type": "heading",
        "text": "4. Modelning tamoyillari"
      },
      {
        "type": "paragraph",
        "text": "1) Shaxsga yo‘naltirilganlik – har bir talabaning madaniy tajribasi, qiziqishi va tayyorgarligi hisobga olinadi. G.Hein ta’kidlaganidek, bilim avvalgi tajriba bilan yangi taassurot to‘qnashgan joyda quriladi [10]. Shu bois «K» bosqichida talabaning boshlang‘ich profili aniqlanadi."
      },
      {
        "type": "paragraph",
        "text": "2) Ijtimoiy-madaniy faollik – talaba tayyor ma’lumotni qabul qiluvchi emas, savol beradigan, izohlaydigan, bahslashadigan va talqinini taqdim etadigan ishtirokchi."
      },
      {
        "type": "paragraph",
        "text": "3) Subyektlik – talaba maqsad qo‘yishdan natijani baholashgacha o‘z faoliyatini ongli boshqaradi; u ketma-ket tadqiqotchi, muloqot ishtirokchisi va mini-kurator rollarini bajaradi [11; 16]."
      },
      {
        "type": "paragraph",
        "text": "4) Tizimlilik – maqsad, mazmun, subyektlar, texnologiya, diagnostika va natija izchil bog‘lanadi; har bir faoliyat aniq kompetentlik ko‘rsatkichiga xizmat qiladi [1]."
      },
      {
        "type": "paragraph",
        "text": "5) Fanlararo aloqadorlik – muzey materiali o‘z fani doirasida va boshqa fanlar bilan bog‘langan holda qo‘llanadi [17]."
      },
      {
        "type": "paragraph",
        "text": "Jarayonga pedagogik omillar (muzey muhiti, o‘qituvchi va muzey pedagogining faoliyati, topshiriqlar tuzilishi, baholash tizimi, hamkorlik) va psixologik omillar (motivatsiya, oldingi madaniy tajriba va stereotiplar, empatiya, refleksiv qobiliyat) ta’sir qiladi [18]. Pedagogik omillar jarayonni boshlab beradi, ammo talabada ichki motivatsiya va refleksiya shakllanmasa, muzey tajribasi bir martalik taassurot bo‘lib qoladi [19]."
      },
      {
        "type": "heading",
        "text": "5. Model subyektlari va ularning hamkorligi"
      },
      {
        "type": "paragraph",
        "text": "Universitet o‘qituvchisi kompetentlik maqsadlari, dastur, diagnostika va transfer uchun javob beradi. Muzey pedagogi obyektning ilmiy ishonchliligi, ekspozitsiya etikasi va muzeydagi faoliyatni ta’minlaydi. Talaba tadqiqotchi, muloqot ishtirokchisi va mini-kurator rollarini bajaradi. Maktab ustozi talaba mahsulotining o‘quvchilar yoshiga mosligini sinaydi. IT va qulaylik mutaxassisi raqamli mahsulotning texnik sifati va hamma uchun qulayligi bo‘yicha maslahat beradi."
      },
      {
        "type": "table",
        "label": "2.2-jadval",
        "caption": "Subyektlar o‘rtasida rollarning taqsimlanishi (RACI)",
        "headers": [
          "Faoliyat",
          "Universitet o‘qituvchisi",
          "Muzey pedagogi",
          "Talaba",
          "Maktab ustozi",
          "IT/qulaylik mutaxassisi"
        ],
        "rows": [
          [
            "Kompetentlik maqsadi va rubrikani belgilash",
            "A/R",
            "C",
            "I",
            "C",
            "C"
          ],
          [
            "Obyekt va manba tanlash, ilmiy tekshiruv",
            "C",
            "A/R",
            "R",
            "I",
            "I"
          ],
          [
            "MULOQOT–7 sessiyasini o‘tkazish",
            "A/C",
            "C",
            "R",
            "I",
            "I"
          ],
          [
            "Virtual ekspozitsiya va obyekt pasporti",
            "A/C",
            "C",
            "R",
            "C",
            "C/R"
          ],
          [
            "Maktab auditoriyasida pilot sinov",
            "C",
            "C",
            "R",
            "A/R",
            "C"
          ],
          [
            "Autentik baholash va elektron portfolio",
            "A/R",
            "C",
            "R",
            "C",
            "C"
          ],
          [
            "Etika, huquq va qulaylik tekshiruvi",
            "A",
            "R",
            "R",
            "C",
            "R"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Izoh: A – yakuniy javobgar; R – bevosita bajaruvchi; C – maslahat beruvchi; I – xabardor qilinuvchi."
      },
      {
        "type": "paragraph",
        "text": "Hamkorlik semestr boshida universitet va muzey kelishib oladigan «pedagogik buyurtma» hujjati bilan rasmiylashtiriladi. Unda modul natijalari, talabalar soni, tanlanadigan obyektlar, muzey xodimining roli, suratga olish va nashr shartlari, vaqt jadvali hamda yakuniy mahsulot ko‘rsatiladi. Bu tartib hamkorlikning bir martalik ekskursiyaga aylanib qolishining oldini oladi."
      },
      {
        "type": "heading",
        "text": "6. Algoritmning mohiyati"
      },
      {
        "type": "paragraph",
        "text": "«KOMPAS» so‘zining olti harfi jarayonning olti majburiy bosqichini ifodalaydi. Bosqichlar ketma-ket boshlanadi, biroq algoritm aylanma (iterativ) xarakterga ega: baholash natijasi kontekstni qayta aniqlashga, auditoriya fikri esa obyekt tanlovi va talqinni qayta qurishga olib keladi. Har bir bosqichda barcha komponentlar ishga tushadi, lekin ulardan biri yetakchi bo‘ladi."
      },
      {
        "type": "table",
        "label": "2.3-jadval",
        "caption": "«MUZEY–KOMPAS» jarayon algoritmi",
        "headers": [
          "Bosqich",
          "Pedagogik vazifa",
          "Yetakchi metodlar",
          "Mahsulot (dalil)",
          "Ustuvor komponent"
        ],
        "rows": [
          [
            "K – kontekst va diagnostika",
            "Boshlang‘ich tajriba, madaniy pozitsiya, stereotiplar va auditoriya ehtiyojini aniqlash",
            "Madaniy avtobiografiya, «Muzey men uchun...» konsept xaritasi, vaziyatli test",
            "Boshlang‘ich profil, individual o‘quv savoli",
            "Motivatsion-qadriyatli"
          ],
          [
            "O – obyektni daliliy o‘qish",
            "Obyektni shoshilmasdan kuzatish, dalil va taxminni ajratish, kelib chiqishini tekshirish",
            "«Sekin kuzatish», obyekt biografiyasi, dalil – talqin jadvali",
            "Obyekt tahlili protokoli, manbalar to‘plami",
            "Kognitiv"
          ],
          [
            "M – madaniyatlararo muloqot",
            "Turli qarashlarni tinglash, chetda qolgan ovozni topish, nozik mavzuni xavfsiz muhokama qilish",
            "MULOQOT–7, madaniy dilemma, hikoya doirasi",
            "Muloqot xaritasi, qayta ifodalangan nuqtayi nazar",
            "Kommunikativ"
          ],
          [
            "P – partisipativ mini-kuratorlik",
            "Guruhda talqin, obyektlar ketma-ketligi va auditoriya uchun savollarni loyihalash",
            "Mini-kuratorlik, muqobil yorliq, storytelling, rolli o‘yin",
            "Mini-ko‘rgazma, dars fragmenti yoki raqamli hikoya",
            "Faoliyatli-ijodiy"
          ],
          [
            "A – aks-refleksiya va autentik baholash",
            "Taxmin o‘zgarishini va mahsulotni rubrika hamda auditoriya fikri asosida qayta ko‘rish",
            "«Oldin o‘ylardim – dalil ko‘rsatdi – pozitsiyam o‘zgardi – keyingi harakat»; o‘zaro va ekspert baholashi",
            "Refleksiv esse, qayta ishlangan mahsulot, kompetentlik profili",
            "Refleksiv"
          ],
          [
            "S – sinf va hamjamiyatga transfer",
            "Muzey tajribasini o‘quvchilar yoshiga mos dars yoki loyihaga aylantirish",
            "Transfer kartasi, mikrodars, maktabda pilot sinov",
            "Dars ishlanmasi, pilot bayonnomasi",
            "Faoliyatli-ijodiy, refleksiv"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "7. Bosqichlarning pedagogik ma’nosi"
      },
      {
        "type": "paragraph",
        "text": "«K» bosqichi. Diagnostika o‘qituvchiga guruhning umumiy darajasini emas, qaysi mavzu kim uchun shaxsiy yoki nozik ekanini ham ko‘rsatadi. Madaniy avtobiografiya «psixologik profil» sifatida ochiqlanmaydi; u savollar va guruhlashni moslashtirish uchun ishlatiladi."
      },
      {
        "type": "paragraph",
        "text": "«O» bosqichi. Talaba obyektni tayyor izohdan mustaqil ko‘rishga va o‘z taxminini dalil sifatida taqdim etmaslikka o‘rganadi. Yorliq kuzatuvdan keyin ochiladi, ma’lumot kamida bitta mustaqil manba bilan qiyoslanadi."
      },
      {
        "type": "paragraph",
        "text": "«M» bosqichi. Turli qarashlar shunchaki fikrlar yig‘indisi emas, o‘zga pozitsiyani aniq eshitish va unga javob berish amaliyotiga aylanadi. Bu bosqich MULOQOT–7 texnologiyasi bilan amalga oshiriladi (6-hafta mavzusi)."
      },
      {
        "type": "paragraph",
        "text": "«P» bosqichi. Talaba o‘z talqinini ommaga qanday taqdim etishi, kimning ovozini kiritishi yoki chetda qoldirishi uchun kuratorlik mas’uliyatini his qiladi."
      },
      {
        "type": "paragraph",
        "text": "«A» bosqichi. Baholash ball qo‘yish bilan tugamaydi, mahsulotni qayta ishlashga olib keladi [20]."
      },
      {
        "type": "paragraph",
        "text": "«S» bosqichi. Muzeydagi taassurot kelajakdagi kasbiy vazifaga ko‘chirilmaguncha jarayon yakunlanmaydi. Talaba yaratgan mahsulot maktab o‘quvchilari bilan sinaladi [21; 16]."
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "«MUZEY–KOMPAS» modeli maqsad, ilmiy asos, ishtirokchilar, jarayon va natijani yagona tizimga birlashtiradi, K–O–M–P–A–S algoritmi esa uni amalga oshirish yo‘lini belgilaydi. Algoritmning qiymati bosqichlar sonida emas, har bir bosqichda maqsad, faoliyat, mahsulot va baholash dalilining bir-biriga mosligidadir."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Model nima uchun «kompas» deb nomlangan?"
      },
      {
        "type": "paragraph",
        "text": "2. Modelning besh bloki qaysi savollarga javob beradi?"
      },
      {
        "type": "paragraph",
        "text": "3. Subyektlik tamoyili modelda qanday amalga oshadi?"
      },
      {
        "type": "paragraph",
        "text": "4. RACI matritsasida «A» va «R» qanday farqlanadi?"
      },
      {
        "type": "paragraph",
        "text": "5. Algoritm nima uchun aylanma (iterativ) deb ataladi?"
      },
      {
        "type": "paragraph",
        "text": "6. «A» bosqichida baholash qanday vazifani bajaradi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Elektron portfoliongizda olti bosqich uchun alohida papka yarating. «K» papkasiga kurs davomida javob izlamoqchi bo‘lgan individual o‘quv savolingizni yozing: qaysi madaniy mavzu, qaysi obyekt va qaysi o‘quvchilar uchun."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Селевко Г.К. Энциклопедия образовательных технологий: в 2 т. Москва: НИИ школьных технологий, 2006."
      },
      {
        "type": "paragraph",
        "text": "2. Tolipov U.Q., Usmonboyeva M. Pedagogik texnologiyalarning tatbiqiy asoslari. Toshkent: Fan, 2006."
      },
      {
        "type": "paragraph",
        "text": "3. O‘zbekiston Respublikasining «Ta’lim to‘g‘risida»gi Qonuni, O‘RQ-637-son, 23.09.2020 // Qonun hujjatlari ma’lumotlari milliy bazasi (lex.uz)."
      },
      {
        "type": "paragraph",
        "text": "4. O‘zbekiston Respublikasining «Muzeylar to‘g‘risida»gi Qonuni, O‘RQ-177-son, 12.09.2008 (O‘RQ-732-son Qonun bilan kiritilgan o‘zgartish va qo‘shimchalar bilan, 26.11.2021) // Qonun hujjatlari ma’lumotlari milliy bazasi (lex.uz)."
      },
      {
        "type": "paragraph",
        "text": "5. O‘zbekiston Respublikasi Prezidentining «O‘zbekiston Respublikasi oliy ta’lim tizimini 2030-yilgacha rivojlantirish konsepsiyasini tasdiqlash to‘g‘risida»gi PF-5847-son Farmoni, 08.10.2019 // lex.uz."
      },
      {
        "type": "paragraph",
        "text": "6. O‘zbekiston Respublikasi Prezidentining «Muzeylarda xizmatlar sohasini rivojlantirish chora-tadbirlari to‘g‘risida»gi PQ-261-son qarori, 27.05.2022 // lex.uz."
      },
      {
        "type": "paragraph",
        "text": "7. Зимняя И.А. Ключевые компетенции — новая парадигма результата образования // Высшее образование сегодня. 2003. № 5. С. 34–42."
      },
      {
        "type": "paragraph",
        "text": "8. Muslimov N.A. Kasb ta’limi o‘qituvchilarining kasbiy kompetentligini shakllantirish texnologiyasi. Toshkent: Fan, 2007."
      },
      {
        "type": "paragraph",
        "text": "9. Xolmirzayev N.A. Bo‘lajak o‘qituvchilarda ijtimoiy-madaniy kompetentlikni rivojlantirish: pedagogika fanlari bo‘yicha falsafa doktori (PhD) dissertatsiyasi avtoreferati. Buxoro, 2026."
      },
      {
        "type": "paragraph",
        "text": "10. Hein G.E. Learning in the Museum. London; New York: Routledge, 1998."
      },
      {
        "type": "paragraph",
        "text": "11. Леонтьев А.Н. Деятельность. Сознание. Личность. Москва: Смысл; Академия, 2005."
      },
      {
        "type": "paragraph",
        "text": "12. Hooper-Greenhill E. Museums and Education: Purpose, Pedagogy, Performance. London; New York: Routledge, 2007."
      },
      {
        "type": "paragraph",
        "text": "13. Martin-Beltrán M., Durham C., Cataneo A. Preservice teachers developing humanizing intercultural competence during field-based interactions: Opportunities and challenges // Teaching and Teacher Education. 2023. Vol. 124. Article 104008. DOI: 10.1016/j.tate.2022.104008."
      },
      {
        "type": "paragraph",
        "text": "14. Parry R. (ed.). Museums in a Digital Age. London; New York: Routledge, 2010."
      },
      {
        "type": "paragraph",
        "text": "15. Arabacıoğlu S., Okulu H.Z. Using virtual museums to promote activity design competencies for out-of-school learning in pre-service teacher education // International Journal of Technology in Education. 2021. Vol. 4, No. 4. P. 644–667. DOI: 10.46328/ijte.183."
      },
      {
        "type": "paragraph",
        "text": "16. Cuenca A., Gilbert L. The museum internship as an analogous learning space for preservice teacher education // Teaching and Teacher Education. 2019. Vol. 82. P. 86–95. DOI: 10.1016/j.tate.2019.03.010."
      },
      {
        "type": "paragraph",
        "text": "17. Столяров Б.А. Музейная педагогика: история, теория, практика: учебное пособие. Москва: Высшая школа, 2004."
      },
      {
        "type": "paragraph",
        "text": "18. Falk J.H., Dierking L.D. Learning from Museums: Visitor Experiences and the Making of Meaning. Walnut Creek, CA: AltaMira Press, 2000."
      },
      {
        "type": "paragraph",
        "text": "19. Karnezou M., Pnevmatikos D., Avgitidou S., Kariotoglou P. The structure of teachers’ beliefs when they plan to visit a museum with their class // Teaching and Teacher Education. 2021. Vol. 99. Article 103254. DOI: 10.1016/j.tate.2020.103254."
      },
      {
        "type": "paragraph",
        "text": "20. Black P., Wiliam D. Assessment and Classroom Learning // Assessment in Education: Principles, Policy & Practice. 1998. Vol. 5, No. 1. P. 7–74."
      },
      {
        "type": "paragraph",
        "text": "21. Kayaalp F., Başcı Namlı Z., Meral E. My museum: A study of pre-service social studies teachers’ experience in designing virtual museums // Education and Information Technologies. 2024. Vol. 29. P. 24047–24085. DOI: 10.1007/s10639-024-12742-8."
      }
    ]
  },
  {
    "id": "week-03",
    "weekNumber": "003",
    "eyebrow": "IDENTITET",
    "title": "3-hafta · Kompetentlik, identitet va stereotiplar",
    "summary": "Talaba ijtimoiy-madaniy kompetentlik tushunchasini va uning besh komponentini izohlay oladi, o‘z madaniy pozitsiyasini tahlil qiladi, stereotipni fakt va tajribadan ajrata oladi.",
    "docxTitle": "03-hafta_Kompetentlik_identitet_stereotip.docx",
    "docxHref": "/materials/03-hafta_Kompetentlik_identitet_stereotip.docx",
    "docxSizeLabel": "42 KB",
    "moduleTag": "3-MAVZU",
    "documentTitle": "IJTIMOIY-MADANIY KOMPETENTLIK, MADANIY IDENTITET VA STEREOTIPLAR",
    "objective": "Talaba ijtimoiy-madaniy kompetentlik tushunchasini va uning besh komponentini izohlay oladi, o‘z madaniy pozitsiyasini tahlil qiladi, stereotipni fakt va tajribadan ajrata oladi.",
    "keyTerms": [
      "kompetentlik",
      "ijtimoiy-madaniy kompetentlik",
      "bazaviy madaniyat",
      "«uchinchi madaniyat»",
      "madaniy identitet",
      "stereotip",
      "madaniy avtobiografiya"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Kompetensiya va kompetentlik"
      },
      {
        "type": "paragraph",
        "text": "Kompetensiyaviy yondashuvda ta’lim natijasi talaba nimani bilishi bilan emas, bilganini real vaziyatda qanday qo‘llashi bilan belgilanadi. I.A.Zimnyaya ta’kidlaganidek, kompetentlik bilim va ko‘nikmalar bilan bir qatorda ularni namoyon etishga tayyorlik, motivatsiya va qadriyatli munosabatni ham qamrab oladi [1]. A.V.Xutorskoy kompetensiyani ta’lim oluvchiga qo‘yiladigan oldindan belgilangan talab, kompetentlikni esa shaxsning shu talabni egallaganligi sifatida farqlaydi [2]. N.A.Muslimov o‘qituvchining kasbiy kompetentligini nazariy bilim, amaliy tajriba va kasbiy-shaxsiy sifatlarning birligi sifatida asoslaydi [3]."
      },
      {
        "type": "heading",
        "text": "2. Ijtimoiy-madaniy kompetentlik nima?"
      },
      {
        "type": "callout",
        "text": "Ta’rif. Ijtimoiy-madaniy kompetentlik – bo‘lajak o‘qituvchining madaniy hodisa va muzey obyektlarini manbaga tayangan holda anglash, ularni turli ijtimoiy guruhlar va tarixiy kontekstlar nuqtayi nazaridan talqin qilish, farqli qarashlar bilan hurmatli muloqotga kirishish, hamkorlikda pedagogik mahsulot yaratish, o‘z pozitsiyasini refleksiv qayta ko‘rib chiqish hamda orttirilgan tajribani dars va ijtimoiy loyihaga ko‘chirish imkonini beradigan integrativ shaxsiy-kasbiy sifati."
      },
      {
        "type": "paragraph",
        "text": "Ta’rifda oltita harakat bor: anglash, talqin qilish, muloqotga kirishish, yaratish, refleksiya qilish va ko‘chirish. Platformadagi barcha topshiriqlar aynan shu harakatlarni mashq qildirishga qaratilgan. Masalan, «anglash» kuzatuv varaqasida, «muloqot» MULOQOT–7 sessiyasida, «ko‘chirish» esa transfer kartasida bajariladi."
      },
      {
        "type": "paragraph",
        "text": "Ijtimoiy-madaniy kompetentlik shaxsning bazaviy madaniyatiga tayanadi. Inson o‘z madaniyatini boshqa madaniyatlarni o‘rganish bilan birga anglaydi: u boshqa madaniyat namunalarini o‘zining ichki dialogi orqali o‘tkazadi, o‘z madaniyati bilan qiyoslaydi va natijada ikkalasini birlashtiruvchi «uchinchi madaniyat»ni shakllantiradi. Muzey bunday qiyos uchun eng qulay joy, chunki unda turli davr va xalqlarning asl buyumlari yonma-yon turadi."
      },
      {
        "type": "table",
        "label": "3.1-jadval",
        "caption": "Bazaviy madaniyat qatlamlari va ularni muzey vositasida rivojlantirish",
        "headers": [
          "Madaniyat qatlami",
          "Muzeyda o‘zlashtiriladigan mazmun",
          "Muzey turlari va vositalari"
        ],
        "rows": [
          [
            "So‘z madaniyati",
            "Qo‘lyozma, xattotlik namunalari orqali til va adabiyot taraqqiyoti; eksponatni og‘zaki va yozma ta’riflash",
            "Adabiyot muzeylari, qo‘lyozma fondlari, ekspozitsiya matnlari"
          ],
          [
            "Kommunikativ madaniyat",
            "Ekskursiya o‘tkazish, dialog va munozara yuritish, muzey odobi",
            "Ekskursiya, muzey dialogi, interaktiv mashg‘ulot"
          ],
          [
            "San’at madaniyati",
            "Milliy va jahon san’ati, me’morchilik, musiqa merosini idrok etish va tahlil qilish",
            "San’at va amaliy san’at muzeylari, me’moriy yodgorliklar"
          ],
          [
            "Axloqiy madaniyat",
            "Xalq an’analari, allomalar hayoti orqali qadriyatlarni anglash",
            "Tarix, memorial va uy-muzeylar"
          ],
          [
            "Ekologik madaniyat",
            "Inson va tabiat munosabatlari tarixi, mintaqaning tabiiy merosi",
            "Tabiat va o‘lkashunoslik muzeylari"
          ],
          [
            "Huquqiy madaniyat",
            "Davlatchilik tarixi, madaniy merosni muhofaza qilishning huquqiy asoslari",
            "Tarix muzeylari, davlatchilik ekspozitsiyalari"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "3. Kompetentlikning besh komponenti"
      },
      {
        "type": "paragraph",
        "text": "«MUZEY–KOMPAS» modelida ijtimoiy-madaniy kompetentlik besh komponent birligida qaraladi. Komponentlar soni ataylab ixcham olingan: ularning har birini kuzatiladigan harakat orqali o‘lchash mumkin bo‘lishi kerak."
      },
      {
        "type": "paragraph",
        "text": "Kognitiv komponent madaniy meros, muzey obyekti va uning tarixiy-madaniy konteksti haqidagi bilimlarni dalillar asosida qo‘llay olishni ifodalaydi. Bu yerda gap ko‘p narsa bilishda emas: talaba kuzatilgan belgini taxmindan ajratadi, ma’lumotni manbalar bilan tekshiradi, ekspozitsiyadagi talqin kimning nuqtayi nazari ekanini aniqlaydi."
      },
      {
        "type": "paragraph",
        "text": "Kommunikativ komponent muzey materiali atrofida madaniy muloqotni tashkil etish, tinglash va fikrni asoslash qobiliyatidir. U ochiq savol bera olish, suhbatdosh fikrini buzmasdan qayta ifodalash, kelishmovchilikni dalil bilan bildirish va jim qolgan ishtirokchini suhbatga jalb qilishda ko‘rinadi."
      },
      {
        "type": "paragraph",
        "text": "Motivatsion-qadriyatli komponent madaniy merosga barqaror qiziqish va mas’uliyatli munosabatda namoyon bo‘ladi. «Merosni asrash kerak» degan to‘g‘ri gapni aytish bu komponentning dalili emas. Dalil – talabaning o‘z tashabbusi bilan muzeyga murojaat qilishi, bahsli vaziyatda pozitsiyasini asoslashi, o‘z stereotipini tan olib qayta ko‘rib chiqishi."
      },
      {
        "type": "paragraph",
        "text": "Faoliyatli-ijodiy komponent muzey materialini pedagogik mahsulotga – muzey darsi, mini-ko‘rgazma, virtual ekspozitsiya yoki tarbiyaviy loyihaga aylantira olishdir. Mahsulotning chiroyli ko‘rinishi emas, uning auditoriyaga mosligi, originalligi va manbaga tayanganligi muhim."
      },
      {
        "type": "paragraph",
        "text": "Refleksiv komponent o‘z faoliyatini tahlil qilish va takomillashtirishni nazarda tutadi. D.Schön tavsiflagan «refleksiv amaliyotchi» o‘z harakati haqida faoliyat davomida ham, undan keyin ham fikr yuritadi [4]. Talaba qaysi fikri o‘zgarganini va nima sababdan o‘zgarganini izohlay olsa, bu komponent rivojlanayotgan bo‘ladi."
      },
      {
        "type": "table",
        "label": "3.2-jadval",
        "caption": "Komponentlar va ularning muzey faoliyatidagi ifodasi",
        "headers": [
          "Komponent",
          "Asosiy savol",
          "Muzeydagi namunaviy harakat"
        ],
        "rows": [
          [
            "Kognitiv",
            "Nimani bilaman va qanday dalil bilan?",
            "«Dalil – taxmin – tekshiruv savoli» jadvalini to‘ldirish"
          ],
          [
            "Kommunikativ",
            "Qanday tinglayman va gapiraman?",
            "Guruhdoshning fikrini qayta ifodalab, so‘ng javob berish"
          ],
          [
            "Motivatsion-qadriyatli",
            "Meros men uchun nima anglatadi?",
            "Madaniy dilemmada pozitsiyani asoslash"
          ],
          [
            "Faoliyatli-ijodiy",
            "Nimani yarata olaman?",
            "Mini-ko‘rgazma yoki muzey darsi ssenariysini tuzish"
          ],
          [
            "Refleksiv",
            "Nima o‘zgardi va keyin nima qilaman?",
            "«Oldin o‘ylardim – dalil ko‘rsatdi – endi o‘ylayman – darsda qilaman»"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Komponentlar bir-biridan ajralgan holda rivojlanmaydi. Masalan, muzey obyektini juda yaxshi biladigan, ammo muloqotda boshqa fikrni inkor etadigan talabani ijtimoiy-madaniy jihatdan kompetent deb bo‘lmaydi. Shu sababli platformada natija yagona ball bilan emas, besh komponent bo‘yicha profil shaklida ko‘rsatiladi."
      },
      {
        "type": "heading",
        "text": "4. Madaniy identitet va stereotiplar bilan ishlash"
      },
      {
        "type": "paragraph",
        "text": "Har bir inson muzeyga o‘z madaniy tajribasi bilan keladi: oilada eshitgan hikoyalar, maktabda o‘rgangan bilimlar, ommaviy axborotdan olgan tasavvurlar. Bu tajriba eksponatni ko‘rishga yordam beradi, ammo ba’zan uni to‘sib ham qo‘yadi. Stereotip – biror guruh haqidagi soddalashtirilgan, umumlashtirilgan va ko‘pincha tekshirilmagan tasavvur. U «hamma ... shunday» yoki «ular doim ...» kabi iboralarda ko‘rinadi."
      },
      {
        "type": "paragraph",
        "text": "Stereotip bilan ishlashda uni ayblash emas, tahlil qilish muhim. Buning uchun aytilgan fikr uch qismga ajratiladi: faktik da’vo (manba bilan tekshirish mumkin bo‘lgan qism), shaxsiy tajriba (hurmat qilinadi, lekin umumlashtirilmaydi) va baho (qadriyatli munosabat, uni asoslash talab etiladi). M.Martin-Beltrán va hammualliflari bo‘lajak o‘qituvchilarda nuqtayi nazarni almashtirish va javob beruvchi tinglash real muloqotda rivojlanishini, ammo nozik mavzularda suhbat maxsus tayanchsiz yuzaki qolishini ko‘rsatgan [5]."
      },
      {
        "type": "paragraph",
        "text": "Madaniy avtobiografiya – talabaning o‘z madaniy tajribasi haqidagi qisqa yozma hikoyasi. Unda quyidagi savollarga javob beriladi: oilamda qaysi buyumlar avloddan avlodga o‘tadi va ular nimani anglatadi? Qaysi madaniyat yoki guruh haqida eng kam bilaman? Qaysi tasavvurim tekshirilmagan bo‘lishi mumkin? Muzeyda qaysi mavzu men uchun nozik? Avtobiografiya hech kimga ochiq e’lon qilinmaydi; o‘qituvchi undan faqat topshiriq va guruhlarni moslashtirish uchun foydalanadi."
      },
      {
        "type": "table",
        "label": "3.3-jadval",
        "caption": "Fikrni tahlil qilish jadvali (namuna)",
        "headers": [
          "Aytilgan fikr",
          "Qism",
          "Keyingi qadam"
        ],
        "rows": [
          [
            "«Bu buyumni faqat boy oilalar ishlatgan»",
            "Faktik da’vo",
            "Muzey katalogi va mustaqil manba bilan tekshirish"
          ],
          [
            "«Buvimning uyida ham shunday sandiq bor edi»",
            "Shaxsiy tajriba",
            "Hurmat bilan qabul qilish, obyekt bilan qiyoslash"
          ],
          [
            "«Bu eski, zamonaviy uyga to‘g‘ri kelmaydi»",
            "Baho",
            "Kim uchun va qaysi mezon bo‘yicha? Asoslashni so‘rash"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Ijtimoiy-madaniy kompetentlik bilim, muloqot, qadriyatli munosabat, ijodiy faoliyat va refleksiyaning yaxlit birligidir. Uni rivojlantirish o‘z madaniy pozitsiyasini anglashdan boshlanadi: stereotipni tan olgan va uni dalil bilan qayta ko‘rgan talaba boshqa madaniyat bilan haqiqiy muloqotga tayyor bo‘ladi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Kompetensiya va kompetentlik tushunchalari qanday farqlanadi?"
      },
      {
        "type": "paragraph",
        "text": "2. Ijtimoiy-madaniy kompetentlik ta’rifidagi oltita harakatni sanang."
      },
      {
        "type": "paragraph",
        "text": "3. «Uchinchi madaniyat» deganda nima tushuniladi?"
      },
      {
        "type": "paragraph",
        "text": "4. Stereotipni qanday qismlarga ajratib tahlil qilish mumkin?"
      },
      {
        "type": "paragraph",
        "text": "5. Madaniy avtobiografiya nima uchun ochiq e’lon qilinmaydi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Madaniy avtobiografiyangizni yozing (1–1,5 bet) va uni portfolioning «K» papkasiga yuklang. Oxirida o‘zingizda bor bo‘lishi mumkin bo‘lgan bitta stereotipni yozib, uni tekshirish uchun qaysi muzey obyekti yoki manba kerakligini ko‘rsating."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Зимняя И.А. Ключевые компетенции — новая парадигма результата образования // Высшее образование сегодня. 2003. № 5. С. 34–42."
      },
      {
        "type": "paragraph",
        "text": "2. Хуторской А.В. Ключевые компетенции как компонент личностно ориентированной парадигмы образования // Народное образование. 2003. № 2. С. 58–64."
      },
      {
        "type": "paragraph",
        "text": "3. Muslimov N.A. Kasb ta’limi o‘qituvchilarining kasbiy kompetentligini shakllantirish texnologiyasi. Toshkent: Fan, 2007."
      },
      {
        "type": "paragraph",
        "text": "4. Schön D.A. The Reflective Practitioner: How Professionals Think in Action. New York: Basic Books, 1983."
      },
      {
        "type": "paragraph",
        "text": "5. Martin-Beltrán M., Durham C., Cataneo A. Preservice teachers developing humanizing intercultural competence during field-based interactions: Opportunities and challenges // Teaching and Teacher Education. 2023. Vol. 124. Article 104008. DOI: 10.1016/j.tate.2022.104008."
      }
    ]
  },
  {
    "id": "week-04",
    "weekNumber": "004",
    "eyebrow": "DALILIY TAHLIL",
    "title": "4-hafta · Obyektni daliliy o‘qish",
    "summary": "Talaba muzey obyektini kuzatish, dalil va taxminni ajratish, provenansni tekshirish usullarini qo‘llay oladi hamda pedagogik maqsad uchun obyekt tanlashga qo‘yiladigan beshta talabni biladi.",
    "docxTitle": "04-hafta_Obyektni_daliliy_oqish.docx",
    "docxHref": "/materials/04-hafta_Obyektni_daliliy_oqish.docx",
    "docxSizeLabel": "41 KB",
    "moduleTag": "4-MAVZU",
    "documentTitle": "MUZEY OBYEKTINI DALILIY O‘QISH",
    "objective": "Talaba muzey obyektini kuzatish, dalil va taxminni ajratish, provenansni tekshirish usullarini qo‘llay oladi hamda pedagogik maqsad uchun obyekt tanlashga qo‘yiladigan beshta talabni biladi.",
    "keyTerms": [
      "muzey savodxonligi",
      "sekin kuzatish",
      "dalil",
      "taxmin",
      "provenans",
      "obyekt biografiyasi",
      "obyekt tanlash talablari"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Muzey savodxonligi"
      },
      {
        "type": "paragraph",
        "text": "Muzey savodxonligi – muzey obyekti va ekspozitsiyani mustaqil «o‘qiy» olish qobiliyati. U eksponatni ko‘rish bilan cheklanmaydi: talaba obyektda nimani kuzatayotganini, bu kuzatuvdan qanday xulosa chiqarayotganini va xulosa qaysi manbaga tayanishini aniq ayta olishi kerak. Muzey buyumi o‘zining materiali, yoshi, yasalish usuli, ishlatilgandagi izlari va kelib chiqish tarixi bilan mustaqil ma’lumot manbaidir [1]."
      },
      {
        "type": "paragraph",
        "text": "Ko‘p uchraydigan xato – yorliq yoki ekskursovod matnini aynan qaytarib, buni tahlil deb hisoblash. Buning oldini olish uchun «sekin kuzatish» qo‘llanadi: 60–120 soniya davomida obyektga jim qaraladi, faqat ko‘rinib turgan belgilar yoziladi yoki chiziladi («men ko‘ryapman...»), yorliq esa kuzatuvdan keyin ochiladi."
      },
      {
        "type": "heading",
        "text": "2. Dalil, taxmin va tekshiruv savoli"
      },
      {
        "type": "paragraph",
        "text": "Obyektni o‘qishda uch narsa farqlanadi. Dalil – obyektda bevosita kuzatiladigan yoki ishonchli manbada qayd etilgan belgi. Taxmin – dalildan chiqarilgan, ammo hali tasdiqlanmagan xulosa. Tekshiruv savoli – taxminni tasdiqlash yoki rad etish uchun qaysi ma’lumot kerakligini ko‘rsatadigan savol. Bu ajratish germenevtik yondashuvning amaliy ifodasidir: ma’no obyektning moddiy belgisi, konteksti va bugungi tomoshabin tajribasi o‘rtasida quriladi [2; 3]."
      },
      {
        "type": "table",
        "label": "4.1-jadval",
        "caption": "«Dalil – taxmin – tekshiruv savoli» jadvali (namuna: Rishton kulolchilik idishi)",
        "headers": [
          "Dalil",
          "Taxmin",
          "Tekshiruv savoli"
        ],
        "rows": [
          [
            "Idish ichida ko‘k-yashil sir, gul naqsh bor",
            "Bezak uchun yasalgan bo‘lishi mumkin",
            "Bunday idishlar kundalik turmushda ishlatilganmi? Qaysi manba aytadi?"
          ],
          [
            "Chetida mayda darzlar, sir ko‘chgan joylar bor",
            "Uzoq vaqt ishlatilgan",
            "Darzlar foydalanishdanmi yoki saqlash sharoitidanmi?"
          ],
          [
            "Yorliqda «XIX asr oxiri» deb yozilgan",
            "Usta ismi noma’lum",
            "Muzey katalogida usta yoki ustaxona haqida ma’lumot bormi?"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "3. Provenans va obyekt biografiyasi"
      },
      {
        "type": "paragraph",
        "text": "Provenans – obyektning kelib chiqish va egalik tarixi: qayerda, kim tomonidan yasalgani, kimlarga tegishli bo‘lgani va muzeyga qanday yo‘l bilan kelgani. Provenans faqat texnik ma’lumot emas: obyekt kim tomonidan yig‘ilgani va qaysi nom bilan tasniflangani tarixiy munosabatlarni ochib berishi mumkin. Provenansda bo‘shliq bo‘lsa, uni yashirmaslik kerak: «noma’lum», «tekshirilmoqda» yoki «manbalar o‘rtasida tafovut bor» deb aniq yoziladi. Noaniqlikni halol ko‘rsatish soxta aniqlikdan ilmiy jihatdan ustundir."
      },
      {
        "type": "paragraph",
        "text": "«Obyekt biografiyasi» metodida talaba obyektning yaratilishi, egalari, ko‘chishi, muzeyga kelishi va bugungi namoyishini vaqt chizig‘iga joylashtiradi. Natijada obyekt «qadimiy buyum» emas, ko‘p odamlar hayotidan o‘tgan, turli davrlarda turlicha ma’no kasb etgan tarixiy guvoh sifatida ko‘rinadi."
      },
      {
        "type": "heading",
        "text": "4. Obyekt tanlashga qo‘yiladigan beshta talab"
      },
      {
        "type": "paragraph",
        "text": "Birinchi talab – ilmiy ishonchlilik. Obyektning sanasi, kelib chiqishi, muallifi yoki yasalgan joyi muzey hujjatlari va kamida bitta mustaqil manba bilan tasdiqlangan bo‘lishi kerak. Kelib chiqishi noaniq buyum muammoli topshiriq uchun ishlatilishi mumkin, ammo bu holda talabaga ma’lumotning bahsli ekani oldindan aytiladi."
      },
      {
        "type": "paragraph",
        "text": "Ikkinchi talab – ijtimoiy-madaniy mazmunga egalik. Obyekt muayyan davr kishilarining turmushi, munosabatlari va qadriyatlari haqida gapira olishi lozim. Masalan, XIX asrga oid beshik yoki sandiq oila tuzilishi, bolalar tarbiyasi va marosimlar haqida keng muhokama uchun asos bo‘ladi."
      },
      {
        "type": "paragraph",
        "text": "Uchinchi talab – tushunarlilik. Obyekt talabaning tayyorgarligiga va u kelajakda ishlaydigan o‘quvchilar yoshiga mos bo‘lishi kerak. Murakkab epigrafik yodgorlik mutaxassis uchun qimmatli, ammo boshlang‘ich sinf o‘qituvchisi bo‘ladigan talaba uchun undan foydalanish qiyin."
      },
      {
        "type": "paragraph",
        "text": "To‘rtinchi talab – muloqot va faoliyat uchun imkoniyat. Yaxshi pedagogik obyekt savol tug‘diradi, turli talqinlarga yo‘l ochadi va u asosida mahsulot yaratish mumkin bo‘ladi. Tanlovda o‘qituvchi o‘ziga «Bu obyekt bo‘yicha talabalar qanday savol beradi?», «Undan qanday dars chiqishi mumkin?» degan savollarni beradi."
      },
      {
        "type": "paragraph",
        "text": "Beshinchi talab – etik-huquqiy maqbullik. Ayrim obyektlar diniy, marosimiy yoki qayg‘uli xotira bilan bog‘liq bo‘ladi, ayrimlari biror guruhni bir tomonlama ko‘rsatishi mumkin. Ular bilan ishlashdan voz kechish shart emas, ammo ehtiyotkorlik va muzey xodimi bilan oldindan kelishuv talab etiladi. Suratga olish, tasvirni nashr etish va raqamli nusxadan foydalanish muzey qoidalari va mualliflik huquqi doirasida amalga oshiriladi [4]."
      },
      {
        "type": "paragraph",
        "text": "Beshala talab bir-birini to‘ldiradi: mazmunga boy, lekin tekshirilmagan obyekt noto‘g‘ri xulosaga, ishonchli, ammo savol tug‘dirmaydigan obyekt esa passiv tinglashga olib keladi."
      },
      {
        "type": "table",
        "label": "4.2-jadval",
        "caption": "Obyektni tanlash uchun tekshiruv varaqasi",
        "headers": [
          "Talab",
          "Tekshiruv savoli",
          "Javob (ha / qisman / yo‘q)"
        ],
        "rows": [
          [
            "Ilmiy ishonchlilik",
            "Asosiy ma’lumotlar muzey hujjati va mustaqil manba bilan tasdiqlanganmi?",
            ""
          ],
          [
            "Ijtimoiy-madaniy mazmun",
            "Obyekt odamlar turmushi, munosabatlari va qadriyatlari haqida gapira oladimi?",
            ""
          ],
          [
            "Tushunarlilik",
            "Talaba va kelajakdagi o‘quvchilar yoshiga mosmi?",
            ""
          ],
          [
            "Muloqot va faoliyat imkoniyati",
            "Kamida uchta ochiq savol va bitta mahsulot g‘oyasi chiqadimi?",
            ""
          ],
          [
            "Etik-huquqiy maqbullik",
            "Suratga olish, nashr etish ruxsati bormi; nozik jihatlari aniqlanganmi?",
            ""
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Muzey obyektini daliliy o‘qish kuzatishdan boshlanadi, dalil va taxminni ajratish bilan davom etadi va manbalar bilan tekshirish orqali asoslangan talqinga olib keladi. To‘g‘ri tanlangan obyekt bu jarayonni mumkin qiladi: u ishonchli, mazmunli, tushunarli, savol tug‘diradigan va etik jihatdan maqbul bo‘lishi kerak."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Muzey savodxonligi deganda nima tushuniladi?"
      },
      {
        "type": "paragraph",
        "text": "2. «Sekin kuzatish» qaysi xatoning oldini oladi?"
      },
      {
        "type": "paragraph",
        "text": "3. Dalil, taxmin va tekshiruv savoli qanday farqlanadi?"
      },
      {
        "type": "paragraph",
        "text": "4. Provenansdagi bo‘shliq qanday qayd etiladi va nima uchun?"
      },
      {
        "type": "paragraph",
        "text": "5. Nima uchun eng mashhur eksponat har doim ham eng yaxshi pedagogik obyekt bo‘lmaydi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Tanlagan obyektingiz uchun sekin kuzatish varaqasini, «dalil – taxmin – tekshiruv savoli» jadvalini (kamida 4 qator) va obyekt biografiyasi vaqt chizig‘ini tayyorlang. Obyekt tanlash tekshiruv varaqasini ham to‘ldiring."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Столяров Б.А. Музейная педагогика: история, теория, практика: учебное пособие. Москва: Высшая школа, 2004."
      },
      {
        "type": "paragraph",
        "text": "2. Hein G.E. Learning in the Museum. London; New York: Routledge, 1998."
      },
      {
        "type": "paragraph",
        "text": "3. Xolmirzayev N.A. Bo‘lajak o‘qituvchilarda ijtimoiy-madaniy kompetentlikni rivojlantirish: pedagogika fanlari bo‘yicha falsafa doktori (PhD) dissertatsiyasi avtoreferati. Buxoro, 2026."
      },
      {
        "type": "paragraph",
        "text": "4. O‘zbekiston Respublikasining «Muzeylar to‘g‘risida»gi Qonuni, O‘RQ-177-son, 12.09.2008 (O‘RQ-732-son Qonun bilan kiritilgan o‘zgartish va qo‘shimchalar bilan, 26.11.2021) // Qonun hujjatlari ma’lumotlari milliy bazasi (lex.uz)."
      }
    ]
  },
  {
    "id": "week-05",
    "weekNumber": "005",
    "eyebrow": "KO‘P OVOZLILIK",
    "title": "5-hafta · Talqin, sukut va ko‘p ovozlilik",
    "summary": "Talaba ekspozitsiyadagi talqin kimning nuqtayi nazarini aks ettirishini tahlil qila oladi, «sukutdagi ovoz»ni aniqlaydi va dalilga tayangan muqobil yorliq yozadi.",
    "docxTitle": "05-hafta_Talqin_sukut_kop_ovozlilik.docx",
    "docxHref": "/materials/05-hafta_Talqin_sukut_kop_ovozlilik.docx",
    "docxSizeLabel": "39 KB",
    "moduleTag": "5-MAVZU",
    "documentTitle": "TALQIN, SUKUT VA KO‘P OVOZLILIK: MUQOBIL YORLIQ",
    "objective": "Talaba ekspozitsiyadagi talqin kimning nuqtayi nazarini aks ettirishini tahlil qila oladi, «sukutdagi ovoz»ni aniqlaydi va dalilga tayangan muqobil yorliq yozadi.",
    "keyTerms": [
      "talqin",
      "kuratorlik tanlovi",
      "sukut",
      "ko‘p ovozlilik",
      "tokenizm",
      "muqobil yorliq (qarshi-yorliq)",
      "«bir obyekt – uch ovoz»"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Ekspozitsiya ham «gapiradi»"
      },
      {
        "type": "paragraph",
        "text": "Muzey yorlig‘i va ekspozitsiya neytral emas. Qaysi obyekt ko‘rsatilgani, qaysi biri fondda qolgani, yorliqda nima yozilgani va nima yozilmagani – bularning barchasi kuratorlik tanlovidir. B.Kissel va hammualliflari tarix muzeyini bo‘lajak o‘qituvchilar uchun «namuna matn» sifatida tahlil qilib, ekspozitsiyadagi matn, tasvir va joylashuvni ko‘p shaklli dalil sifatida o‘qish mumkinligini ko‘rsatgan [1]. E.Hooper-Greenhill ham muzeyni ma’no birgalikda yaratiladigan kommunikatsiya makoni deb biladi [2]."
      },
      {
        "type": "paragraph",
        "text": "Shuning uchun talaba ekspozitsiyaga uchta meta-kuratorlik savoli bilan yondashadi: «Nega aynan shu obyekt tanlangan?», «Qaysi guruh bu hikoyani boshqacha aytishi mumkin?», «Qaysi ma’lumot yetishmaydi?». Bu savollar talabani tayyor ma’no iste’molchisidan tanqidiy ishtirokchiga aylantiradi."
      },
      {
        "type": "heading",
        "text": "2. Asosiy talqin, muqobil talqin va sukut"
      },
      {
        "type": "paragraph",
        "text": "Asosiy talqin – muzeyning rasmiy tavsifi. Muqobil talqin – boshqa manba, mutaxassis yoki hamjamiyat nuqtayi nazari. Sukut – ekspozitsiyada ko‘rinmayotgan odamlar, tajribalar yoki ma’lumotlar. Masalan, hunarmandchilik ekspozitsiyasida tayyor buyum ko‘rsatilib, uni yasagan shogirdlar, ayollar mehnati yoki xom ashyo qayerdan kelgani aytilmasligi mumkin."
      },
      {
        "type": "paragraph",
        "text": "Ko‘p ovozlilik har bir obyektga tasodifiy «ikkinchi fikr» qo‘shish bilan ta’minlanmaydi. Muqobil ovoz manbaga ega, mavzuga tegishli bo‘lishi kerak va tokenistik bo‘lmasligi, ya’ni faqat «ko‘rinish uchun» qo‘shilmasligi lozim. Talqinlar o‘rtasidagi farq ko‘rsatiladi, lekin «hamma fikr bir xil to‘g‘ri» degan nisbiylikka yo‘l qo‘yilmaydi: faktik da’vo dalil bilan tekshiriladi, insonning tajribasi esa hurmat qilinadi."
      },
      {
        "type": "heading",
        "text": "3. Amaliy metodlar"
      },
      {
        "type": "table",
        "label": "5.1-jadval",
        "caption": "Talqin va ko‘p ovozlilik bilan ishlash metodlari",
        "headers": [
          "Metod",
          "Qisqa algoritm",
          "Rivojlantiradi",
          "Mahsulot"
        ],
        "rows": [
          [
            "«Bir obyekt – uch ovoz»",
            "Kurator yorlig‘i, yaratuvchi yoki hamjamiyat ovozi va bugungi auditoriya pozitsiyasini parallel yozish",
            "Ko‘p ovozlilik, nuqtayi nazarni almashtirish",
            "Uch qatlamli yorliq"
          ],
          [
            "«Qarshi-yorliq»",
            "Mavjud yorliqdagi tanlov va sukutni tahlil qilib, dalilga tayangan 80–120 so‘zli muqobil matn yozish",
            "Tanqidiy savodxonlik, kuratorlik mas’uliyati",
            "Asl va qayta yozilgan yorliq qiyosi"
          ],
          [
            "«Sukutdagi ovoz»",
            "Ekspozitsiyada kim yoki nima ko‘rinmasligini aniqlash, manba topish va qo‘shimcha stansiya yaratish",
            "Vakillik, manba savodxonligi",
            "«Yo‘q ovoz» stansiyasi"
          ],
          [
            "«Kontrast»",
            "Ikki davr, ikki guruh yoki ikki ekspozitsion yechimni bitta mezon bo‘yicha qiyoslash",
            "Farqni stereotipsiz tahlil qilish",
            "Dalilli qiyos jadvali"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "4. Yaxshi muqobil yorliq qanday bo‘ladi?"
      },
      {
        "type": "paragraph",
        "text": "– 80–120 so‘zdan oshmaydi va o‘quvchi yoshiga mos tilda yozilgan;"
      },
      {
        "type": "paragraph",
        "text": "– kamida bitta kuzatiladigan belgiga va bitta ishonchli manbaga tayanadi;"
      },
      {
        "type": "paragraph",
        "text": "– dalil va talqinni ajratib ko‘rsatadi («ma’lumki...», «ehtimol...»);"
      },
      {
        "type": "paragraph",
        "text": "– asosiy talqinda yetishmagan ovoz yoki savolni ochadi;"
      },
      {
        "type": "paragraph",
        "text": "– o‘quvchiga bitta ochiq savol bilan yakunlanadi."
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Ekspozitsiyani tanqidiy o‘qish bo‘lajak o‘qituvchiga darslik, yorliq yoki har qanday tayyor matnning ham kimningdir tanlovi ekanini tushunishga yordam beradi. Muqobil yorliq yozish esa bu tushunchani amalga aylantiradi: talaba dalilga tayanib, ko‘proq ovozni eshittiradigan va o‘quvchini fikrlashga undaydigan matn yaratadi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Nima uchun muzey yorlig‘i neytral emas?"
      },
      {
        "type": "paragraph",
        "text": "2. Uchta meta-kuratorlik savolini ayting."
      },
      {
        "type": "paragraph",
        "text": "3. Asosiy talqin, muqobil talqin va sukut qanday farqlanadi?"
      },
      {
        "type": "paragraph",
        "text": "4. Tokenizm nima va undan qanday saqlanish mumkin?"
      },
      {
        "type": "paragraph",
        "text": "5. Yaxshi muqobil yorliqning beshta belgisini sanang."
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Tanlagan obyektingiz uchun «bir obyekt – uch ovoz» yorlig‘ini va 80–120 so‘zli qarshi-yorliq yozing. Asl yorliq bilan qiyoslab, nimani o‘zgartirganingizni va nima uchun o‘zgartirganingizni 3–4 gapda izohlang."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Kissel B., Miller E., Byker E., Good A., Fitchett P. Museums as mentor texts: Preservice teachers analyze informational text structures and features present in a historical museum // The Journal of Social Studies Research. 2019. Vol. 43, No. 4. P. 343–360. DOI: 10.1016/j.jssr.2019.01.001."
      },
      {
        "type": "paragraph",
        "text": "2. Hooper-Greenhill E. Museums and Education: Purpose, Pedagogy, Performance. London; New York: Routledge, 2007."
      }
    ]
  },
  {
    "id": "week-06",
    "weekNumber": "006",
    "eyebrow": "FASILITATSIYA",
    "title": "6-hafta · «MULOQOT–7» fasilitativ texnologiyasi",
    "summary": "Talaba MULOQOT–7 texnologiyasining yetti bosqichini, fasilitatorning funksiyalari va tipik intervensiyalarini biladi hamda 90 daqiqalik sessiyani rejalashtira oladi.",
    "docxTitle": "06-hafta_MULOQOT-7.docx",
    "docxHref": "/materials/06-hafta_MULOQOT-7.docx",
    "docxSizeLabel": "42 KB",
    "moduleTag": "6-MAVZU",
    "documentTitle": "«MULOQOT–7» FASILITATIV TEXNOLOGIYASI",
    "objective": "Talaba MULOQOT–7 texnologiyasining yetti bosqichini, fasilitatorning funksiyalari va tipik intervensiyalarini biladi hamda 90 daqiqalik sessiyani rejalashtira oladi.",
    "keyTerms": [
      "fasilitatsiya",
      "fasilitator",
      "muloqot shartnomasi",
      "«uchinchi obyekt»",
      "qayta ifodalash",
      "madaniy dilemma",
      "qarshi-yorliq",
      "exit ticket"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Fasilitatsiya va ekskursovodlik farqi"
      },
      {
        "type": "paragraph",
        "text": "Ekskursovod yoki ekspert ilmiy ishonchli axborotni tanlaydi va tushuntiradi. Fasilitator esa ishtirokchilar obyektni qanday ko‘rayotgani, qaysi dalilga tayanayotgani, qaysi ovozlar eshitilmayotgani va fikrlar o‘rtasida qanday ma’no yaralayotganini boshqaradi [1; 2]. Fasilitator ekspert bilimini inkor etmaydi, balki uni muloqotni yopadigan «yakuniy hukm»ga aylantirmasdan, taxminni tekshirish uchun o‘z vaqtida kiritadi."
      },
      {
        "type": "paragraph",
        "text": "MULOQOT–7 texnologiyasining maqsadi – muzey obyektini bahsli ijtimoiy-madaniy masalalarni xavfsiz, daliliy va ko‘p nuqtayi nazardan muhokama qilish uchun «uchinchi obyekt»ga aylantirish. «Uchinchi obyekt» ishtirokchilarni bir-birining shaxsiga baho berishdan saqlaydi: suhbat markazida avvalo artefakt, uning konteksti va taqdim etilish usuli turadi."
      },
      {
        "type": "heading",
        "text": "2. Texnologiyaning yetti bosqichi"
      },
      {
        "type": "table",
        "label": "6.1-jadval",
        "caption": "«MULOQOT–7» bosqichlari",
        "headers": [
          "Bosqich",
          "Maqsad",
          "Fasilitator harakati",
          "Sifat ko‘rsatkichi"
        ],
        "rows": [
          [
            "M – Muhit va muloqot shartnomasi",
            "Psixologik xavfsizlik va teng ovozlilik",
            "Maqsadni ochish; murojaat qoidasi; «o‘tib ketish» huquqi; shaxsni emas, fikrni muhokama qilish",
            "Ishtirokchilar qoidani o‘z so‘zi bilan tasdiqlaydi"
          ],
          [
            "U – Uzluksiz, shoshilmasdan kuzatish",
            "Tayyor izohdan oldin obyektga e’tibor",
            "60–120 soniya jim kuzatish; belgilarni yozish yoki chizish; «men ko‘ryapman...» formulasi",
            "Kamida 3 aniq kuzatuv"
          ],
          [
            "L – Lavha va artefaktni dalil bilan o‘qish",
            "Dalil, taxmin, savol va manbani ajratish",
            "«Dalil – taxmin – tekshiruv savoli» jadvali; material, shakl, yorliq va provenansni tekshirish",
            "Talqin kuzatilgan belgi va ishonchli manbaga tayanadi"
          ],
          [
            "O – O‘zga nuqtayi nazarni tinglash",
            "Empatiya va nuqtayi nazarni almashtirish",
            "Juftlikda «men sizni shunday tushundim...» protokoli; rol kartalari",
            "Suhbatdosh pozitsiyasi buzilmasdan qayta ifodalanadi"
          ],
          [
            "Q – Qadriyatli savol va madaniy dilemma",
            "Obyektning bugungi ijtimoiy va etik ahamiyatini ochish",
            "«Kimga foyda yoki zarar?», «Kimning ovozi yo‘q?» savollari",
            "Kamida ikki asoslangan pozitsiya va oqibati ko‘rsatiladi"
          ],
          [
            "O – O‘zaro mini-kuratorlik",
            "Dialogni jamoaviy mahsulotga aylantirish",
            "Qarshi-yorliq; «bir obyekt – uch ovoz»; mini-marshrut",
            "Mahsulotda dalil, ko‘p ovozlilik va auditoriya vazifasi bor"
          ],
          [
            "T – Transfer, teskari aloqa va refleksiya",
            "O‘zgarishni anglash va keyingi pedagogik harakatni belgilash",
            "«Oldin o‘ylardim – dalil ko‘rsatdi – hozir o‘ylayman – darsda qilaman»; exit ticket",
            "Bitta o‘zgargan taxmin va bitta dars qarori qayd etiladi"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Algoritmda «O» harfi ikki marta kelgani tasodifiy emas. Birinchi «O» – o‘zga pozitsiyani eshitish, ikkinchi «O» – eshitilgan fikrlarni jamoaviy mahsulotga aylantirish. Ular o‘rtasidagi «Q» bosqichi dialogni oddiy fikr almashishdan ijtimoiy-madaniy mas’uliyat darajasiga ko‘taradi. Fasilitator «hamma fikr teng darajada haqiqiy» degan nisbiylikka yo‘l qo‘ymaydi: insonning tajribasi hurmat qilinadi, faktik da’vo esa dalil bilan tekshiriladi."
      },
      {
        "type": "heading",
        "text": "3. Fasilitatorning olti funksiyasi"
      },
      {
        "type": "paragraph",
        "text": "1) ramkalash – maqsad, vaqt va qoidalarni aniqlash;"
      },
      {
        "type": "paragraph",
        "text": "2) ochish – kuzatuv va savol orqali mazmunni ishtirokchidan chiqarish;"
      },
      {
        "type": "paragraph",
        "text": "3) dalilga qaytarish – baho yoki stereotipni «nimaga tayanasiz?» savoli bilan tekshirish;"
      },
      {
        "type": "paragraph",
        "text": "4) ko‘prik qurish – turli fikrlar o‘rtasidagi aloqani ko‘rsatish;"
      },
      {
        "type": "paragraph",
        "text": "5) muvozanatlash – ko‘p gapiruvchi ovozni cheklab, jim ishtirokchi uchun xavfsiz imkon yaratish;"
      },
      {
        "type": "paragraph",
        "text": "6) meta-refleksiya – guruh qanday tinglagani, kim eshitilgani va qaysi taxmin o‘zgarganini tahlil qilish."
      },
      {
        "type": "table",
        "label": "6.2-jadval",
        "caption": "Fasilitatorning tipik intervensiyalari",
        "headers": [
          "Vaziyat",
          "Fasilitator replikasi",
          "Maqsad"
        ],
        "rows": [
          [
            "Fikr umumiy yoki baholovchi",
            "«Obyektda aynan nimani ko‘ryapsiz? Qaysi belgi sizni shu xulosaga olib keldi?»",
            "Kuzatuv va talqinni ajratish"
          ],
          [
            "Bitta ishtirokchi suhbatni egallasa",
            "«Bu fikrni hozircha yozib qo‘yamiz. Hali eshitilmagan ikki ovozni olamiz.»",
            "Teng ovozlilik"
          ],
          [
            "Suhbatdosh fikri buzib qaytarilsa",
            "«Javob berishdan oldin uning pozitsiyasini u tasdiqlaydigan tarzda qayta ifodalang.»",
            "Tinglash va empatiya"
          ],
          [
            "Stereotip yoki kamsituvchi ibora",
            "«Bu ibora qaysi guruhga qanday ta’sir qiladi? Uni fakt, tajriba va baho qismlariga ajratamiz.»",
            "Zararni to‘xtatish, tahlilga o‘tkazish"
          ],
          [
            "Faktik xato",
            "«Bu da’voni tekshirish uchun qaysi manba kerak?»",
            "Manba savodxonligi"
          ],
          [
            "Sukut uzoq davom etsa",
            "Yozma yoki rasmli javob, juftlikda fikrlash, so‘ng ixtiyoriy ulashish",
            "Turli ishtirok usullari"
          ],
          [
            "Bahs shaxsiylashsa",
            "«Shaxsdan fikrga qaytamiz: qaysi da’vo bo‘yicha kelishmovchilik bor?»",
            "Psixologik xavfsizlik"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "4. 90 daqiqalik sessiya"
      },
      {
        "type": "table",
        "label": "6.3-jadval",
        "caption": "90 daqiqalik MULOQOT–7 sessiyasi",
        "headers": [
          "Vaqt",
          "Bosqich",
          "Faoliyat",
          "Mahsulot"
        ],
        "rows": [
          [
            "0–5 daq.",
            "M – Muhit",
            "Maqsad, muloqot shartnomasi, nozik mavzu ogohlantirishi",
            "Qoidalar kartasi"
          ],
          [
            "5–13 daq.",
            "U – Kuzatish",
            "Jim kuzatish; 3 dalilni yozish yoki chizish; juftlikda taqqoslash",
            "Kuzatuv varaqasi"
          ],
          [
            "13–25 daq.",
            "L – Daliliy o‘qish",
            "Dalil – taxmin – savol jadvali; yorliqni keyin ochish; manbani qiyoslash",
            "Obyekt tahlili protokoli"
          ],
          [
            "25–45 daq.",
            "O – O‘zga nuqtayi nazar",
            "Rol kartalari; qayta ifodalash",
            "Nuqtayi nazarlar xaritasi"
          ],
          [
            "45–65 daq.",
            "Q – Dilemma",
            "Namoyish, yorliq, xotira yoki vakillik bo‘yicha bahsli qaror",
            "Pozitsiya – dalil – oqibat jadvali"
          ],
          [
            "65–80 daq.",
            "O – Mini-kuratorlik",
            "5–6 gapli qarshi-yorliq yoki 3 obyektli mini-marshrut",
            "Prototip va 2 daqiqalik taqdimot"
          ],
          [
            "80–90 daq.",
            "T – Transfer",
            "Tengdosh fikri; refleksiya; keyingi vazifa",
            "Exit ticket va transfer kartasi"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Sessiyadan oldin fasilitator obyektning provenansi, bahsli jihatlari, madaniy nozikligi va jismoniy joylashuvini tekshiradi. B.Romijn va hammualliflari ko‘rib chiqqan dasturlarda eng yaxshi natija real kontekstdagi faoliyat, boshqariladigan refleksiya va o‘rganilganni amalda sinash uyg‘unlashgan hollarda kuzatilgan [3; 4]. MULOQOT–7 aynan shu uch elementni bitta sessiyada birlashtiradi."
      },
      {
        "type": "heading",
        "text": "5. Nozik mavzular va ziddiyatni boshqarish"
      },
      {
        "type": "paragraph",
        "text": "Muzey obyektlari urush, repressiya, diniy e’tiqod, etnik identitet yoki shaxsiy yo‘qotish kabi mavzularni ochishi mumkin. Bunday holatda «bahsni qizdirish» pedagogik faollik deb hisoblanmaydi. Fasilitator zarar ehtimolini oldindan baholaydi va ishtirokchini o‘z og‘ir tajribasini oshkor qilishga majburlamaydi. Ziddiyat yuzaga kelganda quyidagi ketma-ketlik tavsiya etiladi: zararli yoki shaxsiylashgan oqimni xotirjam to‘xtatish; aytilgan gapni faktik da’vo, shaxsiy tajriba va bahoga ajratish; faktik qism uchun manba so‘rash; iboraning guruh yoki shaxsga ta’sirini muhokama qilish; fikrni hurmatli shaklda qayta qurish; ishtirokchiga davom etish yoki to‘xtash tanlovini berish."
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "MULOQOT–7 muzey obyekti atrofida teng ovozli, dalilga tayangan va xavfsiz muloqotni tashkil etish texnologiyasidir. Fasilitatorning muvaffaqiyati «to‘g‘ri javob»ni aytish bilan emas, ishtirokchilarning dalil, nuqtayi nazar va pedagogik oqibat o‘rtasidagi bog‘lanishni mustaqil qurishi bilan baholanadi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Fasilitator ekskursovoddan nimasi bilan farq qiladi?"
      },
      {
        "type": "paragraph",
        "text": "2. «Uchinchi obyekt» tushunchasining ma’nosi nima?"
      },
      {
        "type": "paragraph",
        "text": "3. Algoritmda «O» harfi nima uchun ikki marta keladi?"
      },
      {
        "type": "paragraph",
        "text": "4. Fasilitatorning qaysi funksiyasi jim ishtirokchini suhbatga jalb qiladi?"
      },
      {
        "type": "paragraph",
        "text": "5. Stereotip aytilganda fasilitator qanday harakat qiladi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Tanlagan obyektingiz bo‘yicha 90 daqiqalik MULOQOT–7 sessiyasining ssenariysini tuzing: har bir bosqich uchun fasilitator savoli va kutilgan mahsulotni yozing."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Hooper-Greenhill E. Museums and Education: Purpose, Pedagogy, Performance. London; New York: Routledge, 2007."
      },
      {
        "type": "paragraph",
        "text": "2. Martin-Beltrán M., Durham C., Cataneo A. Preservice teachers developing humanizing intercultural competence during field-based interactions: Opportunities and challenges // Teaching and Teacher Education. 2023. Vol. 124. Article 104008. DOI: 10.1016/j.tate.2022.104008."
      },
      {
        "type": "paragraph",
        "text": "3. Romijn B.R., Slot P.L., Leseman P.P.M. Increasing teachers’ intercultural competences in teacher preparation programs and through professional development: A review // Teaching and Teacher Education. 2021. Vol. 98. Article 103236. DOI: 10.1016/j.tate.2020.103236."
      },
      {
        "type": "paragraph",
        "text": "4. Huang Q., Cheung A.C.K., Xuan Q. The impact of study abroad on pre-service and in-service teachers’ intercultural competence: A meta-analysis // Teaching and Teacher Education. 2023. Vol. 127. Article 104091. DOI: 10.1016/j.tate.2023.104091."
      }
    ]
  },
  {
    "id": "week-07",
    "weekNumber": "007",
    "eyebrow": "DALA MASHG‘ULOTI",
    "title": "7-hafta · Muzeyda dala mashg‘uloti va hamkorlik",
    "summary": "Talaba muzey pedagogikasining yetti didaktik imkoniyatini va kasbiy-metodik o‘lchamini tushuntira oladi, muzey turlarining imkoniyatlarini farqlaydi, dala mashg‘ulotini universitet, muzey va maktab hamkorligida tayyorlay oladi.",
    "docxTitle": "07-hafta_Dala_mashguloti_va_hamkorlik.docx",
    "docxHref": "/materials/07-hafta_Dala_mashguloti_va_hamkorlik.docx",
    "docxSizeLabel": "44 KB",
    "moduleTag": "7-MAVZU",
    "documentTitle": "MUZEYDA DALA MASHG‘ULOTI: DIDAKTIK IMKONIYATLAR VA HAMKORLIK",
    "objective": "Talaba muzey pedagogikasining yetti didaktik imkoniyatini va kasbiy-metodik o‘lchamini tushuntira oladi, muzey turlarining imkoniyatlarini farqlaydi, dala mashg‘ulotini universitet, muzey va maktab hamkorligida tayyorlay oladi.",
    "keyTerms": [
      "didaktik imkoniyat",
      "kasbiy-metodik o‘lcham",
      "pedagogik shart",
      "dala mashg‘uloti",
      "dala kundaligi",
      "pedagogik buyurtma"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Didaktik imkoniyat deganda muzey muhiti o‘quv jarayoniga olib kiradigan va boshqa sharoitda to‘liq yuzaga chiqmaydigan pedagogik salohiyat tushuniladi. B.A.Stolyarov va M.Yu.Yuxnevich muzey axborotini o‘zlashtirishni bosqichma-bosqich kechadigan jarayon sifatida qaraydi [1; 2]. Bo‘lajak o‘qituvchi uchun bu uch bosqichda kechadi: avval eksponat bilan tanishib ma’lumot to‘playdi, keyin uni o‘z fani bilan bog‘lab tahlil qiladi, so‘ng ijodiy mahsulot – ekskursiya ssenariysi, dars ishlanmasi yoki kichik virtual ko‘rgazma tayyorlaydi."
      },
      {
        "type": "heading",
        "text": "1. Predmetlilik"
      },
      {
        "type": "paragraph",
        "text": "Muzey pedagogikasining boshqa imkoniyatlarga zamin bo‘ladigan asosiy xususiyati asl predmet bilan ishlashdir. Muzey buyumi o‘zining materiali, yoshi, yasalish usuli, ishlatilgandagi izlari va kelib chiqish tarixi bilan mustaqil ma’lumot manbai hisoblanadi. Masalan, Rishton kulolchilik namunasidagi naqsh, sir rangi va idish shakli hunarmandchilik maktabi, savdo aloqalari va kundalik turmush haqida darslikdagi bir sahifadan ko‘ra ko‘proq narsani aytib beradi."
      },
      {
        "type": "paragraph",
        "text": "Ko‘p uchraydigan xato – talabaning yorliq yoki ekskursovod matnini aynan qaytarib, buni tahlil deb hisoblashi. Buning oldini olish uchun «sekin kuzatish» usuli qo‘llanadi: talaba avval faqat ko‘rgan belgilarini yozadi, talqinga esa keyinroq o‘tadi."
      },
      {
        "type": "heading",
        "text": "2. Ko‘rgazmalilik"
      },
      {
        "type": "paragraph",
        "text": "Ekspozitsiyada buyum yakka holda turmaydi: yonidagi eksponatlar, yorug‘lik, rang va makonning tuzilishi ham ma’no tashiydi. Samarqanddagi Afrosiyob muzeyining «Elchilar zali»dagi VII asr devoriy suratlarini ko‘rgan talaba elchilarning kiyimi, sovg‘alari va joylashuviga qarab o‘sha davr diplomatiyasi va madaniyatlararo aloqalari haqida tasavvur hosil qiladi. Bunday obrazli idrok kuchli hissiy taassurot qoldiradi. Biroq mashg‘ulot «ko‘rdik, qoyil qoldik» bilan tugasa, merosni bir yoqlama ulug‘lash xavfi tug‘iladi, shuning uchun taassurot manba va tarixiy sharoit bilan bog‘lanishi kerak."
      },
      {
        "type": "heading",
        "text": "3. Muammolilik"
      },
      {
        "type": "paragraph",
        "text": "Buyumning kelib chiqishi, asl vazifasi va bugungi ekspozitsiyadagi o‘rni o‘rtasida ko‘pincha ziddiyat bo‘ladi: yorliqdagi sana boshqa manbaga to‘g‘ri kelmaydi, buyum nima uchun ishlatilgani noma’lum, ekspozitsiyada qaysidir guruhning ovozi yetishmaydi. Bunday holatlardan javobi oldindan ma’lum bo‘lmagan tadqiqot savoli tuziladi. Talaba taxmin ilgari suradi, uni manbalar asosida tekshiradi va asoslangan xulosaga keladi."
      },
      {
        "type": "heading",
        "text": "4. Dialogiklik"
      },
      {
        "type": "paragraph",
        "text": "Kommunikatsiyaning chiziqli modelida ekskursovod gapiradi, talaba tinglaydi. Dialogik modelda esa talaba savol beradi, eksponatni o‘zicha izohlaydi, boshqalarning talqinini eshitadi va o‘z pozitsiyasini dalil bilan himoya qiladi [3]. Madaniy mavzudagi muloqotda stereotip, notanish narsaga ishonchsizlik, guruh oldida fikr bildirishdan tortinish kabi to‘siqlar uchraydi. Tadqiqotlar bunday to‘siqlar oldindan tayyorlangan va boshqariladigan muloqot vaziyatida samaraliroq yengilishini ko‘rsatadi [4; 5]."
      },
      {
        "type": "heading",
        "text": "5. Integrativlik"
      },
      {
        "type": "paragraph",
        "text": "Muzey buyumi fanlarga bo‘linmaydi. Qo‘qondagi Xudoyorxon o‘rdasi tarix, me’morchilik, amaliy san’at, adabiyot, geografiya va hatto matematika (naqshlardagi simmetriya) bo‘yicha mashg‘ulot uchun material beradi. Integrativlik qadriyatlar darajasida ham ko‘rinadi: bitta eksponatda milliy, mintaqaviy va umuminsoniy ma’no qatlamlari mavjud."
      },
      {
        "type": "table",
        "label": "7.1-jadval",
        "caption": "Muzey materialidan fanlar kesimida foydalanish namunalari",
        "headers": [
          "Fan",
          "Muzey materiali",
          "Talaba uchun topshiriq namunasi"
        ],
        "rows": [
          [
            "Tarix",
            "Arxeologik topilmalar, hujjatlar, fotosuratlar",
            "Bir davrga oid ikki manbani qiyoslab, ziddiyatni aniqlash"
          ],
          [
            "Ona tili va adabiyot",
            "Qo‘lyozmalar, uy-muzeylar, xattotlik namunalari",
            "Eksponat asosida tavsifiy matn va o‘quvchilar uchun savollar tuzish"
          ],
          [
            "Matematika",
            "Girih naqshlari, tarixiy o‘lchov asboblari",
            "Naqshdagi simmetriyani aniqlab, shu asosda masala tuzish"
          ],
          [
            "Biologiya",
            "Tabiat muzeyi kolleksiyalari, gerbariylar",
            "Mintaqa tabiati bo‘yicha ekologik muammoli vaziyat tuzish"
          ],
          [
            "Tasviriy san’at",
            "Amaliy san’at va hunarmandchilik namunalari",
            "Usta texnikasini tahlil qilib, bosqichli amaliy topshiriq tuzish"
          ],
          [
            "Boshlang‘ich ta’lim",
            "Etnografik buyumlar, o‘yinchoqlar",
            "«Bobomning sandig‘i» o‘yinli muzey darsi ssenariysini yaratish"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "6. Kreativlik"
      },
      {
        "type": "paragraph",
        "text": "Muzey tajribasining eng yuqori natijasi talabaning o‘zi yaratgan pedagogik mahsulotda ko‘rinadi: mini-ekspozitsiya, muzey darsi ssenariysi, audio yoki video hikoya, muqobil yorliq yoki virtual ko‘rgazma [6; 7]. Ijodkorlikni tashqi bezak bilan adashtirmaslik kerak: chiroyli, ammo faktik xatoli yoki maqsadi noaniq mahsulot kompetentlikka xizmat qilmaydi."
      },
      {
        "type": "heading",
        "text": "7. Refleksivlik"
      },
      {
        "type": "paragraph",
        "text": "Muzey refleksiya uchun qulay, chunki talabaning tashrifdan oldingi tasavvuri, muzeydagi kuzatuvi va keyin yaratgan mahsuloti o‘rtasidagi farqni ko‘rsatish mumkin [8]. Tashrifdan oldin talaba muayyan madaniyat haqida bilganlarini yozadi, mashg‘ulotdan keyin esa qaysi fikri nima sababdan o‘zgarganini izohlaydi."
      },
      {
        "type": "heading",
        "text": "8. Kasbiy-metodik o‘lcham"
      },
      {
        "type": "paragraph",
        "text": "Yetti imkoniyat istalgan yo‘nalish talabasiga taalluqli. Bo‘lajak o‘qituvchi uchun esa ularning har biri qo‘shimcha kasbiy-metodik ma’noga ega bo‘ladi: predmetlilikda u o‘quvchilar uchun obyekt tanlashni, dialogiklikda ular bilan suhbat o‘tkazishni, kreativlikda muzey darsini loyihalashni o‘rganadi. B.Kissel va hammualliflari tarix muzeyini bo‘lajak o‘qituvchilar uchun «namuna matn» sifatida tahlil qilib, ekspozitsiya matnlarini o‘rganish o‘quvchilar uchun axborot matni tuzish ko‘nikmasini shakllantirishini ko‘rsatgan [9]. Shu bois kasbiy-metodik o‘lcham sakkizinchi imkoniyat emas, yetti imkoniyatning barchasini kesib o‘tuvchi o‘lcham sifatida qaraladi."
      },
      {
        "type": "table",
        "label": "7.2-jadval",
        "caption": "Didaktik imkoniyatlar va kompetentlik komponentlari",
        "headers": [
          "Imkoniyat",
          "Mazmuni",
          "Qo‘llash shakllari",
          "Ustuvor komponent"
        ],
        "rows": [
          [
            "Predmetlilik",
            "Asl obyekt bilan ishlash, fakt va talqinni ajratish",
            "Eksponat tahlili, «sekin kuzatish»",
            "Kognitiv"
          ],
          [
            "Ko‘rgazmalilik",
            "Obraz, makon va kompozitsiya orqali idrok",
            "Tematik ekskursiya, foto-tahlil",
            "Kognitiv; motivatsion-qadriyatli"
          ],
          [
            "Muammolilik",
            "Ziddiyatdan tadqiqot savoli tuzish",
            "«Taxmin – dalil – xulosa» jadvali",
            "Kognitiv; refleksiv"
          ],
          [
            "Dialogiklik",
            "Ko‘p ovozli muloqot, umumiy ma’no yaratish",
            "Munozara, rolli o‘yin",
            "Kommunikativ"
          ],
          [
            "Integrativlik",
            "Fanlar va qadriyat qatlamlarini bog‘lash",
            "Fanlararo topshiriq",
            "Kognitiv; faoliyatli-ijodiy"
          ],
          [
            "Kreativlik",
            "Pedagogik mahsulot yaratish",
            "Mini-ekspozitsiya, dars ssenariysi",
            "Faoliyatli-ijodiy"
          ],
          [
            "Refleksivlik",
            "O‘z tajribasi va pozitsiyasini tahlil qilish",
            "Refleksiv esse, «oldin – keyin» qiyosi",
            "Refleksiv; motivatsion-qadriyatli"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "9. Imkoniyat natijaga aylanishi uchun: pedagogik shartlar"
      },
      {
        "type": "paragraph",
        "text": "Sanab o‘tilgan imkoniyatlar muzeyga borishning o‘zidan kelib chiqmaydi. Ular natijaga aylanishi uchun oltita pedagogik shart bajarilishi kerak:"
      },
      {
        "type": "paragraph",
        "text": "1) motivatsion-qadriyatli yo‘naltirish – madaniy avtobiografiya, qadriyatlar xaritasi va kasbiy dilemmalar orqali muzey materialini talabaning tajribasi bilan bog‘lash;"
      },
      {
        "type": "paragraph",
        "text": "2) predmetli-daliliy izlanishning ustuvorligi – har bir mashg‘ulot kamida bitta real yoki raqamli obyektga, uning rasmiy tavsifiga va mustaqil manbaga tayanadi;"
      },
      {
        "type": "paragraph",
        "text": "3) dialogik va psixologik xavfsiz muhit – muloqot qoidalari kelishiladi, javob bermaslik huquqi tan olinadi, murakkab mavzudan keyin debrifing o‘tkaziladi;"
      },
      {
        "type": "paragraph",
        "text": "4) universitet, muzey va amaliyot bazasi o‘rtasidagi funksional hamkorlik – har bir tomonning mas’uliyati aniq belgilanadi;"
      },
      {
        "type": "paragraph",
        "text": "5) real va virtual resurslarning bir-birini to‘ldirishi – bir mazmunni ikki shaklda takrorlash emas, har bir muhitning o‘z vazifasi bo‘lishi;"
      },
      {
        "type": "paragraph",
        "text": "6) refleksiv-diagnostik qayta aloqa – baholash har bir bosqichda o‘qitishni tuzatish uchun qo‘llanadi."
      },
      {
        "type": "heading",
        "text": "10. Muzey turlari va ularning imkoniyatlari"
      },
      {
        "type": "paragraph",
        "text": "Birorta muzey turi barcha didaktik imkoniyatlarni bir xil darajada ochib bera olmaydi. Shu sababli modul davomida turli profildagi muzeylardan izchil foydalanish tavsiya etiladi."
      },
      {
        "type": "table",
        "label": "7.3-jadval",
        "caption": "Muzey turlari va ularning ustuvor imkoniyatlari",
        "headers": [
          "Muzey turi",
          "Kuchli imkoniyatlar",
          "Qaysi yo‘nalish uchun qulay"
        ],
        "rows": [
          [
            "Tarix va o‘lkashunoslik muzeylari",
            "Predmetlilik, muammolilik, integrativlik",
            "Tarix, geografiya, boshlang‘ich ta’lim, pedagogika"
          ],
          [
            "San’at muzeylari",
            "Ko‘rgazmalilik, dialogiklik, kreativlik",
            "Tasviriy san’at, adabiyot, musiqa"
          ],
          [
            "Tabiat va fan-texnika muzeylari",
            "Predmetlilik, muammolilik, integrativlik",
            "Biologiya, kimyo, fizika, matematika"
          ],
          [
            "Memorial va uy-muzeylar",
            "Ko‘rgazmalilik, refleksivlik",
            "Ona tili va adabiyot, tarix, tarbiya"
          ],
          [
            "OTM va maktab muzeylari",
            "Kreativlik, refleksivlik, kasbiy-metodik o‘lcham",
            "Barcha yo‘nalishlar, ayniqsa pedagogika"
          ],
          [
            "Virtual muzeylar",
            "Integrativlik, kreativlik, takroriy refleksiya",
            "Barcha yo‘nalishlar"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "11. Dala mashg‘ulotini tashkil etish"
      },
      {
        "type": "paragraph",
        "text": "Dala mashg‘uloti universitet o‘qituvchisi va muzey pedagogi tomonidan birgalikda tayyorlanadi. Undan oldin «pedagogik buyurtma» kelishiladi: mashg‘ulot maqsadi, obyektlar, muzey xodimining roli, suratga olish shartlari va vaqt. Muzeyda talaba dala kundaligi yuritadi: unda kuzatuvlar, savollar, muzey xodimining izohlari va tashrifchilar reaksiyasi qayd etiladi. A.Cuenca va L.Gilbert muzey xodimining ustozligi va talabaga mas’uliyatli vazifa berilishi bo‘lajak o‘qituvchining kasbiy identitetini shakllantirishini ko‘rsatgan [10]."
      },
      {
        "type": "table",
        "label": "7.4-jadval",
        "caption": "Universitet – muzey – maktab hamkorligining bosqichlari",
        "headers": [
          "Bosqich",
          "Universitet",
          "Muzey",
          "Maktab",
          "Talaba dalili"
        ],
        "rows": [
          [
            "Oldindan loyihalash",
            "Natija, diagnostika va vaqtni belgilash",
            "Obyekt, etika va xavfsizlik bo‘yicha maslahat",
            "Auditoriya ehtiyojini aniqlash",
            "Individual savol, tayyorgarlik varaqasi"
          ],
          [
            "Dala faoliyati",
            "Muloqot va kuzatuvni boshqarish",
            "Obyekt kontekstini ochib berish",
            "Transfer savollarini kuzatish",
            "Obyekt tahlili, dala kundaligi"
          ],
          [
            "Mahsulot yaratish",
            "Metodik maslahat",
            "Faktik va etik ekspertiza",
            "Yoshga moslikni baholash",
            "Dars yoki ekspozitsiya prototipi"
          ],
          [
            "Pilot va qayta ishlash",
            "Teskari aloqani tahlil qilish",
            "Mutaxassis fikri",
            "O‘quvchilar bilan sinov",
            "Muammo va tuzatish jurnali"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Muzey pedagogikasining yetti didaktik imkoniyati kompetentlikning besh komponentini bitta mashg‘ulotda faollashtiradi, ammo ular faqat pedagogik shartlar bajarilganda va hamkorlik oldindan kelishilganda natijaga aylanadi. Dala mashg‘uloti talabaga bu imkoniyatlarni real muzey muhitida sinab ko‘rish imkonini beradi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Didaktik imkoniyat deganda nima tushuniladi?"
      },
      {
        "type": "paragraph",
        "text": "2. Ko‘rgazmalilik imkoniyatidan foydalanishda qanday xavf bor?"
      },
      {
        "type": "paragraph",
        "text": "3. Kasbiy-metodik o‘lcham nima uchun kesib o‘tuvchi o‘lcham deb qaraladi?"
      },
      {
        "type": "paragraph",
        "text": "4. Qaysi muzey turi sizning yo‘nalishingiz uchun eng qulay va nima uchun?"
      },
      {
        "type": "paragraph",
        "text": "5. «Pedagogik buyurtma»da nimalar kelishiladi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Real muzeydagi dala mashg‘ulotida dala kundaligini yuriting: kamida 5 kuzatuv, 3 savol, muzey xodimining 2 izohi va tashrifchilarning reaksiyasi. Mashg‘ulotda qaysi didaktik imkoniyatlar ishga tushganini jadval shaklida ko‘rsating."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Столяров Б.А. Музейная педагогика: история, теория, практика: учебное пособие. Москва: Высшая школа, 2004."
      },
      {
        "type": "paragraph",
        "text": "2. Юхневич М.Ю. Я поведу тебя в музей: учебное пособие по музейной педагогике. Москва: Российский институт культурологии, 2001."
      },
      {
        "type": "paragraph",
        "text": "3. Hooper-Greenhill E. Museums and Education: Purpose, Pedagogy, Performance. London; New York: Routledge, 2007."
      },
      {
        "type": "paragraph",
        "text": "4. Romijn B.R., Slot P.L., Leseman P.P.M. Increasing teachers’ intercultural competences in teacher preparation programs and through professional development: A review // Teaching and Teacher Education. 2021. Vol. 98. Article 103236. DOI: 10.1016/j.tate.2020.103236."
      },
      {
        "type": "paragraph",
        "text": "5. Martin-Beltrán M., Durham C., Cataneo A. Preservice teachers developing humanizing intercultural competence during field-based interactions: Opportunities and challenges // Teaching and Teacher Education. 2023. Vol. 124. Article 104008. DOI: 10.1016/j.tate.2022.104008."
      },
      {
        "type": "paragraph",
        "text": "6. Arabacıoğlu S., Okulu H.Z. Using virtual museums to promote activity design competencies for out-of-school learning in pre-service teacher education // International Journal of Technology in Education. 2021. Vol. 4, No. 4. P. 644–667. DOI: 10.46328/ijte.183."
      },
      {
        "type": "paragraph",
        "text": "7. Kayaalp F., Başcı Namlı Z., Meral E. My museum: A study of pre-service social studies teachers’ experience in designing virtual museums // Education and Information Technologies. 2024. Vol. 29. P. 24047–24085. DOI: 10.1007/s10639-024-12742-8."
      },
      {
        "type": "paragraph",
        "text": "8. Schön D.A. The Reflective Practitioner: How Professionals Think in Action. New York: Basic Books, 1983."
      },
      {
        "type": "paragraph",
        "text": "9. Kissel B., Miller E., Byker E., Good A., Fitchett P. Museums as mentor texts: Preservice teachers analyze informational text structures and features present in a historical museum // The Journal of Social Studies Research. 2019. Vol. 43, No. 4. P. 343–360. DOI: 10.1016/j.jssr.2019.01.001."
      },
      {
        "type": "paragraph",
        "text": "10. Cuenca A., Gilbert L. The museum internship as an analogous learning space for preservice teacher education // Teaching and Teacher Education. 2019. Vol. 82. P. 86–95. DOI: 10.1016/j.tate.2019.03.010."
      }
    ]
  },
  {
    "id": "week-08",
    "weekNumber": "008",
    "eyebrow": "VIRTUAL MUZEY",
    "title": "8-hafta · Virtual muzey va raqamli obyekt pasporti",
    "summary": "Talaba V-MAKON–6 texnologiyasining olti bosqichini va virtual muzeyning pedagogik qatlamlarini biladi, raqamli obyekt pasportini to‘ldira oladi.",
    "docxTitle": "08-hafta_Virtual_muzey_va_raqamli_pasport.docx",
    "docxHref": "/materials/08-hafta_Virtual_muzey_va_raqamli_pasport.docx",
    "docxSizeLabel": "40 KB",
    "moduleTag": "8-MAVZU",
    "documentTitle": "VIRTUAL MUZEY VA RAQAMLI OBYEKT PASPORTI",
    "objective": "Talaba V-MAKON–6 texnologiyasining olti bosqichini va virtual muzeyning pedagogik qatlamlarini biladi, raqamli obyekt pasportini to‘ldira oladi.",
    "keyTerms": [
      "virtual muzey",
      "raqamli kuratorlik",
      "metadata",
      "provenans",
      "raqamli obyekt pasporti",
      "alt-matn"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Virtual muzey: tomosha emas, yaratish"
      },
      {
        "type": "paragraph",
        "text": "Virtual muzey talabaga eksponatga istalgan vaqtda va takroran murojaat qilish, uni yaqinlashtirib ko‘rish, turli muzeylardagi o‘xshash obyektlarni bir ekranda qiyoslash imkonini beradi [1; 2]. PQ-261-son qarorda noyob ashyolarning 3D ko‘rinishlarini elektron katalogga joylashtirish vazifasi qo‘yilgani bu yo‘nalish davlat darajasida qo‘llab-quvvatlanayotganini ko‘rsatadi [3]. Biroq platformamizda virtual muzey tayyor sayohatni tomosha qilish vositasi emas: talaba manbani tanlaydi, tekshiradi, obyektni tavsiflaydi, ekspozitsiya yaratadi va uni tashqi auditoriya bilan sinaydi [4]."
      },
      {
        "type": "paragraph",
        "text": "«Makon» so‘zi virtual muzeyning fayllar to‘plami emas, dalil va talqin, muallif va auditoriya, real va raqamli tajriba tutashadigan pedagogik makon ekanini bildiradi. Virtual muzey real muzeyni almashtirmaydi, uni to‘ldiradi."
      },
      {
        "type": "heading",
        "text": "2. Texnologiyaning olti bosqichi"
      },
      {
        "type": "table",
        "label": "8.1-jadval",
        "caption": "«V-MAKON–6» texnologiyasining algoritmi",
        "headers": [
          "Bosqich",
          "Yetakchi savol",
          "Asosiy amallar",
          "Mahsulot"
        ],
        "rows": [
          [
            "V – vazifa va auditoriya",
            "Qaysi muammo, qaysi ko‘rsatkich va qaysi auditoriya uchun?",
            "Muammo daraxti; auditoriya tavsifi; o‘quv natijasi",
            "Loyiha pasporti"
          ],
          [
            "M – manba, metadata, kontekst",
            "Obyekt qayerdan olingan, kimga tegishli, qaysi davrga oid?",
            "Muzey katalogi va kamida bitta mustaqil manbani qiyoslash; huquq va noziklik tekshiruvi",
            "Verifikatsiya jurnali, manba kartasi"
          ],
          [
            "A – artefaktni multimodal pasportlash",
            "Obyekt matn, tasvir, audio, video va qulay tavsifda qanday beriladi?",
            "Asosiy va muqobil talqin; alt-matn; subtitr; lug‘at; savollar",
            "Raqamli obyekt pasporti"
          ],
          [
            "K – kooperativ kuratorlik",
            "Obyektlar qanday yo‘l va hikoyaga birlashtiriladi?",
            "Storyboard; rol taqsimoti; «bir obyekt – uch ovoz»; qarshi-yorliq",
            "Virtual marshrut prototipi"
          ],
          [
            "O – onlayn fasilitatsiya va ochiq sinov",
            "Auditoriya nimani ko‘radi, tanlaydi va muhokama qiladi?",
            "MULOQOT–7 ning onlayn varianti; so‘rovnoma; mikro-topshiriq; maktabda pilot",
            "Foydalanuvchi fikri, muloqot yozuvi"
          ],
          [
            "N – natija, yangilash va transfer",
            "Mahsulot qaysi ko‘rsatkichni rivojlantirdi, qanday yaxshilanadi?",
            "Rubrika va intervyu; versiyalarni qiyoslash; mikrodars",
            "Qayta ishlangan ekspozitsiya, dars ishlanmasi"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "3. Virtual muzeyning pedagogik qatlamlari"
      },
      {
        "type": "paragraph",
        "text": "V-MAKON–6 algoritmi mahsulot yaratish ketma-ketligini bildirsa, pedagogik qatlamlar bir vaqtning o‘zida bajarilishi kerak bo‘lgan sifat talablarini belgilaydi [1; 2]."
      },
      {
        "type": "table",
        "label": "8.2-jadval",
        "caption": "Virtual muzeyning pedagogik qatlamlari",
        "headers": [
          "Qatlam",
          "Majburiy elementlar",
          "Sifat belgisi"
        ],
        "rows": [
          [
            "1. Kontent va provenans",
            "Fakt, sana, muallif yoki hamjamiyat, kelib chiqish, birlamchi va ikkilamchi manba",
            "«Qaysi da’vo qaysi manbaga tayanadi?» savoliga javob bor"
          ],
          [
            "2. Pedagogik ssenariy",
            "O‘quv natijasi, ko‘rsatkich, topshiriq, teskari aloqa va transfer",
            "Har bir stansiyada foydalanuvchi bajaradigan aniq harakat bor"
          ],
          [
            "3. Fasilitativ interaksiya",
            "Ochiq savol, tanlov, tengdosh javobi, muqobil hikoya",
            "Foydalanuvchi faqat ko‘rmaydi, talqin qiladi va javob beradi"
          ],
          [
            "4. Qulaylik",
            "Alt-matn, subtitr, kontrast, sodda til, past tezlik varianti",
            "Jiddiy to‘siq qolmaydi"
          ],
          [
            "5. Etika va huquq",
            "Litsenziya, rozilik, maxfiylik, madaniy noziklik",
            "Har bir obyektning huquqiy holati qayd etilgan"
          ],
          [
            "6. Monitoring va transfer",
            "Rubrika, versiyalar, foydalanuvchi fikri, refleksiya, mikrodars",
            "Natija darsga ko‘chiriladi"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "4. Raqamli obyekt pasporti"
      },
      {
        "type": "paragraph",
        "text": "Raqamli obyekt pasporti virtual ekspozitsiyaning eng kichik sifat birligidir. Oddiy kartochkadan farqli ravishda u nom, sana va tasvir bilan birga obyektning provenansi, asosiy va muqobil talqini, huquqiy holati, qulay tavsifi va pedagogik vazifasini birlashtiradi. Har bir yangilanishning sanasi, muallifi va sababi qayd etilishi guruh a’zolarining haqiqiy hissasini ko‘rsatadi."
      },
      {
        "type": "table",
        "label": "8.3-jadval",
        "caption": "Raqamli obyekt pasportining majburiy maydonlari",
        "headers": [
          "Bo‘lim",
          "Maydonlar"
        ],
        "rows": [
          [
            "Identifikatsiya",
            "ID; nomi; sana yoki davr; yaratuvchi yoki hamjamiyat; material, o‘lcham; saqlanish joyi"
          ],
          [
            "Provenans va manba",
            "Yasalgan yoki topilgan joy; egalik tarixi; muzeyga kelish yo‘li; rasmiy katalog; mustaqil manba; tekshirgan shaxs"
          ],
          [
            "Talqinlar",
            "Asosiy kuratorlik izohi; muqobil yoki kam eshitilgan ovoz; bahsli jihat; dalil va talqinning ajratilishi"
          ],
          [
            "Huquq va etika",
            "Tasvir litsenziyasi; ruxsat yoki rozilik; nozik obyekt; namoyish cheklovi"
          ],
          [
            "Qulaylik",
            "Alt-matn; audio tavsif; subtitr; sodda qisqa matn; past tezlik varianti"
          ],
          [
            "Pedagogik dizayn",
            "Auditoriya; kompetentlik ko‘rsatkichi; tashrif oldi savoli; interaktiv vazifa; fasilitator savoli; darsga transfer"
          ],
          [
            "Versiya va mualliflik",
            "Mualliflar rollari; ekspert tuzatishi; pilot fikri; versiyalar va o‘zgartirish sababi"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Virtual muzey real muzeyni almashtirmaydi, uni to‘ldiradi. Raqamli obyekt pasporti esa obyektni chiroyli rasm va qisqa izohdan tekshiriladigan pedagogik resursga aylantiradi va keyingi haftadagi ekspozitsiya loyihasi uchun asos bo‘ladi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Nima uchun platformada virtual muzey «tomosha» emas, «yaratish» vositasi?"
      },
      {
        "type": "paragraph",
        "text": "2. V-MAKON–6 ning «M» bosqichida nimalar tekshiriladi?"
      },
      {
        "type": "paragraph",
        "text": "3. Virtual muzeyning oltita pedagogik qatlamini sanang."
      },
      {
        "type": "paragraph",
        "text": "4. Raqamli obyekt pasporti oddiy kartochkadan nimasi bilan farq qiladi?"
      },
      {
        "type": "paragraph",
        "text": "5. Pasportda versiyalar tarixi nima uchun saqlanadi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Guruhingiz ekspozitsiyasiga kiradigan 3–5 obyektdan biri uchun raqamli obyekt pasportini barcha majburiy maydonlar bo‘yicha to‘ldiring va platformaning «Obyektlar banki» bo‘limiga yuklang."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Parry R. (ed.). Museums in a Digital Age. London; New York: Routledge, 2010."
      },
      {
        "type": "paragraph",
        "text": "2. Atamuratov R.K. Virtual-ta’limiy muzeylar vositasida o‘quvchilarda raqamli kompetensiyalarni rivojlantirish: pedagogika fanlari doktori (DSc) dissertatsiyasi. Namangan, 2026."
      },
      {
        "type": "paragraph",
        "text": "3. O‘zbekiston Respublikasi Prezidentining «Muzeylarda xizmatlar sohasini rivojlantirish chora-tadbirlari to‘g‘risida»gi PQ-261-son qarori, 27.05.2022 // lex.uz."
      },
      {
        "type": "paragraph",
        "text": "4. Kayaalp F., Başcı Namlı Z., Meral E. My museum: A study of pre-service social studies teachers’ experience in designing virtual museums // Education and Information Technologies. 2024. Vol. 29. P. 24047–24085. DOI: 10.1007/s10639-024-12742-8."
      }
    ]
  },
  {
    "id": "week-09",
    "weekNumber": "009",
    "eyebrow": "KURATORLIK",
    "title": "9-hafta · Hamkorlikdagi kuratorlik va ekspozitsiya",
    "summary": "Talaba guruhda mini-ko‘rgazma yoki virtual ekspozitsiya loyihalay oladi: auditoriyani belgilaydi, obyektlarni hikoyaga birlashtiradi, interaktiv vazifa va fasilitator savollarini tuzadi.",
    "docxTitle": "09-hafta_Hamkorlikdagi_kuratorlik.docx",
    "docxHref": "/materials/09-hafta_Hamkorlikdagi_kuratorlik.docx",
    "docxSizeLabel": "39 KB",
    "moduleTag": "9-MAVZU",
    "documentTitle": "HAMKORLIKDAGI KURATORLIK VA EKSPOZITSIYANI LOYIHALASH",
    "objective": "Talaba guruhda mini-ko‘rgazma yoki virtual ekspozitsiya loyihalay oladi: auditoriyani belgilaydi, obyektlarni hikoyaga birlashtiradi, interaktiv vazifa va fasilitator savollarini tuzadi.",
    "keyTerms": [
      "partisipativ kuratorlik",
      "mini-kuratorlik",
      "storyboard",
      "marshrut",
      "narrativ",
      "interaktivlik",
      "prototip"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Partisipativ kuratorlik nima?"
      },
      {
        "type": "paragraph",
        "text": "Kurator – ekspozitsiya uchun obyekt tanlaydigan, ularni hikoyaga birlashtiradigan va tomoshabinga qanday taqdim etishni belgilaydigan mutaxassis. Partisipativ (hamkorlikdagi) kuratorlikda bu qarorlarni talabalar guruhi birgalikda qabul qiladi. Bu bosqichda talaba o‘z talqinini ommaga qanday taqdim etishi, kimning ovozini kiritishi yoki chetda qoldirishi uchun mas’uliyatni his qiladi. F.Kayaalp va hammualliflarining tajribasida bo‘lajak o‘qituvchilar ijtimoiy mavzularni virtual ekspozitsiyaga aylantirgan, ammo mahsulotlar asosan tengdoshlar orasida sinalgan [1]. Shu sababli kursda ekspozitsiya boshidanoq aniq maktab auditoriyasi uchun loyihalanadi."
      },
      {
        "type": "heading",
        "text": "2. Loyihalash bosqichlari"
      },
      {
        "type": "paragraph",
        "text": "1) Auditoriyani belgilash – qaysi sinf, qaysi fan, o‘quvchilar nimani biladi va nimani bilmaydi."
      },
      {
        "type": "paragraph",
        "text": "2) Asosiy savolni tanlash – ekspozitsiya javob izlaydigan bitta ochiq savol (masalan, «Bir buyum oila haqida nima aytib bera oladi?»)."
      },
      {
        "type": "paragraph",
        "text": "3) Obyektlarni tanlash – 3–5 obyekt, ularning har biri uchun raqamli pasport."
      },
      {
        "type": "paragraph",
        "text": "4) Hikoya va marshrut – obyektlar qaysi ketma-ketlikda ko‘rsatiladi va ular qanday bog‘lanadi (storyboard)."
      },
      {
        "type": "paragraph",
        "text": "5) Ovozlar – har bir stansiyada asosiy va kamida bitta muqobil ovoz."
      },
      {
        "type": "paragraph",
        "text": "6) Interaktiv vazifa – foydalanuvchi kuzatadi, tanlaydi, qiyoslaydi yoki dalil keltiradi; har bir harakatdan keyin teskari aloqa."
      },
      {
        "type": "paragraph",
        "text": "7) Fasilitator yo‘riqnomasi – ekspozitsiyani o‘quvchilar bilan muhokama qilish uchun savollar."
      },
      {
        "type": "heading",
        "text": "3. Interaktivlik va minimal prototip"
      },
      {
        "type": "paragraph",
        "text": "Interaktivlik tugma, animatsiya yoki test soni bilan emas, foydalanuvchining ma’noli harakati bilan baholanadi. Har bir harakatdan keyin teskari aloqa bo‘lishi kerak: u faqat «to‘g‘ri/noto‘g‘ri» deb javob bermay, foydalanuvchini obyekt yoki manbaga qaytaradi. O‘quv natijasini kuchaytirmaydigan interaktiv element bezak sifatida olib tashlanadi."
      },
      {
        "type": "paragraph",
        "text": "Minimal prototip ham to‘liq bo‘lishi mumkin: kirish sahifasi va auditoriya savoli; 3–5 obyekt pasporti; asosiy va muqobil hikoya; bitta interaktiv tanlov yoki dalilli javob; fasilitator yo‘riqnomasi; refleksiya va transfer topshirig‘i; manbalar va huquq qaydi. Bu minimalizm talabaning vaqtini bezakka emas, mazmun, dalil va auditoriyani o‘rganishga yo‘naltiradi. 3D, AR yoki audio imkoniyatlari faqat aniq maqsadga xizmat qilsagina qo‘shiladi [2]."
      },
      {
        "type": "heading",
        "text": "4. Guruhdagi rollar"
      },
      {
        "type": "table",
        "label": "9.1-jadval",
        "caption": "Mini-kuratorlik guruhidagi rollar",
        "headers": [
          "Rol",
          "Vazifasi"
        ],
        "rows": [
          [
            "Manba bo‘yicha mas’ul",
            "Har bir da’voning manbasini tekshiradi, verifikatsiya jurnalini yuritadi"
          ],
          [
            "Hikoya muallifi",
            "Storyboard va stansiyalar matnini yozadi, ovozlar muvozanatini kuzatadi"
          ],
          [
            "Pedagogik dizayner",
            "Auditoriyaga moslik, interaktiv vazifa va fasilitator savollari uchun javob beradi"
          ],
          [
            "Qulaylik va huquq bo‘yicha mas’ul",
            "Alt-matn, subtitr, litsenziya va rozilik qaydlarini tekshiradi"
          ],
          [
            "Versiya va jurnal yurituvchi",
            "O‘zgarishlar, kim nima qilgani va «muammo – tuzatish» jurnalini yuritadi"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Rollar guruh a’zolari soniga qarab birlashtirilishi mumkin, ammo har bir talabaning shaxsiy hissasi versiyalar tarixi va rol jurnalida ko‘rinib turishi shart. Guruh mahsulotining umumiy bahosi har bir talabaga avtomatik ko‘chirilmaydi."
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Hamkorlikdagi kuratorlik dialogda tug‘ilgan talqinni aniq auditoriya uchun pedagogik mahsulotga aylantiradi. Bu bosqichda bo‘lajak o‘qituvchi ekspozitsiyani tomoshabin emas, muallif sifatida ko‘radi va har bir tanlovi uchun javobgar bo‘ladi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Partisipativ kuratorlik oddiy guruh ishidan nimasi bilan farq qiladi?"
      },
      {
        "type": "paragraph",
        "text": "2. Ekspozitsiyaning asosiy savoli nima uchun kerak?"
      },
      {
        "type": "paragraph",
        "text": "3. Ma’noli interaktivlik qanday belgilanadi?"
      },
      {
        "type": "paragraph",
        "text": "4. Minimal prototip qanday elementlardan iborat?"
      },
      {
        "type": "paragraph",
        "text": "5. Guruhda shaxsiy hissa qanday qayd etiladi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Guruhingiz bilan 3–5 obyektdan iborat ekspozitsiya prototipini yarating: storyboard, stansiyalar matni, bitta interaktiv vazifa va fasilitator yo‘riqnomasi. Rol jurnalini ham portfolioga yuklang."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Kayaalp F., Başcı Namlı Z., Meral E. My museum: A study of pre-service social studies teachers’ experience in designing virtual museums // Education and Information Technologies. 2024. Vol. 29. P. 24047–24085. DOI: 10.1007/s10639-024-12742-8."
      },
      {
        "type": "paragraph",
        "text": "2. Arabacıoğlu S., Okulu H.Z. Using virtual museums to promote activity design competencies for out-of-school learning in pre-service teacher education // International Journal of Technology in Education. 2021. Vol. 4, No. 4. P. 644–667. DOI: 10.46328/ijte.183."
      }
    ]
  },
  {
    "id": "week-10",
    "weekNumber": "010",
    "eyebrow": "ETIKA VA SIFAT",
    "title": "10-hafta · Etika, huquq, qulaylik va sifat tekshiruvi",
    "summary": "Talaba muzey mahsulotini etik, huquqiy va qulaylik talablari bo‘yicha tekshira oladi, olti sifat darvozasini qo‘llaydi va teskari aloqa asosida mahsulotni qayta ishlaydi.",
    "docxTitle": "10-hafta_Etika_qulaylik_sifat.docx",
    "docxHref": "/materials/10-hafta_Etika_qulaylik_sifat.docx",
    "docxSizeLabel": "40 KB",
    "moduleTag": "10-MAVZU",
    "documentTitle": "ETIKA, HUQUQ, QULAYLIK VA SIFAT TEKSHIRUVI",
    "objective": "Talaba muzey mahsulotini etik, huquqiy va qulaylik talablari bo‘yicha tekshira oladi, olti sifat darvozasini qo‘llaydi va teskari aloqa asosida mahsulotni qayta ishlaydi.",
    "keyTerms": [
      "muzey etikasi",
      "mualliflik huquqi",
      "litsenziya",
      "rozilik",
      "qulaylik (accessibility)",
      "alt-matn",
      "sifat darvozasi",
      "versiyalash"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Muzey etikasi va mualliflik huquqi"
      },
      {
        "type": "paragraph",
        "text": "Muzey bilan ishlashda suratga olish, tasvirni nashr etish va raqamli nusxadan foydalanish muzey qoidalari va mualliflik huquqi doirasida amalga oshiriladi [1]. Tasvir yoki matn olinganda uning manbasi va foydalanish sharti (litsenziyasi) ko‘rsatiladi. Intervyu, ovoz yoki shaxsiy hikoya faqat egasining roziligi bilan ishlatiladi; bolalar ishtirok etsa, ota-ona yoki maktab ruxsati olinadi."
      },
      {
        "type": "paragraph",
        "text": "Ayrim obyektlar diniy, marosimiy yoki qayg‘uli xotira bilan bog‘liq. Ular bilan ishlashdan voz kechish shart emas, ammo muzey xodimi bilan oldindan kelishish, ehtiyotkor til va kerak bo‘lsa namoyish cheklovi talab etiladi. Ekspozitsiya biror xalq yoki guruhni faqat ekzotik yoki muammoli obrazda ko‘rsatmasligi kerak."
      },
      {
        "type": "paragraph",
        "text": "Sun’iy intellektdan foydalanish. Agar matn, tasvir tavsifi yoki tarjima sun’iy intellekt yordamida tayyorlangan bo‘lsa, inson uni faktik va madaniy aniqlik bo‘yicha tekshiradi va bu haqda qayd qoldiradi. Sun’iy intellekt noaniq provenansni «to‘ldirish» yoki tarixiy shaxs nomidan dalilsiz «ovoz» yaratish uchun ishlatilmaydi."
      },
      {
        "type": "paragraph",
        "text": "Ma’lumotlarni minimal yig‘ish. Pilot sinov uchun zarur bo‘lmagan ism, telefon yoki joylashuv ma’lumotlari to‘planmaydi. Platforma tahlili faqat pedagogik savollarga xizmat qiladi: foydalanuvchi qaysi stansiyada to‘xtadi, qaysi topshiriqni bajardi, qayerda qiynaldi."
      },
      {
        "type": "heading",
        "text": "2. Qulaylik – boshidanoq talab"
      },
      {
        "type": "paragraph",
        "text": "Qulaylik loyiha oxirida tekshiriladigan qo‘shimcha emas, dastlabki dizayn talabidir. Tasvir uchun alt-matn obyektning mazmunli belgilarini so‘z bilan ifodalaydi; audio va video subtitr yoki matnli yozuvga ega bo‘ladi; navigatsiya mobil qurilmada ishlaydi; rang ma’no beruvchi yagona vosita bo‘lmaydi; matn sodda tilda va aniq sarlavhalar bilan yoziladi; past tezlikdagi internet uchun asosiy mazmun saqlanadi."
      },
      {
        "type": "table",
        "label": "10.1-jadval",
        "caption": "Alt-matn namunasi",
        "headers": [
          "Variant",
          "Matn"
        ],
        "rows": [
          [
            "Yetarli emas",
            "«Kulolchilik idishi.»"
          ],
          [
            "Yaxshi",
            "«Ko‘k-yashil sirlangan chuqur kosa, ichki tomonida oq gul naqsh, chetida mayda darzlar. Rishton, XIX asr oxiri.»"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "3. Olti sifat darvozasi"
      },
      {
        "type": "paragraph",
        "text": "Mahsulot nashr etilishidan yoki maktabda sinalishidan oldin oltita sifat darvozasidan o‘tadi. Biror darvozadan o‘tmagan mahsulot qayta ishlashga qaytariladi."
      },
      {
        "type": "table",
        "label": "10.2-jadval",
        "caption": "Virtual ekspozitsiyaning sifat darvozalari",
        "headers": [
          "Darvoza",
          "Tekshiruv savoli",
          "O‘tish mezoni"
        ],
        "rows": [
          [
            "1. Faktik ishonchlilik",
            "Sana, muallif, provenans va da’volar ishonchli manba bilan tasdiqlanganmi?",
            "Manbasiz da’vo yo‘q; manba izchil ko‘rsatilgan"
          ],
          [
            "2. Pedagogik moslik",
            "Har bir bo‘lim aniq kompetentlik ko‘rsatkichi va foydalanuvchi harakatiga bog‘langanmi?",
            "Ko‘rish bilan cheklanmaydi; topshiriq va teskari aloqa bor"
          ],
          [
            "3. Ko‘p ovozlilik",
            "Asosiy talqin bilan birga muqobil ovozlar dalil bilan berilganmi?",
            "Guruhlar stereotip sifatida tasvirlanmagan"
          ],
          [
            "4. Qulaylik",
            "Tasvir, video va matn turli ehtiyojlar uchun ochiqmi?",
            "Alt-matn, subtitr, sodda til, past tezlik varianti"
          ],
          [
            "5. Etika va huquq",
            "Litsenziya, rozilik va nozik obyektga munosabat hujjatlashtirilganmi?",
            "Ruxsatsiz kontent nashr etilmaydi"
          ],
          [
            "6. Foydalanuvchi dalili",
            "Tashqi auditoriya sinovi bo‘ldimi, versiya o‘zgardimi?",
            "Pilot dalili va «muammo – tuzatish» jurnali bor"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "4. Versiyalash va teskari aloqa"
      },
      {
        "type": "paragraph",
        "text": "Birinchi prototip tengdoshlar tomonidan ko‘rib chiqiladi, ikkinchi versiya faktik, etik va qulaylik tekshiruvidan o‘tadi, uchinchi versiya maktab o‘quvchilari bilan sinaladi. Har bir fikr «muammo – dalil – qabul qilingan qaror – o‘zgarish – qayta tekshiruv» shaklida qayd etiladi. Muallif har bir tavsiyani avtomatik qabul qilmaydi, ammo qabul qilinmagan fikrning sababini ham yozadi. Baholash faqat ball qo‘yish emas, mahsulotni yaxshilash vositasidir [2]."
      },
      {
        "type": "table",
        "label": "10.3-jadval",
        "caption": "Virtual muzey loyihasini baholash rubrikasi (100 ball)",
        "headers": [
          "Mezon",
          "Ball",
          "Yuqori natija tavsifi"
        ],
        "rows": [
          [
            "Kontent va provenansning aniqligi",
            "20",
            "Da’volar manbali; fakt va talqin ajratilgan; xatolar tuzatilgan"
          ],
          [
            "Ijtimoiy-madaniy chuqurlik va ko‘p ovozlilik",
            "20",
            "Qadriyat va oqibat ochilgan; muqobil ovoz tokenistik emas; stereotiplar tanqidiy ko‘rilgan"
          ],
          [
            "Pedagogik moslik",
            "20",
            "Auditoriya, maqsad, ko‘rsatkich, vazifa, teskari aloqa va transfer bir-biriga mos"
          ],
          [
            "Fasilitativ interaksiya",
            "15",
            "Ochiq savol, dalilga qaytish, nuqtayi nazarni almashtirish va moderator yo‘riqnomasi bor"
          ],
          [
            "Qulaylik, etika va huquq",
            "15",
            "Alt-matn, subtitr; litsenziya, rozilik va noziklik qaydi"
          ],
          [
            "Texnik qulaylik va barqarorlik",
            "10",
            "Marshrut tushunarli, havolalar ishlaydi, past tezlikda ham ochiladi"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Etik, huquqiy va qulaylik talablari mahsulotning «qo‘shimcha» qismi emas, uning sifatining bir qismidir. Olti sifat darvozasi va versiyalash talabaga mahsulotni tashqi auditoriyaga chiqishdan oldin tekshirish va yaxshilash odatini shakllantiradi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Muzey tasviridan foydalanishda qanday huquqiy talablar bor?"
      },
      {
        "type": "paragraph",
        "text": "2. Sun’iy intellekt yordamida tayyorlangan matnga qanday talab qo‘yiladi?"
      },
      {
        "type": "paragraph",
        "text": "3. Yaxshi alt-matn qanday bo‘ladi? Misol keltiring."
      },
      {
        "type": "paragraph",
        "text": "4. Olti sifat darvozasini sanang."
      },
      {
        "type": "paragraph",
        "text": "5. Qabul qilinmagan tavsiyaning sababi nima uchun yoziladi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Guruhingiz prototipini olti sifat darvozasi bo‘yicha tekshiring, har bir obyekt uchun alt-matn yozing va «muammo – tuzatish» jurnalini to‘ldiring. Ikkinchi versiyani portfolioga yuklang."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. O‘zbekiston Respublikasining «Muzeylar to‘g‘risida»gi Qonuni, O‘RQ-177-son, 12.09.2008 (O‘RQ-732-son Qonun bilan kiritilgan o‘zgartish va qo‘shimchalar bilan, 26.11.2021) // Qonun hujjatlari ma’lumotlari milliy bazasi (lex.uz)."
      },
      {
        "type": "paragraph",
        "text": "2. Black P., Wiliam D. Assessment and Classroom Learning // Assessment in Education: Principles, Policy & Practice. 1998. Vol. 5, No. 1. P. 7–74."
      }
    ]
  },
  {
    "id": "week-11",
    "weekNumber": "011",
    "eyebrow": "TRANSFER",
    "title": "11-hafta · Pedagogik transfer va pilot sinov",
    "summary": "Talaba muzey tajribasini o‘quvchilar yoshiga mos dars yoki loyihaga aylantira oladi, mahsulotni maktab auditoriyasida sinaydi va natijalar asosida uni qayta ishlaydi.",
    "docxTitle": "11-hafta_Transfer_va_pilot_sinov.docx",
    "docxHref": "/materials/11-hafta_Transfer_va_pilot_sinov.docx",
    "docxSizeLabel": "39 KB",
    "moduleTag": "11-MAVZU",
    "documentTitle": "PEDAGOGIK TRANSFER VA MAKTABDA PILOT SINOV",
    "objective": "Talaba muzey tajribasini o‘quvchilar yoshiga mos dars yoki loyihaga aylantira oladi, mahsulotni maktab auditoriyasida sinaydi va natijalar asosida uni qayta ishlaydi.",
    "keyTerms": [
      "pedagogik transfer",
      "transfer kartasi",
      "mikrodars",
      "pilot sinov",
      "maktab ustozi",
      "pilot bayonnomasi"
    ],
    "blocks": [
      {
        "type": "heading",
        "text": "1. Transfer nima?"
      },
      {
        "type": "paragraph",
        "text": "Pedagogik transfer – muzeyda orttirilgan bilim, ko‘nikma va tajribani yangi vaziyatga, birinchi navbatda maktab sinfiga ko‘chirish. Muzeydagi taassurot kelajakdagi kasbiy vazifaga aylanmaguncha K–O–M–P–A–S jarayoni yakunlanmaydi. A.Cuenca va L.Gilbert muzey amaliyotini maktab sinfiga o‘xshash o‘rganish maydoni deb baholaydi: talaba unda o‘qitish tajribasini sinfga yaqin sharoitda orttiradi [1]. Ammo transfer o‘z-o‘zidan sodir bo‘lmaydi, uni maxsus rejalashtirish kerak."
      },
      {
        "type": "paragraph",
        "text": "Transfer uch darajada ko‘rinadi: yaqin transfer – xuddi shu obyekt bilan o‘quvchilar uchun dars o‘tkazish; uzoq transfer – o‘rganilgan usulni (sekin kuzatish, qarshi-yorliq, MULOQOT–7) boshqa obyekt va boshqa mavzuga qo‘llash; kechiktirilgan transfer – kurs tugaganidan 6–8 hafta o‘tib yangi vazifada shu ko‘nikmani namoyon etish."
      },
      {
        "type": "heading",
        "text": "2. Transfer kartasi"
      },
      {
        "type": "table",
        "label": "11.1-jadval",
        "caption": "Transfer kartasining tuzilishi",
        "headers": [
          "Bo‘lim",
          "Mazmuni"
        ],
        "rows": [
          [
            "Auditoriya",
            "Sinf, fan, mavzu; o‘quvchilarning oldingi bilimi"
          ],
          [
            "O‘quv maqsadi",
            "Dars oxirida o‘quvchi nimani qila oladi"
          ],
          [
            "Muzey resursi",
            "Obyekt(lar), raqamli pasport yoki virtual ekspozitsiya havolasi"
          ],
          [
            "Usul",
            "Qaysi kurs usuli qo‘llanadi va o‘quvchilar yoshiga qanday moslashtirildi"
          ],
          [
            "O‘quvchi harakati",
            "O‘quvchilar kuzatadi, savol beradi, qiyoslaydi, yaratadi..."
          ],
          [
            "Dalil",
            "O‘quvchilar o‘rganganini qanday ko‘rsatadi"
          ],
          [
            "Xavf va muqobil",
            "Nima noto‘g‘ri ketishi mumkin va uning muqobili"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "3. Mikrodars va pilot sinov"
      },
      {
        "type": "paragraph",
        "text": "Mikrodars – 10–15 daqiqalik qisqa dars fragmenti bo‘lib, avval tengdoshlar oldida, so‘ng maktab o‘quvchilari bilan o‘tkaziladi. U transfer kartasi asosida tuziladi va video yoki kuzatuv varaqasi orqali qayd etiladi."
      },
      {
        "type": "paragraph",
        "text": "Pilot sinov – talaba yaratgan mahsulot (muzey darsi, mini-ko‘rgazma yoki virtual ekspozitsiya) ni haqiqiy maktab auditoriyasida sinash. Bunda maktab ustozi yakuniy javobgar hisoblanadi: u mahsulotning o‘quvchilar yoshi va o‘quv dasturiga mosligini baholaydi. Pilot quyidagi tartibda o‘tkaziladi:"
      },
      {
        "type": "paragraph",
        "text": "1) ustoz bilan maqsad, vaqt va sinf kelishiladi;"
      },
      {
        "type": "paragraph",
        "text": "2) mahsulot sifat darvozalaridan o‘tgani tekshiriladi;"
      },
      {
        "type": "paragraph",
        "text": "3) mashg‘ulot o‘tkaziladi, o‘quvchilarning savollari va qiyinchiliklari qayd etiladi;"
      },
      {
        "type": "paragraph",
        "text": "4) o‘quvchilardan qisqa teskari aloqa olinadi (masalan, «nima qiziq bo‘ldi, nima tushunarsiz bo‘ldi»);"
      },
      {
        "type": "paragraph",
        "text": "5) ustoz bahosi va o‘z kuzatuvlari asosida pilot bayonnomasi yoziladi;"
      },
      {
        "type": "paragraph",
        "text": "6) mahsulot qayta ishlanadi va yakuniy versiya saqlanadi."
      },
      {
        "type": "table",
        "label": "11.2-jadval",
        "caption": "Pilot bayonnomasi",
        "headers": [
          "Bo‘lim",
          "Mazmuni"
        ],
        "rows": [
          [
            "Umumiy ma’lumot",
            "Sana, maktab, sinf, o‘quvchilar soni, ustoz"
          ],
          [
            "Rejalashtirilgan va bajarilgan",
            "Nima rejalashtirildi, nima amalda bajarildi"
          ],
          [
            "O‘quvchilar reaksiyasi",
            "Savollar, qiziqish, qiyinchiliklar (ismlarsiz)"
          ],
          [
            "Ustoz fikri",
            "Yoshga moslik, dasturga bog‘liqlik, tavsiyalar"
          ],
          [
            "Qaror",
            "Qaysi o‘zgarish kiritiladi va nima uchun"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Xulosa"
      },
      {
        "type": "paragraph",
        "text": "Transfer muzey tajribasining kasbiy ma’nosini belgilaydi: bo‘lajak o‘qituvchi muzeyda o‘rganganini o‘quvchilar bilan ishlay oladigan aniq dars va mahsulotga aylantiradi. Pilot sinov esa bu mahsulotni real auditoriya fikri bilan tekshirib, uni yanada takomillashtirish imkonini beradi."
      },
      {
        "type": "heading",
        "text": "Nazorat savollari"
      },
      {
        "type": "paragraph",
        "text": "1. Pedagogik transfer deganda nima tushuniladi?"
      },
      {
        "type": "paragraph",
        "text": "2. Yaqin, uzoq va kechiktirilgan transfer qanday farqlanadi?"
      },
      {
        "type": "paragraph",
        "text": "3. Transfer kartasida qaysi bo‘limlar bor?"
      },
      {
        "type": "paragraph",
        "text": "4. Pilot sinovda maktab ustozining roli qanday?"
      },
      {
        "type": "paragraph",
        "text": "5. Pilot bayonnomasida o‘quvchilar ismi nima uchun yozilmaydi?"
      },
      {
        "type": "heading",
        "text": "Mustaqil ish uchun topshiriq"
      },
      {
        "type": "paragraph",
        "text": "Mahsulotingiz uchun transfer kartasini to‘ldiring, mikrodarsni tengdoshlar oldida o‘tkazing va maktabdagi pilot sinovdan so‘ng pilot bayonnomasini yozing."
      },
      {
        "type": "heading",
        "text": "Adabiyotlar"
      },
      {
        "type": "paragraph",
        "text": "1. Cuenca A., Gilbert L. The museum internship as an analogous learning space for preservice teacher education // Teaching and Teacher Education. 2019. Vol. 82. P. 86–95. DOI: 10.1016/j.tate.2019.03.010."
      }
    ]
  }
]

