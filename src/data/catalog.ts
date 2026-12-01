import type { CatalogKind, PageDetails, Resource } from '../types'

export const pageDetails: Record<CatalogKind, PageDetails> = {
  about: {
    kind: 'about',
    eyebrow: 'Bizning hikoyamiz',
    title: 'Xotira, ma’no va kashfiyot maskani.',
    intro:
      'Muzey — shunchaki to‘plam emas. U diqqat bilan kuzatish, teran savollar berish va o‘tmishni bugun bilan bog‘lashga chorlaydi.',
    image: '/images/gallery-red-room.jpg',
  },
  exhibitions: {
    kind: 'exhibitions',
    eyebrow: 'To‘plamni kashf eting',
    title: 'Har bir buyum o‘z hikoyasini saqlaydi.',
    intro:
      'To‘plam mavzulari va ko‘rgazma yo‘nalishlari bilan tanishing. Buyumlar tavsifi tasdiqlangan to‘plam ma’lumotlari kiritilguniga qadar namuna sifatida berilgan.',
    image: '/images/gallery-paintings.jpg',
  },
  presentations: {
    kind: 'presentations',
    eyebrow: 'Tasvirlar bilan o‘rganing',
    title: 'Taqdimotlar',
    intro:
      'Tarix, madaniyat va san’at haqidagi taqdimotlarni tomosha qiling va yangi bilimlarni kashf eting.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85',
  },
  assignments: {
    kind: 'assignments',
    eyebrow: 'O‘quv rejangiz',
    title: 'Topshiriqlar',
    intro:
      'Haftalik materiallar asosida tuzilgan 15 ta amaliy topshiriq orqali muzey pedagogikasi ko‘nikmalaringizni rivojlantiring.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85',
  },
  lectures: {
    kind: 'lectures',
    eyebrow: 'Ma’ruzalar zali',
    title: 'Mulohaza yuritishga arzigulik g‘oyalar.',
    intro:
      'Mustaqil o‘rganish uchun ma’ruza qaydlari va o‘quv materiallari to‘plami. Dastur rivojlangani sari yangi hujjatlar qo‘shiladi.',
    image: '/images/gallery-main-hall.jpg',
  },
  weekly: {
    kind: 'weekly',
    eyebrow: 'Kurs materiallari',
    title: 'O‘rganishning izchil maromi.',
    intro:
      'Haftalik mavzularni o‘z sur’atingizda o‘rganing. Har bir bo‘limda umumiy savol atrofidagi matnlar, qaydlar va mashg‘ulotlar jamlangan.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85',
  },
  videos: {
    kind: 'videos',
    eyebrow: 'Muzey hikoyalari',
    title: 'Videolar',
    intro:
      'Muzey to‘plamlari va tarixiy maskanlar haqidagi ta’limiy videolarni tomosha qiling.',
    image: '/images/gallery-main-hall.jpg',
  },
  kahoot: {
    kind: 'kahoot',
    eyebrow: 'Bilimingizni sinang',
    title: 'Kahoot testlari',
    intro:
      'Bilimingizni qiziqarli savol-javoblar bilan mustahkamlang.',
    image: '/images/gallery-paintings.jpg',
  },
  library: {
    kind: 'library',
    eyebrow: 'Mutolaa zali',
    title: 'Mutolaa uchun sokin maskan.',
    intro:
      'Kitoblar, maqolalar va manbalar uchun saralangan bo‘limlarni ko‘rib chiqing. Asarlar nomi va nashr tafsilotlarini muzey jamoasi kiritishi mumkin.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85',
  },
  news: {
    kind: 'news',
    eyebrow: 'Muzeydan xabarlar',
    title: 'Yangiliklar, uchrashuvlar va yangi nigohlar.',
    intro:
      'E’lonlar va dastur yangiliklarini kuzatib boring. Tadbir sanalari va xabarlar muzey tasdiqlamaguncha namuna sifatida ko‘rsatiladi.',
    image: '/images/gallery-main-hall.jpg',
  },
  tour: {
    kind: 'tour',
    eyebrow: 'Istalgan joydan tashrif',
    title: 'Muzeyni shoshilmay aylaning.',
    intro:
      'Virtual tashrif davomida har bir tafsilotni shoshilmay tomosha qiling. To‘liq raqamli sayohat tayyorlanayotgan paytda bir nechta maskan bilan tanishing.',
    image: '/images/gallery-corridor.jpg',
  },
  contact: {
    kind: 'contact',
    eyebrow: 'Biz bilan bog‘laning',
    title: 'Har bir yaxshi suhbatning boshlanishi bor.',
    intro:
      'Hozircha ushbu namuna shakli orqali murojaat qanday yuborilishini ko‘rib chiqing. Xabar yuborilmaydi va saqlanmaydi.',
    image: '/images/gallery-red-room.jpg',
  },
  account: {
    kind: 'account',
    eyebrow: 'Mutolaa xonangiz',
    title: 'O‘rganish jarayoningizni davom ettiring.',
    intro:
      'Tizimga kirish oynasi namunasi. Hisob xizmatga ulanmagan.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85',
  },
}

