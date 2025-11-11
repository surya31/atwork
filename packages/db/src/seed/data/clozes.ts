import type { ClozeTemplate } from "@yololand/config";

interface BaseCloze {
  sentence: string;
  missing: string;
}

const baseSpanish: BaseCloze[] = [
  { sentence: "Cada mañana tomo un café con ___.", missing: "leche" },
  { sentence: "Esta tarde voy a ___ con mis amigos.", missing: "charlar" },
  { sentence: "El fin de semana pasado visitamos un ___ pequeño.", missing: "pueblo" },
  { sentence: "Me gusta practicar vocabulario en ___.", missing: "voz alta" },
  { sentence: "¿Puedes enviarme el ___ por correo electrónico?", missing: "documento" },
  { sentence: "Mañana tengo una reunión muy ___", missing: "importante" },
  { sentence: "Hoy aprendí una palabra ___", missing: "nueva" },
  { sentence: "Siempre llevo una botella de ___ en mi mochila.", missing: "agua" },
  { sentence: "Vamos a repasar los verbos ___", missing: "irregulares" },
  { sentence: "¿Te gustaría probar un ___ diferente?", missing: "desayuno" }
];

const baseFrench: BaseCloze[] = [
  { sentence: "Chaque matin je bois un café avec ___.", missing: "du lait" },
  { sentence: "Cet après-midi je vais ___ avec mes amis.", missing: "discuter" },
  { sentence: "Le week-end dernier nous avons visité un ___ calme.", missing: "village" },
  { sentence: "J'aime pratiquer le vocabulaire à ___ voix.", missing: "haute" },
  { sentence: "Peux-tu m'envoyer le ___ par e-mail?", missing: "document" },
  { sentence: "Demain j'ai une réunion très ___.", missing: "importante" },
  { sentence: "Aujourd'hui j'ai appris un mot ___", missing: "nouveau" },
  { sentence: "Je porte toujours une bouteille d'___ dans mon sac.", missing: "eau" },
  { sentence: "Nous allons réviser les verbes ___", missing: "irréguliers" },
  { sentence: "Tu veux essayer un ___ différent?", missing: "petit-déjeuner" }
];

const baseGerman: BaseCloze[] = [
  { sentence: "Jeden Morgen trinke ich Kaffee mit ___.", missing: "Milch" },
  { sentence: "Heute Nachmittag werde ich mit meinen Freunden ___", missing: "plaudern" },
  { sentence: "Letztes Wochenende haben wir ein ruhiges ___ besucht.", missing: "Dorf" },
  { sentence: "Ich übe Vokabeln gern laut ___", missing: "vor" },
  { sentence: "Kannst du mir das ___ per E-Mail schicken?", missing: "Dokument" },
  { sentence: "Morgen habe ich ein sehr ___ Meeting.", missing: "wichtiges" },
  { sentence: "Heute habe ich ein ___ Wort gelernt.", missing: "neues" },
  { sentence: "Ich trage immer eine Flasche ___ im Rucksack.", missing: "Wasser" },
  { sentence: "Wir wiederholen die ___ Verben.", missing: "unregelmäßigen" },
  { sentence: "Möchtest du ein anderes ___ probieren?", missing: "Frühstück" }
];

const baseJapanese: BaseCloze[] = [
  { sentence: "毎朝、牛乳入りの___を飲みます。", missing: "コーヒー" },
  { sentence: "午後は友だちと___つもりです。", missing: "話す" },
  { sentence: "先週末は静かな___を訪れました。", missing: "村" },
  { sentence: "語彙は声に出して___のが好きです。", missing: "練習する" },
  { sentence: "メールでその___を送ってくれますか。", missing: "資料" },
  { sentence: "明日はとても___会議があります。", missing: "大事な" },
  { sentence: "今日は___言葉を覚えました。", missing: "新しい" },
  { sentence: "いつもカバンに___のボトルを入れています。", missing: "水" },
  { sentence: "不規則な動詞を___予定です。", missing: "復習する" },
  { sentence: "違う___を試してみませんか。", missing: "朝ごはん" }
];

const extend = (language: "es" | "fr" | "de" | "ja", base: BaseCloze[], filler: (n: number) => BaseCloze): ClozeTemplate[] => {
  const list: ClozeTemplate[] = base.map((item) => ({ ...item, language }));
  for (let i = 0; i < 30 - base.length; i++) {
    const extra = filler(i + 1);
    list.push({ ...extra, language });
  }
  return list;
};

const spanishFiller = (n: number): BaseCloze => ({
  sentence: `Por la noche escribo ${n} frases nuevas en mi ___`,
  missing: "cuaderno"
});

const frenchFiller = (n: number): BaseCloze => ({
  sentence: `Le soir j'écris ${n} nouvelles phrases dans mon ___`,
  missing: "cahier"
});

const germanFiller = (n: number): BaseCloze => ({
  sentence: `Abends schreibe ich ${n} neue Sätze in mein ___`,
  missing: "Notizbuch"
});

const japaneseFiller = (n: number): BaseCloze => ({
  sentence: `夜に${n}文をノートに___`,
  missing: "書きます"
});

export const clozes: ClozeTemplate[] = [
  ...extend("es", baseSpanish, spanishFiller),
  ...extend("fr", baseFrench, frenchFiller),
  ...extend("de", baseGerman, germanFiller),
  ...extend("ja", baseJapanese, japaneseFiller)
];

