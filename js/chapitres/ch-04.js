// Chapitre 4 : un amour impossible (Jayden)

export function createMedia(chapter) {
  return `
    <!-- La scène : la « boîte » qui reste épinglée à l'écran pendant le défilement -->
    <div class="ch04-scene" role="img" aria-label="Kiyo refuse le Mikado, puis rentre avec Shin">
      <h3 class="ch04-intro-title ch04-title-morph">
        <span class="ch04-titre-jp" lang="ja">叶わぬ恋</span>
        <span class="ch04-titre-fr">Un amour impossible</span>
      </h3>

      <!-- Les 8 images, l'une sur l'autre. Elles apparaissent dans l'ordre en défilant. -->
      <!-- Scène 1 : le Mikado de Kyoto vient au village -->
      <img class="ch04-image ch04-scene-1" src="documentation/medias/chap-04/chap4_scene1.webp" alt="">
      <!-- Scène 2 : l'empereur tient Kiyo de force -->
      <img class="ch04-image ch04-scene-2" src="documentation/medias/chap-04/chap4_scene2.webp" alt="">
      <!-- Scène 2 bis : l'empereur repart à toute vitesse dans son carrosse -->
      <img class="ch04-image ch04-scene-depart" src="documentation/medias/chap-04/chap4_scene2_depart.webp" alt="">
      <!-- Scène 3 : Kiyo explique à Shin ce qui s'est passé (même décor que la scène suivante) -->
      <img class="ch04-image ch04-scene-explication" src="documentation/medias/chap-04/chap4_scene3_explication.webp" alt="">
      <!-- Scène 3 bis : Kiyo garde la feuille rouge -->
      <img class="ch04-image ch04-scene-3" src="documentation/medias/chap-04/chap4_scene3.webp" alt="">
      <!-- Scène 4 : les ombres sur le chemin -->
      <img class="ch04-image ch04-scene-4" src="documentation/medias/chap-04/chap4_scene4.webp" alt="">
      <!-- Scène 5 : Ume passe devant la chambre de Kiyo -->
      <img class="ch04-image ch04-scene-5" src="documentation/medias/chap-04/chap4_scene5.webp" alt="">
      <!-- Scène 6 : gros plan sur la feuille d'érable (fin du chapitre) -->
      <img class="ch04-image ch04-scene-6" src="documentation/medias/chap-04/chap4_scene6.webp" alt="">

      <!-- Les textes sont sur des rouleaux de papier (classe « ch04-rouleau », style dans ch-04.css) ;
           chaque phrase (.ch04-ligne) apparaît l'une après l'autre.
           Quand un texte est long, il est coupé en plusieurs rouleaux (a, b, c) au même endroit. -->

      <!-- Scène 1 : en haut, à gauche du chapeau de l'empereur, sur le feuillage de l'érable -->
      <div class="ch04-rouleau ch04-texte-1 ch04-texte-1a">
        <p class="ch04-ligne">La rumeur de la beauté de Kiyo traversa les montagnes jusqu’à Kyoto, la capitale impériale.</p>
        <p class="ch04-ligne">Le Mikado lui-même, l’empereur que l’on disait descendant de la déesse du Soleil, vint au village.</p>
      </div>
      <div class="ch04-rouleau ch04-texte-1 ch04-texte-1b">
        <p class="ch04-ligne">Il apportait des soies, des laques et la promesse d’une vie au palais.</p>
        <p class="ch04-ligne">Kiyo s’inclina doucement et refusa.</p>
      </div>

      <!-- Scène 2 : en haut, entre la tête de Kiyo et celle de l'empereur -->
      <div class="ch04-rouleau ch04-texte-2 ch04-texte-2a">
        <p class="ch04-ligne">Alors l’empereur voulut l’emmener de force et lui saisit le poignet.</p>
        <p class="ch04-ligne">Le visage de Kiyo changea : la douceur quitta ses traits, et une colère froide passa dans son regard.</p>
      </div>
      <div class="ch04-rouleau ch04-texte-2 ch04-texte-2b">
        <p class="ch04-ligne">Autour d’elle, l’air sembla se figer. Ses cheveux se soulevèrent sans qu’aucun vent ne souffle.</p>
        <p class="ch04-ligne">Le Mikado devint pâle. Il lâcha sa main et comprit qu’elle n’appartenait pas à ce monde.</p>
      </div>

      <!-- Scène 2 bis (le carrosse s'enfuit) : en haut, au centre, dans le grand ciel vide -->
      <div class="ch04-rouleau ch04-texte-depart">
        <p class="ch04-ligne">Il s’enfuit sans un mot, en laissant ses présents derrière lui.</p>
        <p class="ch04-ligne">Sous l’érable rouge, Shin avait tout vu. Pour la première fois, il se demanda qui était vraiment Kiyo.</p>
      </div>

      <!-- Scène 3 (Kiyo explique) : à gauche, dans le ciel libre à côté de Shin -->
      <div class="ch04-rouleau ch04-texte-3 ch04-texte-3a">
        <p class="ch04-ligne">Le soir venu, Shin taillait un bout de bois sous le grand érable, sur la colline. Il ne cessait de repenser à ce qu’il avait vu.</p>
        <p class="ch04-ligne">Kiyo vint s’asseoir près de lui. Elle devina ses questions avant même qu’il ne les pose.</p>
      </div>
      <div class="ch04-rouleau ch04-texte-3 ch04-texte-3b">
        <p class="ch04-ligne">Doucement, elle lui raconta tout : le palais promis, les soies, la main de l’empereur sur son poignet.</p>
        <p class="ch04-ligne">Elle ne pouvait pas le suivre, dit-elle. Sa place n’était pas là-bas. Sur le reste, elle garda le silence.</p>
      </div>

      <!-- Scène 3 bis (la feuille rouge) : même endroit -->
      <div class="ch04-rouleau ch04-texte-3 ch04-texte-3c">
        <p class="ch04-ligne">Puis, sans un mot, elle retira une feuille rouge prise dans les cheveux de Shin. Il rougit et ne trouva rien à répondre.</p>
        <p class="ch04-ligne">Elle ne la laissa pas tomber : elle la garda contre elle, comme on garde quelque chose de précieux.</p>
      </div>

      <!-- Scène 4 : texte simple, sans parchemin, dans le grand ciel du couchant -->
      <p class="ch04-texte ch04-texte-4">
        Ils rentrèrent par le chemin le plus long, sans un mot, un pas d’écart entre eux. Mais sur le sol, leurs ombres allongées par le couchant se touchaient.
      </p>

      <!-- Scène 5 : en haut à gauche, sur les poutres du plafond (au-dessus du kimono et de la fenêtre) -->
      <div class="ch04-rouleau ch04-texte-5 ch04-texte-5a">
        <p class="ch04-ligne">Le lendemain matin, en passant devant la chambre de Kiyo, Ume aperçut les soies de l’empereur rangées dans un coin, intactes.</p>
      </div>
      <div class="ch04-rouleau ch04-texte-5 ch04-texte-5b">
        <p class="ch04-ligne">Mais sur la petite commode, au bout de la collection de trésors, après la fleur séchée, le caillou lisse, la pomme de pin et la grue de papier, il y en avait un nouveau : une feuille rouge.</p>
      </div>
      <div class="ch04-rouleau ch04-texte-5 ch04-texte-5c">
        <p class="ch04-ligne">Ume ne s’arrêta pas et ne dit rien. Elle continua son chemin avec un petit sourire : elle avait compris.</p>
      </div>

      <!-- Scène 6 : texte simple, sans parchemin, sur le mur vide à droite de la feuille -->
      <p class="ch04-texte ch04-texte-6">
        Parmi tous les trésors de Kiyo, c’était désormais le plus précieux.
      </p>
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
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      toggleClass: { targets: "html", className: "ch04-title-active" },
    });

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
    gsap.set(q(".ch04-rouleau"), { "--roll-progress": 0, "--roll-origin": "left center" });
    // Les lignes de texte sont cachées au départ
    gsap.set(q(".ch04-ligne"), { opacity: 0 });

    // --- La timeline liée au défilement ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch04-scene"),
        start: "top top",
        end: "+=3000%",            // 8 images et plus de texte
        pin: true,
        scrub: 2,
        toggleClass: {
          targets: "html",
          className: "ch04-background-pinned",
        },
      },
    });

    // ----- TITRE : visible dès l'arrivée, passe au français, puis disparaît -----
    tl.to(q(".ch04-intro-title"), { opacity: 1, duration: 7 })                 // pause en japonais
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch04-intro-title"), { opacity: 1, duration: 8 })                 // pause en français
      .to(q(".ch04-intro-title"), { opacity: 0, duration: 3 })

      // ----- SCÈNE 1 : le Mikado de Kyoto -----
      .to(q(".ch04-scene-1"), { opacity: 1, duration: 8 })
      .to(q(".ch04-texte-1a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-1a .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-1a"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch04-texte-1a .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-1a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      // Deuxième rouleau, au même endroit : il se déplie quand on continue de défiler
      .to(q(".ch04-texte-1b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-1b .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-1b"), { "--roll-progress": 1, duration: 5 })   // pause : le temps de lire
      .to(q(".ch04-texte-1b .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-1b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 2 : l'empereur tient Kiyo de force -----
      // La scène 1 disparaît pendant que la scène 2 apparaît (même étiquette = en même temps)
      .add("scene-2")
      .to(q(".ch04-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch04-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      .to(q(".ch04-texte-2a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-2a .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-2a"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch04-texte-2a .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-2a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch04-texte-2b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-2b .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-2b"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch04-texte-2b .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-2b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 2 bis : l'empereur repart à toute vitesse -----
      .add("scene-depart")
      .to(q(".ch04-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-depart")
      .to(q(".ch04-scene-depart"), { opacity: 1, duration: 2 }, "scene-depart")
      .to(q(".ch04-texte-depart"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-depart .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-depart"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch04-texte-depart .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-depart"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 3 : Kiyo explique à Shin ce qui s'est passé -----
      .add("scene-explication")
      .to(q(".ch04-scene-depart"), { autoAlpha: 0, duration: 2 }, "scene-explication")
      .to(q(".ch04-scene-explication"), { opacity: 1, duration: 2 }, "scene-explication")
      .to(q(".ch04-texte-3a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-3a .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-3a"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch04-texte-3a .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-3a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      // Deuxième rouleau, au même endroit : ce qu'elle lui raconte
      .to(q(".ch04-texte-3b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-3b .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-3b"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch04-texte-3b .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-3b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 3 bis : la feuille rouge -----
      // Même décor : seule l'expression change, l'image passe en fondu
      .add("scene-3")
      .to(q(".ch04-scene-explication"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch04-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .to(q(".ch04-texte-3c"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-3c .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-3c"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch04-texte-3c .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-3c"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 4 : les ombres (texte simple : fondu, pause, fondu) -----
      .add("scene-4")
      .to(q(".ch04-scene-3"), { autoAlpha: 0, duration: 2 }, "scene-4")
      .to(q(".ch04-scene-4"), { opacity: 1, duration: 2 }, "scene-4")
      .to(q(".ch04-texte-4"), { opacity: 1, duration: 2 })
      .to(q(".ch04-texte-4"), { opacity: 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch04-texte-4"), { opacity: 0, duration: 2 })

      // ----- SCÈNE 5 : Ume passe devant la chambre de Kiyo -----
      .add("scene-5")
      .to(q(".ch04-scene-4"), { autoAlpha: 0, duration: 2 }, "scene-5")
      .to(q(".ch04-scene-5"), { opacity: 1, duration: 2 }, "scene-5")
      .to(q(".ch04-texte-5a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-5a .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-5a"), { "--roll-progress": 1, duration: 4 })   // pause : le temps de lire
      .to(q(".ch04-texte-5a .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-5a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch04-texte-5b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-5b .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-5b"), { "--roll-progress": 1, duration: 8 })   // pause : le temps de lire
      .to(q(".ch04-texte-5b .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-5b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch04-texte-5c"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch04-texte-5c .ch04-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch04-texte-5c"), { "--roll-progress": 1, duration: 5 })   // pause : le temps de lire
      .to(q(".ch04-texte-5c .ch04-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch04-texte-5c"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 6 : gros plan sur la feuille d'érable -----
      // La chambre disparaît pendant que le gros plan apparaît, un peu agrandi
      .add("scene-6")
      .to(q(".ch04-scene-5"), { autoAlpha: 0, duration: 3 }, "scene-6")
      .fromTo(q(".ch04-scene-6"), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 3 }, "scene-6")
      // Zoom très lent vers la feuille pendant que le dernier texte apparaît
      .add("zoom-feuille")
      .to(q(".ch04-scene-6"), { scale: 1.06, duration: 12, ease: "none" }, "zoom-feuille")
      .to(q(".ch04-texte-6"), { opacity: 1, duration: 2 }, "zoom-feuille+=1")
      .to(q(".ch04-texte-6"), { opacity: 0, duration: 2 }, "zoom-feuille+=10")

      // ----- FIN : la feuille reste un peu avant le chapitre suivant -----
      .to(q(".ch04-scene-6"), { opacity: 1, duration: 2 });
  });
}