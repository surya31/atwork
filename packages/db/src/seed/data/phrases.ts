import type { PhraseSeed } from "@yololand/config";

interface BasePhrase {
  term: string;
  translation: string;
}

const baseSpanish: BasePhrase[] = [
  { term: "¿Puedes repetir eso, por favor?", translation: "Can you repeat that, please?" },
  { term: "Necesito practicar más mi pronunciación.", translation: "I need to practice my pronunciation more." },
  { term: "¿A qué hora nos vemos mañana?", translation: "What time shall we meet tomorrow?" },
  { term: "Hoy me siento con mucha energía.", translation: "Today I feel full of energy." },
  { term: "¿Dónde está la estación de metro más cercana?", translation: "Where is the nearest subway station?" },
  { term: "Me gustaría reservar una mesa para dos.", translation: "I would like to book a table for two." },
  { term: "Estoy intentando comer más sano.", translation: "I'm trying to eat healthier." },
  { term: "¿Qué opinas de esta película?", translation: "What do you think about this movie?" },
  { term: "Fue un día largo pero productivo.", translation: "It was a long but productive day." },
  { term: "¿Te gustaría practicar conmigo mañana?", translation: "Would you like to practice with me tomorrow?" },
  { term: "No entiendo esta expresión todavía.", translation: "I don't understand this expression yet." },
  { term: "Voy a dar un paseo después de cenar.", translation: "I'm going for a walk after dinner." },
  { term: "¿Cuál es la mejor forma de llegar allí?", translation: "What is the best way to get there?" },
  { term: "Estoy orgulloso de mis progresos.", translation: "I'm proud of my progress." },
  { term: "¿Puedes recomendarme un buen libro?", translation: "Can you recommend a good book?" },
  { term: "Este ejercicio me parece un poco difícil.", translation: "This exercise feels a bit difficult." },
  { term: "¿Cuánto tiempo llevas aprendiendo español?", translation: "How long have you been learning Spanish?" },
  { term: "Quisiera mejorar mi vocabulario cotidiano.", translation: "I would like to improve my everyday vocabulary." },
  { term: "Hoy toca repasar los verbos irregulares.", translation: "Today it's time to review irregular verbs." },
  { term: "¿Te gustaría tomar un café conmigo?", translation: "Would you like to grab a coffee with me?" },
  { term: "Voy a escuchar un podcast en español.", translation: "I'm going to listen to a Spanish podcast." },
  { term: "¿Cómo puedo decir esto de forma más natural?", translation: "How can I say this more naturally?" },
  { term: "Es importante descansar bien cada noche.", translation: "It's important to rest well every night." },
  { term: "Estoy listo para el reto de hoy.", translation: "I'm ready for today's challenge." },
  { term: "¿Qué significa esta palabra en contexto?", translation: "What does this word mean in context?" }
];

