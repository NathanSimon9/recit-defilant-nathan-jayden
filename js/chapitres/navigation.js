// js/navigation.js
// Navigation des chapitres avec Vue : un bouton par chapitre, en haut de la page.
// Clic sur un bouton → on défile jusqu'au chapitre.
// Pendant le défilement → le bouton du chapitre affiché est mis en évidence.

export function createNavigation(chapters) {
  return Vue.createApp({
    // Les données que le HTML de #navigation peut utiliser
    data() {
      return {
        chapters: chapters,       // la liste des chapitres (id + titre), venue de main.js
        activeChapterIndex: 0,    // le numéro du chapitre affiché en ce moment
      };
    },

    methods: {
      // Défile jusqu'au chapitre choisi
      goTo(id) {
        // Si la personne a réduit les animations dans son système : saut direct, sinon défilement doux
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