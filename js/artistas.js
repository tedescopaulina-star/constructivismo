// Diccionario con las biografías
const biografias = {
  "Vladimir Tatlin": `
    <h2>Vladimir Tatlin (1885 – 1953)</h2>
    <p>Pintor y arquitecto ruso, considerado uno de los fundadores del Constructivismo. 
    Su obra más icónica es el <strong>Monumento a la Tercera Internacional</strong>, 
    una estructura monumental que representaba la utopía revolucionaria. 
    Tatlin defendía la unión entre arte y tecnología, buscando un arte al servicio de la sociedad.</p>
  `,
  "Alexander Rodchenko": `
    <h2>Alexander Rodchenko (1891 – 1956)</h2>
    <p>Artista multifacético: pintor, diseñador gráfico y fotógrafo. 
    Fue pionero en la fotografía constructivista y el diseño propagandístico soviético. 
    Su estilo geométrico y radical buscaba transformar la vida cotidiana a través del arte.</p>
  `,
  "El Lissitzky": `
    <h2>El Lissitzky (1890 – 1941)</h2>
    <p>Diseñador, tipógrafo y arquitecto ruso. 
    Desarrolló la serie <em>Proun</em>, obras que servían de puente entre pintura y arquitectura. 
    Su labor fue clave en la difusión internacional del Constructivismo.</p>
  `,
  "Liubov Popova": `
    <h2>Liubov Popova (1889 – 1924)</h2>
    <p>Pintora y diseñadora rusa, pionera en la abstracción geométrica. 
    Creó diseños textiles y escénicos que reflejaban los ideales constructivistas. 
    Su carrera, aunque breve, dejó una huella decisiva en el arte de vanguardia.</p>
  `,
  "Varvara Stepanova": `
    <h2>Varvara Stepanova (1894 – 1958)</h2>
    <p>Diseñadora, pintora y poeta. 
    Destacó por sus aportes al diseño textil, donde empleó formas geométricas simples y colores vivos. 
    Buscaba integrar el arte en la vida diaria a través de la industria.</p>
  `,
  "Vladimir Lebedev": `
    <h2>Vladimir Lebedev (1891 – 1967)</h2>
    <p>Pintor e ilustrador ruso, conocido como el "rey del libro infantil soviético". 
    Su estilo gráfico claro, pedagógico y moderno influyó en generaciones enteras de ilustradores.</p>
  `,
  "Helios Gómez": `
    <h2>Helios Gómez (1905 – 1956)</h2>
    <p>Artista y poeta español, militante político y comprometido con la causa social. 
    Sus grabados y carteles, de estilo vanguardista, reflejaban la lucha obrera y revolucionaria.</p>
  `,
  "Alfred Leete": `
    <h2>Alfred Leete (1882 – 1933)</h2>
    <p>Ilustrador y diseñador británico. 
    Alcanzó fama mundial por el cartel <em>Lord Kitchener Wants You</em>, 
    ícono del arte propagandístico de la Primera Guerra Mundial. 
    Su trabajo inspiró posteriores carteles en distintos países.</p>
  `
};


// Elementos del modal
const modal = document.getElementById("bioModal");
const modalContent = document.getElementById("bioContent");
const closeBtn = document.querySelector(".close");

// Abrir modal al hacer click en artista
document.querySelectorAll(".artista").forEach(artista => {
  artista.addEventListener("click", () => {
    const nombre = artista.querySelector("h3").innerText;
    modalContent.innerHTML = biografias[nombre] || `<p>Información no disponible.</p>`;
    modal.style.display = "block";
  });
});

// Cerrar modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Cerrar haciendo click fuera
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
