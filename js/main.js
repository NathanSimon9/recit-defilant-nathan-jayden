gsap.registerPlugin(ScrollTrigger,ScrambleTextPlugin,SplitText);
// Un module par chapitre, dans l'ordre du récit
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07];

async function loadChapters() {
  const response = await fetch("data/data.json");

  if (!response.ok) {
    throw new Error(`Impossible de charger les chapitres (${response.status}).`);
  }

  return response.json();
}

// Une section par chapitre : le texte (commun à tous),
// puis le média, créé par le module du chapitre
function createChapter(chapter, chapterModule) {
  const paragraphs = chapter.texte.map((paragraph) => `<p>${paragraph}</p>`).join("");

  return `
    <section class="chapitre" id="${chapter.id}">
      <h2>${chapter.titre}</h2>
      ${paragraphs}
      ${chapterModule.createMedia(chapter)}
    </section>
  `;
}

async function init() {
  // 1. Charger les chapitres (voir « Du JSON aux chapitres »)
  const chapters = await loadChapters();
  console.table(chapters);
  chapters.forEach((chapter) => console.log(chapter.numero, chapter.titre));

  // 2. Le HTML de chaque chapitre, avec le module du même rang
  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]))
    .join("");

  // 3. Puis, chaque chapitre anime sa propre section
  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    chapterModules[index].animate(section, chapter);
  });
}

init();