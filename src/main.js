import './style.css';

const app = document.querySelector("#app");

app.innerHTML = `
    <main>
        <section id="accueil">
            <img src="/logo.png" alt="Logo Memo Kawaii" id="logo">

            <h1>Choisis un niveau</h1>

            <div id="niveaux">
                <button id="facile">Facile</button>
                <button id="moyen">Moyen</button>
                <button id="difficile">Difficile</button>
            </div>
        </section>
    </main>
`;

const boutonFacile = document.querySelector("#facile");
const boutonMoyen = document.querySelector("#moyen");
const boutonDifficile = document.querySelector("#difficile");

const imagesFacile = [
    "bunny", "dog", "fox", "mouse", "owl", "whale"
];

const imagesMoyen = [
    "bunny", "dog", "fox", "mouse", "owl", "whale",
    "alpaca", "cat", "chick", "hedgehog", "koala", "panda"
];

const imagesDifficile = [
    "bunny", "dog", "fox", "mouse", "owl", "whale",
    "alpaca", "cat", "chick", "hedgehog", "koala",
    "panda", "parrot", "penguin", "raccoon",
    "shark", "sloth", "tiger"
];

let premiereCarte = null;
let deuxiemeCarte = null;
let blocage = false;
let pairesTrouvees = 0;

boutonFacile.addEventListener("click", function () {
    lancerJeu(imagesFacile, "Facile");
});

boutonMoyen.addEventListener("click", function () {
    lancerJeu(imagesMoyen, "Moyen");
});

boutonDifficile.addEventListener("click", function () {
    lancerJeu(imagesDifficile, "Difficile");
});

function lancerJeu(imagesChoisies, niveau) {
    pairesTrouvees = 0;
    premiereCarte = null;
    deuxiemeCarte = null;
    blocage = false;

    let coups = 0;

    const cartes = [];

    for (let i = 0; i < imagesChoisies.length; i++) {
        cartes.push(imagesChoisies[i]);
        cartes.push(imagesChoisies[i]);
    }

    cartes.sort(() => Math.random() - 0.5);

    app.innerHTML = `
        <main>
            <section id="jeu">
                <h1>Memory Kawaii - ${niveau}</h1>

                <p>Coups : <span id="coups">0</span></p>

                <div id="plateau"></div>
            </section>
        </main>
    `;

    const plateau = document.querySelector("#plateau");
    const affichageCoups = document.querySelector("#coups");

    for (let i = 0; i < cartes.length; i++) {
        plateau.innerHTML += `
            <button class="carte" data-image="${cartes[i]}">
                <img src="/animals/back.jpeg" alt="Dos de la carte">
            </button>
        `;
    }

    const toutesLesCartes = document.querySelectorAll(".carte");

    for (let i = 0; i < toutesLesCartes.length; i++) {
        toutesLesCartes[i].addEventListener("click", function () {

            if (blocage === true) {
                return;
            }

            if (toutesLesCartes[i] === premiereCarte) {
                return;
            }

            const imageCachee = toutesLesCartes[i].dataset.image;

            toutesLesCartes[i].innerHTML = `
                <img src="/animals/${imageCachee}.jpeg" alt="${imageCachee}">
            `;

            if (premiereCarte === null) {
                premiereCarte = toutesLesCartes[i];
            } else {
                deuxiemeCarte = toutesLesCartes[i];

                coups++;
                affichageCoups.textContent = coups;

                if (premiereCarte.dataset.image === deuxiemeCarte.dataset.image) {
                    pairesTrouvees++;

                    premiereCarte = null;
                    deuxiemeCarte = null;

                    if (pairesTrouvees === imagesChoisies.length) {
                        app.innerHTML = `
                            <main>
                                <section id="fin">
                                    <h1>Gagné !</h1>
                                    <p>Tu as gagné en ${coups} coups.</p>
                                    <p>Niveau : ${niveau}</p>

                                    <img src="/win.png" alt="Gagné" id="win">

                                    <button id="rejouer">
                                        <img src="/restart.png" alt="Rejouer">
                                    </button>
                                </section>
                            </main>
                        `;

                        const boutonRejouer = document.querySelector("#rejouer");

                        boutonRejouer.addEventListener("click", function () {
                            location.reload();
                        });
                    }

                } else {
                    blocage = true;

                    setTimeout(function () {
                        premiereCarte.innerHTML = `
                            <img src="/animals/back.jpeg" alt="Dos de la carte">
                        `;

                        deuxiemeCarte.innerHTML = `
                            <img src="/animals/back.jpeg" alt="Dos de la carte">
                        `;

                        premiereCarte = null;
                        deuxiemeCarte = null;
                        blocage = false;
                    }, 1000);
                }
            }
        });
    }
}