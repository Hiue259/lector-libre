// A small nearest-neighbor classifier. Character trigrams tolerate inflections
// and minor OCR errors without needing a network connection or a book index.
const examples = [
  "despedirse despedida adios despedir marcharse partio separacion despedimos",
  "reencuentro regreso volver hogar casa retorno volvio regresar regresa",
  "infancia niñez pequeño niño niña recuerdos juegos escuela",
  "nostalgia añoranza extrañar recordar recuerdo memoria pasado olvido",
  "soledad aislado abandono sola solo solitario silencio vacio",
  "amistad amigo amiga compañero amigos lealtad amistad",
  "enamorarse amor amar amaba quiero beso corazon enamorado",
  "tristeza pena dolor lagrimas llorar llanto sollozos tristeza",
  "alegria felicidad sonreir sonrio feliz risa sonrisa reir",
  "miedo terror panico temor asustado temblaba miedo aterrada",
  "valentia coraje valor valiente atrevio enfrentar audacia",
  "esperanza futuro sueños confiar ilusion mañana promesa",
  "muerte fallecer murio duelo perdida tumba funeral morir",
  "libertad escapar libre prision jaula cadenas huir escapo",
  "perdon disculpas perdonar arrepentimiento culpa perdoname",
  "traicion mentira engaño mentir traicionar desconfianza secreto",
  "viaje camino rumbo sendero caminar viajero ruta carretera",
  "tormenta llover lluvia tormenta gotas trueno relampago",
  "oceano mar barco olas playa costa orilla agua navegar",
  "amanecer alba madrugada despertar sol mañana luz",
  "anochecer noche luna estrellas oscuridad cielo sombra",
  "lectura leer libros paginas lector biblioteca libro historia",
  "guerra batalla luchar pelea combate soldados armas enemigo",
  "familia madre padre padres hijos hermana hermano abuela abuelo",
  "tiempo reloj horas minutos instante segundos eternidad",
  "sabiduria aprender enseñanza leccion conocimiento maestro sabia",
  "destino suerte casualidad azar coincidencia fortuna",
  "justicia injusticia verdad juez juicio castigo inocente",
  "naturaleza bosque arboles hojas flores montaña jardin rio",
  "sueño dormir pesadilla soñaba desperto cama dormido",
];
const clean = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
function grams(word) {
  const parts = new Set();
  for (let i = 0; i < word.length - 2; i++) parts.add(word.slice(i, i + 3));
  return parts;
}
const topics = examples.map((line) => [...new Set(clean(line).split(" "))]);
const training = topics.flatMap((words, id) =>
  words.map((word) => ({ id, word, parts: grams(word) })),
);

export function topicHints(query) {
  const scores = new Map();
  for (const token of new Set(
    clean(query.slice(0, 400)).match(/\p{L}{3,}/gu) || [],
  )) {
    let best = 0,
      id;
    const part = grams(token);
    for (const sample of training) {
      if (token === sample.word) {
        best = 1;
        id = sample.id;
        break;
      }
      if (token.length < 6 || sample.word.length < 5) continue;
      let overlap = 0;
      for (const g of sample.parts) if (part.has(g)) overlap++;
      const sim = (2 * overlap) / (part.size + sample.parts.size);
      if (sim > best) {
        best = sim;
        id = sample.id;
      }
    }
    if (best >= 0.72) scores.set(id, (scores.get(id) || 0) + best);
  }
  return [...scores]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .flatMap(([id]) => topics[id]);
}
