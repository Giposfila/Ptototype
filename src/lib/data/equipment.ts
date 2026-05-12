import type { EquipmentCategory, EquipmentItem } from '@/types'

export const equipmentCategories: EquipmentCategory[] = [
  {
    id: '1',
    slug: 'pumps',
    name: 'Насосы',
    description: 'Центробежные, вихревые, погружные насосы для систем отопления и водоснабжения CNP, IMP Pumps, Grundfos',
    icon: '🔄',
    image: '/images/categories/pumps.webp',
    itemCount: 48,
  },
  {
    id: '2',
    slug: 'valves',
    name: 'Запорная арматура',
    description: 'Шаровые краны, задвижки, фильтры, обратные клапаны ADL, IMP Pumps',
    icon: '🔩',
    image: '/images/categories/valves.webp',
    itemCount: 62,
  },
  {
    id: '3',
    slug: 'heat-exchangers',
    name: 'Теплообменники',
    description: 'Пластинчатые и кожухотрубные теплообменники Теплосила, Гранвэл',
    icon: '♨️',
    image: '/images/categories/heat-exchangers.webp',
    itemCount: 35,
  },
  {
    id: '4',
    slug: 'control-valves',
    name: 'Регулирующие клапаны',
    description: 'Двух- и трёхходовые регулирующие клапаны с электроприводами ADL, МНПП Сатурн',
    icon: '🎛️',
    image: '/images/categories/control-valves.webp',
    itemCount: 41,
  },
  {
    id: '5',
    slug: 'controllers',
    name: 'Контроллеры автоматики',
    description: 'Погодозависимые контроллеры, ПЛК, панели управления ОВЕН, НПО АСТА',
    icon: '💻',
    image: '/images/categories/controllers.webp',
    itemCount: 29,
  },
  {
    id: '6',
    slug: 'instrumentation',
    name: 'КИПиА',
    description: 'Датчики температуры, давления, расходомеры, теплосчётчики ОВЕН',
    icon: '📊',
    image: '/images/categories/instrumentation.webp',
    itemCount: 55,
  },
]

export const equipmentItems: EquipmentItem[] = [
  {
    id: '1',
    slug: 'cnp-cdm-3-11',
    categoryId: '1',
    categorySlug: 'pumps',
    name: 'CNP CDM 3-11',
    brand: 'CNP',
    applications: ['Системы отопления', 'Водоснабжение', 'ИТП'],
    description: 'Многоступенчатый центробежный насос серии CDM предназначен для перекачки чистой воды в системах водоснабжения, отопления и кондиционирования. Корпус из нержавеющей стали обеспечивает долговечность и коррозионную стойкость.',
    shortDescription: 'Многоступенчатый центробежный насос для систем водоснабжения и отопления',
    image: '/images/equipment/cnp-cdm-3-11.webp',
    images: ['/images/equipment/cnp-cdm-3-11.webp', '/images/equipment/cnp-cdm-3-11-2.webp'],
    specs: {
      'Производительность': 'до 3 м³/ч',
      'Напор': 'до 75 м',
      'Мощность': '0,37–0,75 кВт',
      'Температура жидкости': 'до +70°C',
      'Максимальное давление': '16 бар',
      'Класс защиты': 'IP44',
      'Материал корпуса': 'Нержавеющая сталь',
      'Соединение': 'Резьбовое G1"',
    },
    models: [
      {
        id: '1',
        name: 'CDM 3-3',
        specs: { 'Производительность': '3 м³/ч', 'Напор': '25 м', 'Мощность': '0,37 кВт' },
      },
      {
        id: '2',
        name: 'CDM 3-7',
        specs: { 'Производительность': '3 м³/ч', 'Напор': '50 м', 'Мощность': '0,55 кВт' },
      },
      {
        id: '3',
        name: 'CDM 3-11',
        specs: { 'Производительность': '3 м³/ч', 'Напор': '75 м', 'Мощность': '0,75 кВт' },
      },
    ],
    seoTitle: 'CNP CDM 3-11 — центробежный насос купить в Екатеринбурге | АКВАТЕРМ',
    seoDescription: 'Многоступенчатый насос CNP CDM 3-11. Подбор, поставка, монтаж в Екатеринбурге. Запросить КП — бесплатно.',
  },
  {
    id: '2',
    slug: 'imp-pumps-ecm-32-60',
    categoryId: '1',
    categorySlug: 'pumps',
    name: 'IMP Pumps ECM 32/60',
    brand: 'IMP Pumps',
    applications: ['Системы отопления', 'ИТП', 'Промышленность'],
    description: 'Одноступенчатый центробежный насос с мокрым ротором для систем отопления. Энергоэффективный двигатель класса IE3. Встроенный частотный преобразователь.',
    shortDescription: 'Энергоэффективный циркуляционный насос с частотным преобразователем',
    image: '/images/equipment/imp-ecm-32-60.webp',
    images: ['/images/equipment/imp-ecm-32-60.webp'],
    specs: {
      'Производительность': 'до 12 м³/ч',
      'Напор': 'до 6 м',
      'Мощность': '0,08–0,55 кВт',
      'Температура жидкости': '-10 до +110°C',
      'Соединение': 'Фланцевое DN32',
      'Класс защиты': 'IP44',
    },
    models: [
      {
        id: '1',
        name: 'ECM 32/60-180',
        specs: { 'Производительность': '12 м³/ч', 'Напор': '6 м', 'Мощность': '0,55 кВт' },
      },
    ],
  },
  {
    id: '3',
    slug: 'adl-ball-valve-dn25',
    categoryId: '2',
    categorySlug: 'valves',
    name: 'ADL Кран шаровый DN25',
    brand: 'ADL',
    applications: ['Системы отопления', 'Водоснабжение', 'ИТП', 'Промышленность'],
    description: 'Полнопроходный шаровый кран из латуни с хромированным покрытием. Рукоятка-«бабочка» для удобного управления. Соответствует ГОСТ 21345.',
    shortDescription: 'Полнопроходный латунный шаровый кран',
    image: '/images/equipment/adl-ball-dn25.webp',
    images: ['/images/equipment/adl-ball-dn25.webp'],
    specs: {
      'Диаметр': 'DN25',
      'Рабочее давление': 'до 40 бар',
      'Рабочая температура': 'до +150°C',
      'Материал корпуса': 'Латунь',
      'Соединение': 'Резьбовое',
      'Стандарт': 'ГОСТ 21345',
    },
    models: [
      { id: '1', name: 'DN15', specs: { 'Диаметр': 'DN15', 'Kv': '6,3' } },
      { id: '2', name: 'DN20', specs: { 'Диаметр': 'DN20', 'Kv': '10,0' } },
      { id: '3', name: 'DN25', specs: { 'Диаметр': 'DN25', 'Kv': '16,0' } },
      { id: '4', name: 'DN32', specs: { 'Диаметр': 'DN32', 'Kv': '25,0' } },
      { id: '5', name: 'DN40', specs: { 'Диаметр': 'DN40', 'Kv': '40,0' } },
    ],
  },
]

export function getEquipmentByCategory(categorySlug: string): EquipmentItem[] {
  return equipmentItems.filter((item) => item.categorySlug === categorySlug)
}

export function getEquipmentItem(categorySlug: string, itemSlug: string): EquipmentItem | undefined {
  return equipmentItems.find((item) => item.categorySlug === categorySlug && item.slug === itemSlug)
}

export function getCategoryBySlug(slug: string): EquipmentCategory | undefined {
  return equipmentCategories.find((cat) => cat.slug === slug)
}
