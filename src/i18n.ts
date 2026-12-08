export type Lang = "uz" | "en" | "ru";
export type T = typeof en;

export const LANGS: { code: Lang; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

const en = {
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    parts: "Spare Parts",
    contact: "Contact",
    call: "Call now",
  },
  hero: {
    badge: "Elevator & Escalator Services",
    title1: "Vertical movement,",
    title2: "perfected.",
    subtitle:
      "We keep your elevators running smoothly and safely. From designing lift systems to modernization and 24-hour dispatcher service, our team handles it all with quality.",
    cta: "Our services",
    cta2: "Contact us",
    scroll: "Scroll",
  },
  about: {
    tag: "About us",
    title: "Safety in every floor",
    p1: "Devqala Lift Servis is a full-cycle elevator and escalator service company based in Tashkent. We design, install, maintain and modernize vertical transport systems for residential and commercial buildings.",
    p2: "Our certified technicians work to strict safety standards, and our 24-hour dispatcher desk means that when you call, we answer — day or night.",
    stat1: "Round-the-clock dispatcher service",
    stat2: "Certified technicians",
    stat3: "Preventive maintenance programs",
  },
  services: {
    tag: "Services",
    title: "What we do",
    subtitle:
      "A complete cycle of elevator and escalator services — one partner for the entire life of your vertical transport system.",
    items: [
      {
        n: "01",
        t: "Design & Installation",
        d: "Complete design and installation of new elevator systems, engineered for the building you have.",
      },
      {
        n: "02",
        t: "Technical Maintenance",
        d: "Scheduled preventive maintenance that keeps your lift smooth, quiet and safe all year round.",
      },
      {
        n: "03",
        t: "Modernization",
        d: "Upgrade controllers, drives, doors and cabins of aging lifts to modern safety and comfort levels.",
      },
      {
        n: "04",
        t: "Emergency Repair",
        d: "Fast diagnostics and repair of faults — with a 24-hour dispatcher desk taking your calls.",
      },
      {
        n: "05",
        t: "Escalator Service",
        d: "Maintenance and repair of escalators and moving walkways for retail and public buildings.",
      },
      {
        n: "06",
        t: "Safety Inspection",
        d: "Regular safety checks and readiness inspections in line with applicable standards.",
      },
    ],
  },
  parts: {
    tag: "Spare parts",
    title: "Original & reliable components",
    subtitle:
      "We supply and replace spare parts for a wide range of elevator brands: controllers, door drives, ropes, cabin elements and more — so a broken part never turns into a long downtime.",
    items: [
      "Control cabinets & controllers",
      "Door drives & operators",
      "Traction ropes & belts",
      "Rollers, guides & shoes",
      "Cabin & landing elements",
      "Lighting & signalization",
    ],
  },
  reviews: {
    tag: "Clients",
    title: "Trusted by buildings we serve",
    items: [
      {
        text: "Our elevator is over twenty years old and had constant breakdowns. After Devqala took over maintenance, it has been running quietly and without a single stop for months.",
        role: "Residential building manager, Tashkent",
      },
      {
        text: "Their dispatcher answered at 11 at night when our lift stopped with a passenger inside. The crew arrived quickly and resolved everything calmly and professionally.",
        role: "Business center administrator",
      },
      {
        text: "We ordered a full modernization of two lifts. The work was planned well, the crew was tidy, and both elevators now meet modern safety standards.",
        role: "Housing cooperative chairman",
      },
    ],
  },
  hours: {
    tag: "Working hours",
    title: "Always within reach",
    row1: "Maintenance & office",
    row1v: "Mon – Sat, 9:00 – 18:00",
    row2: "Emergency dispatcher",
    row2v: "24 hours, 7 days a week",
    note: "Emergency calls are accepted around the clock through the dispatcher line.",
  },
  contact: {
    tag: "Contact",
    title: "Let's talk about your lift",
    subtitle:
      "Call us for maintenance, modernization or an emergency — or request a visit to your site.",
    phoneLabel: "Phone",
    addressLabel: "Address",
    address: "Tashkent, Uzbekistan",
    directions: "Get directions",
    cta: "Call the dispatcher",
  },
  footer: {
    rights: "All rights reserved.",
    tagline: "Elevator & escalator services",
  },
};

