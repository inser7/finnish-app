/**
 * Карманные правила. Новая тема — новый объект в `topics`.
 * Подробности и шаблон — в README.md.
 *
 * У каждого примера поле colloquial: целая разговорная фраза.
 * Колонка с speak: true получает кнопку озвучки.
 */

export type Example = {
  fi: string
  colloquial: string
  ru: string
}

export type TableColumn = {
  header: string
  /** Speak this column with fi-FI. */
  speak?: boolean
}

export type RuleTable = {
  title: string
  columns: TableColumn[]
  rows: string[][]
}

export type Mistake = {
  wrong: string
  right: string
  note: string
}

export type VowelGroup = {
  letters: string
  name: string
  detail: string
}

export type SeeAlso = {
  id: string
  label: string
}

export type Topic = {
  id: string
  number: number
  title: string
  fiTitle: string
  summary: string
  lead: string
  notes: string[]
  vowelGroups?: VowelGroup[]
  tables: RuleTable[]
  examples: Example[]
  mistakes?: Mistake[]
  seeAlso?: SeeAlso[]
}

const fi = (header: string): TableColumn => ({ header, speak: true })
const text = (header: string): TableColumn => ({ header })

export const topics: Topic[] = [
  {
    id: "greetings",
    number: 1,
    title: "Приветствия",
    fiTitle: "Tervehdykset",
    summary: "Moi, päivää, kiitos, näkemiin",
    lead: "Короткие формулы на каждый день. Huomenta, Päivää и Iltaa — это уже разговорные формы от Hyvää huomenta, Hyvää päivää и Hyvää iltaa.",
    notes: [
      "Moi — дружеское «привет». Hei — нейтральное. Moikka говорят и при встрече, и при прощании.",
      "В просьбе «пожалуйста» ставят kiitos в конце: Yksi kahvi, kiitos. Ole hyvä — когда даёте вещь или отвечаете на спасибо. На kiitos также отвечают Ei kestä.",
      "Sori — обычное разговорное «извини». Öitä — разговорное «спокойной ночи».",
      "Ударение в финском всегда на первый слог: MI-nä, PU-hun, KAH-vi.",
    ],
    tables: [
      {
        title: "Фразы",
        columns: [fi("Фраза"), fi("Разг."), text("Значение")],
        rows: [
          ["Hei", "Hei", "привет, нейтрально"],
          ["Moi", "Moi", "привет, по-дружески"],
          ["Hyvää huomenta", "Huomenta", "доброе утро"],
          ["Hyvää päivää", "Päivää", "добрый день"],
          ["Hyvää iltaa", "Iltaa", "добрый вечер"],
          ["Hyvää yötä", "Öitä", "спокойной ночи"],
          ["Kiitos", "Kiitos", "спасибо"],
          ["Ole hyvä", "Ole hyvä", "пожалуйста — в ответ или когда даёте"],
          ["Anteeksi", "Sori", "извините"],
          ["Näkemiin", "Moikka / Hei hei", "до свидания"],
          ["Mitä kuuluu?", "Mitä kuuluu?", "как дела?"],
          ["Hyvää, kiitos.", "Hyvää, kiitos.", "хорошо, спасибо"],
        ],
      },
    ],
    examples: [
      { fi: "Hei! Mitä kuuluu?", colloquial: "Moi! Mitä kuuluu?", ru: "Привет! Как дела?" },
      { fi: "Hyvää, kiitos.", colloquial: "Hyvää, kiitos.", ru: "Хорошо, спасибо." },
      { fi: "Hyvää huomenta!", colloquial: "Huomenta!", ru: "Доброе утро!" },
      { fi: "Hyvää päivää!", colloquial: "Päivää!", ru: "Добрый день!" },
      { fi: "Hyvää yötä!", colloquial: "Öitä!", ru: "Спокойной ночи!" },
      { fi: "Kiitos. — Ole hyvä.", colloquial: "Kiitos. — Ole hyvä.", ru: "Спасибо. — Пожалуйста." },
      { fi: "Näkemiin!", colloquial: "Moikka!", ru: "До свидания! / Пока!" },
      { fi: "Anteeksi.", colloquial: "Sori.", ru: "Извините." },
    ],
    mistakes: [
      {
        wrong: "Hyvä huomenta",
        right: "Hyvää huomenta",
        note: "В приветствии нужна форма hyvää. Так же Hyvää päivää и Hyvää iltaa.",
      },
      {
        wrong: "Ole hyvä, yksi kahvi",
        right: "Yksi kahvi, kiitos",
        note: "В просьбе «пожалуйста» — это kiitos в конце. Ole hyvä говорят, когда дают вещь или отвечают на спасибо.",
      },
    ],
  },
  {
    id: "pronouns",
    number: 2,
    title: "Личные местоимения",
    fiTitle: "minä, sinä, hän",
    summary: "minä, sinä, hän и разговорные mä, sä, se",
    lead: "Шесть местоимений. hän — и «он», и «она»: отдельного слова для «она» нет. В разговоре о человеке чаще говорят se.",
    notes: [
      "В учебном языке hän — человек, se — вещь («это, оно»). he — «они» о людях, ne — «они» о вещах.",
      "В разговоре se — и «он/она», и «это». ne — «они» и о людях, и о вещах. hän и he в речи редки.",
      "te — «вы» для нескольких людей и вежливое «Вы». В вежливом письме иногда пишут Te с большой буквы.",
    ],
    tables: [
      {
        title: "Местоимения",
        columns: [fi("Учебный"), fi("Разг."), text("Значение")],
        rows: [
          ["minä", "mä", "я"],
          ["sinä", "sä", "ты"],
          ["hän", "se", "он / она"],
          ["me", "me", "мы"],
          ["te", "te", "вы"],
          ["he", "ne", "они"],
        ],
      },
    ],
    examples: [
      { fi: "Minä olen Sergei.", colloquial: "Mä oon Sergei.", ru: "Я Сергей." },
      { fi: "Hän on suomalainen.", colloquial: "Se on suomalainen.", ru: "Он/она финн. Слово одно и то же для мужчины и женщины." },
      { fi: "He ovat kotona.", colloquial: "Ne on kotona.", ru: "Они дома." },
    ],
    mistakes: [
      {
        wrong: "mina, sina",
        right: "minä, sinä",
        note: "В конце буква ä. Это не a: minä и mina читаются по-разному.",
      },
      {
        wrong: "hän о вещи",
        right: "se о вещи",
        note: "В учебном языке о вещи говорят se: Se on auto. hän — только о человеке. В разговоре se говорят и о человеке.",
      },
    ],
    seeAlso: [
      { id: "olla", label: "Глагол olla" },
      { id: "registers", label: "Yleiskieli и puhekieli" },
    ],
  },
  {
    id: "olla",
    number: 3,
    title: "Глагол olla",
    fiTitle: "olla — быть",
    summary: "olen, olet, on и разговорное mä oon",
    lead: "olla значит «быть». В настоящем времени у каждого лица своя форма. В разговоре «мы» почти всегда me ollaan — это форма пассива.",
    notes: [
      "kotona — готовое слово «дома». Его не собирают из koti + окончание.",
      "suomalainen не меняется по роду: и «финн», и «финка».",
    ],
    tables: [
      {
        title: "Настоящее время",
        columns: [fi("Лицо"), fi("Учебный"), fi("Разг.")],
        rows: [
          ["minä", "olen", "mä oon"],
          ["sinä", "olet", "sä oot"],
          ["hän", "on", "se on"],
          ["me", "olemme", "me ollaan"],
          ["te", "olette", "te ootte"],
          ["he", "ovat", "ne on"],
        ],
      },
    ],
    examples: [
      { fi: "Minä olen Sergei.", colloquial: "Mä oon Sergei.", ru: "Я Сергей." },
      { fi: "Hän on suomalainen.", colloquial: "Se on suomalainen.", ru: "Он/она финн." },
      { fi: "Me olemme kotona.", colloquial: "Me ollaan kotona.", ru: "Мы дома." },
      { fi: "Te olette kotona.", colloquial: "Te ootte kotona.", ru: "Вы дома." },
    ],
    mistakes: [
      {
        wrong: "minä on",
        right: "minä olen",
        note: "С minä глагол — olen. on — это форма hän.",
      },
      {
        wrong: "me olen",
        right: "me olemme",
        note: "«Мы» в учебном языке — olemme. В разговоре — me ollaan. Форма me olen не используется.",
      },
    ],
    seeAlso: [
      { id: "pronouns", label: "Местоимения" },
      { id: "negation", label: "Отрицание" },
    ],
  },
  {
    id: "numbers",
    number: 4,
    title: "Числа",
    fiTitle: "numerot",
    summary: "nolla … kymmenen, десятки и разговорные yks, kaks",
    lead: "Сначала 0–10. В разговоре у 1, 2, 5 и 6 отпадает конечное -i: yks, kaks, viis, kuus. 7, 8 и 9 звучат короче: seittemän, kaheksan, yheksän.",
    notes: [
      "После yksi слово стоит в обычной форме: yksi auto, yksi kahvi. Начиная с kaksi нужна форма партитива, единственное число: kaksi autoa, kaksi kahvia.",
      "11–19 собираются как «число + toista»: yksitoista, kaksitoista. Десятки — «число + kymmentä»: kaksikymmentä.",
      "В речи -kymmentä сжимается до -kyt: kakskyt = 20, kolkyt = 30. Это очень разговорно, но так говорят постоянно.",
    ],
    tables: [
      {
        title: "0–10",
        columns: [text("Число"), fi("Учебный"), fi("Разг.")],
        rows: [
          ["0", "nolla", "nolla"],
          ["1", "yksi", "yks"],
          ["2", "kaksi", "kaks"],
          ["3", "kolme", "kolme"],
          ["4", "neljä", "neljä"],
          ["5", "viisi", "viis"],
          ["6", "kuusi", "kuus"],
          ["7", "seitsemän", "seittemän"],
          ["8", "kahdeksan", "kaheksan"],
          ["9", "yhdeksän", "yheksän"],
          ["10", "kymmenen", "kymmenen"],
        ],
      },
      {
        title: "11–100",
        columns: [text("Число"), fi("Учебный"), fi("Разг.")],
        rows: [
          ["11", "yksitoista", "ykstoista"],
          ["12", "kaksitoista", "kakstoista"],
          ["13", "kolmetoista", "kolmetoista"],
          ["14", "neljätoista", "neljätoista"],
          ["15", "viisitoista", "viistoista"],
          ["16", "kuusitoista", "kuustoista"],
          ["17", "seitsemäntoista", "seittemäntoista"],
          ["18", "kahdeksantoista", "kaheksantoista"],
          ["19", "yhdeksäntoista", "yheksäntoista"],
          ["20", "kaksikymmentä", "kakskymmentä / kakskyt"],
          ["30", "kolmekymmentä", "kolkyt"],
          ["40", "neljäkymmentä", "nelkyt"],
          ["50", "viisikymmentä", "viiskyt"],
          ["60", "kuusikymmentä", "kuuskyt"],
          ["70", "seitsemänkymmentä", "seittemänkymmentä / seitkyt"],
          ["80", "kahdeksankymmentä", "kaheksankyt"],
          ["90", "yhdeksänkymmentä", "yheksänkyt"],
          ["100", "sata", "sata"],
        ],
      },
    ],
    examples: [
      { fi: "Yksi kahvi, kiitos.", colloquial: "Yks kahvi, kiitos.", ru: "Один кофе, пожалуйста." },
      { fi: "Kaksi kahvia, kiitos.", colloquial: "Kaks kahvii, kiitos.", ru: "Два кофе, пожалуйста." },
      { fi: "Kaksi autoa.", colloquial: "Kaks autoo.", ru: "Две машины." },
    ],
    mistakes: [
      {
        wrong: "kaksi autot",
        right: "kaksi autoa",
        note: "После 2, 3, 4… нужна форма партитива в единственном числе: autoa, не множественное autot.",
      },
      {
        wrong: "yksi autoa",
        right: "yksi auto",
        note: "После yksi — обычная форма. Партитив начинается с kaksi.",
      },
    ],
    seeAlso: [{ id: "partitive", label: "Партитив" }],
  },
  {
    id: "verbs",
    number: 5,
    title: "Глаголы puhua и asua",
    fiTitle: "puhua, asua",
    summary: "puhun, asun и разговорное me puhutaan",
    lead: "Оба глагола первого типа: из puhua убираем конечное -a и получаем основу puhu-. Окончания: -n, -t, долгая гласная у «он/она», -mme, -tte, -vat.",
    notes: [
      "Долгая гласная только в форме «он/она»: puhuu, asuu. В форме «я» одна гласная: puhun, asun.",
      "В разговоре «мы» — пассив: me puhutaan, me asutaan. «Они» совпадает с «он/она»: ne puhuu, ne asuu.",
      "После puhua язык стоит в партитиве: suomea, venäjää. Формы разобраны в теме «Партитив».",
      "Kokkolassa — «в Кокколе». Окончание -ssa/-ssä значит «в». В Kokkola задние гласные, поэтому -ssa.",
    ],
    tables: [
      {
        title: "puhua — говорить",
        columns: [fi("Лицо"), fi("Учебный"), fi("Разг.")],
        rows: [
          ["minä", "puhun", "mä puhun"],
          ["sinä", "puhut", "sä puhut"],
          ["hän", "puhuu", "se puhuu"],
          ["me", "puhumme", "me puhutaan"],
          ["te", "puhutte", "te puhutte"],
          ["he", "puhuvat", "ne puhuu"],
        ],
      },
      {
        title: "asua — жить",
        columns: [fi("Лицо"), fi("Учебный"), fi("Разг.")],
        rows: [
          ["minä", "asun", "mä asun"],
          ["sinä", "asut", "sä asut"],
          ["hän", "asuu", "se asuu"],
          ["me", "asumme", "me asutaan"],
          ["te", "asutte", "te asutte"],
          ["he", "asuvat", "ne asuu"],
        ],
      },
    ],
    examples: [
      {
        fi: "Puhun venäjää ja vähän suomea.",
        colloquial: "Mä puhun venäjää ja vähän suomee.",
        ru: "Я говорю по-русски и немного по-фински.",
      },
      { fi: "Asun Kokkolassa.", colloquial: "Mä asun Kokkolassa.", ru: "Я живу в Кокколе." },
      { fi: "Hän puhuu suomea.", colloquial: "Se puhuu suomee.", ru: "Он/она говорит по-фински." },
      { fi: "Me asumme Kokkolassa.", colloquial: "Me asutaan Kokkolassa.", ru: "Мы живём в Кокколе." },
      { fi: "He puhuvat suomea.", colloquial: "Ne puhuu suomee.", ru: "Они говорят по-фински." },
    ],
    mistakes: [
      {
        wrong: "minä puhuun",
        right: "minä puhun",
        note: "Долгая гласная — только у «он/она»: puhuu, asuu. «Я» — puhun, asun.",
      },
      {
        wrong: "me puhuvat",
        right: "me puhumme",
        note: "puhuvat — это «они». «Мы» в учебном языке — puhumme, в разговоре — me puhutaan.",
      },
    ],
    seeAlso: [
      { id: "questions", label: "Вопрос -ko/-kö" },
      { id: "partitive", label: "Партитив" },
    ],
  },
  {
    id: "questions",
    number: 6,
    title: "Вопрос с -ko/-kö",
    fiTitle: "oletko",
    summary: "Oletko? Puhutko? В речи Onks, Puhuuks",
    lead: "Вопрос к да/нет: на спрягаемый глагол сажается -ko или -kö, и глагол обычно ставится первым. Второго глагола в вопросе нет.",
    notes: [
      "Выбор суффикса — гармония гласных. В слове есть a, o или u → -ko. Есть ä, ö или y → -kö. Если только e и i → тоже -kö.",
      "В разговоре -ko/-kö сжимается в -ks: Onks, Puhuuks. С местоимением sä часто сливается в одно слово: Ootsä, Puhuksä.",
      "Короткий ответ: Kyllä или разговорное Joo — «да». Ei — «нет». Про себя естественнее личная форма: En — «я нет», En puhu — «не говорю».",
    ],
    tables: [
      {
        title: "Какой суффикс",
        columns: [text("Гласные в слове"), fi("Суффикс"), fi("Пример")],
        rows: [
          ["a, o, u", "-ko", "Oletko, Puhutko, Onko"],
          ["ä, ö, y", "-kö", "Syötkö"],
          ["только e, i", "-kö", "Etkö, Menetkö"],
        ],
      },
      {
        title: "Вопросы",
        columns: [fi("Учебный"), fi("Разг.")],
        rows: [
          ["Oletko sinä?", "Ootsä? / Ootko sä?"],
          ["Puhutko sinä?", "Puhuksä?"],
          ["Asutko sinä?", "Asuksä?"],
          ["Onko?", "Onks?"],
          ["Puhuuko?", "Puhuuks?"],
        ],
      },
      {
        title: "Короткий ответ",
        columns: [fi("Слово"), text("Значение")],
        rows: [
          ["Kyllä", "да, нейтрально"],
          ["Joo", "да, в разговоре"],
          ["Ei", "нет"],
        ],
      },
    ],
    examples: [
      {
        fi: "Oletko sinä Anna?",
        colloquial: "Ootsä Anna? / Ootko sä Anna?",
        ru: "Ты Анна?",
      },
      { fi: "Puhutko suomea?", colloquial: "Puhuksä suomee?", ru: "Ты говоришь по-фински?" },
      { fi: "Asutko Kokkolassa?", colloquial: "Asuksä Kokkolassa?", ru: "Ты живёшь в Кокколе?" },
      { fi: "Onko hän suomalainen?", colloquial: "Onks se suomalainen?", ru: "Он/она финн?" },
      { fi: "Oletko sinä Anna? — Kyllä.", colloquial: "Ootsä Anna? — Joo.", ru: "Ты Анна? — Да." },
      { fi: "Puhutko suomea? — Ei.", colloquial: "Puhuksä suomee? — Ei.", ru: "Ты говоришь по-фински? — Нет." },
      { fi: "Syötkö sinä?", colloquial: "Syöksä?", ru: "Ты ешь? Пример на -kö: в syöt есть ö." },
    ],
    mistakes: [
      {
        wrong: "Oletkö sinä Anna?",
        right: "Oletko sinä Anna?",
        note: "В olet есть o, поэтому -ko. -kö было бы после ä, ö, y или если в слове только e и i.",
      },
      {
        wrong: "Sinä oletko Anna?",
        right: "Oletko sinä Anna?",
        note: "Суффикс стоит на глаголе, и глагол обычно первый.",
      },
    ],
    seeAlso: [
      { id: "harmony", label: "Гармония гласных" },
      { id: "negation", label: "Отрицательный вопрос" },
    ],
  },
  {
    id: "negation",
    number: 7,
    title: "Отрицание",
    fiTitle: "en, et, ei",
    summary: "en ole, ei ole и разговорное mä en oo",
    lead: "Отрицание — отдельный глагол. Спрягается он: en, et, ei, emme, ette, eivät. Основной глагол остаётся в короткой форме без личного окончания: ole, puhu, asu.",
    notes: [
      "Пишется ei, не ie. Это самые частые перепутанные буквы.",
      "В вопросе -ko/-kö сажается на отрицательный глагол: Etkö, Eikö, Enkö. Дальше идёт короткая форма: Etkö sinä ole…?",
      "В разговоре «мы» и «они» берут общий ei: me ei olla, ne ei oo. «Вы» чаще сохраняет ette: te ette oo.",
      "Долгой гласной в отрицании нет: hän ei puhu, не ei puhuu. puhuu — только положительная форма «он/она».",
    ],
    tables: [
      {
        title: "Отрицание с olla",
        columns: [fi("Лицо"), fi("Глагол"), fi("С ole"), fi("Разг.")],
        rows: [
          ["minä", "en", "en ole", "mä en oo"],
          ["sinä", "et", "et ole", "sä et oo"],
          ["hän", "ei", "ei ole", "se ei oo"],
          ["me", "emme", "emme ole", "me ei olla"],
          ["te", "ette", "ette ole", "te ette oo"],
          ["he", "eivät", "eivät ole", "ne ei oo"],
        ],
      },
      {
        title: "Отрицание с puhua",
        columns: [fi("Учебный"), fi("Разг.")],
        rows: [
          ["en puhu", "mä en puhu"],
          ["et puhu", "sä et puhu"],
          ["ei puhu", "se ei puhu"],
          ["emme puhu", "me ei puhuta"],
          ["ette puhu", "te ette puhu"],
          ["eivät puhu", "ne ei puhu"],
        ],
      },
      {
        title: "Отрицательный вопрос",
        columns: [fi("Учебный"), fi("Разг.")],
        rows: [
          ["Etkö sinä ole?", "Eksä oo?"],
          ["Eikö hän ole?", "Eiks se oo?"],
          ["Enkö minä ole?", "Enks mä oo?"],
        ],
      },
    ],
    examples: [
      { fi: "En ole Anna.", colloquial: "Mä en oo Anna.", ru: "Я не Анна." },
      { fi: "Hän ei ole suomalainen.", colloquial: "Se ei oo suomalainen.", ru: "Он/она не финн (не финка)." },
      { fi: "Me emme ole kotona.", colloquial: "Me ei olla kotona.", ru: "Мы не дома." },
      {
        fi: "Etkö sinä ole venäläinen?",
        colloquial: "Eksä oo venäläinen?",
        ru: "Разве ты не русский (не русская)?",
      },
      { fi: "En puhu suomea.", colloquial: "Mä en puhu suomee.", ru: "Я не говорю по-фински." },
      { fi: "Hän ei puhu suomea.", colloquial: "Se ei puhu suomee.", ru: "Он/она не говорит по-фински." },
    ],
    mistakes: [
      {
        wrong: "ie",
        right: "ei",
        note: "Отрицание «он/она не» пишется ei. Буквы e и i легко набрать наоборот.",
      },
      {
        wrong: "en olen",
        right: "en ole",
        note: "Личное окончание только у en, et, ei. Основной глагол — короткая форма ole, без -n.",
      },
      {
        wrong: "hän ei puhuu",
        right: "hän ei puhu",
        note: "В отрицании нет долгой гласной. puhuu — только когда фраза положительная.",
      },
      {
        wrong: "et oleko",
        right: "etkö ole",
        note: "В вопросе -ko/-kö стоит на отрицательном глаголе: Etkö, Eikö, Enkö.",
      },
    ],
    seeAlso: [
      { id: "questions", label: "Вопрос -ko/-kö" },
      { id: "possession", label: "У меня нет" },
    ],
  },
  {
    id: "possession",
    number: 8,
    title: "У меня есть",
    fiTitle: "minulla on",
    summary: "minulla on, вопрос без второго on, отрицание с партитивом",
    lead: "«У кого есть» — это человек в форме на -lla/-llä плюс глагол on. Штучный предмет в обычной форме: Minulla on vaimo. Minulla on koira.",
    notes: [
      "minulla собирается от основы minu- (как minun) плюс -lla. Поэтому не minällä: в основе u, это задний суффикс. sinä → sinulla. У hän в основе ä, поэтому hänellä.",
      "me, te и he содержат только e и i, суффикс передний: meillä, teillä, heillä.",
      "Вопрос: Onko sinulla koira? Второго on нет — onko уже глагол. В речи очень обычно Onks sulla koiraa? с партитивом.",
      "Отрицание: minulla ei ole + партитив. Ei, minulla ei ole koiraa. Meillä ei ole autoa. Minulla ei ole veljeä.",
      "Время, деньги, кофе и другая «масса» стоят в партитиве даже в положительной фразе: Minulla on aikaa, rahaa, kahvia.",
      "-lle значит «кому», не «у кого»: minulle — «мне». Окончание всегда -lle, и у задних, и у передних: minulle, hänelle.",
      "В разговоре hänellä о человеке звучит как sillä. В учебном языке sillä — «у этой вещи» или союз «потому что». niillä в речи — «у них».",
    ],
    tables: [
      {
        title: "У кого: -lla / -llä",
        columns: [text("Кто"), fi("Учебный"), fi("Разг.")],
        rows: [
          ["я", "minulla", "mulla / mul"],
          ["ты", "sinulla", "sulla / sul"],
          ["он/она", "hänellä", "sillä"],
          ["мы", "meillä", "meillä / meil"],
          ["вы", "teillä", "teillä / teil"],
          ["они", "heillä", "niillä"],
        ],
      },
      {
        title: "Кому: -lle",
        columns: [text("Кому"), fi("Форма")],
        rows: [
          ["мне", "minulle"],
          ["тебе", "sinulle"],
          ["ему/ей", "hänelle"],
          ["нам", "meille"],
          ["вам", "teille"],
          ["им", "heille"],
        ],
      },
    ],
    examples: [
      { fi: "Minulla on vaimo.", colloquial: "Mulla on vaimo.", ru: "У меня есть жена." },
      { fi: "Onko sinulla koira?", colloquial: "Onks sulla koiraa?", ru: "У тебя есть собака?" },
      { fi: "Ei, minulla ei ole koiraa.", colloquial: "Ei, mul ei oo koiraa.", ru: "Нет, у меня нет собаки." },
      { fi: "Meillä ei ole autoa.", colloquial: "Meil ei oo autoo.", ru: "У нас нет машины." },
      { fi: "Minulla ei ole veljeä.", colloquial: "Mul ei oo veljee.", ru: "У меня нет брата." },
      {
        fi: "Minulla on aikaa, rahaa ja kahvia.",
        colloquial: "Mul on aikaa, rahaa ja kahvii.",
        ru: "У меня есть время, деньги и кофе.",
      },
      {
        fi: "Onko teillä aikaa? — Ei, minulla ei ole aikaa.",
        colloquial: "Onks teil aikaa? — Ei, mul ei oo aikaa.",
        ru: "У вас есть время? — Нет, у меня нет времени.",
      },
    ],
    mistakes: [
      {
        wrong: "Onko sinulla on koira?",
        right: "Onko sinulla koira?",
        note: "Onko — это уже глагол «есть». Второе on не ставится.",
      },
      {
        wrong: "Minulla ei ole koira.",
        right: "Minulla ei ole koiraa.",
        note: "В отрицании вещь стоит в партитиве: koiraa, autoa, veljeä, aikaa.",
      },
      {
        wrong: "Minulle on koira.",
        right: "Minulla on koira.",
        note: "«У меня есть» — minulla. minulle значит «мне». Это разные окончания: -lla и -lle.",
      },
    ],
    seeAlso: [
      { id: "partitive", label: "Партитив" },
      { id: "harmony", label: "Почему minulla, а hänellä" },
    ],
  },
  {
    id: "partitive",
    number: 9,
    title: "Партитив",
    fiTitle: "partitiivi",
    summary: "autoa, kahvia, kaksi autoa, в речи autoo и kahvii",
    lead: "База: слово кончается на короткую гласную — добавляем -a или -ä. Если оно уже кончается на -a/-ä, получается долгое -aa/-ää: koira → koiraa, aika → aikaa.",
    notes: [
      "Старые слова на -i меняют основу: veli → veljeä, suomi → suomea. Новые слова на -i просто добавляют -a: kahvi → kahvia.",
      "Гласная окончания по гармонии: autoa, kahvia, но veljeä (в основе только e).",
      "В речи короткое -a/-ä подстраивается под предыдущую гласную и удлиняется: autoa → autoo, kahvia → kahvii, veljeä → veljee, suomea → suomee. Долгое -aa/-ää не меняется: koiraa, aikaa, rahaa.",
      "Партитив нужен после отрицания (ei ole koiraa), у неисчисляемого (on kahvia, on aikaa), после чисел начиная с 2 (kaksi autoa) и после некоторых глаголов, уже сейчас — после puhua: puhun suomea.",
      "Формы на -ta/-tä после долгой гласной или согласной (maa → maata, kaunis → kaunista) и слова на -e (huone → huonetta) — чуть позже. Пока достаточно их узнавать.",
    ],
    tables: [
      {
        title: "Окончания",
        columns: [fi("Слово"), fi("Партитив"), fi("Разг.")],
        rows: [
          ["auto", "autoa", "autoo"],
          ["koira", "koiraa", "koiraa"],
          ["aika", "aikaa", "aikaa"],
          ["raha", "rahaa", "rahaa"],
          ["kahvi", "kahvia", "kahvii"],
          ["veli", "veljeä", "veljee"],
          ["suomi", "suomea", "suomee"],
          ["maa", "maata", "maata"],
          ["kaunis", "kaunista", "kaunista"],
        ],
      },
      {
        title: "Когда нужен",
        columns: [text("Случай"), fi("Пример")],
        rows: [
          ["отрицание", "Minulla ei ole koiraa."],
          ["неисчисляемое", "Minulla on kahvia."],
          ["после числа, начиная с 2", "kaksi autoa"],
          ["язык после puhua", "Puhun suomea."],
        ],
      },
    ],
    examples: [
      { fi: "Minulla ei ole autoa.", colloquial: "Mul ei oo autoo.", ru: "У меня нет машины." },
      { fi: "Puhun suomea.", colloquial: "Mä puhun suomee.", ru: "Я говорю по-фински." },
      { fi: "Kaksi autoa.", colloquial: "Kaks autoo.", ru: "Две машины." },
      { fi: "Minulla on kahvia.", colloquial: "Mul on kahvii.", ru: "У меня есть кофе." },
      { fi: "Minulla ei ole veljeä.", colloquial: "Mul ei oo veljee.", ru: "У меня нет брата." },
    ],
    mistakes: [
      {
        wrong: "kaksi autot",
        right: "kaksi autoa",
        note: "После числа — партитив единственного числа: autoa, kahvia, koiraa. Не множественное autot.",
      },
      {
        wrong: "veliä",
        right: "veljeä",
        note: "У veli основа velje-: veljen, veljeä. Просто приклеить -ä к veli нельзя.",
      },
      {
        wrong: "Minulla ei ole auto.",
        right: "Minulla ei ole autoa.",
        note: "После ei ole предмет стоит в партитиве.",
      },
    ],
    seeAlso: [
      { id: "numbers", label: "Числа: yksi auto, kaksi autoa" },
      { id: "possession", label: "У меня есть / у меня нет" },
    ],
  },
  {
    id: "harmony",
    number: 10,
    title: "Гармония гласных",
    fiTitle: "vokaalisointu",
    summary: "a o u выбирают -ko, -lla, -a; ä ö y — -kö, -llä, -ä",
    lead: "В одном финском слове не смешиваются задние гласные a, o, u и передние ä, ö, y. Окончание подстраивается под слово. e и i нейтральные: они не мешают соседям.",
    notes: [
      "Если в основе есть a, o или u — задние окончания: -ko, -lla, -a, -ta, -vat.",
      "Если есть ä, ö или y и нет задних — передние: -kö, -llä, -ä, -tä, -vät.",
      "Если в основе только e и i, окончания передние: meillä, etkö, veljeä.",
      "Смотреть нужно на основу, не всегда на словарную форму. minä в словаре кончается на ä, но основа minu- (minun, minulla) содержит u, поэтому minulla. sinä → sinulla. У hän основа с ä: hänellä.",
      "Окончание «кому» всегда пишется -lle: minulle и hänelle. Там гармония не меняет гласную. syövät — «они едят»: ö выбирает -vät, не -vat.",
    ],
    vowelGroups: [
      { letters: "a o u", name: "Задние", detail: "-ko, -lla, -a, -ta" },
      { letters: "ä ö y", name: "Передние", detail: "-kö, -llä, -ä, -tä" },
      { letters: "e i", name: "Нейтральные", detail: "Одни — как передние" },
    ],
    tables: [
      {
        title: "Один и тот же смысл, разное окончание",
        columns: [text("Смысл"), fi("Задние"), fi("Передние")],
        rows: [
          ["вопрос", "Oletko, Puhutko, Onko", "Etkö, Syötkö"],
          ["у кого", "minulla, sinulla", "hänellä, meillä"],
          ["партитив", "autoa, maata", "veljeä"],
          ["они (глагол)", "puhuvat, asuvat", "syövät"],
        ],
      },
    ],
    examples: [
      { fi: "Oletko sinä Anna?", colloquial: "Ootsä Anna?", ru: "Ты Анна? Суффикс -ko: в olet есть o." },
      { fi: "Etkö sinä ole kotona?", colloquial: "Eksä oo kotona?", ru: "Разве ты не дома? Суффикс -kö: в et только e." },
      { fi: "Minulla on koira.", colloquial: "Mul on koira.", ru: "У меня есть собака. Основа minu- → -lla." },
      { fi: "Hänellä on auto.", colloquial: "Sillä on auto.", ru: "У него/у неё есть машина. В hän есть ä → -llä." },
    ],
    mistakes: [
      {
        wrong: "Oletkö",
        right: "Oletko",
        note: "Задняя гласная o выбирает -ko. -kö оставляем для ä, ö, y и для слов только из e, i.",
      },
      {
        wrong: "minällä",
        right: "minulla",
        note: "В словарной форме minä на конце ä, но основа minu-. Суффикс смотрит на основу.",
      },
      {
        wrong: "hänella",
        right: "hänellä",
        note: "В hän гласная ä, поэтому -llä: hänellä. Точки над ä в окончании тоже пишутся.",
      },
    ],
    seeAlso: [
      { id: "questions", label: "-ko или -kö" },
      { id: "possession", label: "minulla и hänellä" },
    ],
  },
  {
    id: "registers",
    number: 11,
    title: "Учебный и разговорный",
    fiTitle: "yleiskieli ja puhekieli",
    summary: "minä → mä, olen → oon, -ko → -ks, autoa → autoo",
    lead: "Yleiskieli — общий язык учебника, новостей и писем. Puhekieli — то, как говорят друзья, в магазине и в сообщениях. Оба варианта нормальны каждый на своём месте. В этом справочнике у примеров есть оба: строка без пометы и строка «разг.».",
    notes: [
      "На уроке и в письменном упражнении держитесь yleiskieli: minä olen, puhutko sinä. В живой речи ждите mä oon и puhuksä.",
      "Частые замены собраны в таблицы. Это не случайные сокращения: местоимения, глагол «мы» через пассив, вопрос на -ks, удлинение партитива и выпадение -i в числах.",
    ],
    tables: [
      {
        title: "Местоимения и olla",
        columns: [fi("Учебный"), fi("Разг."), text("О чём")],
        rows: [
          ["minä", "mä", "я"],
          ["sinä", "sä", "ты"],
          ["hän", "se", "он/она"],
          ["he", "ne", "они"],
          ["olen", "oon", "я есть"],
          ["olet", "oot", "ты есть"],
          ["me olemme", "me ollaan", "мы есть"],
          ["te olette", "te ootte", "вы есть"],
          ["he ovat", "ne on", "они есть"],
          ["en ole", "en oo", "я не"],
          ["me emme ole", "me ei olla", "мы не"],
          ["te ette ole", "te ette oo", "вы не"],
          ["he eivät ole", "ne ei oo", "они не"],
          ["minulla", "mulla / mul", "у меня"],
          ["sinulla", "sulla / sul", "у тебя"],
          ["hänellä", "sillä", "у него/неё"],
          ["meillä", "meillä / meil", "у нас"],
          ["teillä", "teillä / teil", "у вас"],
          ["heillä", "niillä", "у них"],
        ],
      },
      {
        title: "Вопрос, партитив, числа, глаголы",
        columns: [fi("Учебный"), fi("Разг."), text("О чём")],
        rows: [
          ["-ko / -kö", "-ks", "вопрос"],
          ["oletko sinä", "ootsä", "ты…?"],
          ["onko", "onks", "есть ли"],
          ["puhutko sinä", "puhuksä", "ты говоришь?"],
          ["autoa", "autoo", "партитив"],
          ["kahvia", "kahvii", "партитив"],
          ["suomea", "suomee", "партитив"],
          ["veljeä", "veljee", "партитив"],
          ["yksi", "yks", "1, отпадает -i"],
          ["kaksi", "kaks", "2"],
          ["viisi", "viis", "5"],
          ["kuusi", "kuus", "6"],
          ["seitsemän", "seittemän", "7"],
          ["kahdeksan", "kaheksan", "8"],
          ["yhdeksän", "yheksän", "9"],
          ["me puhumme", "me puhutaan", "мы говорим"],
          ["he asuvat", "ne asuu", "они живут"],
        ],
      },
    ],
    examples: [
      { fi: "Minä olen kotona.", colloquial: "Mä oon kotona.", ru: "Я дома." },
      { fi: "Puhutko sinä suomea?", colloquial: "Puhuksä suomee?", ru: "Ты говоришь по-фински?" },
      { fi: "Minulla ei ole autoa.", colloquial: "Mul ei oo autoo.", ru: "У меня нет машины." },
    ],
    mistakes: [
      {
        wrong: "mä oon в письменном упражнении",
        right: "minä olen",
        note: "В учебнике и в письменном задании — yleiskieli. mä oon — нормальная устная речь, для разговора с людьми, не для тетради.",
      },
      {
        wrong: "ждать в речи только minä olen",
        right: "узнавать и mä oon",
        note: "Puhekieli — не «ломаный финский». В магазине и с друзьями будут именно разговорные формы из таблицы.",
      },
    ],
    seeAlso: [
      { id: "olla", label: "olla: olen и oon" },
      { id: "possession", label: "minulla и mulla" },
    ],
  },
]