const baseFrench: BasePhrase[] = [
  { term: "Peux-tu répéter s'il te plaît?", translation: "Can you repeat please?" },
  { term: "J'ai besoin de pratiquer ma prononciation.", translation: "I need to practice my pronunciation." },
  { term: "À quelle heure on se voit demain?", translation: "What time shall we meet tomorrow?" },
  { term: "Aujourd'hui je me sens plein d'énergie.", translation: "Today I feel full of energy." },
  { term: "Où est la station de métro la plus proche?", translation: "Where is the nearest subway station?" },
  { term: "Je voudrais réserver une table pour deux.", translation: "I would like to book a table for two." },
  { term: "J'essaie de manger plus sainement.", translation: "I'm trying to eat healthier." },
  { term: "Que penses-tu de ce film?", translation: "What do you think about this movie?" },
  { term: "C'était une journée longue mais productive.", translation: "It was a long but productive day." },
  { term: "Veux-tu pratiquer avec moi demain?", translation: "Do you want to practice with me tomorrow?" },
  { term: "Je ne comprends pas encore cette expression.", translation: "I don't understand this expression yet." },
  { term: "Je vais faire une promenade après le dîner.", translation: "I'm going for a walk after dinner." },
  { term: "Quel est le meilleur moyen d'y aller?", translation: "What is the best way to get there?" },
  { term: "Je suis fier de mes progrès.", translation: "I'm proud of my progress." },
  { term: "Peux-tu me recommander un bon livre?", translation: "Can you recommend a good book?" },
  { term: "Cet exercice me semble un peu difficile.", translation: "This exercise feels a bit difficult." },
  { term: "Depuis combien de temps apprends-tu le français?", translation: "How long have you been learning French?" },
  { term: "Je voudrais enrichir mon vocabulaire quotidien.", translation: "I would like to enrich my everyday vocabulary." },
  { term: "Aujourd'hui je révise les verbes irréguliers.", translation: "Today I'm revising irregular verbs." },
  { term: "Veux-tu prendre un café avec moi?", translation: "Do you want to grab a coffee with me?" },
  { term: "Je vais écouter un podcast en français.", translation: "I'm going to listen to a French podcast." },
  { term: "Comment puis-je dire cela plus naturellement?", translation: "How can I say this more naturally?" },
  { term: "Il est important de bien se reposer chaque nuit.", translation: "It's important to rest well every night." },
  { term: "Je suis prêt pour le défi d'aujourd'hui.", translation: "I'm ready for today's challenge." },
  { term: "Que signifie ce mot dans ce contexte?", translation: "What does this word mean in this context?" }
];

const baseGerman: BasePhrase[] = [
  { term: "Kannst du das bitte wiederholen?", translation: "Can you repeat that, please?" },
  { term: "Ich muss meine Aussprache mehr üben.", translation: "I need to practice my pronunciation more." },
  { term: "Um wie viel Uhr sehen wir uns morgen?", translation: "What time do we meet tomorrow?" },
  { term: "Heute fühle ich mich voller Energie.", translation: "Today I feel full of energy." },
  { term: "Wo ist die nächste U-Bahn-Station?", translation: "Where is the nearest subway station?" },
  { term: "Ich möchte einen Tisch für zwei reservieren.", translation: "I would like to reserve a table for two." },
  { term: "Ich versuche, gesünder zu essen.", translation: "I'm trying to eat healthier." },
  { term: "Was hältst du von diesem Film?", translation: "What do you think of this film?" },
  { term: "Es war ein langer, aber produktiver Tag.", translation: "It was a long but productive day." },
  { term: "Möchtest du morgen mit mir üben?", translation: "Would you like to practice with me tomorrow?" },
  { term: "Ich verstehe diesen Ausdruck noch nicht.", translation: "I still don't understand this expression." },
  { term: "Ich mache nach dem Abendessen einen Spaziergang.", translation: "I take a walk after dinner." },
  { term: "Wie komme ich am besten dorthin?", translation: "What's the best way to get there?" },
  { term: "Ich bin stolz auf meine Fortschritte.", translation: "I'm proud of my progress." },
  { term: "Kannst du mir ein gutes Buch empfehlen?", translation: "Can you recommend a good book?" },
  { term: "Diese Übung finde ich ein bisschen schwer.", translation: "I find this exercise a little difficult." },
  { term: "Wie lange lernst du schon Deutsch?", translation: "How long have you been learning German?" },
  { term: "Ich möchte meinen Alltagswortschatz verbessern.", translation: "I want to improve my everyday vocabulary." },
  { term: "Heute wiederhole ich unregelmäßige Verben.", translation: "Today I'm reviewing irregular verbs." },
  { term: "Willst du einen Kaffee mit mir trinken?", translation: "Do you want to have coffee with me?" },
  { term: "Ich werde einen deutschen Podcast hören.", translation: "I will listen to a German podcast." },
  { term: "Wie kann ich das natürlicher sagen?", translation: "How can I say that more naturally?" },
  { term: "Es ist wichtig, jede Nacht gut zu schlafen.", translation: "It's important to sleep well every night." },
  { term: "Ich bin bereit für die heutige Aufgabe.", translation: "I'm ready for today's task." },
  { term: "Was bedeutet dieses Wort im Kontext?", translation: "What does this word mean in context?" }
];

