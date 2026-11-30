export type KahootQuestion = {
  id: string
  number: number
  prompt: string
  options: string[]
  correctIndex: number
}

export type KahootQuiz = {
  id: string
  topicNumber: number
  badge: string
  eyebrow: string
  title: string
  questions: KahootQuestion[]
}

export const kahootQuizzes: KahootQuiz[] = [
  {
    "id": "topic-1",
    "topicNumber": 1,
    "badge": "1-MAVZU",
    "eyebrow": "KIRISH",
    "title": "Kursga kirish: Muzey pedagogikasi asoslari",
    "questions": [
      {
        "id": "topic-1-q-1",
        "number": 1,
        "prompt": "Muzey pedagogikasi B.A.Stolyarov talqinida qaysi sohalar tutashuvida shakllangan?",
        "options": [
          "Pedagogika, psixologiya va muzeyshunoslik",
          "Tarix, arxeologiya va san’atshunoslik",
          "Sotsiologiya, madaniyatshunoslik va filologiya",
          "Didaktika, etika va raqamli texnologiyalar"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-1-q-2",
        "number": 2,
        "prompt": "ICOM 2022-yilgi ta’rifida zamonaviy muzeyning qanday jihati alohida ta’kidlangan?",
        "options": [
          "Faqat noyob ashyolarni yopiq saqlash",
          "Jamiyatga xizmat qilish, ochiqlik va inklyuzivlik",
          "Faqat pullik ko‘rgazmalar tashkil etish",
          "Faqat tarixiy yodgorliklarni restavratsiya qilish"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-1-q-3",
        "number": 3,
        "prompt": "Qaysi qarorda «Moziyga sayohat» dasturi va 3D elektron katalog nazarda tutilgan?",
        "options": [
          "Vazirlar Mahkamasining 975-son qarori",
          "«Muzeylar to‘g‘risida»gi Qonun",
          "Prezidentning PQ-261-son qarori",
          "«Ta’lim to‘g‘risida»gi Qonun"
        ],
        "correctIndex": 2
      },
      {
        "id": "topic-1-q-4",
        "number": 4,
        "prompt": "Muzey pedagogikasining asosiy predmeti nima?",
        "options": [
          "Eksponatlarni restavratsiya qilish usullari",
          "Muzey muhitida kechadigan pedagogik jarayon",
          "Chipta sotish va tashrifchilarni sanash tizimi",
          "Muzey binolarining arxitektura loyihasi"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-1-q-5",
        "number": 5,
        "prompt": "M.Yu.Yuxnevich ajratgan muzeyning madaniy-ta’limiy shakllaridan qaysi biri talabani eng faol ishtirokchiga aylantiradi?",
        "options": [
          "Ma’ruza",
          "To‘garak, tanlov va o‘yin",
          "Faqat axborot varaqasi",
          "Avtobusda o‘tish vaqti"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-1-q-6",
        "number": 6,
        "prompt": "G.Hein konstruktivistik yondashuviga ko‘ra, muzeyda bilim qayerda quriladi?",
        "options": [
          "Ekskursovodning yodlangan matnida",
          "Avvalgi tajriba yangi taassurot bilan to‘qnashganda",
          "Faqat kirish chiptasidagi qoidada",
          "Muzey do‘konidagi katalogda"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-1-q-7",
        "number": 7,
        "prompt": "Auditoriya mashg‘ulotidan farqli o‘laroq, muzey mashg‘ulotida o‘qituvchining asosiy roli qanday?",
        "options": [
          "Bilimni tayyor holda bayon etuvchi",
          "Fasilitator, muloqotni yo‘naltiruvchi",
          "Faqat davomat oluvchi nazoratchi",
          "Baho qo‘yuvchi kotib"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-1-q-8",
        "number": 8,
        "prompt": "A.Cuenca va L.Gilbert fikricha, bo‘lajak o‘qituvchi uchun muzeydagi amaliyot qanday maydon hisoblanadi?",
        "options": [
          "Maktab sinfiga o‘xshash (analog) o‘rganish maydoni",
          "Faqat dam olish va hordiq chiqarish joyi",
          "Imtihon topshiriladigan rasmiy zal",
          "Darslik o‘rnini bosuvchi kutubxona"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-1-q-9",
        "number": 9,
        "prompt": "«MUZEY–KOMPAS» kursining 12 haftalik dasturi qanday algoritm asosida qurilgan?",
        "options": [
          "A–B–C–D–E–F",
          "K–O–M–P–A–S",
          "R–E–F–L–E–K",
          "T–A–H–L–I–L"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-1-q-10",
        "number": 10,
        "prompt": "1-haftada o‘tkaziladigan kirish diagnostikasining asosiy maqsadi nima?",
        "options": [
          "Yakuniy semestr bahosini qo‘yish",
          "Talabaning boshlang‘ich tajribasi va qiziqishini aniqlash",
          "Kursdan chetlatish uchun saralash",
          "Ekskursiya chiptalarini taqsimlash"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "topic-2",
    "topicNumber": 2,
    "badge": "2-MAVZU",
    "eyebrow": "METODOLOGIYA",
    "title": "«MUZEY–KOMPAS» modeli va algoritmi",
    "questions": [
      {
        "id": "topic-2-q-1",
        "number": 1,
        "prompt": "«MUZEY–KOMPAS» modelida «kompas» metaforasi nimani anglatadi?",
        "options": [
          "Muzeyda bitta yakuniy ma’noni yodlashni",
          "Dalil, qadriyat, ovozlar va mas’uliyat o‘rtasida yo‘nalish topishni",
          "Faqat geografik xaritada yo‘l ko‘rsatishni",
          "Ekskursiya vaqtini o‘lchashni"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-2-q-2",
        "number": 2,
        "prompt": "«MUZEY–KOMPAS» modeli nechta asosiy blok va qanday mexanizmdan iborat?",
        "options": [
          "3 ta blok va nazorat komissiyasidan",
          "5 ta blok va teskari aloqa mexanizmidan",
          "6 ta blok va reyting tizimidan",
          "4 ta blok va imtihon jadvalidan"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-2-q-3",
        "number": 3,
        "prompt": "Modelning qaysi bloki «Kim bilan?» degan savolga javob beradi?",
        "options": [
          "Maqsadli blok",
          "Metodologik blok",
          "Tashkiliy-subyektli blok",
          "Diagnostik-natijaviy blok"
        ],
        "correctIndex": 2
      },
      {
        "id": "topic-2-q-4",
        "number": 4,
        "prompt": "Madaniy merosni «muzlatilgan qadriyat» emas, avlodlar va bugungi fuqarolik mas’uliyati o‘rtasidagi jonli munosabat sifatida ko‘radigan yondashuv qaysi?",
        "options": [
          "Aksiologik-madaniy yondashuv",
          "Raqamli-konstruktivistik yondashuv",
          "Faqat texnik yondashuv",
          "Statistik yondashuv"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-2-q-5",
        "number": 5,
        "prompt": "A.N.Leontev faoliyat nazariyasiga tayangan va shaxs faoliyatda rivojlanishini ta’kidlaydigan yondashuv qaysi?",
        "options": [
          "Germenevtik yondashuv",
          "Faoliyatli-loyihaviy yondashuv",
          "Fasilitativ-dialogik yondashuv",
          "Kompetensiyaviy yondashuv"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-2-q-6",
        "number": 6,
        "prompt": "Model tamoyillaridan qaysi biri talabaning maqsad qo‘yishdan baholashgacha o‘z faoliyatini ongli boshqarishini bildiradi?",
        "options": [
          "Subyektlik",
          "Tizimlilik",
          "Fanlararo aloqadorlik",
          "Shaxsga yo‘naltirilganlik"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-2-q-7",
        "number": 7,
        "prompt": "RACI matritsasida «A» harfi qanday rolni bildiradi?",
        "options": [
          "Bevosita bajaruvchi",
          "Yakuniy javobgar",
          "Maslahat beruvchi",
          "Xabardor qilinuvchi"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-2-q-8",
        "number": 8,
        "prompt": "Universitet va muzey hamkorligini semestr boshida rasmiylashtiradigan hujjat nima deb ataladi?",
        "options": [
          "«Pedagogik buyurtma»",
          "«Moliyaviy smeta»",
          "«Ekskursiya chiptasi»",
          "«Imtihon qaydnomasi»"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-2-q-9",
        "number": 9,
        "prompt": "K–O–M–P–A–S algoritmida «O» bosqichi nimani anglatadi?",
        "options": [
          "Obyektni daliliy o‘qish",
          "O‘quvchilarni saralash",
          "Ovoz berish jarayoni",
          "Obyektga taqiq qo‘yish"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-2-q-10",
        "number": 10,
        "prompt": "K–O–M–P–A–S algoritmining «S» bosqichida asosiy e’tibor nimaga qaratiladi?",
        "options": [
          "Sinf va hamjamiyatga pedagogik transferga",
          "Faqat kirish testini yechishga",
          "Muzey zalini yopishga",
          "Faqat nazariy ta’rif yozishga"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-3",
    "topicNumber": 3,
    "badge": "3-MAVZU",
    "eyebrow": "IDENTITET",
    "title": "Kompetentlik, identitet va stereotiplar",
    "questions": [
      {
        "id": "topic-3-q-1",
        "number": 1,
        "prompt": "A.V.Xutorskoy bo‘yicha «kompetensiya» va «kompetentlik» qanday farqlanadi?",
        "options": [
          "Kompetensiya — oldindan belgilangan talab, kompetentlik — uning egallanishi",
          "Kompetensiya — faqat darslik, kompetentlik — faqat imtihon bahosi",
          "Ikkalasi ham faqat nazariy bilimlarni anglatadi",
          "Kompetensiya — faqat amaliyot, kompetentlik — faqat til bilish"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-3-q-2",
        "number": 2,
        "prompt": "Ijtimoiy-madaniy kompetentlik ta’rifida nechta asosiy harakat ko‘rsatilgan?",
        "options": [
          "4 ta",
          "6 ta",
          "8 ta",
          "3 ta"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-3-q-3",
        "number": 3,
        "prompt": "Boshqa madaniyat namunalarini o‘z ichki dialogi orqali o‘tkazib, o‘z madaniyati bilan qiyoslash natijasida nima shakllanadi?",
        "options": [
          "«Uchinchi madaniyat»",
          "Faqat rasmiy katalog",
          "Yopiq arxiv fondi",
          "Bir martalik chipta"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-3-q-4",
        "number": 4,
        "prompt": "Bazaviy madaniyat qatlamlaridan qaysi biri qo‘lyozma va xattotlik namunalari orqali o‘zlashtiriladi?",
        "options": [
          "Ekologik madaniyat",
          "So‘z madaniyati",
          "Huquqiy madaniyat",
          "Texnik madaniyat"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-3-q-5",
        "number": 5,
        "prompt": "Kuzatilgan belgini taxmindan ajratish va ma’lumotni manbalar bilan tekshirish qaysi komponentga kiradi?",
        "options": [
          "Kognitiv komponent",
          "Faqat jismoniy komponent",
          "Moliyaviy komponent",
          "Ma’muriy komponent"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-3-q-6",
        "number": 6,
        "prompt": "D.Schön tavsiflagan «refleksiv amaliyotchi» qaysi komponentga mos keladi?",
        "options": [
          "Refleksiv komponent",
          "Faqat ekologik qatlam",
          "Faqat huquqiy qatlam",
          "Tashkiliy qatlam"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-3-q-7",
        "number": 7,
        "prompt": "Stereotip deganda nimani tushunamiz?",
        "options": [
          "Guruh haqidagi soddalashtirilgan va ko‘pincha tekshirilmagan tasavvur",
          "Ilmiy laboratoriya dalili",
          "Rasmiy qonun hujjati",
          "Muzey eksponatining raqami"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-3-q-8",
        "number": 8,
        "prompt": "Fikrni tahlil qilishda qaysi qism manba orqali tekshiriladi?",
        "options": [
          "Faktik da’vo",
          "Shaxsiy hissiyot",
          "Tasodifiy taxmin",
          "Shaxsiy qiziqish"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-3-q-9",
        "number": 9,
        "prompt": "«Buvimning uyida ham shunday sandiq bor edi» gapi fikr tahlilida qaysi qismga kiradi?",
        "options": [
          "Faktik da’vo",
          "Shaxsiy tajriba",
          "Rasmiy baho",
          "Ilmiy xulosa"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-3-q-10",
        "number": 10,
        "prompt": "Madaniy avtobiografiya nima uchun boshqalarga ochiq e’lon qilinmaydi?",
        "options": [
          "Topshiriq va guruhlarni moslashtirish uchun xavfsiz muhit saqlanadi",
          "U faqat imtihon uchun yozilmaydi",
          "Muzey xodimlari uni o‘qimaydi",
          "U faqat raqamli fayl bo‘lgani uchun"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-4",
    "topicNumber": 4,
    "badge": "4-MAVZU",
    "eyebrow": "DALILIY TAHLIL",
    "title": "Obyektni daliliy o‘qish",
    "questions": [
      {
        "id": "topic-4-q-1",
        "number": 1,
        "prompt": "«Sekin kuzatish» usulida obyektga qancha vaqt davomida jim qaraladi?",
        "options": [
          "10–15 soniya",
          "60–120 soniya",
          "15–20 daqiqa",
          "1 soat"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-4-q-2",
        "number": 2,
        "prompt": "«Sekin kuzatish» jarayonida eksponat yorlig‘i qachon ochiladi?",
        "options": [
          "Kuzatuvdan keyin",
          "Kirish eshigida",
          "Kuzatuv boshlanishidan 5 daqiqa oldin",
          "Test tugagach"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-4-q-3",
        "number": 3,
        "prompt": "Obyektda bevosita kuzatiladigan yoki ishonchli manbada qayd etilgan belgi nima deyiladi?",
        "options": [
          "Taxmin",
          "Dalil",
          "Tekshiruv savoli",
          "Ssenariy"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-4-q-4",
        "number": 4,
        "prompt": "Taxminni tasdiqlash yoki rad etish uchun qaysi ma’lumot kerakligini ko‘rsatadigan savol qanday ataladi?",
        "options": [
          "Tekshiruv savoli",
          "Baholash mezoni",
          "Kirish savoli",
          "Yakuniy xulosa"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-4-q-5",
        "number": 5,
        "prompt": "«Provenans» deganda nimani tushunamiz?",
        "options": [
          "Obyektning kelib chiqish va egalik tarixi",
          "Muzey zalidagi yorug‘lik darajasi",
          "Chipta narxlari jadvali",
          "Ekskursovodning nutq tezligi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-4-q-6",
        "number": 6,
        "prompt": "Agar obyekt provenansida ma’lumot yetishmasa, nima qilish kerak?",
        "options": [
          "O‘ylab topib yozish",
          "«Noma’lum» yoki «tekshirilmoqda» deb halol yozish",
          "Jadvalni bo‘sh qoldirib yashirish",
          "Boshqa buyum tarixini ko‘chirish"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-4-q-7",
        "number": 7,
        "prompt": "Obyektning yaratilishi, egalari, ko‘chishi va bugungi namoyishini vaqt chizig‘iga joylashtiradigan metod qaysi?",
        "options": [
          "Obyekt biografiyasi",
          "Madaniy avtobiografiya",
          "Kirish diagnostikasi",
          "Reyting jadvali"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-4-q-8",
        "number": 8,
        "prompt": "Obyekt tanlashga qo‘yiladigan talablardan qaysi biri mualliflik huquqi va nozik mavzularni hisobga oladi?",
        "options": [
          "Etik-huquqiy maqbullik",
          "Tushunarlilik",
          "Ilmiy ishonchlilik",
          "Ijtimoiy-madaniy mazmun"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-4-q-9",
        "number": 9,
        "prompt": "Obyektning talaba va kelajakdagi o‘quvchilar yoshiga mosligi qaysi talab bilan belgilanadi?",
        "options": [
          "Tushunarlilik",
          "Provenans",
          "Iterativlik",
          "Aylanmalik"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-4-q-10",
        "number": 10,
        "prompt": "«Bu obyekt bo‘yicha talabalar qanday savol beradi?» degan savol qaysi talabga tegishli?",
        "options": [
          "Muloqot va faoliyat uchun imkoniyat",
          "Faqat etik talab",
          "Faqat raqamli katalog",
          "Faqat texnik xavfsizlik"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-5",
    "topicNumber": 5,
    "badge": "5-MAVZU",
    "eyebrow": "KO‘P OVOZLILIK",
    "title": "Talqin, sukut va ko‘p ovozlilik",
    "questions": [
      {
        "id": "topic-5-q-1",
        "number": 1,
        "prompt": "Muzey yorlig‘i va ekspozitsiya nega neytral emas?",
        "options": [
          "Chunki ulardagi matn, tanlov va joylashuv kuratorlik qaroridir",
          "Chunki vitrinalar shisha bilan yopiladi",
          "Chunki chiptalar navbat bilan beriladi",
          "Chunki zallarda chiroqlar yonib turadi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-2",
        "number": 2,
        "prompt": "Ekspozitsiyadagi matn, tasvir va joylashuvni bo‘lajak o‘qituvchilar uchun «namuna matn» sifatida tahlil qilgan tadqiqotchilar kimlar?",
        "options": [
          "B.Kissel va hammualliflari",
          "G.Hein va L.Dierking",
          "A.Cuenca va L.Gilbert",
          "D.Schön va I.A.Zimnyaya"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-3",
        "number": 3,
        "prompt": "Ekspozitsiyada ko‘rinmayotgan odamlar, tajribalar yoki aytilmagan ma’lumotlar nima deb ataladi?",
        "options": [
          "Sukut",
          "Provenans",
          "Iterativlik",
          "Diagnostika"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-4",
        "number": 4,
        "prompt": "«Tokenizm» deganda nimani tushunamiz?",
        "options": [
          "Muqobil ovozni faqat «ko‘rinish uchun» qo‘shish",
          "Obyektni ilmiy katalogda ro‘yxatga olish",
          "Yorliqni qisqa va tushunarli yozish",
          "Obyektni shisha vitrinaga qo‘yish"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-5",
        "number": 5,
        "prompt": "Qaysi metod kurator yorlig‘i, yaratuvchi yoki hamjamiyat ovozi va bugungi auditoriya pozitsiyasini parallel yozishga asoslanadi?",
        "options": [
          "«Bir obyekt – uch ovoz»",
          "«Sekin kuzatish»",
          "«Obyekt biografiyasi»",
          "«Kontrast»"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-6",
        "number": 6,
        "prompt": "«Qarshi-yorliq» (muqobil yorliq) necha so‘zdan oshmasligi tavsiya etiladi?",
        "options": [
          "30–50 so‘z",
          "80–120 so‘z",
          "250–300 so‘z",
          "500–600 so‘z"
        ],
        "correctIndex": 1
      },
      {
        "id": "topic-5-q-7",
        "number": 7,
        "prompt": "Yaxshi muqobil yorliq qanday yakunlanishi kerak?",
        "options": [
          "Bitta ochiq savol bilan",
          "Faqat qonun moddasini keltirish bilan",
          "O‘quvchiga buyruq berish bilan",
          "Hech qanday savolsiz tugashi kerak"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-8",
        "number": 8,
        "prompt": "Ekspozitsiyada kim yoki nima ko‘rinmasligini aniqlab, manba topish va qo‘shimcha stansiya yaratadigan metod qaysi?",
        "options": [
          "«Sukutdagi ovoz»",
          "«Madaniy avtobiografiya»",
          "«Kirish diagnostikasi»",
          "«Transfer kartasi»"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-9",
        "number": 9,
        "prompt": "Ikki davr, ikki guruh yoki ikki ekspozitsion yechimni bitta mezon bo‘yicha qiyoslaydigan metod qaysi?",
        "options": [
          "«Kontrast»",
          "«Tokenizm»",
          "«Provenans»",
          "«Refleksiya»"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-5-q-10",
        "number": 10,
        "prompt": "Muqobil talqinlarni tahlil qilishda qanday xatoga yo‘l qo‘yilmasligi kerak?",
        "options": [
          "«Hamma fikr bir xil to‘g‘ri» degan nisbiylikka",
          "Manbaga tayanishga",
          "Dalil va taxminni ajratishga",
          "O‘quvchi yoshiga moslashga"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-6",
    "topicNumber": 6,
    "badge": "6-MAVZU",
    "eyebrow": "FASILITATSIYA",
    "title": "«MULOQOT–7» fasilitativ texnologiyasi",
    "questions": [
      {
        "id": "topic-6-q-1",
        "number": 1,
        "prompt": "Fasilitatorning ekskursovoddan asosiy farqi nimada?",
        "options": [
          "Fasilitator jarayon, dalillar va ma’no yaratilishini yo‘naltiradi",
          "Fasilitator faqat kirish chiptalarini tekshiradi",
          "Fasilitator faqat yodlangan matnni o‘qib beradi",
          "Fasilitator zal chiroqlarini o‘chirib yoqadi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-2",
        "number": 2,
        "prompt": "MULOQOT–7 da muzey obyekti nima uchun «uchinchi obyekt»ga aylantiriladi?",
        "options": [
          "Muhokamani shaxslarga baho berishdan saqlab, artefaktga qaratish uchun",
          "Uchta bir xil eksponatni yonma-yon qo‘yish uchun",
          "Ekskursiyani uchga bo‘lish uchun",
          "Faqat uchta talabani tanlash uchun"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-3",
        "number": 3,
        "prompt": "MULOQOT–7 algoritmida «M» harfi qaysi bosqichni anglatadi?",
        "options": [
          "Muhit va muloqot shartnomasi",
          "Manbalar ro‘yxati",
          "Muzey hisoboti",
          "Madaniy bayram"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-4",
        "number": 4,
        "prompt": "Algoritmda «O» harfi necha marta va qanday ma’noda keladi?",
        "options": [
          "Ikki marta: o‘zga pozitsiyani eshitish va jamoaviy mini-kuratorlik",
          "Bir marta: faqat obyekt rasmini chizish",
          "Uch marta: faqat baho qo‘yish",
          "Umuman kelmaydi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-5",
        "number": 5,
        "prompt": "Qaysi bosqichda «Kimga foyda yoki zarar?» va «Kimning ovozi yo‘q?» kabi savollar beriladi?",
        "options": [
          "Q – Qadriyatli savol va madaniy dilemma",
          "U – Uzluksiz kuzatish",
          "M – Muhit va shartnoma",
          "L – Lavhani o‘qish"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-6",
        "number": 6,
        "prompt": "Fasilitatorning qaysi funksiyasi baho yoki stereotipni «nimaga tayanasiz?» savoli bilan tekshiradi?",
        "options": [
          "Dalilga qaytarish",
          "Ramkalash",
          "Ko‘prik qurish",
          "Meta-refleksiya"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-7",
        "number": 7,
        "prompt": "Bitta ishtirokchi suhbatni egallab olsa, fasilitator qaysi funksiyani qo‘llaydi?",
        "options": [
          "Muvozanatlash",
          "Dalilga qaytarish",
          "Ramkalash",
          "Ochish"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-8",
        "number": 8,
        "prompt": "90 daqiqalik MULOQOT–7 sessiyasining oxirgi (80–90-daqiqalar) bosqichi qanday yakunlanadi?",
        "options": [
          "Exit ticket va transfer kartasi",
          "Kirish diagnostikasi",
          "Chipta tarqatish",
          "Obyekt tanlash jadvali"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-9",
        "number": 9,
        "prompt": "Stereotip yoki kamsituvchi ibora aytilganda u qaysi uch qismga ajratib tahlil qilinadi?",
        "options": [
          "Faktik da’vo, shaxsiy tajriba va baho",
          "Kirish, asosiy qism va xulosa",
          "Sana, muallif va manzil",
          "Rasm, jadval va ilova"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-6-q-10",
        "number": 10,
        "prompt": "Nozik mavzu muhokamasida ishtirokchiga qanday huquq beriladi?",
        "options": [
          "Davom etish yoki to‘xtash tanlovi",
          "Majburiy ravishda shaxsiy sirlarni aytish",
          "Boshqaning fikrini bo‘lish",
          "Bahsni shaxsiylashtirish"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-8",
    "topicNumber": 8,
    "badge": "8-MAVZU",
    "eyebrow": "VIRTUAL MUZEY",
    "title": "Virtual muzey va raqamli obyekt pasporti",
    "questions": [
      {
        "id": "topic-8-q-1",
        "number": 1,
        "prompt": "«V-MAKON–6» nomidagi «makon» so‘zi nimani anglatadi?",
        "options": [
          "Dalil, talqin, muallif va auditoriya tutashadigan pedagogik makonni",
          "Faqat kompyuter xotirasidagi bo‘sh joyni",
          "Oddiy rasmlar va fayllar papkasini",
          "Muzey binosining kvadrat metrini"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-2",
        "number": 2,
        "prompt": "Virtual muzey va real muzey munosabati qanday?",
        "options": [
          "Virtual muzey real muzeyni almashtirmaydi, uni to‘ldiradi",
          "Virtual muzey real muzeyni butunlay bekor qiladi",
          "Ikkalasi bir-biriga mutlaqo aloqasiz",
          "Faqat real muzeyda o‘rganish mumkin"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-3",
        "number": 3,
        "prompt": "V-MAKON–6 texnologiyasining «V» bosqichida qanday mahsulot yaratiladi?",
        "options": [
          "Loyiha pasporti",
          "Exit ticket",
          "Dars ishlanmasi",
          "Verifikatsiya jurnali"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-4",
        "number": 4,
        "prompt": "Qaysi bosqichda obyektning muzey katalogi va mustaqil manbasi qiyoslanib, huquq hamda noziklik tekshiriladi?",
        "options": [
          "M – manba, metadata, kontekst",
          "V – vazifa va auditoriya",
          "K – kooperativ kuratorlik",
          "N – natija va transfer"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-5",
        "number": 5,
        "prompt": "Raqamli obyekt pasporti V-MAKON–6 ning qaysi bosqichida yaratiladi?",
        "options": [
          "A – artefaktni multimodal pasportlash",
          "O – onlayn fasilitatsiya",
          "V – vazifa va auditoriya",
          "N – natija va yangilash"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-6",
        "number": 6,
        "prompt": "Virtual muzeyning nechta pedagogik qatlami mavjud?",
        "options": [
          "6 ta",
          "3 ta",
          "8 ta",
          "4 ta"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-7",
        "number": 7,
        "prompt": "Alt-matn, subtitr, kontrast va sodda til virtual muzeyning qaysi pedagogik qatlamiga kiradi?",
        "options": [
          "Qulaylik qatlami",
          "Etika va huquq qatlami",
          "Kontent va provenans qatlami",
          "Monitoring qatlami"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-8",
        "number": 8,
        "prompt": "Virtual ekspozitsiyaning eng kichik sifat birligi nima deb ataladi?",
        "options": [
          "Raqamli obyekt pasporti",
          "Kirish chiptasi",
          "Oddiy rasm fayli",
          "Audio yozuv"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-9",
        "number": 9,
        "prompt": "Raqamli obyekt pasporti oddiy kartochkadan nimasi bilan farq qiladi?",
        "options": [
          "Provenans, muqobil talqin, huquqiy holat, qulaylik va pedagogik vazifani birlashtiradi",
          "Faqat rasm o‘lchamini va fayl formatini ko‘rsatadi",
          "Unda hech qanday manba va sana yozilmaydi",
          "Faqat ekskursovodlar uchun yopiq saqlanadi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-8-q-10",
        "number": 10,
        "prompt": "Raqamli obyekt pasportida versiyalar va o‘zgartirish sababini qayd etish nima uchun kerak?",
        "options": [
          "Guruh a’zolarining haqiqiy hissasini va yangilanish tarixini ko‘rsatish uchun",
          "Fayl hajmini kattalashtirish uchun",
          "Pasportni o‘chirib tashlash uchun",
          "Faqat sanani bezash uchun"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-9",
    "topicNumber": 9,
    "badge": "9-MAVZU",
    "eyebrow": "KURATORLIK",
    "title": "Hamkorlikdagi kuratorlik va ekspozitsiya",
    "questions": [
      {
        "id": "topic-9-q-1",
        "number": 1,
        "prompt": "Partisipativ (hamkorlikdagi) kuratorlikda ekspozitsiya qarorlarini kim qabul qiladi?",
        "options": [
          "Talabalar guruhi birgalikda",
          "Faqat bitta kurator yolg‘iz",
          "Faqat kassa xodimi",
          "Tasodifiy o‘tkinchilar"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-2",
        "number": 2,
        "prompt": "Kursda ekspozitsiya boshidanoq qaysi auditoriya uchun loyihalanadi?",
        "options": [
          "Aniq maktab auditoriyasi uchun",
          "Faqat ilmiy kengash uchun",
          "Faqat muzey qorovullari uchun",
          "Faqat arxivariuslar uchun"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-3",
        "number": 3,
        "prompt": "Loyihalash bosqichlari ketma-ketligida obyektlar qanday ketma-ketlikda ko‘rsatilishi qayerda belgilanadi?",
        "options": [
          "Hikoya va marshrut (storyboard) bosqichida",
          "Kirish navbatida",
          "Chipta chop etishda",
          "Yakuniy hisobotda"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-4",
        "number": 4,
        "prompt": "Minimal prototip uchun odatda nechta obyekt tanlanadi?",
        "options": [
          "3–5 obyekt",
          "50–100 obyekt",
          "15–20 obyekt",
          "30–40 obyekt"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-5",
        "number": 5,
        "prompt": "Ma’noli interaktivlik nimasi bilan baholanadi?",
        "options": [
          "Foydalanuvchining ma’noli harakati va obyekt/manbaga qaytaruvchi teskari aloqa bilan",
          "Faqat ko‘p sonli miltillovchi tugmalar bilan",
          "Faqat murakkab animatsiya bilan",
          "Faqat quruq «to‘g‘ri/noto‘g‘ri» yozuvi bilan"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-6",
        "number": 6,
        "prompt": "O‘quv natijasini kuchaytirmaydigan ortiqcha interaktiv element bilan nima qilinadi?",
        "options": [
          "Bezak sifatida olib tashlanadi",
          "Majburiy testga aylantiriladi",
          "Eng boshiga qo‘yiladi",
          "10 marta ko‘paytiriladi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-7",
        "number": 7,
        "prompt": "Mini-kuratorlik guruhida har bir da’voning manbasini tekshiradigan rol qaysi?",
        "options": [
          "Manba bo‘yicha mas’ul",
          "Hikoya muallifi",
          "Pedagogik dizayner",
          "Qulaylik va huquq bo‘yicha mas’ul"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-8",
        "number": 8,
        "prompt": "Alt-matn, subtitr, litsenziya va rozilik qaydlarini tekshiradigan rol qaysi?",
        "options": [
          "Qulaylik va huquq bo‘yicha mas’ul",
          "Hikoya muallifi",
          "Versiya yurituvchi",
          "Manba bo‘yicha mas’ul"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-9",
        "number": 9,
        "prompt": "Guruhda o‘zgarishlar va «muammo – tuzatish» jurnalini yuritadigan rol qaysi?",
        "options": [
          "Versiya va jurnal yurituvchi",
          "Pedagogik dizayner",
          "Manba bo‘yicha mas’ul",
          "Hikoya muallifi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-9-q-10",
        "number": 10,
        "prompt": "Guruh mahsulotining umumiy bahosi haqida qanday qoida amal qiladi?",
        "options": [
          "Har bir talabaga avtomatik ko‘chirilmaydi, shaxsiy hissa ham inobatga olinadi",
          "Guruhdagi barchaga birdek avtomatik qo‘yiladi",
          "Faqat guruh sardoriga qo‘yiladi",
          "Umuman hisobga olinmaydi"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-10",
    "topicNumber": 10,
    "badge": "10-MAVZU",
    "eyebrow": "ETIKA VA SIFAT",
    "title": "Etika, huquq, qulaylik va sifat tekshiruvi",
    "questions": [
      {
        "id": "topic-10-q-1",
        "number": 1,
        "prompt": "Bolalar ishtirok etgan intervyu, ovoz yoki shaxsiy hikoyadan foydalanish uchun kimning ruxsati olinadi?",
        "options": [
          "Ota-ona yoki maktab ruxsati",
          "Faqat sinf sardorining ruxsati",
          "Hech kimning ruxsati shart emas",
          "Faqat reklama agentligining ruxsati"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-2",
        "number": 2,
        "prompt": "Sun’iy intellekt yordamida tayyorlangan matn yoki tarjima bilan qanday ishlanadi?",
        "options": [
          "Inson uni faktik va madaniy aniqlik bo‘yicha tekshirib, qayd qoldiradi",
          "Tekshirmasdan to‘g‘ridan-to‘g‘ri nashr etiladi",
          "Noaniq provenansni to‘ldirish uchun ishlatiladi",
          "Tarixiy shaxs nomidan dalilsiz «ovoz» yaratish uchun qo‘llanadi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-3",
        "number": 3,
        "prompt": "Pilot sinov vaqtida ma’lumot yig‘ishda qanday qoidaga amal qilinadi?",
        "options": [
          "Zarur bo‘lmagan shaxsiy ma’lumotlar minimal yoki umuman yig‘ilmaydi",
          "Barcha foydalanuvchilarning telefon raqami va uy manzili majburiy olinadi",
          "Pasport nusxasi talab qilinadi",
          "Bank kartasi ma’lumotlari so‘raladi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-4",
        "number": 4,
        "prompt": "Qulaylik (accessibility) loyihada qachon ko‘zda tutiladi?",
        "options": [
          "Boshidanoq dastlabki dizayn talabi sifatida",
          "Faqat loyiha butunlay yakunlangandan keyin",
          "Faqat imtihon kuni ertalab",
          "Faqat yuqori tezlikdagi internet uchun"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-5",
        "number": 5,
        "prompt": "Qaysi alt-matn varianti yaxshi va mazmunli hisoblanadi?",
        "options": [
          "«Ko‘k-yashil sirlangan chuqur kosa, ichida oq gul naqsh, Rishton, XIX asr oxiri.»",
          "«Kulolchilik idishi.»",
          "«Rasm 1.»",
          "«Noma’lum buyum.»"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-6",
        "number": 6,
        "prompt": "Mahsulot nashr etilishidan yoki maktabda sinalishidan oldin nechta sifat darvozasidan o‘tadi?",
        "options": [
          "6 ta sifat darvozasidan",
          "2 ta sifat darvozasidan",
          "3 ta sifat darvozasidan",
          "10 ta sifat darvozasidan"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-7",
        "number": 7,
        "prompt": "Biror sifat darvozasidan o‘tmagan mahsulot bilan nima qilinadi?",
        "options": [
          "Qayta ishlashga qaytariladi",
          "Darhol yakuniy baho qo‘yiladi",
          "Hech qanday o‘zgarishsiz nashr qilinadi",
          "Arxivda o‘chirib tashlanadi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-8",
        "number": 8,
        "prompt": "Olti sifat darvozasidan qaysi biri tashqi auditoriya sinovi va «muammo – tuzatish» jurnalini tekshiradi?",
        "options": [
          "6. Foydalanuvchi dalili",
          "1. Faktik ishonchlilik",
          "4. Qulaylik",
          "5. Etika va huquq"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-9",
        "number": 9,
        "prompt": "Versiyalash jarayonida uchinchi versiya kimlar bilan sinaladi?",
        "options": [
          "Maktab o‘quvchilari bilan",
          "Faqat kompyuter dasturi bilan",
          "Faqat kassa xodimlari bilan",
          "Faqat bo‘sh zalda"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-10-q-10",
        "number": 10,
        "prompt": "Baholash rubrikasida (100 ball) «Kontent va provenansning aniqligi» va «Ijtimoiy-madaniy chuqurlik va ko‘p ovozlilik» mezonlariga necha balldan ajratilgan?",
        "options": [
          "Har biriga 20 balldan",
          "Har biriga 5 balldan",
          "Har biriga 50 balldan",
          "Har biriga 10 balldan"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "topic-11",
    "topicNumber": 11,
    "badge": "11-MAVZU",
    "eyebrow": "TRANSFER",
    "title": "Pedagogik transfer va maktabda pilot sinov",
    "questions": [
      {
        "id": "topic-11-q-1",
        "number": 1,
        "prompt": "Pedagogik transfer deganda nimani tushunamiz?",
        "options": [
          "Muzeyda orttirilgan bilim, ko‘nikma va tajribani yangi vaziyatga (maktab sinfiga) ko‘chirish",
          "Faqat eksponatlarni boshqa zalga ko‘chirish",
          "Darslikni boshqa tilga tarjima qilish",
          "O‘quvchilarni faqat ekskursiyaga olib borish"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-2",
        "number": 2,
        "prompt": "Xuddi shu obyekt bilan o‘quvchilar uchun dars o‘tkazish transferning qaysi darajasiga kiradi?",
        "options": [
          "Yaqin transfer",
          "Uzoq transfer",
          "Kechiktirilgan transfer",
          "Teskari transfer"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-3",
        "number": 3,
        "prompt": "O‘rganilgan usulni boshqa obyekt va boshqa mavzuga qo‘llash qanday transfer hisoblanadi?",
        "options": [
          "Uzoq transfer",
          "Yaqin transfer",
          "Boshlang‘ich transfer",
          "Rasmiy transfer"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-4",
        "number": 4,
        "prompt": "Kurs tugaganidan 6–8 hafta o‘tib yangi vazifada ko‘nikmani namoyon etish qaysi transferga kiradi?",
        "options": [
          "Kechiktirilgan transfer",
          "Yaqin transfer",
          "Tezkor transfer",
          "Bir martalik transfer"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-5",
        "number": 5,
        "prompt": "Transfer kartasining bo‘limlaridan qaysi biri «Nima noto‘g‘ri ketishi mumkin va uning muqobili»ni ko‘rsatadi?",
        "options": [
          "Xavf va muqobil",
          "Muzey resursi",
          "Auditoriya",
          "Dalil"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-6",
        "number": 6,
        "prompt": "Mikrodars odatda qancha vaqt davom etadigan qisqa dars fragmenti hisoblanadi?",
        "options": [
          "10–15 daqiqa",
          "90–120 daqiqa",
          "3–4 soat",
          "2–3 kun"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-7",
        "number": 7,
        "prompt": "Maktabdagi pilot sinovda yakuniy javobgar kim hisoblanadi?",
        "options": [
          "Maktab ustozi",
          "Muzey qorovuli",
          "Sinf sardori",
          "Faqat talabaning o‘zi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-8",
        "number": 8,
        "prompt": "Pilot sinov tartibida mashg‘ulot o‘tkazilishidan oldin nima tekshiriladi?",
        "options": [
          "Mahsulot sifat darvozalaridan o‘tgani",
          "O‘quvchilarning uy vazifasi",
          "Maktab bufetining ishlash vaqti",
          "Faqat sinf derazalari"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-9",
        "number": 9,
        "prompt": "Pilot bayonnomasida o‘quvchilar reaksiyasi qanday qayd etiladi?",
        "options": [
          "Savollar, qiziqish va qiyinchiliklar ismlarsiz yoziladi",
          "Har bir o‘quvchining to‘liq ismi va manzili yoziladi",
          "Faqat baho ballari qo‘yiladi",
          "Umuman qayd etilmaydi"
        ],
        "correctIndex": 0
      },
      {
        "id": "topic-11-q-10",
        "number": 10,
        "prompt": "Pilot sinov yakunida o‘quvchilardan olinadigan qisqa teskari aloqaga qanday savollar misol bo‘ladi?",
        "options": [
          "«Nima qiziq bo‘ldi, nima tushunarsiz bo‘ldi?»",
          "«Dars qachon tugaydi?»",
          "«Bugun nechta soat dars bor?»",
          "«Uyga qanday qaytamiz?»"
        ],
        "correctIndex": 0
      }
    ]
  }
]