const uz = {
  nav: {
    home: "Bosh sahifa",
    about: "Biz haqimizda",
    services: "Xizmatlar",
    parts: "Ehtiyot qismlar",
    contact: "Aloqa",
    call: "Qo'ng'iroq qilish",
  },
  hero: {
    badge: "Lift va eskalator xizmatlari",
    title1: "Vertikal harakat —",
    title2: "mukammal darajada.",
    subtitle:
      "Liftlaringiz doimo soz va xavfsiz ishlashini ta'minlaymiz. Lift tizimlarini loyihalashdan tortib, modernizatsiya va 24 soatlik dispetcherlik xizmatigacha bo'lgan barcha ishlarni sifatli bajaramiz.",
    cta: "Xizmatlarimiz",
    cta2: "Bog'lanish",
    scroll: "Pastga",
  },
  about: {
    tag: "Biz haqimizda",
    title: "Har bir qavatda xavfsizlik",
    p1: "Devqala Lift Servis — Toshkentdagi to'liq tsiklli lift va eskalator xizmatlari kompaniyasi. Turar-joy va tijorat binolari uchun lift tizimlarini loyihalash, o'rnatish, texnik xizmat ko'rsatish va modernizatsiya qilish bilan shug'ullanamiz.",
    p2: "Sertifikatlangan mutaxassislarimiz qattiq xavfsizlik standartlariga rioya qiladi, 24 soatlik dispetcherlik xizmati esa kunduzi ham, kechasi ham qo'ng'iroqingizni qabul qiladi.",
    stat1: "24 soatlik dispetcherlik xizmati",
    stat2: "Sertifikatlangan mutaxassislar",
    stat3: "Profilaktik texnik xizmat dasturlari",
  },
  services: {
    tag: "Xizmatlar",
    title: "Nimalarni bajaramiz",
    subtitle:
      "Lift va eskalator xizmatlarining to'liq tsikli — vertikal transport tizimingizning butun umri uchun yagona hamkor.",
    items: [
      {
        n: "01",
        t: "Loyihalash va o'rnatish",
        d: "Yangi lift tizimlarini to'liq loyihalash va o'rnatish — binovingizga moslab ishlab chiqiladi.",
      },
      {
        n: "02",
        t: "Texnik xizmat",
        d: "Rejalashtirilgan profilaktik ishlar liftningizni yil davomida sokin, tekis va xavfsiz ushlab turadi.",
      },
      {
        n: "03",
        t: "Modernizatsiya",
        d: "Eski liftlarning boshqaruv bloklari, yuritmalari, eshiklari va kabinasini zamonaviy darajaga ko'tarish.",
      },
      {
        n: "04",
        t: "Favqulodda ta'mirlash",
        d: "Nosozliklarni tez aniqlash va ta'mirlash — 24 soatlik dispetcherlik xizmati qo'ng'iroqlaringizni qabul qiladi.",
      },
      {
        n: "05",
        t: "Eskalator xizmati",
        d: "Savdo va jamoat binolari uchun eskalatorlar va yuruvchi yo'llaklarni texnik xizmat va ta'mirlash.",
      },
      {
        n: "06",
        t: "Xavfsizlik tekshiruvi",
        d: "Amaldagi standartlarga muvofiq muntazam xavfsizlik tekshiruvlari va texnik tayyorgarlik nazorati.",
      },
    ],
  },
  parts: {
    tag: "Ehtiyot qismlar",
    title: "Original va ishonchli detallar",
    subtitle:
      "Ko'plab lift brendlari uchun ehtiyot qismlarni yetkazib beramiz va almashtiramiz: boshqaruv bloklari, eshik yuritmalari, arqonlar, kabina elementlari va boshqalar — detal buzilsa uzoq to'xtashga aylanmasligi uchun.",
    items: [
      "Boshqaruv shkaflari va bloklari",
      "Eshik yuritmalari",
      "Tij arqonlari va polislar",
      "Rollar, yo'naltirgichlar va boshmalar",
      "Kabina va qavat elementlari",
      "Yoritish va signalizatsiya",
    ],
  },
  reviews: {
    tag: "Mijozlar",
    title: "Xizmat ko'rsatgan binolarimiz ishonchi",
    items: [
      {
        text: "Bizning lift yigirma yildan oshgan va doim nosozliklar bilan chiqardi. Devqala texnik xizmatni o'z zimmasiga olgandan keyin, lift oylardan beri sokin ishlayapti — bir marta ham to'xtamadi.",
        role: "Turar-joy binosi menejeri, Toshkent",
      },
      {
        text: "Dispetcherlarimiz kech soat 11 da yo'lovchi bilan lift to'xtab qolganda javob berdi. Brigada tez keldi va hammasi tinch, professional hal qilindi.",
        role: "Biznes markaz ma'muri",
      },
      {
        text: "Ikki liftning to'liq modernizatsiyasini buyurtma qildik. Ishlar rejali olib borildi, brigada tartibli, har ikkala lift endi zamonaviy xavfsizlik talablariga javob beradi.",
        role: "Uy egalari to'garagi raisi",
      },
    ],
  },
  hours: {
    tag: "Ish vaqti",
    title: "Har doim aloqadamiz",
    row1: "Texnik xizmat va ofis",
    row1v: "Dush – Shan, 9:00 – 18:00",
    row2: "Favqulodda dispetcher",
    row2v: "24 soat, haftada 7 kun",
    note: "Favqulodda qo'ng'iroqlar dispetcher liniyasi orqali kechayu kunduz qabul qilinadi.",
  },
  contact: {
    tag: "Aloqa",
    title: "Liftlaringiz haqida gaplashamiz",
    subtitle:
      "Texnik xizmat, modernizatsiya yoki shoshilinch holat uchun qo'ng'iroq qiling — yoki obyektga chiqishni so'rang.",
    phoneLabel: "Telefon",
    addressLabel: "Manzil",
    address: "Toshkent, O'zbekiston",
    directions: "Yo'nalishni olish",
    cta: "Dispetcherga qo'ng'iroq",
  },
  footer: {
    rights: "Barcha huquqlar himoyalangan.",
    tagline: "Lift va eskalator xizmatlari",
  },
};

