/* Демо-каталог Melodika.
   Названия альбомов и моделей инструментов — реальные, цены и остатки условные:
   на продакшене этот файл заменяется выдачей CMS/бэкенда. */

window.MELODIKA_PRODUCTS = [
  // ---------- Винил ----------
  {
    id: 'v-001', kind: 'vinyl', artist: 'Miles Davis', title: 'Kind of Blue',
    year: 1959, genre: 'jazz', condition: 'new', label: 'Columbia / Legacy',
    price: 6900, stock: 4, hot: true, hue: 214,
    desc: 'Переиздание 180 г на чёрном виниле, ремастеринг с оригинальных аналоговых лент. Гейтфолд-конверт.'
  },
  {
    id: 'v-002', kind: 'vinyl', artist: 'Pink Floyd', title: 'The Dark Side of the Moon',
    year: 1973, genre: 'rock', condition: 'new', label: 'Pink Floyd Records',
    price: 7400, stock: 6, hot: true, hue: 276,
    desc: 'Юбилейное издание, 180 г, ремастер 2016 года. В комплекте два постера и два стикера.'
  },
  {
    id: 'v-003', kind: 'vinyl', artist: 'Nina Simone', title: 'I Put a Spell on You',
    year: 1965, genre: 'soul', condition: 'used', label: 'Philips',
    price: 5200, stock: 1, hue: 32,
    desc: 'Оригинальный европейский пресс. Состояние пластинки VG+, конверт VG: лёгкие потёртости по углам.'
  },
  {
    id: 'v-004', kind: 'vinyl', artist: 'Daft Punk', title: 'Discovery',
    year: 2001, genre: 'electronic', condition: 'new', label: 'Daft Life / ADA',
    price: 8900, stock: 3, hot: true, hue: 12,
    desc: 'Двойной винил, 180 г, гейтфолд. Переиздание с оригинальной вёрсткой конверта.'
  },
  {
    id: 'v-005', kind: 'vinyl', artist: 'Kendrick Lamar', title: 'To Pimp a Butterfly',
    year: 2015, genre: 'hiphop', condition: 'new', label: 'Aftermath / Interscope',
    price: 7800, stock: 5, hue: 44,
    desc: 'Двойной винил в гейтфолде, цифровой ремастер. Вкладыш с текстами.'
  },
  {
    id: 'v-006', kind: 'vinyl', artist: 'Виктор Цой / Кино', title: 'Группа крови',
    year: 1988, genre: 'rock', condition: 'new', label: 'Maschina Records',
    price: 4600, stock: 8, hot: true, hue: 356,
    desc: 'Переиздание с оригинальных мастер-лент, чёрный винил 180 г, печатный внутренний конверт.'
  },
  {
    id: 'v-007', kind: 'vinyl', artist: 'John Coltrane', title: 'A Love Supreme',
    year: 1965, genre: 'jazz', condition: 'new', label: 'Impulse! / Acoustic Sounds',
    price: 7100, stock: 2, hue: 190,
    desc: 'Серия Acoustic Sounds: мастеринг Райана Смита, 180 г, конверт из плотного картона.'
  },
  {
    id: 'v-008', kind: 'vinyl', artist: 'Portishead', title: 'Dummy',
    year: 1994, genre: 'electronic', condition: 'used', label: 'Go! Beat',
    price: 6300, stock: 0, hue: 168,
    desc: 'Пресс 1994 года. Пластинка NM, конверт VG+ с небольшим износом по верхнему шву.'
  },
  {
    id: 'v-009', kind: 'vinyl', artist: 'Fleetwood Mac', title: 'Rumours',
    year: 1977, genre: 'rock', condition: 'new', label: 'Warner Records',
    price: 5900, stock: 7, hue: 300,
    desc: 'Ремастер 2011 года, 180 г. Классическая обложка Herbert Worthington.'
  },
  {
    id: 'v-010', kind: 'vinyl', artist: 'Marvin Gaye', title: "What's Going On",
    year: 1971, genre: 'soul', condition: 'new', label: 'Motown / Tamla',
    price: 5400, stock: 4, hue: 96,
    desc: 'Переиздание к 50-летию альбома, 180 г, репродукция оригинального конверта Tamla.'
  },
  {
    id: 'v-011', kind: 'vinyl', artist: 'Radiohead', title: 'OK Computer',
    year: 1997, genre: 'rock', condition: 'new', label: 'XL Recordings',
    price: 8200, stock: 3, hue: 200,
    desc: 'Двойной винил 45 оборотов, ремастер, гейтфолд с оригинальной графикой Stanley Donwood.'
  },
  {
    id: 'v-012', kind: 'vinyl', artist: 'Аквариум', title: 'Радио Африка',
    year: 1983, genre: 'rock', condition: 'used', label: 'Мелодия',
    price: 3900, stock: 1, hue: 140,
    desc: 'Пресс «Мелодии» конца 80-х. Пластинка VG+, конверт с фирменным клапаном, следы хранения.'
  },

  // ---------- Инструменты ----------
  {
    id: 'i-001', kind: 'instrument', brand: 'Fender', title: 'Player Stratocaster MN',
    type: 'guitars', condition: 'new', price: 94900, stock: 2, hot: true, hue: 22,
    desc: 'Корпус — ольха, гриф — клён, 22 лада medium jumbo, три сингла Player Series Alnico 5.',
    specs: [['Корпус', 'Ольха'], ['Гриф', 'Клён, профиль Modern C'], ['Накладка', 'Клён, радиус 9,5"'],
            ['Звукосниматели', '3 × Player Series Alnico 5'], ['Мензура', '648 мм'], ['Страна', 'Мексика']]
  },
  {
    id: 'i-002', kind: 'instrument', brand: 'Yamaha', title: 'P-125a',
    type: 'keys', condition: 'new', price: 78500, stock: 4, hot: true, hue: 250,
    desc: 'Цифровое пианино, 88 взвешенных клавиш GHS, тембры на основе рояля Yamaha CFIIIS.',
    specs: [['Клавиатура', '88 клавиш, GHS'], ['Полифония', '192 голоса'], ['Тембры', '24'],
            ['Динамики', '2 × 7 Вт'], ['Интерфейсы', 'USB to Host, sustain, aux out'], ['Вес', '11,8 кг']]
  },
  {
    id: 'i-003', kind: 'instrument', brand: 'Pioneer DJ', title: 'DDJ-FLX4',
    type: 'dj', condition: 'new', price: 41900, stock: 6, hue: 205,
    desc: 'Двухканальный контроллер для rekordbox и Serato DJ Lite, звуковая карта на борту.',
    specs: [['Каналы', '2'], ['Совместимость', 'rekordbox, Serato DJ Lite'], ['Питание', 'USB-C'],
            ['Выходы', 'RCA master, 3,5 мм наушники'], ['Вес', '2,1 кг']]
  },
  {
    id: 'i-004', kind: 'instrument', brand: 'Gibson', title: 'Les Paul Standard 50s',
    type: 'guitars', condition: 'new', price: 289000, stock: 1, hue: 34,
    desc: 'Корпус из красного дерева с клёновым топом, хамбакеры Burstbucker 1 и 2, гриф профиля 50s.',
    specs: [['Корпус', 'Махагони + клён'], ['Гриф', 'Махагони, профиль Vintage 50s'],
            ['Накладка', 'Палисандр'], ['Звукосниматели', 'Burstbucker 1 / Burstbucker 2'],
            ['Бридж', 'ABR-1 Tune-o-matic'], ['Кейс', 'В комплекте']]
  },
  {
    id: 'i-005', kind: 'instrument', brand: 'Roland', title: 'TD-07KV',
    type: 'drums', condition: 'new', price: 132000, stock: 2, hue: 0,
    desc: 'Электронная ударная установка с сетчатым пластиком на рабочем и томах, 25 наборов.',
    specs: [['Пэды', 'Mesh snare + 3 tom'], ['Тарелки', 'Crash, ride, hi-hat'],
            ['Наборы', '25 preset'], ['Bluetooth', 'Audio + MIDI'], ['Выходы', 'Стерео, наушники']]
  },
  {
    id: 'i-006', kind: 'instrument', brand: 'Audio-Technica', title: 'AT-LP120XUSB',
    type: 'accessories', condition: 'new', price: 46900, stock: 5, hot: true, hue: 268,
    desc: 'Проигрыватель с прямым приводом, встроенным фонокорректором и USB-выходом для оцифровки.',
    specs: [['Привод', 'Прямой'], ['Скорости', '33 ⅓, 45, 78'], ['Головка', 'AT-VM95E'],
            ['Фонокорректор', 'Встроенный, отключаемый'], ['Выход', 'RCA, USB']]
  },
  {
    id: 'i-007', kind: 'instrument', brand: 'Yamaha', title: 'YAS-280',
    type: 'winds', condition: 'new', price: 168000, stock: 1, hue: 46,
    desc: 'Альт-саксофон для обучения и оркестровой практики, лаковое покрытие, кейс в комплекте.',
    specs: [['Строй', 'Es (альт)'], ['Покрытие', 'Золотой лак'], ['Мундштук', 'Yamaha 4C'],
            ['Диапазон', 'до верхнего Fis'], ['Кейс', 'Лёгкий, с ремнями']]
  },
  {
    id: 'i-008', kind: 'instrument', brand: 'Korg', title: 'minilogue xd',
    type: 'keys', condition: 'used', price: 62000, stock: 1, hue: 172,
    desc: 'Аналоговый полифонический синтезатор, 4 голоса, цифровой мультиэнджин, эффекты.',
    specs: [['Голоса', '4'], ['Клавиатура', '37 клавиш'], ['Осцилляторы', '2 аналоговых + мультиэнджин'],
            ['Эффекты', 'Reverb, delay, modulation'], ['Состояние', 'Б/у, следы эксплуатации на корпусе']]
  },
  {
    id: 'i-009', kind: 'instrument', brand: 'Ortofon', title: '2M Red',
    type: 'accessories', condition: 'new', price: 12400, stock: 12, hue: 356,
    desc: 'Головка звукоснимателя MM-типа с эллиптической иглой, стандартное крепление 1/2".',
    specs: [['Тип', 'MM'], ['Игла', 'Эллиптическая'], ['Выходное напряжение', '5,5 мВ'],
            ['Прижимная сила', '1,8 г'], ['Крепление', '1/2"']]
  },
  {
    id: 'i-010', kind: 'instrument', brand: 'Ludwig', title: 'Breakbeats by Questlove',
    type: 'drums', condition: 'new', price: 89000, stock: 2, hue: 210,
    desc: 'Компактная акустическая установка: бас 16", том 10", напольный 13", рабочий 14".',
    specs: [['Бас-барабан', '16" × 14"'], ['Том', '10" × 7"'], ['Напольный том', '13" × 13"'],
            ['Рабочий', '14" × 5"'], ['Материал', 'Тополь / клён'], ['Фурнитура', 'Чёрный хром']]
  },
  {
    id: 'i-011', kind: 'instrument', brand: 'Ibanez', title: 'SR300E',
    type: 'guitars', condition: 'new', price: 58900, stock: 3, hue: 288,
    desc: 'Бас-гитара с корпусом из ниато, активной электроникой и узким грифом SR4.',
    specs: [['Корпус', 'Ниато'], ['Гриф', 'Клён, профиль SR4'], ['Накладка', 'Ятоба'],
            ['Электроника', 'Активная, 3-полосный эквалайзер'], ['Мензура', '864 мм']]
  },
  {
    id: 'i-012', kind: 'instrument', brand: 'Selmer', title: 'Prologue Bb',
    type: 'winds', condition: 'new', price: 97000, stock: 2, hue: 62,
    desc: 'Кларнет строя Bb из АБС-пластика, никелированная механика, подходит для учёбы и репетиций.',
    specs: [['Строй', 'Bb'], ['Корпус', 'АБС-пластик'], ['Механика', 'Никелированная'],
            ['Система', 'Бёма, 17 клапанов'], ['Кейс', 'В комплекте']]
  }
];

window.MELODIKA_GENRES = {
  jazz: 'Джаз', rock: 'Рок', soul: 'Соул и фанк',
  electronic: 'Электроника', hiphop: 'Хип-хоп'
};

window.MELODIKA_TYPES = {
  guitars: 'Гитары и басы', keys: 'Клавишные', winds: 'Духовые',
  drums: 'Ударные', dj: 'DJ-оборудование', accessories: 'Аксессуары'
};
