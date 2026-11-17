// =====================================================================
// Chapitre 2 : une enfant extraordinaire
// =====================================================================
// Ce fichier a deux fonctions, appelées par main.js :
//   1. createMedia() : retourne le HTML du chapitre (sous forme de texte)
//   2. animate()     : crée les animations, une fois le HTML dans la page
// =====================================================================


// ---------------------------------------------------------------------
// 1. LE HTML DU CHAPITRE
// ---------------------------------------------------------------------
export function createMedia(chapter) {
  return `
    <!-- Le grand titre (position: fixed dans le CSS, au centre de l'écran) -->
    <h3 class="ch02-intro-title">Une enfant extraordinaire</h3>

    <!-- La scène : la « boîte » qui reste épinglée à l'écran pendant le défilement -->
    <div class="ch02-scene" role="img" aria-label="Shin fait découvrir le monde à Kiyo">

      <!-- Les 3 scènes, l'une sur l'autre. Elles apparaissent dans l'ordre en défilant. -->
      <img class="ch02-image ch02-scene-1" src="documentation/medias/chap2_scene1.png" alt="">
      <img class="ch02-image ch02-scene-2" src="documentation/medias/chap2_scene2.png" alt="">
      <img class="ch02-image ch02-scene-3" src="documentation/medias/chap2_scene3 (2).png" alt="">

      <!-- Un texte par scène + le texte de la lune à la fin.
           Le japonais et le français sont empilés au même endroit (grid-area: 1 / 1 dans le CSS) -->
      <p class="ch02-texte ch02-texte-1">
        <span class="ch02-morph">
          <span class="ch02-texte-jp" lang="ja">キヨは何も感じない。シンは桜の花びらを見せる。</span>
          <span class="ch02-texte-fr">Kiyo ne ressent rien. Shin lui montre les pétales de cerisier.</span>
        </span>
      </p>
      <p class="ch02-texte ch02-texte-2">
        <span class="ch02-morph">
          <span class="ch02-texte-jp" lang="ja">冷たい水、そして酸っぱい梅。</span>
          <span class="ch02-texte-fr">L’eau froide, puis une prune acide.</span>
        </span>
      </p>
      <p class="ch02-texte ch02-texte-3">
        <span class="ch02-morph">
          <span class="ch02-texte-jp" lang="ja">嵐の中、キヨは初めて笑う。</span>
          <span class="ch02-texte-fr">Pendant l’orage, elle rit pour la première fois.</span>
        </span>
      </p>
      <p class="ch02-texte ch02-texte-final">
        <span class="ch02-morph">
          <span class="ch02-texte-jp" lang="ja">でも夜になると、キヨは黙って月を見つめる。</span>
          <span class="ch02-texte-fr">Mais le soir, elle regarde la lune en silence.</span>
        </span>
      </p>

      <!-- Filtre qui « colle » les formes floues ensemble, comme de l'encre.
           La dernière ligne de la matrice ne touche que la transparence :
           elle la multiplie par 255 puis enlève 140, donc chaque pixel
           devient soit visible, soit invisible (bords nets comme de l'encre). -->
      <svg class="ch02-filtre" aria-hidden="true">
        <filter id="ch02-morph">
          <feColorMatrix in="SourceGraphic" type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" />
        </filter>
      </svg>
    </div>
  `;
}