const ru = {
  nav: {
    home: "Главная",
    about: "О нас",
    services: "Услуги",
    parts: "Запчасти",
    contact: "Контакты",
    call: "Позвонить",
  },
  hero: {
    badge: "Лифты и эскалаторы — сервис",
    title1: "Вертикальное движение —",
    title2: "безупречно.",
    subtitle:
      "Мы обеспечиваем бесперебойную и безопасную работу ваших лифтов. От проектирования лифтовых систем до модернизации и круглосуточной диспетчерской службы — мы качественно выполняем всё.",
    cta: "Наши услуги",
    cta2: "Связаться",
    scroll: "Вниз",
  },
  about: {
    tag: "О нас",
    title: "Безопасность на каждом этаже",
    p1: "Devqala Lift Servis — компания полного цикла по обслуживанию лифтов и эскалаторов в Ташкенте. Мы проектируем, устанавливаем, обслуживаем и модернизируем системы вертикального транспорта для жилых и коммерческих зданий.",
    p2: "Наши сертифицированные специалисты работают по строгим стандартам безопасности, а круглосуточная диспетчерская служба отвечает на ваш звонок и днём, и ночью.",
    stat1: "Круглосуточная диспетчерская служба",
    stat2: "Сертифицированные специалисты",
    stat3: "Программы планового обслуживания",
  },
  services: {
    tag: "Услуги",
    title: "Что мы делаем",
    subtitle:
      "Полный цикл услуг по лифтам и эскалаторам — один партнёр на весь срок службы вашей системы вертикального транспорта.",
    items: [
      {
        n: "01",
        t: "Проектирование и монтаж",
        d: "Полное проектирование и установка новых лифтовых систем с учётом особенностей здания.",
      },
      {
        n: "02",
        t: "Техническое обслуживание",
        d: "Плановое профилактическое обслуживание: лифт работает плавно, тихо и безопасно весь год.",
      },
      {
        n: "03",
        t: "Модернизация",
        d: "Обновление контроллеров, приводов, дверей и кабин устаревших лифтов до современных уровней безопасности и комфорта.",
      },
      {
        n: "04",
        t: "Аварийный ремонт",
        d: "Быстрая диагностика и устранение неисправностей — круглосуточная диспетчерская принимает ваши звонки.",
      },
      {
        n: "05",
        t: "Сервис эскалаторов",
        d: "Обслуживание и ремонт эскалаторов и движущихся дорожек для торговых и общественных зданий.",
      },
      {
        n: "06",
        t: "Проверка безопасности",
        d: "Регулярные проверки безопасности и технической готовности в соответствии с действующими нормами.",
      },
    ],
  },
  parts: {
    tag: "Запчасти",
    title: "Оригинальные и надёжные компоненты",
    subtitle:
      "Поставляем и заменяем запчасти для широкого круга марок лифтов: контроллеры, дверные приводы, канаты, элементы кабин и другое — чтобы сломанная деталь не превращалась в долгий простой.",
    items: [
      "Шкафы управления и контроллеры",
      "Дверные приводы",
      "Тяговые канаты и ремни",
      "Ролики, направляющие и башмаки",
      "Элементы кабины и этажей",
      "Освещение и сигнализация",
    ],
  },
  reviews: {
    tag: "Клиенты",
    title: "Нам доверяют здания, которые мы обслуживаем",
    items: [
      {
        text: "Нашему лифту больше двадцати лет, и он постоянно ломался. После того как обслуживание приняла Devqala, лифт работает тихо и уже несколько месяцев без единой остановки.",
        role: "Управляющий жилым домом, Ташкент",
      },
      {
        text: "Диспетчер ответил в 11 вечера, когда наш лифт остановился с пассажиром внутри. Бригада приехала быстро и спокойно, профессионально всё уладила.",
        role: "Администратор бизнес-центра",
      },
      {
        text: "Мы заказали полную модернизацию двух лифтов. Работы были спланированы хорошо, бригада работала аккуратно, и оба лифта теперь отвечают современным требованиям безопасности.",
        role: "Председатель жилищного кооператива",
      },
    ],
  },
  hours: {
    tag: "Часы работы",
    title: "Всегда на связи",
    row1: "Обслуживание и офис",
    row1v: "Пн – Сб, 9:00 – 18:00",
    row2: "Аварийный диспетчер",
    row2v: "24 часа, 7 дней в неделю",
    note: "Аварийные вызовы принимаются круглосуточно по линии диспетчера.",
  },
  contact: {
    tag: "Контакты",
    title: "Обсудим ваш лифт",
    subtitle:
      "Позвоните нам для обслуживания, модернизации или в аварийной ситуации — или пригласите нас на объект.",
    phoneLabel: "Телефон",
    addressLabel: "Адрес",
    address: "Ташкент, Узбекистан",
    directions: "Построить маршрут",
    cta: "Вызвать диспетчера",
  },
  footer: {
    rights: "Все права защищены.",
    tagline: "Сервис лифтов и эскалаторов",
  },
};

export const translations: Record<Lang, typeof en> = { en, uz, ru };
