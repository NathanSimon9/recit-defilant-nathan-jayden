// Chapitre 4 : un amour impossible (Jayden)

export function createMedia(chapter) {
  return `
    <!-- Le grand titre (position: fixed dans le CSS, au centre de l'écran) -->
    <!-- Le japonais se transforme en français (même morph que le titre du chapitre 2) -->
    <h3 class="ch04-intro-title ch04-title-morph">
      <span class="ch04-titre-jp" lang="ja">叶わぬ恋</span>
      <span class="ch04-titre-fr">Un amour impossible</span>
    </h3>

    <!-- La scène : la « boîte » qui reste épinglée à l'écran pendant le défilement -->
    <div class="ch04-scene" role="img" aria-label="Kiyo refuse l'empereur, puis rentre avec Shin">

      <!-- Les 3 scènes, l'une sur l'autre. Elles apparaissent dans l'ordre en défilant.
           ⚠️ Colle le chemin de tes images dans les src="" (ex. documentation/medias/chap4_scene1.png) -->

      <!-- Scène 1 : Kiyo refuse l'empereur -->
      <img class="ch04-image ch04-scene-1" src="" alt="">
      <!-- Scène 2 : sous l'érable rouge, elle retire une feuille des cheveux de Shin -->
      <img class="ch04-image ch04-scene-2" src="" alt="">
      <!-- Scène 3 : ils rentrent par le chemin le plus long -->
      <img class="ch04-image ch04-scene-3" src="" alt="">

      <!-- Les textes sont sur des rouleaux de papier (classe « rouleau », style dans commun.css) ;
           chaque phrase (.rouleau-ligne) apparaît l'une après l'autre.
           ⚠️ Remplace ces textes par ceux de ton histoire quand tu les auras. -->
      <div class="rouleau ch04-texte-1">
        <p class="rouleau-ligne">Kiyo refusa même l’empereur.</p>
      </div>
      <div class="rouleau ch04-texte-2">
        <p class="rouleau-ligne">Sous l’érable rouge, elle retira une feuille des cheveux de Shin.</p>
      </div>
      <div class="rouleau ch04-texte-3">
        <p class="rouleau-ligne">Ils rentrèrent par le chemin le plus long, sans rien dire.</p>
      </div>
    </div>
  `;
}


export function animate(section, chapter) {
  // q(".classe") cherche seulement DANS ce chapitre
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // --- Morph du titre : le japonais devient le français ---
    // t = 0 : japonais / t = 1 : français
    const titleMorph = { t: 0 };
    const flouTitre = (value) => (value <= 0 ? 20 : Math.min(8 / value - 8, 20));

    function appliquerMorphTitre() {
      gsap.set(q(".ch04-titre-jp"), {
        filter: `blur(${flouTitre(1 - titleMorph.t)}px)`,
        opacity: 1 - titleMorph.t,
      });
      gsap.set(q(".ch04-titre-fr"), {
        filter: `blur(${flouTitre(titleMorph.t)}px)`,
        opacity: titleMorph.t,
      });
    }

    // État de départ : japonais net, français caché et flou
    gsap.set(q(".ch04-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch04-titre-fr"), { opacity: 0, filter: "blur(20px)" });
    // Les rouleaux sont enroulés au départ (largeur 0, ils se dérouleront depuis la gauche)
    gsap.set(q(".rouleau"), { scaleX: 0, transformOrigin: "left center" });
    // Les lignes de texte sont cachées et un peu plus bas
    gsap.set(q(".rouleau-ligne"), { opacity: 0, y: 12 });

    // --- La timeline liée au défilement ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch04-scene"),
        start: "top top",
        end: "+=1200%",
        pin: true,
        scrub: 2,
        toggleClass: {
          targets: "html",
          className: "ch04-background-pinned",
        },
      },
    });

    // ----- ÉTAPE 1 : le titre apparaît, passe au français, puis disparaît -----
    tl.from(q(".ch04-intro-title"), { opacity: 0, duration: 3 })
      .to(q(".ch04-intro-title"), { opacity: 1, duration: 4 })                 // pause en japonais
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch04-intro-title"), { opacity: 1, duration: 8 })                 // pause en français
      .to(q(".ch04-intro-title"), { opacity: 0, duration: 3 })

      // ----- ÉTAPE 2 : SCÈNE 1 (Kiyo refuse l'empereur) -----
      .to(q(".ch04-scene-1"), { opacity: 1, duration: 8 })
      .to(q(".ch04-texte-1"), { scaleX: 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-1 .rouleau-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-1"), { scaleX: 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch04-texte-1 .rouleau-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-1"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- ÉTAPE 3 : SCÈNE 2 (l'érable rouge) -----
      // La scène 1 disparaît pendant que la scène 2 apparaît (même étiquette = en même temps)
      .add("scene-2")
      .to(q(".ch04-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch04-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      .to(q(".ch04-texte-2"), { scaleX: 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-2 .rouleau-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-2"), { scaleX: 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch04-texte-2 .rouleau-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-2"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- ÉTAPE 4 : SCÈNE 3 (le chemin le plus long) -----
      .add("scene-3")
      .to(q(".ch04-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch04-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .to(q(".ch04-texte-3"), { scaleX: 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-3 .rouleau-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-3"), { scaleX: 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch04-texte-3 .rouleau-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-3"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- FIN : la scène 3 reste un peu avant le chapitre suivant -----
      .to(q(".ch04-scene-3"), { opacity: 1, duration: 2 });
  });
}