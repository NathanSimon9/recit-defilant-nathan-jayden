// Chapitre 5 : la nostalgie de la Lune

// ------------------------------------------------------------------
// La vraie lune (phase du jour, données de l'API cyclecalcs)
// Elle apparaît à la fin du chapitre, après « la lune était presque ronde ».
// ------------------------------------------------------------------

const MOON_URL = "https://www.cyclecalcs.com/v2/moon";

const MOON_IMAGE = new URL(
  "../../documentation/medias/chap-05/lune.webp",
  import.meta.url
).href;

// Données de secours
const fallbackMoon = {
  name: "Waning Gibbous",
  illumination: 98
};

// Les noms des phases en français (l'API les donne en anglais)
const nomsPhases = {
  "new moon": "Nouvelle lune",
  "waxing crescent": "Premier croissant",
  "first quarter": "Premier quartier",
  "waxing gibbous": "Lune gibbeuse croissante",
  "full moon": "Pleine lune",
  "waning gibbous": "Lune gibbeuse décroissante",
  "last quarter": "Dernier quartier",
  "third quarter": "Dernier quartier",
  "waning crescent": "Dernier croissant"
};

function nomPhaseFrancais(phaseName) {
  return nomsPhases[phaseName.toLowerCase()] || phaseName;
}

// Récupération des données lunaires
async function loadMoon() {
  const response = await fetch(MOON_URL);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les données lunaires.");
  }

  const result = await response.json();
  return result.data;
}

// Création du masque circulaire et du contour de la phase
function createMoonMasks(illumination, phaseName) {
  const percentage = Math.max(0, Math.min(100, Number(illumination)));
  const phase = phaseName.toLowerCase();

  const waxing =
    phase.includes("waxing") ||
    phase.includes("first quarter");

  const maskedFraction = (100 - percentage) / 100;

  if (maskedFraction <= 0) {
    return { image: "none", outline: "none" };
  }

  if (maskedFraction >= 1) {
    return {
      image: "linear-gradient(transparent, transparent)",
      outline: "none"
    };
  }

  // Solve the overlap of two equal circles to match the masked area.
  let lower = 0;
  let upper = 1;
  for (let i = 0; i < 32; i++) {
    const offset = (lower + upper) / 2;
    const overlap =
      (2 / Math.PI) *
      (Math.acos(offset) - offset * Math.sqrt(1 - offset * offset));

    if (overlap > maskedFraction) {
      lower = offset;
    } else {
      upper = offset;
    }
  }

  const direction = waxing ? -1 : 1;
  const center = `${50 + direction * ((lower + upper) / 2) * 100}%`;

  return {
    image: `radial-gradient(
      ellipse 50% 50% at ${center} 50%,
      transparent 99%,
      black 100%
    )`,
    outline: `radial-gradient(
      ellipse 50% 50% at ${center} 50%,
      transparent 98.5%,
      black 99%,
      black 99.5%,
      transparent 100%
    )`
  };
}

// Affichage de la lune
function displayMoon(element, moon) {
  const percentage = Math.max(
    0,
    Math.min(100, Number(moon.illumination) || 0)
  );

  const masks = createMoonMasks(percentage, moon.name);

  element.innerHTML = `
    <div class="moon-visual">
      <div
        class="moon-image-mask"
        style="
          -webkit-mask-image: ${masks.image};
          mask-image: ${masks.image};
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-size: 100% 100%;
          mask-size: 100% 100%;
        "
      >
        <img class="moon-image" src="${MOON_IMAGE}" alt="Lune">
      </div>
      <div
        class="moon-phase-outline"
        aria-hidden="true"
        style="
          -webkit-mask-image: ${masks.outline};
          mask-image: ${masks.outline};
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-size: 100% 100%;
          mask-size: 100% 100%;
        "
      ></div>
    </div>
  `;

  const caption = element.closest(".ch05-scene")?.querySelector(".ch05-texte-fin");
  if (caption) {
    caption.textContent = `Au-dessus d’eux, la Lune était éclairée à ${percentage} %; sa phase était « ${nomPhaseFrancais(moon.name)} ».`;
  }
}


