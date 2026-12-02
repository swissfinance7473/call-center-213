
(() => {

  // GRAND LINE AWAKENING V7.0

  const theme = document.createElement("link");
  theme.rel = "stylesheet";
  theme.href = "./theme.css?v=8";
  document.head.appendChild(theme);

  function createNavigation() {

    if(document.getElementById("nakama-nav")) return;

    const style = document.createElement("style");

    style.textContent = `

      body {
        padding-bottom: 125px !important;
      }

      #nakama-nav {
        position: fixed;
        bottom: calc(12px + env(safe-area-inset-bottom));
        left: 50%;
        transform: translateX(-50%);
        width: calc(100% - 24px);
        max-width: 650px;
        display: grid;
        grid-template-columns: repeat(6,1fr);
        gap: 5px;
        padding: 9px;
        border-radius: 24px;
        background: linear-gradient(145deg,#24183d,#090f20);
        border: 2px solid #ffd05c;
        box-shadow: 0 0 25px #ffbd4555;
        z-index: 9999;
        box-sizing: border-box;
      }

      #nakama-nav a {
        position: relative;
        overflow: hidden;
        text-decoration: none;
        text-align: center;
        color: #d3ddff;
        border-radius: 15px;
        padding: 10px 2px;
      }

      #nakama-nav a.active {
        background: #ffd05c20;
        border: 1px solid #ffd05c;
        color: #ffd05c;
        box-shadow: 0 0 15px #ffd05c55;
      }

      #nakama-nav .fruit {
        display: block;
        font-size: 30px;
        filter: drop-shadow(0 0 9px var(--aura));
        animation: fruitPower 2.5s ease-in-out infinite;
      }

      #nakama-nav .nav-label {
        display: block;
        font-size: 10px;
        font-weight: 900;
        margin-top: 6px;
      }

      #nakama-nav a::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(
          110deg,transparent 30%,
          #ffffff40 50%,transparent 70%
        );
        animation: fruitShine 4s infinite;
      }

      @keyframes fruitPower {
        0%,100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-6px) rotate(8deg);
        }
      }

      @keyframes fruitShine {
        0%,25% {
          transform: translateX(-150%);
        }
        70%,100% {
          transform: translateX(150%);
        }
      }

      @media(prefers-reduced-motion:reduce) {
        #nakama-nav *, #nakama-nav a::after {
          animation: none !important;
        }
      }

    `;

    document.head.appendChild(style);

    const nav = document.createElement("nav");
    nav.id = "nakama-nav";
    nav.setAttribute("aria-label","Navigation du laboratoire");

    const pages = [
const pages = [
  ["🏴‍☠️","ACCUEIL","home.html","#ffd05c"],
  ["🐉","PANEL","index.html","#ff6659"],
  ["🍇","AUDIO","audio.html","#bc83ff"],
  ["🍍","RÉSEAU","network.html","#37e6ff"],
  ["🎧","COMMAND","command.html","#41ffaa"],
  ["🎓","ACADEMY","academy.html","#ff83db"]
];

    const current =
      location.pathname.split("/").pop()
      || "index.html";

    pages.forEach(([emoji,name,page,color]) => {

      const link = document.createElement("a");
      link.href = "./" + page;
      link.style.setProperty("--aura",color);

      if(current === page) {
        link.classList.add("active");
        link.setAttribute("aria-current","page");
      }

      const fruit = document.createElement("span");
      fruit.className = "fruit";
      fruit.textContent = emoji;
      fruit.setAttribute("aria-hidden","true");

      const label = document.createElement("span");
      label.className = "nav-label";
      label.textContent = name;

      link.append(fruit,label);
      nav.appendChild(link);

    });

    document.body.appendChild(nav);
  }

  if(document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",createNavigation
    );
  } else {
    createNavigation();
  }

})();
