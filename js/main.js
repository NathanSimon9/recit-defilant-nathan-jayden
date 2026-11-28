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

// Navigation des chapitres avec Vue : un bouton par chapitre, en haut de la page.
// Clic sur un bouton → on défile jusqu'au chapitre.
// Pendant le défilement → le bouton du chapitre affiché est mis en évidence.
function createNavigation(chapters) {
  return Vue.createApp({
    // Les données que le HTML de #navigation peut utiliser
    data() {
      return {
        chapters: chapters,       // la liste des chapitres (id + titre) du JSON
        activeChapterIndex: 0,    // le numéro du chapitre affiché en ce moment
      };
    },

    methods: {
      // Défile jusqu'au chapitre choisi
      goTo(id) {
        // Animations réduites dans le système : saut direct, sinon défilement doux
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        document.getElementById(id).scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
        });
      },

      // Trouve le chapitre qui est au milieu de l'écran
      updateActive() {
        const middle = window.innerHeight / 2;
        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);
          // Le dernier chapitre dont le haut a dépassé le milieu de l'écran est le chapitre actif
          if (section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      },
    },

    // Quand la navigation est dans la page : on surveille le défilement
    mounted() {
      window.addEventListener("scroll", this.updateActive);
      this.updateActive();
    },
  }).mount("#navigation");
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

  // La navigation Vue en haut de la page : un bouton par chapitre (id + titre du JSON)
  createNavigation(chapters);

  // 3. Puis, chaque chapitre anime sa propre section
  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    chapterModules[index].animate(section, chapter);
  });
}

init();