function assertRules(list: Topic[]): void {
  const ids = new Set<string>()
  const numbers = new Set<number>()
  for (const topic of list) {
    if (ids.has(topic.id)) throw new Error(`Повтор id: ${topic.id}`)
    ids.add(topic.id)
    if (numbers.has(topic.number)) throw new Error(`Повтор номера: ${topic.number}`)
    numbers.add(topic.number)
    if (!topic.lead.trim()) throw new Error(`Пустое объяснение: ${topic.id}`)
    if (topic.tables.length === 0) throw new Error(`Нет таблицы: ${topic.id}`)
    if (topic.examples.length === 0) throw new Error(`Нет примеров: ${topic.id}`)
    for (const example of topic.examples) {
      if (!example.fi.trim() || !example.colloquial.trim() || !example.ru.trim()) {
        throw new Error(`Дырявый пример в ${topic.id}: ${example.fi}`)
      }
    }
    for (const table of topic.tables) {
      if (table.columns.length === 0) throw new Error(`Пустая таблица в ${topic.id}`)
      for (const row of table.rows) {
        if (row.length !== table.columns.length) {
          throw new Error(`Ширина строки в ${topic.id} / ${table.title}: ${row.join(" | ")}`)
        }
      }
    }
  }
  for (const topic of list) {
    for (const link of topic.seeAlso ?? []) {
      if (!ids.has(link.id)) throw new Error(`Битая ссылка ${topic.id} → ${link.id}`)
    }
  }
}

assertRules(topics)
