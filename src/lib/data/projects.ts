import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    slug: 'itp-olimpiyskiy-ekaterinburg',
    title: 'Индивидуальный тепловой пункт жилого комплекса «Олимпийский»',
    client: 'ЖК «Олимпийский»',
    location: 'Екатеринбург',
    year: 2023,
    city: 'Екатеринбург',
    coverImage: '/images/projects/itp-olimpiyskiy.webp',
    images: [
      '/images/projects/itp-olimpiyskiy.webp',
      '/images/projects/itp-olimpiyskiy-2.webp',
      '/images/projects/itp-olimpiyskiy-3.webp',
    ],
    description: 'Проектирование и монтаж ИТП для жилого комплекса на 320 квартир. Реализована погодозависимая автоматика на базе контроллеров ОВЕН.',
    paragraphs: [
      'В 2023 году АКВАТЕРМ выполнила комплексный проект по оснащению индивидуального теплового пункта жилого комплекса «Олимпийский» в Екатеринбурге.',
      'Проект включал подбор и поставку насосного оборудования CNP, пластинчатых теплообменников Теплосила, шаровой арматуры ADL и полного комплекта автоматики на базе контроллеров ОВЕН.',
      'Реализована погодозависимая схема регулирования температуры теплоносителя, что позволило снизить потребление тепловой энергии на 18% по сравнению с предыдущим оборудованием.',
      'Система полностью запущена в эксплуатацию в сентябре 2023 года. Гарантийный период — 2 года.',
    ],
    equipment: [
      { name: 'CNP CDM 3-11', slug: 'cnp-cdm-3-11', categorySlug: 'pumps' },
      { name: 'IMP Pumps ECM 32/60', slug: 'imp-pumps-ecm-32-60', categorySlug: 'pumps' },
      { name: 'ADL Кран шаровый DN25', slug: 'adl-ball-valve-dn25', categorySlug: 'valves' },
    ],
    isFeatured: true,
  },
  {
    id: '2',
    slug: 'nasos-stantsiya-goryachevo-vodosnabzheniya',
    title: 'Насосная станция горячего водоснабжения завода «УралМаш»',
    client: 'ПАО «УралМаш»',
    location: 'Екатеринбург',
    year: 2022,
    city: 'Екатеринбург',
    coverImage: '/images/projects/pump-station-uralmash.webp',
    images: ['/images/projects/pump-station-uralmash.webp'],
    description: 'Реконструкция насосной станции ГВС на крупном машиностроительном предприятии. Установлено 4 насосных агрегата CNP с частотными преобразователями.',
    paragraphs: [
      'Проект реализован для ПАО «УралМаш» в 2022 году. Задача — реконструкция устаревшей насосной станции горячего водоснабжения.',
      'В рамках проекта поставлено 4 насосных агрегата CNP в частотно-регулируемом исполнении, полный комплект арматуры ADL, система автоматизации ОВЕН.',
      'Экономия электроэнергии после внедрения частотных преобразователей составила 35%.',
    ],
    equipment: [
      { name: 'CNP CDM 3-11', slug: 'cnp-cdm-3-11', categorySlug: 'pumps' },
    ],
    isFeatured: true,
  },
  {
    id: '3',
    slug: 'teplovoy-punkt-torgoviy-tsentr',
    title: 'Тепловой пункт торгового центра «Мегаполис»',
    client: 'ТЦ «Мегаполис»',
    location: 'Екатеринбург',
    year: 2023,
    city: 'Екатеринбург',
    coverImage: '/images/projects/tp-megapolis.webp',
    images: ['/images/projects/tp-megapolis.webp'],
    description: 'Проектирование и монтаж теплового пункта торгового центра площадью 45 000 м². Реализована трёхконтурная схема теплоснабжения.',
    paragraphs: [
      'АКВАТЕРМ реализовала проект теплоснабжения для торгового центра «Мегаполис» общей площадью 45 000 м².',
      'Применена трёхконтурная схема: отопление, вентиляция, горячее водоснабжение с независимым регулированием каждого контура.',
      'Установлены пластинчатые теплообменники Теплосила, насосные агрегаты IMP Pumps, регулирующие клапаны ADL с электроприводами.',
    ],
    equipment: [
      { name: 'IMP Pumps ECM 32/60', slug: 'imp-pumps-ecm-32-60', categorySlug: 'pumps' },
      { name: 'ADL Кран шаровый DN25', slug: 'adl-ball-valve-dn25', categorySlug: 'valves' },
    ],
    isFeatured: true,
  },
  {
    id: '4',
    slug: 'kotelная-zhkh-pervouralsk',
    title: 'Модернизация котельной ЖКХ г. Первоуральск',
    client: 'МУП «Теплосеть»',
    location: 'Первоуральск',
    year: 2022,
    city: 'Первоуральск',
    coverImage: '/images/projects/kotel-pervouralsk.webp',
    images: ['/images/projects/kotel-pervouralsk.webp'],
    description: 'Модернизация котельной мощностью 12 МВт. Замена насосов, установка погодозависимой автоматики.',
    paragraphs: [
      'Проект модернизации котельной в г. Первоуральск для МУП «Теплосеть» реализован в 2022 году.',
      'Выполнена замена устаревших насосных агрегатов на современные энергоэффективные насосы CNP с частотными преобразователями.',
    ],
    equipment: [
      { name: 'CNP CDM 3-11', slug: 'cnp-cdm-3-11', categorySlug: 'pumps' },
    ],
    isFeatured: false,
  },
  {
    id: '5',
    slug: 'biznes-park-ekaterinburg',
    title: 'Система отопления бизнес-парка «Горизонт»',
    client: 'ООО «Горизонт Девелопмент»',
    location: 'Екатеринбург',
    year: 2021,
    city: 'Екатеринбург',
    coverImage: '/images/projects/biznes-park.webp',
    images: ['/images/projects/biznes-park.webp'],
    description: 'Комплексное оснащение систем отопления офисного бизнес-парка на 12 корпусов.',
    paragraphs: [
      'Проект оснащения систем отопления бизнес-парка «Горизонт» — один из крупнейших в портфолио АКВАТЕРМ.',
      'Поставлено более 200 единиц оборудования: насосы, арматура, теплообменники, средства автоматизации.',
    ],
    equipment: [],
    isFeatured: false,
  },
]

export const projectAddresses = [
  { name: 'Жилой дом ул. Ленина, 15', city: 'Екатеринбург', year: 2024 },
  { name: 'Котельная МУП Теплосеть', city: 'Нижний Тагил', year: 2024 },
  { name: 'Завод «УГМК»', city: 'Верхняя Пышма', year: 2023 },
  { name: 'ЖК «Солнечный»', city: 'Екатеринбург', year: 2023 },
  { name: 'Больница №1', city: 'Екатеринбург', year: 2023 },
  { name: 'Тепловой пункт ЖКХ', city: 'Каменск-Уральский', year: 2022 },
  { name: 'Промышленный парк «Уралмаш»', city: 'Екатеринбург', year: 2022 },
  { name: 'Школа №47', city: 'Екатеринбург', year: 2021 },
  { name: 'Молочный завод «Урал»', city: 'Екатеринбург', year: 2021 },
  { name: 'ЖК «Академический»', city: 'Екатеринбург', year: 2020 },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.isFeatured)
}
