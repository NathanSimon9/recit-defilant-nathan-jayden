// Chapitre 6 : La nuit du départ

export function createMedia(chapter) {
  return `
    <!-- La scène qui reste fixée à l'écran pendant qu'on défile -->
    <div class="ch06-scene" role="img" aria-label="Les êtres de la lune viennent chercher Kiyo">
      <h3 class="ch06-intro-title ch06-title-morph">
        <span class="ch06-titre-jp" lang="ja">旅立ちの夜</span>
        <span class="ch06-titre-fr">La nuit du départ</span>
      </h3>

      <!-- Mes 5 images, empilées. Elles apparaissent l'une après l'autre. -->
      <!-- Scène 1 : Ume serre Kiyo, le village attend dehors -->
      <img class="ch06-image ch06-scene-1" src="documentation/medias/chap-06/chap6_scene1.webp" alt="">
      <!-- Scène 2 : les êtres de la lune descendent sur un nuage -->
      <img class="ch06-image ch06-scene-2" src="documentation/medias/chap-06/chap6_scene2.webp" alt="">
      <!-- Scène 3 : Kiyo donne la fiole à Shin -->
      <img class="ch06-image ch06-scene-3" src="documentation/medias/chap-06/chap6_scene3.webp" alt="">
      <!-- Scène 4 : la robe de plumes -->
      <img class="ch06-image ch06-scene-4" src="documentation/medias/chap-06/chap6_scene4.webp" alt="">
      <!-- Scène 5 : le dernier regard -->
      <img class="ch06-image ch06-scene-5" src="documentation/medias/chap-06/chap6_scene5.webp" alt="">

      <!-- Les rouleaux : quand le texte est long, je le coupe en a et b au même endroit -->

      <!-- Scène 1 : en bas à droite, sur le plancher -->
      <div class="ch06-rouleau ch06-texte-1 ch06-texte-1a">
        <p class="ch06-ligne">Le soir de la pleine lune du huitième mois, tout le village se réunit autour de la maison d’Ume.</p>
        <p class="ch06-ligne">Les villageois allumèrent des torches tout autour du jardin.</p>
      </div>
      <div class="ch06-rouleau ch06-texte-1 ch06-texte-1b">
        <p class="ch06-ligne">Ume ferma les volets et serra Kiyo contre elle, comme lorsqu’elle était enfant.</p>
        <p class="ch06-ligne">Shin, lui, attendait dehors, devant la porte, parce qu’il ne pouvait pas être ailleurs.</p>
      </div>

      <!-- Scène 2 : en haut à gauche, sur l'arbre -->
      <div class="ch06-rouleau ch06-texte-2 ch06-texte-2a">
        <p class="ch06-ligne">Vers minuit, la lune devint si brillante que la nuit ressembla au jour.</p>
        <p class="ch06-ligne">Un nuage blanc en descendit, portant des êtres vêtus de lumière.</p>
      </div>
      <div class="ch06-rouleau ch06-texte-2 ch06-texte-2b">
        <p class="ch06-ligne">Les villageois voulurent avancer, mais leurs bras devinrent lourds. Les torches cessèrent de vaciller. Personne ne pouvait plus bouger, pas même Shin.</p>
        <p class="ch06-ligne">Seule Kiyo, sortie sur le seuil, levait calmement les yeux vers eux.</p>
      </div>

      <!-- Scène 3 : en haut à gauche, sur le toit -->
      <div class="ch06-rouleau ch06-texte-3 ch06-texte-3a">
        <p class="ch06-ligne">Les êtres célestes tendirent à Kiyo une robe de plumes. Mais avant de la revêtir, elle s’avança jusqu’à Shin et glissa dans ses mains une petite fiole.</p>
        <p class="ch06-ligne">Elle y avait recueilli ses propres larmes, les seules qu’elle eût jamais versées.</p>
      </div>
      <div class="ch06-rouleau ch06-texte-3 ch06-texte-3b">
        <p class="ch06-ligne">Chez les siens, où personne ne ressentait rien, une larme était plus rare que tous les trésors du monde, et l’on disait qu’elle offrait une vie sans fin.</p>
        <p class="ch06-ligne">Sur la fiole, elle avait collé la feuille d’érable rouge. Elle voulait qu’il vive assez longtemps pour la revoir un jour.</p>
      </div>

      <!-- Scène 4 : en haut, entre le toit et la lune -->
      <div class="ch06-rouleau ch06-texte-4 ch06-texte-4a">
        <p class="ch06-ligne">Puis on posa la robe de plumes sur ses épaules.</p>
        <p class="ch06-ligne">Dès qu’elle la toucha, toute la tristesse de la Terre quitta son visage, et son regard redevint calme, lointain, comme au premier jour dans le bambou.</p>
      </div>
      <div class="ch06-rouleau ch06-texte-4 ch06-texte-4b">
        <p class="ch06-ligne">Elle s’avança sur le chemin de nuage sans se retourner vers Ume, qui pleurait derrière la porte.</p>
      </div>

      <!-- Scène 5 : en haut à gauche, dans le ciel violet -->
      <div class="ch06-rouleau ch06-texte-5">
        <p class="ch06-ligne">Mais juste avant de disparaître dans la lumière, Kiyo s’arrêta.</p>
        <p class="ch06-ligne">Pendant un instant, sans savoir pourquoi, elle se retourna une dernière fois vers Shin.</p>
      </div>
    </div>
  `;
}


