// Chapitre 2 : une enfant extraordinaire

export function createMedia(chapter) {
  // Les 110 images de l'animation : on crée les <img> avec une boucle
  // (comme le rideau du chapitre 1) au lieu de les écrire à la main.
  // padStart(3, "0") transforme 0 en "000", 7 en "007", 42 en "042".
  // style="--i: ..." donne à chaque image son numéro (comme --rideau-scale au chapitre 1) :
  // le CSS s'en sert pour savoir QUAND l'afficher.
  const spriteFrames = Array.from({ length: 110 }, (_, i) => {
    const index = String(i).padStart(3, "0");
    return `<img class="ch02-sprite-frame" style="--i: ${i};" src="documentation/medias/spritesheet/spritesheet${index}.jpg" alt="">`;
  }).join("");

  return `
    <!-- Le grand titre (position: fixed dans le CSS, au centre de l'écran) -->
    <h3 class="ch02-intro-title">Une enfant extraordinaire</h3>

    <!-- La scène : la « boîte » qui reste épinglée à l'écran pendant le défilement -->
    <div class="ch02-scene" role="img" aria-label="Shin fait découvrir le monde à Kiyo">

      <!-- Les 3 scènes, l'une sur l'autre. Elles apparaissent dans l'ordre en défilant. -->
      <img class="ch02-image ch02-scene-1" src="documentation/medias/chap2_scene1.png" alt="">
      <img class="ch02-image ch02-scene-2" src="documentation/medias/chap2_scene2.png" alt="">
      <!-- Scène 3 : l'animation image par image avec tes 110 images.
           Les 110 images sont empilées au même endroit ; une seule est visible à la fois. -->
      <div class="ch02-image ch02-scene-3 ch02-sprite" role="img" aria-label="Kiyo et Shin sous le cerisier">
        ${spriteFrames}
      </div>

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



export function animate(section, chapter) {

  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();


  mm.add("(prefers-reduced-motion: no-preference)", () => {

    gsap.to(q(".ch02-intro-title"), {
      textShadow:
        "0 0 1.5rem rgb(99, 216, 255), 0 0 4rem rgb(88, 241, 255), 0 0 8rem rgba(110, 170, 255, 0.9)",
      duration: 4,
      repeat: -1,       
      yoyo: true,       
      ease: "sine.inOut",
    });

    const morph = { t: 0 };
    const flou = (f) => (f <= 0 ? 30 : Math.min(8 / f - 8, 30));

    const opacite = (f) => Math.pow(f, 0.4);
    function appliquerMorph() {
      gsap.set(q(".ch02-texte-jp"), { filter: `blur(${flou(1 - morph.t)}px)`, opacity: opacite(1 - morph.t) });
      gsap.set(q(".ch02-texte-fr"), { filter: `blur(${flou(morph.t)}px)`, opacity: opacite(morph.t) });
    }


    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch02-scene"),
        start: "top top",         
        end: "+=600%",           
        pin: true,                
        scrub: 2,                  
        toggleClass: {            
          targets: "html",        
          className: "ch02-background-pinned",
        },
      },
    });


    tl.from(q(".ch02-intro-title"), { opacity: 0, duration: 1.5 })          
      .to(q(".ch02-intro-title"), { opacity: 1, duration: 3 })             
      .to(q(".ch02-intro-title"), { opacity: 0, scale: 0.85, duration: 2 })  


      .to(q(".ch02-scene-1"), { opacity: 1, duration: 2 })
      .to(q(".ch02-texte-1"), { opacity: 1, duration: 1 })
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-1"), { opacity: 0, duration: 1, delay: 1 })


      .add("scene-2")
      .to(q(".ch02-scene-1"), { autoAlpha: 0, duration: 2 }, "scene-2")
      .to(q(".ch02-scene-2"), { opacity: 1, duration: 2 }, "scene-2")
      .set(morph, { t: 0, onUpdate: appliquerMorph })                       
      .to(q(".ch02-texte-2"), { opacity: 1, duration: 1 })
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-2"), { opacity: 0, duration: 1, delay: 1 })

      .add("scene-3")
      .to(q(".ch02-scene-2"), { autoAlpha: 0, duration: 2 }, "scene-3")
      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 }, "scene-3")
      .set(morph, { t: 0, onUpdate: appliquerMorph })
      .to(q(".ch02-texte-3"), { opacity: 1, duration: 1 })
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-3"), { opacity: 0, duration: 1, delay: 1 })

      .set(morph, { t: 0, onUpdate: appliquerMorph })
      .to(q(".ch02-texte-final"), { opacity: 1, duration: 1 })
      .to(q(".ch02-texte-final"), { opacity: 1, duration: 2 })              
      .to(morph, { t: 1, duration: 1.5, ease: "none", onUpdate: appliquerMorph })
      .to(q(".ch02-texte-final"), { opacity: 0, duration: 1, delay: 1 })


      .to(q(".ch02-scene-3"), { opacity: 1, duration: 2 });                 
  });
}