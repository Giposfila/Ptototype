export const COMPANY = {
  name: 'АКВАТЕРМ',
  fullName: 'ООО «АКВАТЕРМ»',
  since: 1996,
  city: 'Екатеринбург',
  address: 'г. Екатеринбург, ул. Промышленная, 15',
  phone: '+7 (343) 000-00-00',
  phoneRaw: '+73430000000',
  email: 'info@aquatherm-ural.ru',
  workHours: 'Пн–Пт: 9:00–18:00',
  website: 'https://aquatherm-ural.ru',
  inn: '6670000000',
  kpp: '667001001',
  ogrn: '1026600000000',
  legalAddress: 'г. Екатеринбург, ул. Промышленная, 15, оф. 101',
  vk: 'https://vk.com/aquatherm_ural',
  telegram: 'https://t.me/aquatherm_ural',
  telegramChannel: '@aquatherm_ural',
  yandexDiskCatalogs: 'https://disk.yandex.ru/d/aquatherm-catalogs',
  yandexMapUrl: 'https://yandex.ru/maps/-/CDxxx',
} as const

export const STATS = [
  { label: 'лет на рынке', value: 28, suffix: '' },
  { label: 'реализованных проектов', value: 500, suffix: '+' },
  { label: 'партнёров-производителей', value: 8, suffix: '' },
  { label: 'единиц оборудования в год', value: 5000, suffix: '+' },
] as const

export const BRANDS = [
  'ADL',
  'Теплосила',
  'CNP',
  'ОВЕН',
  'МНПП Сатурн',
  'НПО АСТА',
  'IMP Pumps',
  'Гранвэл',
] as const

export const OBJECT_TYPES = [
  'Промышленное предприятие',
  'ЖКХ / Управляющая компания',
  'Проектный институт',
  'Монтажная организация',
  'Торговый / бизнес-центр',
  'Жилой комплекс',
  'Другое',
] as const

export const SERVICE_STAGES = [
  { icon: '📋', title: 'Заявка', description: 'Принимаем заявку и уточняем задачу' },
  { icon: '🚗', title: 'Выезд', description: 'Выезжаем на объект для оценки ситуации' },
  { icon: '🔍', title: 'Диагностика', description: 'Проводим диагностику оборудования' },
  { icon: '🔧', title: 'Работы', description: 'Выполняем сервисные работы' },
  { icon: '✅', title: 'Сдача', description: 'Сдаём объект и оформляем документы' },
] as const

export const COURSES = [
  {
    id: 'pumps',
    title: 'Насосное оборудование',
    description: 'Подбор, монтаж и обслуживание насосных станций и агрегатов',
    formats: ['Очно', 'Онлайн'],
    duration: '2 дня',
  },
  {
    id: 'itp',
    title: 'Индивидуальные тепловые пункты (ИТП)',
    description: 'Проектирование, монтаж и эксплуатация ИТП',
    formats: ['Очно'],
    duration: '3 дня',
  },
  {
    id: 'steam',
    title: 'Пароконденсатные системы',
    description: 'Оборудование и схемы пароконденсатных систем',
    formats: ['Очно', 'Онлайн'],
    duration: '1 день',
  },
] as const

export const NAV_ITEMS = [
  { label: 'Главная', href: '/' },
  {
    label: 'Оборудование',
    href: '/equipment',
    dropdown: [
      { label: 'Насосы', href: '/equipment/pumps' },
      { label: 'Запорная арматура', href: '/equipment/valves' },
      { label: 'Теплообменники', href: '/equipment/heat-exchangers' },
      { label: 'Регулирующие клапаны', href: '/equipment/control-valves' },
      { label: 'Контроллеры автоматики', href: '/equipment/controllers' },
      { label: 'КИПиА', href: '/equipment/instrumentation' },
    ],
  },
  { label: 'Проекты', href: '/projects' },
  { label: 'Сервис', href: '/service' },
  { label: 'О компании', href: '/about' },
  { label: 'Блог', href: '/blog' },
  { label: 'Контакты', href: '/contacts' },
] as const