export function animate(section, chapter) {
  // q() cherche seulement dans mon chapitre
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Les animations se lancent seulement si la personne n'a pas demandé moins d'animations
  mm.add("(prefers-reduced-motion: no-preference)", () => {

    // Ajoute une classe sur <html> tant que le chapitre est à l'écran
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      toggleClass: { targets: "html", className: "ch06-title-active" },
    });

    // Le titre passe du japonais au français : t va de 0 à 1
    const titleMorph = { t: 0 };
    const flouTitre = (value) => (value <= 0 ? 20 : Math.min(8 / value - 8, 20));

    function appliquerMorphTitre() {
      gsap.set(q(".ch06-titre-jp"), {
        filter: `blur(${flouTitre(1 - titleMorph.t)}px)`,
        opacity: 1 - titleMorph.t,
      });
      gsap.set(q(".ch06-titre-fr"), {
        filter: `blur(${flouTitre(titleMorph.t)}px)`,
        opacity: titleMorph.t,
      });
    }

    // Au départ : japonais visible, français caché
    gsap.set(q(".ch06-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch06-titre-fr"), { opacity: 0, filter: "blur(20px)" });
    // Les rouleaux sont fermés et s'ouvriront depuis la gauche
    gsap.set(q(".ch06-rouleau"), { "--roll-progress": 0, "--roll-origin": "left center" });
    // Les phrases sont cachées
    gsap.set(q(".ch06-ligne"), { opacity: 0 });

    // La timeline avance quand on défile
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch06-scene"),
        start: "top top",
        end: "+=2600%",            // assez long pour 5 images et beaucoup de texte
        pin: true,
        scrub: 2,
        toggleClass: {
          targets: "html",
          className: "ch06-background-pinned",
        },
      },
    });

    // Le titre
    tl.to(q(".ch06-intro-title"), { opacity: 1, duration: 7 })                 // pause en japonais
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch06-intro-title"), { opacity: 1, duration: 8 })                 // pause en français
      .to(q(".ch06-intro-title"), { opacity: 0, duration: 3 })

      // Scène 1 : l'attente
      .to(q(".ch06-scene-1"), { opacity: 1, duration: 8 })
      // Premier rouleau : il s'ouvre, on lit, il se ferme
      .to(q(".ch06-texte-1a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-1a .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-1a"), { "--roll-progress": 1, duration: 6 })   // pause pour lire
      .to(q(".ch06-texte-1a .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-1a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      // Deuxième rouleau, au même endroit
      .to(q(".ch06-texte-1b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-1b .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-1b"), { "--roll-progress": 1, duration: 6 })   // pause pour lire
      .to(q(".ch06-texte-1b .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-1b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })

      // Scène 2 : le nuage de lumière. Les deux images changent en même temps.
      .add("scene-2")
      .to(q(".ch06-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch06-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      .to(q(".ch06-texte-2a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-2a .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-2a"), { "--roll-progress": 1, duration: 6 })   // pause pour lire
      .to(q(".ch06-texte-2a .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-2a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch06-texte-2b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-2b .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-2b"), { "--roll-progress": 1, duration: 7 })   // pause pour lire
      .to(q(".ch06-texte-2b .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-2b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })

      // Scène 3 : la fiole
      .add("scene-3")
      .to(q(".ch06-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch06-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .to(q(".ch06-texte-3a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-3a .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-3a"), { "--roll-progress": 1, duration: 7 })   // pause pour lire
      .to(q(".ch06-texte-3a .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-3a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch06-texte-3b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-3b .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-3b"), { "--roll-progress": 1, duration: 8 })   // pause plus longue, le texte est long
      .to(q(".ch06-texte-3b .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-3b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })

      // Scène 4 : la robe de plumes
      .add("scene-4")
      .to(q(".ch06-scene-3"), { autoAlpha: 0, duration: 2 }, "scene-4")
      .to(q(".ch06-scene-4"), { opacity: 1, duration: 2 }, "scene-4")
      .to(q(".ch06-texte-4a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-4a .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-4a"), { "--roll-progress": 1, duration: 7 })   // pause pour lire
      .to(q(".ch06-texte-4a .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-4a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch06-texte-4b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-4b .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-4b"), { "--roll-progress": 1, duration: 5 })   // pause pour lire
      .to(q(".ch06-texte-4b .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-4b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })

      // Scène 5 : le dernier regard
      .add("scene-5")
      .to(q(".ch06-scene-4"), { autoAlpha: 0, duration: 2 }, "scene-5")
      .to(q(".ch06-scene-5"), { opacity: 1, duration: 2 }, "scene-5")
      .to(q(".ch06-texte-5"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch06-texte-5 .ch06-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch06-texte-5"), { "--roll-progress": 1, duration: 7 })   // pause pour lire
      .to(q(".ch06-texte-5 .ch06-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch06-texte-5"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })

      // Fin : zoom très lent vers Kiyo et la lune (en haut à droite de l'image)
      .to(q(".ch06-scene-5"), { scale: 1.06, transformOrigin: "70% 30%", duration: 8, ease: "none" })
      // La dernière image reste un peu avant le chapitre suivant
      .to(q(".ch06-scene-5"), { opacity: 1, duration: 2 });
  });
}