export const resources: Partial<Record<CatalogKind, Resource[]>> = {
  exhibitions: [
    {
      id: 'objects-memory',
      title: 'Buyumlar va xotira',
      description: 'Kundalik buyumlar umumiy xotira qo‘riqchisiga aylanishi haqida.',
      category: 'Moddiy madaniyat',
      image:
        'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'written-worlds',
      title: 'Yozma olamlar',
      description: 'Insonlardan qolgan yozma izlar bo‘ylab sayohat.',
      category: 'G‘oyalar va qo‘lyozmalar',
      image:
        'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'spaces-ritual',
      title: 'Marosimlar maskani',
      description: 'Me’morchilik, marosimlar va mansublik tuyg‘usi haqida.',
      category: 'Makon va an’analar',
      image:
        'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=900&q=80',
    },
  ],
  presentations: [
    {
      id: 'week-01-intro',
      title: 'Kursga kirish: Muzey pedagogikasi asoslari',
      description: 'Muzey pedagogikasi, kurs maqsadlari va ta’limiy yondashuvlarga kirish taqdimoti.',
      category: '1-HAFTA',
      format: 'PPTX · 1.6 MB · 1-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/01-hafta_Kursga_kirish_prezentatsiyasi.pptx',
    },
    {
      id: 'week-02-model',
      title: 'MUZEY–KOMPAS modeli va algoritmi',
      description: 'Muzey–Kompas modeli tuzilmasi va amaliy qo‘llash algoritmi.',
      category: '2-HAFTA',
      format: 'PPTX · 10.2 MB · 2-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/02-hafta_MUZEY-KOMPAS_modeli_va_algoritm_prezentatisyasi.pptx',
    },
    {
      id: 'week-03-competence',
      title: 'Kompetentlik, identitet va stereotiplar',
      description: 'Madaniy kompetentlik, o‘zlikni anglash va stereotiplarni tahlil qilish.',
      category: '3-HAFTA',
      format: 'PPTX · 1.5 MB · 3-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/03-hafta_Kompetentlik_identitet_stereotip_prezentatsiyasi.pptx',
    },
    {
      id: 'week-04-evidence',
      title: 'Obyektni daliliy o‘qish',
      description: 'Muzey eksponatlarini dalillar va kuzatuv asosida tahlil qilish usullari.',
      category: '4-HAFTA',
      format: 'PPTX · 3.0 MB · 4-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/04-hafta_Obyektni_daliliy_oqish.pptx',
    },
    {
      id: 'week-05-polyphony',
      title: 'Talqin, sukut va ko‘p ovozlilik',
      description: 'Tarixiy talqinlar, aytilmagan hikoyalar va ko‘p ovozli yondashuv.',
      category: '5-HAFTA',
      format: 'PPTX · 7.5 MB · 5-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/05-hafta_Talqin_sukut_kop_ovozlilik.pptx',
    },
    {
      id: 'week-06-muloqot',
      title: '«MULOQOT–7» fasilitativ texnologiyasi',
      description: 'Muzey muhitida fasilitativ muloqot va muhokamani boshqarish texnologiyasi.',
      category: '6-HAFTA',
      format: 'PPTX · 465 KB · 6-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/06-hafta_MULOQOT-7.pptx',
    },
    {
      id: 'week-07-fieldwork',
      title: 'Muzeyda dala mashg‘uloti va hamkorlik',
      description: 'Muzey zallarida dala mashg‘ulotlarini tashkil etish va jamoaviy hamkorlik.',
      category: '7-HAFTA',
      format: 'PPTX · 3.7 MB · 7-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/07-hafta_Dala_mashguloti_va_hamkorlik.pptx',
    },
    {
      id: 'week-08-virtual',
      title: 'Virtual muzey va raqamli obyekt pasporti',
      description: 'Virtual ko‘rgazmalar va raqamli eksponat pasportini shakllantirish.',
      category: '8-HAFTA',
      format: 'PPTX · 1.1 MB · 8-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/08-hafta_Virtual_muzey_va_raqamli_pasport.pptx',
    },
    {
      id: 'week-09-curating',
      title: 'Hamkorlikdagi kuratorlik va ekspozitsiya',
      description: 'Hamkorlikda ko‘rgazma loyihalash va ekspozitsiya tuzish tamoyillari.',
      category: '9-HAFTA',
      format: 'PPTX · 787 KB · 9-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/09-hafta_Hamkorlikdagi_kuratorlik.pptx',
    },
    {
      id: 'week-10-ethics',
      title: 'Etika, huquq, qulaylik va sifat tekshiruvi',
      description: 'Muzey faoliyatida etika, huquqiy me’yorlar, inklyuziv qulaylik va sifat nazorati.',
      category: '10-HAFTA',
      format: 'PPTX · 459 KB · 10-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/10-hafta_Etika_qulaylik_sifat.pptx',
    },
    {
      id: 'week-11-transfer',
      title: 'Pedagogik transfer va maktabda pilot sinov',
      description: 'Muzey pedagogikasi metodlarini maktab amaliyotiga tatbiq etish va pilot sinov.',
      category: '11-HAFTA',
      format: 'PPTX · 425 KB · 11-mavzu',
      image: '/images/gallery-main-hall.jpg',
      href: '/presentations/11-hafta_Transfer_va_pilot_sinov.pptx',
    },
  ],
  assignments: [
    { id: 'week-01-local-museum', title: 'Hududiy muzey va dars imkoniyatlari', description: 'Hududingizdagi bitta muzey haqida 1 betlik tavsif yozing: muzey profili va asosiy ekspozitsiyalarini tanishtiring, faningizga oid 3 ta eksponatni ko‘rsating va ulardan darsda foydalanish g‘oyasini bayon qiling.', category: '1-HAFTA', status: 'Upcoming' },
    { id: 'week-02-kompas-portfolio', title: 'K–O–M–P–A–S portfolio xaritasi', description: 'Elektron portfoliongizda K, O, M, P, A va S bosqichlari uchun alohida bo‘limlar yarating. K bo‘limiga kurs davomida izlamoqchi bo‘lgan savolingizni yozing; unda madaniy mavzu, tanlangan obyekt va mo‘ljallangan o‘quvchilarni aniq belgilang.', category: '2-HAFTA', status: 'Upcoming' },
    { id: 'week-03-cultural-autobiography', title: 'Madaniy avtobiografiya va stereotipni tekshirish', description: '1–1,5 betlik madaniy avtobiografiya yozing: oilangizdagi avloddan-avlodga o‘tgan buyum yoki urf-odatlardan birini va u siz uchun nimani anglatishini tasvirlang. Yakunda o‘zingizda bo‘lishi mumkin bo‘lgan bitta tekshirilmagan stereotipni yozib, uni qaysi muzey obyekti yoki manba orqali tekshirishingizni ko‘rsating. Ishni shaxsiy portfolioda saqlang; ommaga e’lon qilish shart emas.', category: '3-HAFTA', status: 'Upcoming' },
    { id: 'week-04-evidence-reading', title: 'Obyektni dalil asosida o‘qish', description: 'Muzey yoki virtual kolleksiyadan bitta obyekt tanlang. Uni 60–120 soniya yorliqqa qaramasdan kuzatib, ko‘rinadigan belgilarni qayd eting; so‘ng kamida 4 qatorli «dalil – taxmin – tekshiruv savoli» jadvali va obyekt biografiyasining vaqt chizig‘ini tuzing.', category: '4-HAFTA', status: 'Upcoming' },
    { id: 'week-04-object-selection', title: 'Pedagogik obyekt tanlash varaqasi', description: 'Tanlagan eksponatingizni 5 mezon bo‘yicha baholang: ilmiy ishonchlilik, ijtimoiy-madaniy mazmun, tushunarlilik, muloqot va faoliyat imkoniyati, etik-huquqiy maqbullik. Har bir mezon uchun «ha / qisman / yo‘q» deb belgilang, manbani yozing va obyekt asosida berish mumkin bo‘lgan 3 ta ochiq savolni tuzing.', category: '4-HAFTA', status: 'Upcoming' },
    { id: 'week-05-three-voices', title: 'Bir obyekt – uch ovoz va qarshi-yorliq', description: 'Bitta eksponat uchun «bir obyekt – uch ovoz» yorlig‘ini hamda 80–120 so‘zli dalilga tayangan qarshi-yorliq yozing. Asl yorliq bilan qiyoslab, nimani o‘zgartirganingizni va nima sababdanligini 3–4 gapda izohlang; eshitilmay qolgan nuqtayi nazarni taxmin emas, tekshiriladigan manba bilan asoslang.', category: '5-HAFTA', status: 'Upcoming' },
    { id: 'week-06-muloqot-session', title: 'MULOQOT–7 sessiyasi ssenariysi', description: 'Tanlagan muzey obyektingiz atrofida 90 daqiqalik MULOQOT–7 sessiyasini rejalashtiring. Yetti bosqichning har biri uchun vaqt, fasilitator savoli yoki harakati va kutilgan ishtirokchi mahsulotini yozing; xavfsiz muloqot qoidalari va yakuniy refleksiyani ham kiriting.', category: '6-HAFTA', status: 'Upcoming' },
    { id: 'week-07-field-diary', title: 'Dala mashg‘uloti kundaligi', description: 'Real muzey tashrifida kamida 5 ta kuzatuv, 3 ta savol, muzey xodimining 2 ta izohi va tashrifchilarning reaksiyalarini qayd eting. Shaxslarni tanituvchi ma’lumotlarni kiritmang. Yakunda kuzatuvlaringiz qaysi didaktik imkoniyatlar bilan bog‘liqligini jadvalda ko‘rsating.', category: '7-HAFTA', status: 'Upcoming' },
    { id: 'week-07-subject-activity', title: 'Eksponat asosida fanlararo amaliy topshiriq', description: 'O‘z faningizga mos muzey materiali yoki eksponat tanlang va o‘quvchilar uchun bitta amaliy topshiriq tuzing. Topshiriqda o‘quvchi nima qilishi, qanday dalil yoki mahsulot yaratishi va natija qanday tekshirilishi aniq bo‘lsin; masalan, naqsh simmetriyasidan masala, qo‘lyozmadan tavsifiy matn yoki hunarmandchilik usulidan bosqichli mashq yarating.', category: '7-HAFTA', status: 'Upcoming' },
    { id: 'week-08-digital-passport', title: 'Raqamli obyekt pasporti', description: 'Guruh ekspozitsiyasiga kiritiladigan 3–5 obyektdan bittasi uchun raqamli pasport tuzing. Unda obyekt identifikatsiyasi va materiali, provenans hamda rasmiy va mustaqil manbalar, asosiy va muqobil talqin, litsenziya va etik cheklovlar, alt-matn va boshqa qulaylik elementlari, auditoriya va pedagogik vazifa, mualliflar hamda versiya o‘zgarishlarini qayd eting. Noaniq ma’lumotni yashirmang.', category: '8-HAFTA', status: 'Upcoming' },
    { id: 'week-08-v-makon-project', title: 'V-MAKON–6 virtual muzey loyihasi', description: 'Virtual muzey uchun qisqa loyiha pasporti tuzing: muammo va auditoriya, o‘quv natijasi, foydalaniladigan manbalar va huquqiy tekshiruv, obyektlarni taqdim etish usuli, onlayn interaktiv vazifa hamda sinovdan keyin natijani qanday yaxshilashingizni belgilang. Rejani V–M–A–K–O–N olti bosqichi asosida tartiblang.', category: '8-HAFTA', status: 'Upcoming' },
    { id: 'week-09-exhibition-prototype', title: 'Hamkorlikdagi ekspozitsiya prototipi', description: 'Guruh bo‘lib 3–5 obyektdan iborat mini-ekspozitsiya yarating. Asosiy savol va storyboard, har bir stansiya uchun qisqa matn, bitta mazmunli interaktiv vazifa va fasilitator yo‘riqnomasini tayyorlang; har bir a’zoning hissasini rol jurnalida qayd eting.', category: '9-HAFTA', status: 'Upcoming' },
    { id: 'week-10-quality-review', title: 'Olti sifat darvozasi va qayta ishlash', description: 'Guruh prototipini faktik ishonchlilik, pedagogik moslik, ko‘p ovozlilik, qulaylik, etika-huquq va foydalanuvchi dalili mezonlari bo‘yicha tekshiring. Har bir obyekt uchun alt-matn yozing, aniqlangan muammo va tuzatishni jurnalga kiriting, so‘ng prototipning ikkinchi versiyasini yarating.', category: '10-HAFTA', status: 'Upcoming' },
    { id: 'week-11-transfer-micro-lesson', title: 'Transfer kartasi va mikrodars', description: 'Muzey mahsulotingizni aniq sinf, fan va mavzuga moslang. Transfer kartasida o‘quv maqsadi, muzey resursi, o‘quvchi harakati, o‘rganilganini ko‘rsatuvchi dalil va ehtimoliy xavf uchun muqobilni belgilang; shu asosda tengdoshlar oldida 10–15 daqiqalik mikrodarsni o‘tkazing.', category: '11-HAFTA', status: 'Upcoming' },
    { id: 'week-11-school-pilot', title: 'Maktabdagi pilot sinov va bayonnoma', description: 'Ustoz bilan kelishib, qayta ko‘rib chiqilgan muzey darsi yoki ekspozitsiya mahsulotingizni maktab auditoriyasida sinang. Rejalashtirilgan va amalda bajarilgan ishlarni, o‘quvchilarning savol va qiyinchiliklarini ismlarsiz, ustoz fikrini va kiritiladigan o‘zgarishlarni pilot bayonnomasida qayd eting; yakuniy versiyani saqlang.', category: '11-HAFTA', status: 'Upcoming' },
  ],
  lectures: [
    { id: 'museum-as-question', title: 'Muzey — savollar maskani', description: 'To‘plash, talqin qilish va buyumlarning turfa hayoti haqida qaydlar.', category: 'Muzeyshunoslik', format: 'PDF' },
    { id: 'image-evidence', title: 'Tarixiy dalil sifatidagi tasvirlar', description: 'Tasviriy manbalar va ularning konteksti bo‘yicha o‘qish qo‘llanmasi.', category: 'Tasviriy tarix', format: 'DOCX' },
    { id: 'craft-knowledge', title: 'Hunarmandchilik, bilim va amaliyot', description: 'Mahorat, ijod va moddiy bilim haqida qisqa ma’ruza materiali.', category: 'Moddiy madaniyat', format: 'PDF' },
  ],
  videos: [
    {
      id: 'hermitage-virtual-tour',
      title: 'Ermitaj muzeyiga virtual sayohat',
      description: 'Davlat Ermitaj muzeyining tarixiy zallari va mashhur san’at asarlari bo‘ylab virtual sayohat.',
      category: 'Virtual sayohat',
      format: 'Tashqi havola',
      type: 'external',
      url: 'https://share.google/UVCzvKnCF50WvOYX8',
      image: '/images/video-covers/hermitage-winter-palace.jpg',
      imageAttribution: {
        author: 'l0da_ralta',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Winter_Palace_-_Hermitage,_St._Petersburg,_Russia_(9537959052).jpg',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        changes: 'qirqilgan va rang sozlangan',
      },
    },
    {
      id: 'uzbekistan-state-history-museum',
      title: 'Muzeyga sayohat // O‘zbekiston tarixi davlat muzeyi',
      description: 'O‘zbekiston tarixi davlat muzeyining boy ekspozitsiyasi va nodir tarixiy eksponatlari bilan tanishuv.',
      category: 'O‘zbekiston tarixi',
      format: 'YouTube video',
      type: 'youtube',
      url: 'https://youtu.be/EXm-AP9o40c?si=BImcXiszzk9hvtwt',
      embedUrl: 'https://www.youtube.com/embed/EXm-AP9o40c?autoplay=1&rel=0',
      image: 'https://img.youtube.com/vi/EXm-AP9o40c/hqdefault.jpg',
      fallbackImage: '/images/gallery-main-hall.jpg',
    },
    {
      id: 'egypt-virtual-tour',
      title: 'Misrga virtual sayohat',
      description: 'Qadimgi Misr madaniyati, yodgorliklari va muzey kolleksiyalariga bag‘ishlangan video turkum.',
      category: 'Qadimgi tamaddunlar',
      format: 'YouTube pleylist',
      type: 'youtube',
      url: 'https://youtube.com/playlist?list=PL-hr3xIvMIMU0-LruLdGBmOGDANm0H-IA&si=HEAnpGfB3TQXtgfJ',
      embedUrl: 'https://www.youtube.com/embed/videoseries?list=PL-hr3xIvMIMU0-LruLdGBmOGDANm0H-IA&autoplay=1',
      image: '/images/video-covers/egypt-nefertiti.jpg',
    },
    {
      id: 'museum-virtual-tour',
      title: 'Muzeyga virtual sayohat',
      description: 'Muzey ko‘rgazmalari va zallari bo‘ylab onlayn sayohat hamda ta’limiy sharh.',
      category: 'Virtual sayohat',
      format: 'YouTube video',
      type: 'youtube',
      url: 'https://youtu.be/WDIkczJM-nM?si=bCyECEL8qqSfMmNH',
      embedUrl: 'https://www.youtube.com/embed/WDIkczJM-nM?autoplay=1&rel=0',
      image: '/images/gallery-main-hall.jpg',
    },
    {
      id: 'cis-museum-exhibits-immunity',
      title: 'MDHda muzey eksponatlari uchun sudning immuniteti nazarda tutilgan',
      description: 'MDH doirasida xalqaro ko‘rgazmalardagi muzey eksponatlarining huquqiy muhofazasi haqida material.',
      category: 'Huquq va meros',
      format: 'Tashqi havola',
      type: 'external',
      url: 'https://share.google/XNB7cDKhv2uOl0P91',
      image: '/images/gallery-paintings.jpg',
    },
  ],
  library: [
    { id: 'library-books', title: 'Kitoblar va monografiyalar', description: 'Keng qamrovli tadqiqotlar, ko‘rgazma kitoblari va ma’lumotnomalar.', category: 'Kitoblar', format: 'To‘plam tez orada' },
    { id: 'library-articles', title: 'Maqolalar va esselar', description: 'Mavzuga chuqurroq kirish uchun qisqa matnlar.', category: 'Maqolalar', format: 'To‘plam tez orada' },
    { id: 'library-sources', title: 'Birlamchi manbalar', description: 'Diqqat bilan o‘qish uchun maktublar, qaydlar va bevosita guvohliklar.', category: 'Manbalar', format: 'To‘plam tez orada' },
    { id: 'library-teaching', title: 'Ta’lim qo‘llanmalari', description: 'O‘qituvchilar va mustaqil o‘rganuvchilar uchun amaliy tavsiyalar.', category: 'Ta’lim', format: 'To‘plam tez orada' },
  ],
  news: [
    { id: 'programme-update', title: 'Ta’lim dasturining yangi bosqichi', description: 'Ushbu raqamli makon uchun tayyorlanayotgan resurslar va imkoniyatlar haqida yangilik.', category: 'Yangiliklar', date: 'Sanasi belgilanadi', image: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=900&q=80' },
    { id: 'open-reading-room', title: 'Mutolaa zali: boshlash uchun maskan', description: 'Kutubxona uchun rejalashtirilgan o‘qish ro‘yxatlari va o‘quv materiallari bilan ilk tanishuv.', category: 'To‘plamdan', date: 'Sanasi belgilanadi', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80' },
    { id: 'gathering', title: 'Buyumlar atrofidagi uchrashuv', description: 'Kelgusi ma’ruzalar, mashg‘ulotlar va birgalikda kuzatish uchrashuvlari uchun namuna.', category: 'Tadbirlar', date: 'Sanasi belgilanadi', image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80' },
  ],
  tour: [
    { id: 'grand-hall', title: 'Katta zal', description: 'Tasavvuriy kirish zalida to‘xtab, me’morchilik mehmonlarni qanday qarshi olishiga e’tibor bering.', category: 'Birinchi qavat', image: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=900&q=80' },
    { id: 'object-gallery', title: 'Buyumlar zali', description: 'Shakllar, sirtlar va tafsilotlarni sinchiklab tomosha qilish uchun sokin xona.', category: 'Ko‘rgazma zali', image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80' },
    { id: 'reading-room', title: 'Mutolaa zali', description: 'Mushohada va yangi kashfiyotlar uchun o‘quv makoniga tashrif buyuring.', category: 'O‘quv maskanlari', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80' },
  ],
}

export const categoriesByPage: Partial<Record<CatalogKind, string[]>> = {
  presentations: ['Barcha mavzular', 'Kuzatish va nigoh', 'Moddiy madaniyat', 'Tarix va makon'],
  assignments: ['Barcha mavzular', 'Kuzatish', 'Amaliyot', 'Tadqiqot', 'Mushohada'],
  lectures: ['Barcha mavzular', 'Muzeyshunoslik', 'Tasviriy tarix', 'Moddiy madaniyat'],
  videos: ['Barcha mavzular', 'Kuzatish va nigoh', 'Moddiy madaniyat', 'Makon va an’analar'],
  kahoot: ['Barcha mavzular', 'Kuzatish va nigoh', 'Moddiy madaniyat', 'Tarix va makon'],
  library: ['Barcha mavzular', 'Kitoblar', 'Maqolalar', 'Manbalar', 'Ta’lim'],
}