// ---------------------------------------------------------------------
// 2. LES ANIMATIONS
// ---------------------------------------------------------------------
export function animate(section, chapter) {
  // q(".classe") cherche seulement DANS ce chapitre (pas dans le chapitre 1)
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Les animations ne jouent que si la personne n'a pas désactivé
  // les animations dans son système (accessibilité)
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // --- Lueur du titre qui pulse en boucle ---
    // Pas liée au défilement : ici, duration = de vraies secondes.
    gsap.to(q(".ch02-intro-title"), {
      textShadow:
        "0 0 1.5rem rgba(255, 255, 215, 1), 0 0 4rem rgba(255, 240, 145, 1), 0 0 8rem rgba(255, 224, 110, 0.9)",
      duration: 4,
      repeat: -1,       // répète à l'infini
      yoyo: true,       // aller-retour (s'allume, puis s'éteint)
      ease: "sine.inOut",
    });

    // --- Morph : le japonais se transforme en français comme de l'encre ---
    // t = 0 : tout en japonais / t = 1 : tout en français
    const morph = { t: 0 };
    // Plus f est proche de 0, plus c'est flou (maximum 30 px). À f = 1 : aucun flou.
    const flou = (f) => (f <= 0 ? 30 : Math.min(8 / f - 8, 30));
    // L'opacité suit f
    const opacite = (f) => Math.pow(f, 0.4);
    // Applique le flou et l'opacité : le japonais utilise (1 - t), le français utilise t.
    function appliquerMorph() {
      gsap.set(q(".ch02-texte-jp"), { filter: `blur(${flou(1 - morph.t)}px)`, opacity: opacite(1 - morph.t) });
      gsap.set(q(".ch02-texte-fr"), { filter: `blur(${flou(morph.t)}px)`, opacity: opacite(morph.t) });
    }

    // --- La timeline liée au défilement ---
    // Avec scrub, les « duration » ne sont plus des secondes :
    // GSAP additionne toutes les durées (environ 35 ici) et les étale
    // sur la distance de défilement de « end ».
    // Plus une durée est grande, plus il faut défiler pour la voir.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch02-scene"), // l'élément qui déclenche
        start: "top top",          // commence quand le haut de la scène touche le haut de l'écran
        end: "+=600%",             // dure 6 hauteurs d'écran de défilement
        pin: true,                 // la scène reste figée pendant ce temps
        scrub: 2,                  // suit le défilement, avec 2 s de retard pour adoucir
        toggleClass: {             // ajoute cette classe sur <html> tant que c'est épinglé
          targets: "html",         // (le CSS s'en sert pour fixer le fond et montrer le titre)
          className: "ch02-background-pinned",
        },
      },
    });

    // ----- ÉTAPE 1 : le titre apparaît, reste, puis disparaît -----
    tl.from(q(".ch02-intro-title"), { opacity: 0, duration: 1.5 })           // fondu d'entrée
      .to(q(".ch02-intro-title"), { opacity: 1, duration: 3 })               // pause
      .to(q(".ch02-intro-title"), { opacity: 0, scale: 0.85, duration: 2 })  // fondu de sortie

      // ----- ÉTAPE 2 : SCÈNE 1 (les pétales de cerisier) -----
      .to(q(".ch02-scene-1"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-1"), { opacity: 1, duration: 1 })
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-1"), { opacity: 0, duration: 1, delay: 1 })

      // ----- ÉTAPE 3 : SCÈNE 2 (l'eau froide et la prune) -----
      // La scène 1 disparaît pendant que la scène 2 apparaît (même étiquette = en même temps)
      .add("scene-2")
      .to(q(".ch02-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch02-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      .set(morph, { t: 0, onUpdate: appliquerMorph })                        // on revient au japonais
      .to(q(".ch02-texte-2"), { opacity: 1, duration: 1 })
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-2"), { opacity: 0, duration: 1, delay: 1 })

      // ----- ÉTAPE 4 : SCÈNE 3 (l'orage) -----
      .add("scene-3")
      .to(q(".ch02-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .set(morph, { t: 0, onUpdate: appliquerMorph })
      .to(q(".ch02-texte-3"), { opacity: 1, duration: 1 })
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-3"), { opacity: 0, duration: 1, delay: 1 })

      // ----- ÉTAPE 5 : texte de la lune, sur la scène 3 -----
      .set(morph, { t: 0, onUpdate: appliquerMorph })
      .to(q(".ch02-texte-final"), { opacity: 1, duration: 1 })
      .to(q(".ch02-texte-final"), { opacity: 1, duration: 2 })               // pause
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-final"), { opacity: 0, duration: 1, delay: 1 })

      // ----- FIN : la scène 3 reste un peu avant de passer au chapitre suivant -----
      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 });                  // pause
  });
}