// ------------------------------------------------------------------
// Création du média du chapitre
// ------------------------------------------------------------------
export function createMedia(chapter) {
  return `
    <!-- La scène : la « boîte » qui reste épinglée à l'écran pendant le défilement -->
    <div class="ch05-scene" role="img" aria-label="Kiyo avoue à Shin qu'elle vient de la lune">
      <h3 class="ch05-intro-title ch05-title-morph">
        <span class="ch05-titre-jp" lang="ja">月への郷愁</span>
        <span class="ch05-titre-fr">La nostalgie de la Lune</span>
      </h3>

      <!-- Les 5 images, l'une sur l'autre. Elles apparaissent dans l'ordre en défilant. -->
      <!-- Scène 1 : Kiyo au bord de l'étang, sous la grande lune -->
      <img class="ch05-image ch05-scene-1" src="documentation/medias/chap-05/chap5_scene1.webp" alt="">
      <!-- Scène 2 : Shin la trouve sur la colline, Kiyo debout devant la lune -->
      <img class="ch05-image ch05-scene-3" src="documentation/medias/chap-05/chap5_scene3.webp" alt="">
      <!-- Scène 3 bis : Kiyo s'explique, face à Shin -->
      <img class="ch05-image ch05-scene-explication" src="documentation/medias/chap-05/chap5_scene3_explication.webp" alt="">
      <!-- Scène 4 : les mains jointes devant la lune -->
      <img class="ch05-image ch05-scene-4" src="documentation/medias/chap-05/chap5_scene4.webp" alt="">
      <!-- Scène 5 : le paysage, avec les personnages sur un calque indépendant -->
      <img class="ch05-image ch05-scene-5" src="documentation/medias/chap-05/backgroun_lune.webp" alt="">
      <div class="ch05-personnage-lune-layer" aria-hidden="true">
        <img
          class="ch05-personnage-lune"
          src="documentation/medias/chap-05/personnage_lune.webp"
          alt=""
        >
      </div>

      <!-- Les textes sont sur des rouleaux de papier (classe « ch05-rouleau », style dans ch-05.css) ;
           chaque phrase (.ch05-ligne) apparaît l'une après l'autre.
           Quand un texte est long, il est coupé en plusieurs rouleaux (a, b) au même endroit. -->

      <!-- Scène 1 (l'étang) : en bas à gauche, sur l'étang et les pierres -->
      <div class="ch05-rouleau ch05-texte-1 ch05-texte-1a">
        <p class="ch05-ligne">Au printemps suivant, Kiyo changea. Elle, déjà si calme, devint plus silencieuse encore.</p>
        <p class="ch05-ligne">Chaque soir, elle allait s’asseoir au bord du petit étang, derrière la maison, et restait longtemps les yeux levés vers la lune, perdue dans une pensée que personne ne pouvait atteindre.</p>
      </div>
      <div class="ch05-rouleau ch05-texte-1 ch05-texte-1b">
        <p class="ch05-ligne">Les semaines passèrent, et son regard devenait chaque jour plus lointain.</p>
        <p class="ch05-ligne">Elle souriait encore, parfois, mais d’un sourire qui ne semblait plus tout à fait lui appartenir.</p>
      </div>

      <!-- Scène 2 (sur la colline) : en bas à droite, sur la prairie -->
      <div class="ch05-rouleau ch05-texte-3 ch05-texte-3a">
        <p class="ch05-ligne">Un soir d’été, Shin la chercha partout. Il la trouva enfin seule sur la colline, debout face à la lune, ses longs cheveux soulevés par le vent.</p>
      </div>
      <div class="ch05-rouleau ch05-texte-3 ch05-texte-3b">
        <p class="ch05-ligne">Quand il s’approcha, elle se retourna lentement et, pour la première fois, lui dit la vérité.</p>
        <p class="ch05-ligne">Elle venait de la lune.</p>
      </div>

      <!-- Scène 3 (Kiyo s'explique) : en bas, au centre, sur la prairie entre Shin et Kiyo -->
      <div class="ch05-rouleau ch05-texte-explication ch05-texte-explication-a">
        <p class="ch05-ligne">Là-haut, personne ne pleurait, personne ne riait, et personne ne craignait de perdre ceux qu’il aimait.</p>
        <p class="ch05-ligne">Un jour, elle avait regardé la Terre trop longtemps, et elle avait voulu savoir ce que l’on ressentait ici.</p>
      </div>
      <div class="ch05-rouleau ch05-texte-explication ch05-texte-explication-b">
        <p class="ch05-ligne">Pour la punir, les siens l’avaient envoyée parmi les hommes, cachée dans une tige de bambou.</p>
        <p class="ch05-ligne">Sa peine prendrait fin à la pleine lune du huitième mois : ce soir-là, ils viendraient la chercher.</p>
      </div>

      <!-- Scène 4 (les mains) : en haut à gauche, dans le ciel à côté de Shin -->
      <div class="ch05-rouleau ch05-texte-4 ch05-texte-4a">
        <p class="ch05-ligne">Shin resta longtemps silencieux. Il chercha quelque chose à dire, quelque chose à faire, mais il n’y avait rien.</p>
      </div>
      <div class="ch05-rouleau ch05-texte-4 ch05-texte-4b">
        <p class="ch05-ligne">Il n’était qu’un coupeur de bambou, et contre ceux de la lune, ses mains ne valaient pas plus que celles d’un enfant.</p>
      </div>
      <div class="ch05-rouleau ch05-texte-4 ch05-texte-4c">
        <p class="ch05-ligne">Impuissant, il prit simplement la main de Kiyo et la garda dans la sienne.</p>
      </div>

      <!-- Scène 5 (vus de dos) : en haut à gauche, dans le grand ciel -->
      <div class="ch05-rouleau ch05-texte-5 ch05-texte-5a">
        <p class="ch05-ligne">Ils s’assirent dans l’herbe, face à la lune, et elle posa la tête sur son épaule. Lorsqu’elle était sortie du bambou, elle ne savait rien ressentir.</p>
        <p class="ch05-ligne">C’était lui qui lui avait tout appris : la curiosité, la joie, la peur, et cette douleur qu’elle éprouvait maintenant à l’idée de partir.</p>
      </div>
      <div class="ch05-rouleau ch05-texte-5 ch05-texte-5b">
        <p class="ch05-ligne">Ceux de la lune avaient cru la punir.</p>
        <p class="ch05-ligne">Sans le savoir, ils lui avaient offert ce qu’elle avait vécu de plus beau.</p>
      </div>

      <!-- Fin du chapitre : les données de la lune réelle remplacent ce texte après leur chargement -->
      <p class="ch05-texte ch05-texte-fin">Au-dessus d’eux, la Lune brillait dans le ciel.</p>

      <!-- La lune de l'API (remplie par displayMoon), visible pendant la scène finale -->
      <div class="lune ch05-lune">
        <div class="moon-phase"></div>
      </div>
    </div>
  `;
}


