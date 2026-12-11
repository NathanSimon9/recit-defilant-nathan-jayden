// Chapitre 2 : Une enfant extraordinaire

export function createMedia(chapter) {
  // Je crée les 110 images de l'animation du cerisier avec une boucle
  // au lieu de les écrire une par une. --i donne son numéro à chaque image.
  const spriteFrames = Array.from({ length: 110 }, (_, i) => {
    const index = String(i).padStart(3, "0");
    return `<img class="ch02-sprite-frame" style="--i: ${i};" src="documentation/medias/chap-02/spritesheet/spritesheet${index}.webp" alt="">`;
  }).join("");

  return `
    <!-- La scène qui reste fixée à l'écran pendant qu'on défile -->
    <div class="ch02-scene" role="img" aria-label="Shin fait découvrir le monde à Kiyo">
      <h3 class="ch02-intro-title ch02-title-morph">
        <span class="ch02-titre-jp" lang="ja">不思議な少女</span>
        <span class="ch02-titre-fr">Une enfant extraordinaire</span>
      </h3>

      <!-- Mes 3 images, empilées. Elles apparaissent l'une après l'autre. -->
      <img class="ch02-image ch02-scene-1" src="documentation/medias/chap-02/chap2_scene1.webp" alt="">
      <img class="ch02-image ch02-scene-2" src="documentation/medias/chap-02/chap2_scene2.webp" alt="">
      <!-- Scène 3 : les 110 images du cerisier, une seule visible à la fois -->
      <div class="ch02-image ch02-scene-3 ch02-sprite" role="img" aria-label="Kiyo et Shin sous le cerisier">
        ${spriteFrames}
      </div>

      <!-- Scène 1 : deux rouleaux au même endroit, en haut au centre -->
      <div class="ch02-rouleau ch02-texte-1 ch02-texte-1a">
        <p class="ch02-ligne">La fillette ne venait d’aucune maison du village, et personne ne savait d’où elle venait.</p>
      </div>
      
      <div class="ch02-rouleau ch02-texte-1 ch02-texte-1b">
        <p class="ch02-ligne">Alors la vieille Ume lui prit les mains, les yeux brillants de joie.</p>
        <p class="ch02-ligne">Elle l’appela Kiyo, ce qui signifie pure et claire, et lui ouvrit sa porte.</p>
      </div>

      <!-- Scène 2 : texte simple, entre Kiyo et Shin -->
      <p class="ch02-texte ch02-texte-2">
        Dès lors, Shin revint chaque jour. Il voulait tout savoir d’elle : d’où venaient ses cheveux couleur de lune, et ce pays lointain dont elle ne parlait jamais.
      </p>
      <p class="ch02-texte ch02-texte-3 ch02-texte-3a">
        Kiyo ne riait jamais, et son visage semblait ne s’intéresser à rien.
      </p>
      <p class="ch02-texte ch02-texte-3 ch02-texte-3b">
        Pourtant, elle gardait chacun des petits trésors de Shin, alignés sur la véranda comme une précieuse collection : une fleur, un caillou lisse, une pomme de pin, une grue de papier…
      </p>

      <!-- Scène 3 : texte simple, à gauche dans le ciel -->
      <p class="ch02-texte ch02-texte-4">
        Les saisons passèrent. Chaque soir, sous le cerisier, Kiyo levait les yeux vers la lune et ne disait plus rien.
      </p>
      <p class="ch02-texte ch02-texte-final">
        Shin la regardait, intrigué. Pourquoi la fixait-elle ainsi, comme on regarde un endroit qu’on a quitté ? Il ne demandait rien. Il restait simplement assis à côté d’elle.
      </p>
    </div>
  `;
}

export function animate(section, chapter) {
  // q() cherche seulement dans mon chapitre
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Les animations se lancent seulement si la personne n'a pas demandé moins d'animations
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Le titre passe du japonais au français : t va de 0 à 1
    const titleMorph = { t: 0 };
    const flouTitre = (value) => (value <= 0 ? 20 : Math.min(8 / value - 8, 20));

    function appliquerMorphTitre() {
      gsap.set(q(".ch02-titre-jp"), {
        filter: `blur(${flouTitre(1 - titleMorph.t)}px)`,
        opacity: 1 - titleMorph.t,
      });
      gsap.set(q(".ch02-titre-fr"), {
        filter: `blur(${flouTitre(titleMorph.t)}px)`,
        opacity: titleMorph.t,
      });
    }

    // Au départ : japonais visible, français caché
    gsap.set(q(".ch02-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch02-titre-fr"), { opacity: 0, filter: "blur(20px)" });
    // Les rouleaux sont fermés et s'ouvriront depuis la gauche
    gsap.set(q(".ch02-rouleau"), { "--roll-progress": 0, "--roll-origin": "left center" });
    // Les phrases sont cachées
    gsap.set(q(".ch02-ligne"), { opacity: 0 });

    // La timeline avance quand on défile
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch02-scene"),
        start: "top top",
        end: "+=1200%",
        pin: true,
        scrub: 2,
        toggleClass: {
          targets: "html",
          className: "ch02-background-pinned",
        },
      },
    });

    // Le titre
    tl.to(q(".ch02-intro-title"), { opacity: 1, duration: 7 })
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch02-intro-title"), { opacity: 1, duration: 8 })
      .to(q(".ch02-intro-title"), { opacity: 0, duration: 3 })

      // Scène 1 : Ume accueille Kiyo
      .to(q(".ch02-scene-1"), { opacity: 1, duration: 8 })
      // Premier rouleau : il s'ouvre, on lit, il se ferme
      .to(q(".ch02-texte-1a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch02-texte-1a .ch02-ligne"), { opacity: 1, duration: 1 })
      .to(q(".ch02-texte-1a"), { "--roll-progress": 1, duration: 4 })   // pause pour lire
      .to(q(".ch02-texte-1a .ch02-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch02-texte-1a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      // Deuxième rouleau, au même endroit
      .to(q(".ch02-texte-1b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch02-texte-1b .ch02-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch02-texte-1b"), { "--roll-progress": 1, duration: 6 })   // pause pour lire
      .to(q(".ch02-texte-1b .ch02-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch02-texte-1b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })

      // Scène 2 : la véranda. Les deux images changent en même temps.
      .add("scene-2")
      .to(q(".ch02-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch02-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      // Textes simples : apparaît, pause, disparaît
      .to(q(".ch02-texte-2"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-2"), { opacity: 1, duration: 6 })   // pause pour lire
      .to(q(".ch02-texte-2"), { opacity: 0, duration: 2 })
      .to(q(".ch02-texte-3a"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-3a"), { opacity: 1, duration: 4 })   // pause pour lire
      .to(q(".ch02-texte-3a"), { opacity: 0, duration: 2 })
      .to(q(".ch02-texte-3b"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-3b"), { opacity: 1, duration: 6 })   // pause pour lire
      .to(q(".ch02-texte-3b"), { opacity: 0, duration: 2 })

      // Scène 3 : le soir sous le cerisier
      .add("scene-3")
      .to(q(".ch02-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .to(q(".ch02-texte-4"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-4"), { opacity: 1, duration: 6 })   // pause pour lire
      .to(q(".ch02-texte-4"), { opacity: 0, duration: 2 })
      .to(q(".ch02-texte-final"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-final"), { opacity: 1, duration: 8 })   // pause plus longue, c'est la fin
      .to(q(".ch02-texte-final"), { opacity: 0, duration: 2 })

      // La dernière image reste un peu avant le chapitre suivant
      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 });
  });
}