const baseJapanese: BasePhrase[] = [
  { term: "もう一度言ってください。", translation: "Please say it again." },
  { term: "発音をもっと練習したいです。", translation: "I want to practice my pronunciation more." },
  { term: "明日は何時に会いますか?", translation: "What time shall we meet tomorrow?" },
  { term: "今日はとても元気です。", translation: "I feel very energetic today." },
  { term: "一番近い地下鉄の駅はどこですか?", translation: "Where is the nearest subway station?" },
  { term: "二人の席を予約したいです。", translation: "I would like to reserve a table for two." },
  { term: "もっと健康的な食事をしようとしています。", translation: "I'm trying to eat healthier." },
  { term: "この映画についてどう思いますか?", translation: "What do you think about this movie?" },
  { term: "長い一日でしたが生産的でした。", translation: "It was a long but productive day." },
  { term: "明日一緒に練習しませんか?", translation: "Shall we practice together tomorrow?" },
  { term: "まだこの表現を理解していません。", translation: "I still don't understand this expression." },
  { term: "夕食の後で散歩します。", translation: "I take a walk after dinner." },
  { term: "そこへ行く一番良い方法は何ですか?", translation: "What is the best way to get there?" },
  { term: "自分の上達を誇りに思います。", translation: "I'm proud of my improvement." },
  { term: "おすすめの本はありますか?", translation: "Do you have a book recommendation?" },
  { term: "この練習は少し難しいと感じます。", translation: "This exercise feels a bit difficult." },
  { term: "どのくらい日本語を勉強していますか?", translation: "How long have you been studying Japanese?" },
  { term: "日常の語彙を増やしたいです。", translation: "I want to increase my daily vocabulary." },
  { term: "今日は不規則動詞を復習します。", translation: "Today I'll review irregular verbs." },
  { term: "一緒にコーヒーを飲みませんか?", translation: "Would you like to have coffee together?" },
  { term: "日本語のポッドキャストを聞きます。", translation: "I'll listen to a Japanese podcast." },
  { term: "もっと自然に言うにはどうしたらいいですか?", translation: "How can I say it more naturally?" },
  { term: "毎晩よく眠ることが大切です。", translation: "It's important to sleep well every night." },
  { term: "今日のチャレンジの準備ができています。", translation: "I'm ready for today's challenge." },
  { term: "この言葉は文脈で何を意味しますか?", translation: "What does this word mean in context?" }
];

const buildExtended = (language: "es" | "fr" | "de" | "ja", base: BasePhrase[], template: (n: number) => BasePhrase): PhraseSeed[] => {
  const items: PhraseSeed[] = base.map((item) => ({ ...item, language }));
  const needed = 100 - items.length;
  for (let i = 0; i < needed; i++) {
    const phrase = template(i + 1);
    items.push({ ...phrase, language });
  }
  return items;
};

const spanishDynamic = (n: number): BasePhrase => ({
  term: `¿Dónde puedo encontrar la línea de autobús ${n}?`,
  translation: `Where can I find bus line ${n}?`
});

const frenchDynamic = (n: number): BasePhrase => ({
  term: `Où puis-je prendre la ligne de bus ${n}?`,
  translation: `Where can I take bus line ${n}?`
});

const germanDynamic = (n: number): BasePhrase => ({
  term: `Wo fährt die Buslinie ${n}?`,
  translation: `Where does bus line ${n} run?`
});

const japaneseDynamic = (n: number): BasePhrase => ({
  term: `バス${n}番はどこから出ますか?`,
  translation: `Where does bus number ${n} depart?`
});

export const phrases: PhraseSeed[] = [
  ...buildExtended("es", baseSpanish, spanishDynamic),
  ...buildExtended("fr", baseFrench, frenchDynamic),
  ...buildExtended("de", baseGerman, germanDynamic),
  ...buildExtended("ja", baseJapanese, japaneseDynamic)
];

