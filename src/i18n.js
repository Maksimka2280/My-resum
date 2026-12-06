export const supportedLanguages = ['ua', 'ru', 'en']

export const getLanguage = () => {
  const segment = window.location.pathname.split('/').filter(Boolean)[0]
  return supportedLanguages.includes(segment) ? segment : 'ua'
}

export const copy = {
  ua: {
    name: 'Максим-Валентин Блистів', role: 'Junior Frontend Developer', menuLabel: 'Відкрити меню', start: 'На початок', location: 'Львів, Україна · віддалена робота',
    nav: ['Про мене', 'Досвід', 'Проєкти', 'Контакти'],
    available: 'Відкритий до пропозицій',
    heroTitle: 'Створюю інтерфейси,', heroAccent: 'зручними', heroEnd: 'якими користуватись.',
    heroLead: 'Junior Frontend Developer із досвідом роботи над фінтех-сайтами та продуктовими інтерфейсами. З 2022 року активно розвиваюсь у web development і UI engineering.',
    projectsButton: 'Переглянути роботи', contactButton: 'Зв\'язатись зі мною', visualLabel: 'Схематичний інтерфейс проєкту',
    projectsCount: 'Проєктів', componentsCount: 'Компонентів',
    aboutLabel: 'Про мене', aboutTitle: 'Код плюс увага до деталей = якісний продукт.',
    aboutText: 'Мені подобається перетворювати складні продукти на зрозумілі та швидкі інтерфейси. Маю практичний досвід React, Next.js, TypeScript, Vue, адаптивної верстки, REST API, code review і виправлення багів.',
    experienceLabel: 'Досвід', experience: [
      { period: 'Травень 2025', role: 'Junior Frontend Developer', company: 'Penguin-studio', text: 'Розробляв клієнтські інтерфейси та сайти для фінтех-продуктів, виконував code review, виправляв баги й працював над повним фронтендом власного стартап-проєкту студії.' },
      { period: 'Січень - Квітень 2025', role: 'Junior Frontend Developer', company: 'scanAnalytics', text: 'Працював над frontend-завданнями, виправленням багів і підтримкою інтерфейсів протягом трьох місяців. Потім продовжив співпрацю на погодинній ставці наприкінці червня.' }
    ],
    projectsLabel: 'Проєкти', selectedProjects: 'Обрані роботи', projects: [
      { number: '01', title: 'Next Pizza', stack: 'Next.js / React / TypeScript / Prisma', text: 'Повноцінна pizza-платформа з каталогом, кошиком, checkout, авторизацією, favorites і адмін-інтерфейсом.', link: 'https://github.com/Maksimka2280/next-pizza' },
      { number: '02', title: 'Numbers.ae', stack: 'Frontend / UI / адаптивна верстка', text: 'Комерційний marketplace преміальних номерних знаків та мобільних номерів у UAE.', link: 'https://numbers.ae/' },
      { number: '03', title: 'BANQR / Fraud Prevention 365', stack: 'Frontend / фінтех / баг-фикси', text: 'Розробка та підтримка фінансових лендингів і сервісу превенції шахрайства.', link: 'https://banqr.io/' }
    ],
    educationLabel: 'Освіта', educationTitle: 'Навчання та розвиток', education: 'Львівська політехніка, ФКНТ, комп’ютерна інженерія · 2 курс · з 2025 року; курси HTML, CSS і JavaScript у Young Coder School; самостійне вивчення React, Next.js, Vue та суміжних технологій.',
    contactEyebrow: 'Давайте працювати разом', contactTitle: 'Маєте цікаву ідею?', copyright: 'Усі права захищені.', phone: '+380 98 986 90 54', languages: 'Українська · Русский · Англійська (A2)',
  },
  ru: {
    name: 'Максим-Валентин Блистив', role: 'Junior Frontend Developer', menuLabel: 'Открыть меню', start: 'К началу', location: 'Львов, Украина · удаленная работа',
    nav: ['Обо мне', 'Опыт', 'Проекты', 'Контакты'], available: 'Открыт к предложениям',
    heroTitle: 'Создаю интерфейсы,', heroAccent: 'удобные', heroEnd: 'для пользователей.',
    heroLead: 'Junior Frontend Developer с опытом работы над финтех-сайтами и продуктовыми интерфейсами. Активно развиваюсь в web development и UI engineering с 2022 года.',
    projectsButton: 'Посмотреть работы', contactButton: 'Связаться со мной', visualLabel: 'Схематичный интерфейс проекта',
    projectsCount: 'Проектов', componentsCount: 'Компонентов',
    aboutLabel: 'Обо мне', aboutTitle: 'Код плюс внимание к деталям = качественный продукт.',
    aboutText: 'Мне нравится превращать сложные продукты в понятные и быстрые интерфейсы. Имею практический опыт React, Next.js, TypeScript, Vue, адаптивной верстки, REST API, code review и исправления багов.',
    experienceLabel: 'Опыт', experience: [
      { period: 'Май 2025', role: 'Junior Frontend Developer', company: 'Penguin-studio', text: 'Разрабатывал клиентские интерфейсы и сайты финтех-продуктов, выполнял code review, исправлял баги и работал над frontend собственного стартап-проекта студии.' },
      { period: 'Январь - Апрель 2025', role: 'Junior Frontend Developer', company: 'scanAnalytics', text: 'Работал над frontend-задачами, исправлением багов и поддержкой интерфейсов в течение трех месяцев. Затем продолжил сотрудничество на почасовой ставке в конце июня.' }
    ],
    projectsLabel: 'Проекты', selectedProjects: 'Избранные работы', projects: [
      { number: '01', title: 'Next Pizza', stack: 'Next.js / React / TypeScript / Prisma', text: 'Полноценная pizza-платформа с каталогом, корзиной, checkout, авторизацией, favorites и админ-интерфейсом.', link: 'https://github.com/Maksimka2280/next-pizza' },
      { number: '02', title: 'Numbers.ae', stack: 'Frontend / UI / адаптивная верстка', text: 'Коммерческий marketplace премиальных номерных знаков и мобильных номеров в UAE.', link: 'https://numbers.ae/' },
      { number: '03', title: 'BANQR / Fraud Prevention 365', stack: 'Frontend / финтех / bug fixes', text: 'Разработка и поддержка финансовых лендингов и сервиса предотвращения мошенничества.', link: 'https://banqr.io/' }
    ],
    educationLabel: 'Образование', educationTitle: 'Обучение и развитие', education: 'Львовская политехника, ИКНТ, компьютерная инженерия · 2 курс · с 2025 года; курсы HTML, CSS и JavaScript в Young Coder School; самостоятельное изучение React, Next.js, Vue и смежных технологий.',
    contactEyebrow: 'Давайте работать вместе', contactTitle: 'Есть интересная идея?', copyright: 'Все права защищены.', phone: '+380 98 986 90 54', languages: 'Украинский · Русский · Английский (A2)',
  },
  en: {
    name: 'Maksym-Valentyn Blystiv', role: 'Junior Frontend Developer', menuLabel: 'Open menu', start: 'Back to top', location: 'Lviv, Ukraine · Remote',
    nav: ['About', 'Experience', 'Projects', 'Contact'], available: 'Available for opportunities',
    heroTitle: 'I build interfaces', heroAccent: 'people enjoy', heroEnd: 'using every day.',
    heroLead: 'A Junior Frontend Developer experienced in fintech websites and product interfaces. Actively developing in web development and UI engineering since 2022.',
    projectsButton: 'View my work', contactButton: 'Get in touch', visualLabel: 'Project interface illustration',
    projectsCount: 'Projects', componentsCount: 'Components',
    aboutLabel: 'About', aboutTitle: 'Code plus attention to detail = a great product.',
    aboutText: 'I enjoy turning complex products into clear, fast and accessible interfaces. I have practical experience with React, Next.js, TypeScript, Vue, responsive development, REST APIs, code review and bug fixing.',
    experienceLabel: 'Experience', experience: [
      { period: 'May 2025', role: 'Junior Frontend Developer', company: 'Penguin-studio', text: 'Built client interfaces and fintech websites, performed code reviews, fixed bugs and developed the frontend of the studio startup project.' },
      { period: 'January - April 2025', role: 'Junior Frontend Developer', company: 'scanAnalytics', text: 'Worked on frontend tasks, bug fixes and interface maintenance for three months. Continued collaboration on an hourly basis at the end of June.' }
    ],
    projectsLabel: 'Projects', selectedProjects: 'Selected work', projects: [
      { number: '01', title: 'Next Pizza', stack: 'Next.js / React / TypeScript / Prisma', text: 'A full-stack pizza platform with catalog, cart, checkout, authentication, favorites and admin management.', link: 'https://github.com/Maksimka2280/next-pizza' },
      { number: '02', title: 'Numbers.ae', stack: 'Frontend / UI / Responsive development', text: 'A commercial marketplace for premium plate numbers and mobile numbers in the UAE.', link: 'https://numbers.ae/' },
      { number: '03', title: 'BANQR / Fraud Prevention 365', stack: 'Frontend / Fintech / Bug fixes', text: 'Frontend development and maintenance for fintech landing pages and a fraud prevention service.', link: 'https://banqr.io/' }
    ],
    educationLabel: 'Education', educationTitle: 'Education and development', education: 'Lviv Polytechnic, Faculty of Computer Engineering · 2nd year · since 2025; HTML, CSS and JavaScript courses at Young Coder School; self-learning React, Next.js, Vue and related technologies.',
    contactEyebrow: 'Let\'s work together', contactTitle: 'Have an interesting idea?', copyright: 'All rights reserved.', phone: '+380 98 986 90 54', languages: 'Ukrainian · Russian · English (A2)',
  }
}
