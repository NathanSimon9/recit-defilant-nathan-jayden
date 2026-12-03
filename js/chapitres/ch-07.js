// Chapitre 7 : le souvenir éternel (Nathan et Jayden)

export function createMedia(chapter) {
  return `
    <!-- La scène : la « boîte » qui reste épinglée à l'écran pendant le défilement -->
    <div class="ch07-scene" role="img" aria-label="Shin rend les larmes de Kiyo au ciel, au sommet du mont Fuji">
      <h3 class="ch07-intro-title ch07-title-morph">
        <span class="ch07-titre-jp" lang="ja">永遠の思い出</span>
        <span class="ch07-titre-fr">Le souvenir éternel</span>
      </h3>

      <!-- Les 5 images, l'une sur l'autre. Elles apparaissent dans l'ordre en défilant. -->
      <!-- Scène 1 : Shin seul sur la véranda, la fiole à la main -->
      <img class="ch07-image ch07-scene-1" src="documentation/medias/chap-07/chap7_scene1.webp" alt="">
      <!-- Scène 2 : le voyage vers la montagne -->
      <img class="ch07-image ch07-scene-2" src="documentation/medias/chap-07/chap7_scene2.webp" alt="">
      <!-- Scène 3 : le feu au sommet, sous la lune -->
      <img class="ch07-image ch07-scene-3" src="documentation/medias/chap-07/chap7_scene3.webp" alt="">
      <!-- Scène 4 : le mont Fuji et sa fumée, autrefois -->
      <img class="ch07-image ch07-scene-4" src="documentation/medias/chap-07/chap7_scene4.webp" alt="">
      <!-- Scène 5 : le mont Fuji aujourd'hui (fin du récit) -->
      <img class="ch07-image ch07-scene-5" src="documentation/medias/chap-07/chap7_scene5.webp" alt="">

      <!-- Les textes sont sur des rouleaux de papier (classe « ch07-rouleau », style dans ch-07.css) ;
           chaque phrase (.ch07-ligne) apparaît l'une après l'autre. -->

      <!-- Scène 1 : en bas à gauche, sur l'herbe et les feuilles -->
      <div class="ch07-rouleau ch07-texte-1">
        <p class="ch07-ligne">Les jours suivants, Shin ne quitta plus la petite fiole. Il aurait pu la boire et vivre pour toujours.</p>
        <p class="ch07-ligne">Mais vivre éternellement dans un monde où Kiyo n’était plus, ce n’était pas vivre.</p>
      </div>

      <!-- Scène 2 : en haut à gauche, dans le grand ciel -->
      <div class="ch07-rouleau ch07-texte-2">
        <p class="ch07-ligne">Il chercha une montagne si haute qu’on disait pouvoir y toucher la lune.</p>
        <p class="ch07-ligne">Les anciens lui parlèrent d’un sommet blanc, très loin, au pays de Suruga. Il marcha des jours entiers.</p>
      </div>

      <!-- Scène 3 : en bas à gauche, sur la mer de nuages -->
      <div class="ch07-rouleau ch07-texte-3">
        <p class="ch07-ligne">Arrivé au sommet, dans la neige, il alluma un feu.</p>
        <p class="ch07-ligne">Il garda la feuille d’érable contre son cœur et versa les larmes de Kiyo dans les flammes. Une fumée blanche monta vers la lune, comme si ses larmes rentraient chez elle.</p>
      </div>

      <!-- Scène 4 : en haut à gauche, dans le ciel de nuit -->
      <div class="ch07-rouleau ch07-texte-4 ch07-texte-4a">
        <p class="ch07-ligne">Shin redescendit de la montagne et vécut une vie simple, une vie d’homme.</p>
        <p class="ch07-ligne">Chaque soir de pleine lune, la feuille rouge à la main, il levait les yeux vers le ciel.</p>
      </div>
      <div class="ch07-rouleau ch07-texte-4 ch07-texte-4b">
        <p class="ch07-ligne">On raconte que c’est pour cela qu’on appelle cette montagne le mont Fuji, la montagne de l’immortalité.</p>
      </div>

      <!-- Scène 5 : en bas à droite, sur la ville -->
      <div class="ch07-rouleau ch07-texte-5">
        <p class="ch07-ligne">Des siècles ont passé. Les villages sont devenus des villes, et des trains glissent aujourd’hui au pied de la montagne.</p>
        <p class="ch07-ligne">Mais certains soirs, un long nuage blanc s’accroche encore au sommet du Fuji et s’étire vers la lune, comme si la fumée de Shin n’avait jamais cessé de monter.</p>
      </div>

      <!-- Fin du récit : texte simple, sans parchemin, dans le ciel à droite -->
      <p class="ch07-texte ch07-texte-fin">
        La vie n’a pas besoin d’être éternelle pour être précieuse. Elle est précieuse parce qu’on l’a partagée.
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
      toggleClass: { targets: "html", className: "ch07-title-active" },
    });

    const titleMorph = { t: 0 };
    const flouTitre = (value) => (value <= 0 ? 20 : Math.min(8 / value - 8, 20));

    function appliquerMorphTitre() {
      gsap.set(q(".ch07-titre-jp"), {
        filter: `blur(${flouTitre(1 - titleMorph.t)}px)`,
        opacity: 1 - titleMorph.t,
      });
      gsap.set(q(".ch07-titre-fr"), {
        filter: `blur(${flouTitre(titleMorph.t)}px)`,
        opacity: titleMorph.t,
      });
    }

    // État de départ : japonais net, français caché et flou
    gsap.set(q(".ch07-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch07-titre-fr"), { opacity: 0, filter: "blur(20px)" });
    // Les rouleaux sont enroulés au départ (largeur 0, ils se dérouleront depuis la gauche)
    gsap.set(q(".ch07-rouleau"), { "--roll-progress": 0, "--roll-origin": "left center" });
    // Les lignes de texte sont cachées au départ
    gsap.set(q(".ch07-ligne"), { opacity: 0 });

    // --- La timeline liée au défilement ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch07-scene"),
        start: "top top",
        end: "+=2400%",            // 5 images, le texte et la phrase finale
        pin: true,
        scrub: 2,
        toggleClass: {
          targets: "html",
          className: "ch07-background-pinned",
        },
      },
    });

    // ----- TITRE : visible dès l'arrivée, passe au français, puis disparaît -----
    tl.to(q(".ch07-intro-title"), { opacity: 1, duration: 7 })                 // pause en japonais
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch07-intro-title"), { opacity: 1, duration: 8 })                 // pause en français
      .to(q(".ch07-intro-title"), { opacity: 0, duration: 3 })

      // ----- SCÈNE 1 : la fiole -----
      .to(q(".ch07-scene-1"), { opacity: 1, duration: 8 })
      .to(q(".ch07-texte-1"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch07-texte-1 .ch07-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch07-texte-1"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch07-texte-1 .ch07-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch07-texte-1"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 2 : le voyage -----
      // La scène 1 disparaît pendant que la scène 2 apparaît (même étiquette = en même temps)
      .add("scene-2")
      .to(q(".ch07-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch07-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      .to(q(".ch07-texte-2"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch07-texte-2 .ch07-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch07-texte-2"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch07-texte-2 .ch07-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch07-texte-2"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 3 : le feu au sommet -----
      .add("scene-3")
      .to(q(".ch07-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch07-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .to(q(".ch07-texte-3"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch07-texte-3 .ch07-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch07-texte-3"), { "--roll-progress": 1, duration: 8 })   // pause : le temps de lire
      .to(q(".ch07-texte-3 .ch07-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch07-texte-3"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 4 : le mont Fuji, autrefois -----
      .add("scene-4")
      .to(q(".ch07-scene-3"), { autoAlpha: 0, duration: 2 }, "scene-4")
      .to(q(".ch07-scene-4"), { opacity: 1, duration: 2 }, "scene-4")
      .to(q(".ch07-texte-4a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch07-texte-4a .ch07-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch07-texte-4a"), { "--roll-progress": 1, duration: 7 })   // pause : le temps de lire
      .to(q(".ch07-texte-4a .ch07-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch07-texte-4a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule
      // Deuxième rouleau, au même endroit : il se déplie quand on continue de défiler
      .to(q(".ch07-texte-4b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch07-texte-4b .ch07-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch07-texte-4b"), { "--roll-progress": 1, duration: 6 })   // pause : le temps de lire
      .to(q(".ch07-texte-4b .ch07-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch07-texte-4b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- SCÈNE 5 : le mont Fuji aujourd'hui -----
      .add("scene-5")
      .to(q(".ch07-scene-4"), { autoAlpha: 0, duration: 2 }, "scene-5")
      .to(q(".ch07-scene-5"), { opacity: 1, duration: 2 }, "scene-5")
      .to(q(".ch07-texte-5"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch07-texte-5 .ch07-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch07-texte-5"), { "--roll-progress": 1, duration: 8 })   // pause : le temps de lire
      .to(q(".ch07-texte-5 .ch07-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch07-texte-5"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule

      // ----- FIN DU RÉCIT : zoom très lent, la dernière phrase apparaît et reste -----
      .add("fin")
      .to(q(".ch07-scene-5"), { scale: 1.05, duration: 12, ease: "none" }, "fin")
      .to(q(".ch07-texte-fin"), { opacity: 1, duration: 3 }, "fin+=1")
      .to(q(".ch07-texte-fin"), { opacity: 1, duration: 8 });   // la phrase reste jusqu'à la fin du récit
  });
}