export function animate(section, chapter) {
  // q(".classe") cherche seulement DANS ce chapitre
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();
  const scene = section.querySelector(".ch05-scene");

  // --- La vraie lune : chargement lorsque le chapitre approche de l'écran ---
  const moonElement = section.querySelector(".moon-phase");

  if (moonElement) {
    const observer = new IntersectionObserver(async (entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return;

      observer.disconnect();

      try {
        const moon = await loadMoon();

        displayMoon(moonElement, {
          name: moon.phase.name,
          illumination: moon.phase.illumination_percent
        });

      } catch (error) {
        console.error("Erreur API lunaire :", error);
        displayMoon(moonElement, fallbackMoon);
      }
    }, {
      rootMargin: "200px"
    });

    observer.observe(section);
  }

  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // --- Morph du titre : le japonais devient le français ---
    // t = 0 : japonais / t = 1 : français
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      toggleClass: { targets: "html", className: "ch05-title-active" },
    });

    const titleMorph = { t: 0 };
    const flouTitre = (value) => (value <= 0 ? 20 : Math.min(8 / value - 8, 20));

    function appliquerMorphTitre() {
      gsap.set(q(".ch05-titre-jp"), {
        filter: `blur(${flouTitre(1 - titleMorph.t)}px)`,
        opacity: 1 - titleMorph.t,
      });
      gsap.set(q(".ch05-titre-fr"), {
        filter: `blur(${flouTitre(titleMorph.t)}px)`,
        opacity: titleMorph.t,
      });
    }

    // État de départ : japonais net, français caché et flou
    gsap.set(q(".ch05-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch05-titre-fr"), { opacity: 0, filter: "blur(20px)" });
    // Les rouleaux sont enroulés au départ (largeur 0, ils se dérouleront depuis la gauche)
    gsap.set(q(".ch05-rouleau"), { "--roll-progress": 0, "--roll-origin": "left center" });
    // Les lignes de texte sont cachées au départ
    gsap.set(q(".ch05-ligne"), { opacity: 0 });
    // La vraie lune est cachée au départ, et centrée avec xPercent / yPercent
    // (elle reste bien centrée même quand son contenu change après le chargement)
    gsap.set(q(".ch05-lune"), { autoAlpha: 0, xPercent: -50, yPercent: -50 });

    // --- La timeline liée au défilement ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch05-scene"),
        start: "top top",
        end: "+=2900%",            // 6 images, beaucoup de texte et la vraie lune à la fin
        pin: true,
        scrub: 2,
        invalidateOnRefresh: true,
        toggleClass: {
          targets: "html",
          className: "ch05-background-pinned",
        },
      },
    });

    // ----- TITRE : visible dès l'arrivée, passe au français, puis disparaît -----
    tl.to(q(".ch05-intro-title"), { opacity: 1, duration: 7 })                 // pause en japonais
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch05-intro-title"), { opacity: 1, duration: 8 })                 // pause en français
      .to(q(".ch05-intro-title"), { opacity: 0, duration: 3 })

      // ----- SCÈNE 1 : Kiyo au bord de l'étang -----
      .to(q(".ch05-scene-1"), { opacity: 1, duration: 8 })
      .to(q(".ch05-texte-1a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-1a .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-1a"), { "--roll-progress": 1, duration: 8 })   // pause : le temps de lire
      .to(q(".ch05-texte-1a .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-1a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      // Deuxième rouleau, au même endroit : il se déplie quand on continue de défiler
      .to(q(".ch05-texte-1b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-1b .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-1b"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch05-texte-1b .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-1b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 2 : Shin la trouve sur la colline -----
      // La scène 1 disparaît pendant que la scène 2 apparaît (même étiquette = en même temps)
      .add("scene-3")
      .to(q(".ch05-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch05-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .to(q(".ch05-texte-3a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-3a .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-3a"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch05-texte-3a .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-3a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch05-texte-3b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-3b .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-3b"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch05-texte-3b .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-3b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 3 : Kiyo s'explique -----
      .add("scene-explication")
      .to(q(".ch05-scene-3"), { autoAlpha: 0, duration: 2 }, "scene-explication")
      .to(q(".ch05-scene-explication"), { opacity: 1, duration: 2 }, "scene-explication")
      .to(q(".ch05-texte-explication-a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-explication-a .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-explication-a"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch05-texte-explication-a .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-explication-a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch05-texte-explication-b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-explication-b .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-explication-b"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch05-texte-explication-b .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-explication-b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 4 : les mains jointes -----
      .add("scene-4")
      .to(q(".ch05-scene-explication"), { autoAlpha: 0, duration: 2 }, "scene-4")
      .to(q(".ch05-scene-4"), { opacity: 1, duration: 2 }, "scene-4")
      .to(q(".ch05-texte-4a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-4a .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-4a"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch05-texte-4a .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-4a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch05-texte-4b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-4b .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-4b"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch05-texte-4b .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-4b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch05-texte-4c"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-4c .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-4c"), { "--roll-progress": 1, duration: 5 })   // pause : le temps de lire
      .to(q(".ch05-texte-4c .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-4c"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 5 : la tête sur son épaule -----
      .add("scene-5")
      .to(q(".ch05-scene-4"), { autoAlpha: 0, duration: 2 }, "scene-5")
      .to(q(".ch05-scene-5"), { opacity: 1, duration: 2 }, "scene-5")
      .fromTo(q(".ch05-lune"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 3 }, "scene-5")
      .fromTo(q(".ch05-personnage-lune-layer"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 3 }, "scene-5")
      .to(q(".ch05-texte-5a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-5a .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-5a"), { "--roll-progress": 1, duration: 8 })   // pause : le temps de lire
      .to(q(".ch05-texte-5a .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-5a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      .to(q(".ch05-texte-5b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch05-texte-5b .ch05-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch05-texte-5b"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch05-texte-5b .ch05-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch05-texte-5b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- FIN : la dernière image, la phrase et les données de la lune apparaissent ensemble -----
      .add("fin")
      .to(q(".ch05-scene-5"), { scale: 1.06, duration: 10, ease: "none" }, "fin")
      .to(q(".ch05-lune"), {
        scale: 1.06,
        y: () => -scene.clientHeight * 0.015,
        duration: 10,
        ease: "none"
      }, "fin")
      .to(q(".ch05-personnage-lune-layer"), { scale: 1.06, duration: 10, ease: "none" }, "fin")
      .to(q(".ch05-texte-fin"), { opacity: 1, duration: 2 }, "fin+=1")
      .to(q(".ch05-texte-fin"), { opacity: 1, duration: 8 }, "fin+=3");
  });
}