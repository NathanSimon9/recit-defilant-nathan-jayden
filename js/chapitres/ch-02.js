// Chapitre 2 : une enfant extraordinaire

export function createMedia(chapter) {
  // Les 110 images de l'animation : on crée les <img> avec une boucle
  // (comme le rideau du chapitre 1) au lieu de les écrire à la main.
  // padStart(3, "0") transforme 0 en "000", 7 en "007", 42 en "042".
  // style="--i: ..." donne à chaque image son numéro (comme --rideau-scale au chapitre 1) :
  // le CSS s'en sert pour savoir QUAND l'afficher.
  const spriteFrames = Array.from({ length: 110 }, (_, i) => {
    const index = String(i).padStart(3, "0");
    return `<img class="ch02-sprite-frame" style="--i: ${i};" src="documentation/medias/chap-02/spritesheet/spritesheet${index}.jpg" alt="">`;
  }).join("");

  return `
    <!-- Le grand titre (position: fixed dans le CSS, au centre de l'écran) -->
    <h3 class="ch02-intro-title ch02-title-morph">
      <span class="ch02-titre-jp" lang="ja">不思議な少女</span>
      <span class="ch02-titre-fr">Une enfant extraordinaire</span>
    </h3>

    <!-- La scène : la « boîte » qui reste épinglée à l'écran pendant le défilement -->
    <div class="ch02-scene" role="img" aria-label="Shin fait découvrir le monde à Kiyo">

      <!-- Les 3 scènes, l'une sur l'autre. Elles apparaissent dans l'ordre en défilant. -->
      <img class="ch02-image ch02-scene-1" src="documentation/medias/chap-02/chap2_scene1.png" alt="">
      <img class="ch02-image ch02-scene-2" src="documentation/medias/chap-02/chap2_scene2.png" alt="">
      <!-- Scène 3 : l'animation image par image avec tes 110 images.
           Les 110 images sont empilées au même endroit ; une seule est visible à la fois. -->
      <div class="ch02-image ch02-scene-3 ch02-sprite" role="img" aria-label="Kiyo et Shin sous le cerisier">
        ${spriteFrames}
      </div>

      <!-- Un texte par scène + le texte de la lune à la fin. -->
      <p class="ch02-texte ch02-texte-1">
        Kiyo ne ressent rien. Shin lui montre les pétales de cerisier.
      </p>
      <p class="ch02-texte ch02-texte-2">
        L’eau froide, puis une prune acide.
      </p>
      <p class="ch02-texte ch02-texte-3">
        Pendant l’orage, elle rit pour la première fois.
      </p>
      <p class="ch02-texte ch02-texte-final">
        Mais le soir, elle regarde la lune en silence.
      </p>
    </div>
  `;
}



export function animate(section, chapter) {

  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();


  mm.add("(prefers-reduced-motion: no-preference)", () => {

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

    gsap.set(q(".ch02-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch02-titre-fr"), { opacity: 0, filter: "blur(20px)" });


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


    tl.from(q(".ch02-intro-title"), { opacity: 0, duration: 3 })
      .to(q(".ch02-intro-title"), { opacity: 1, duration: 4 })
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch02-intro-title"), { opacity: 1, duration: 8 })
      .to(q(".ch02-intro-title"), { opacity: 0, duration: 3 })


      .to(q(".ch02-scene-1"), { opacity: 1, duration: 8 })
      .to(q(".ch02-texte-1"), { opacity: 1, duration: 8 })
      .to(q(".ch02-texte-1"), { opacity: 1, duration: 3 })
      .to(q(".ch02-texte-1"), { opacity: 0, duration: 1, delay: 1 })


      .add("scene-2")
      .to(q(".ch02-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch02-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      .to(q(".ch02-texte-2"), { opacity: 1, duration: 1 })
      .to(q(".ch02-texte-2"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-2"), { opacity: 0, duration: 1, delay: 1 })

      .add("scene-3")
      .to(q(".ch02-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .to(q(".ch02-texte-3"), { opacity: 1, duration: 1 })
      .to(q(".ch02-texte-3"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-3"), { opacity: 0, duration: 1, delay: 1 })

      .to(q(".ch02-texte-final"), { opacity: 1, duration: 1 })
      .to(q(".ch02-texte-final"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-final"), { opacity: 0, duration: 1, delay: 1 })


      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 });                 
  });
}