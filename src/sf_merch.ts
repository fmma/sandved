import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { facebook_group } from "./facebook.js";

const media = 'https://snesl.dk/media/';
const ideas = media + '56736f3d68046f65efaada2f22454ce7.webp';

// Plakaten vises i en lille udgave. Knappen går til filen i fuld størrelse.
const downloads = [
    { file: '1c4b3f88fec624a81c1dc5ca34054abc.png', preview: '28985a2335a3b26b3625bbffc66be6f7.webp', title: 'Årets festivalplakat', note: '2027', button: 'Download plakat' },
    { file: '7f3129d99fb471685992f9bb960868e0.png', preview: '7f3129d99fb471685992f9bb960868e0.png', title: 'Festivalens logo', note: 'Gennemsigtig baggrund', button: 'Download logo' },
];

@customElement('sf-merch')
export class sf_merch extends LitElement {
    renderRoot = this;

    render() {
        return html`
            <div class="sf-content">
                <h3>Merch 2027 - under udvikling</h3>
                <p>Vi arbejder på at udvikle vores helt eget festivalmerch!</p>
                <p>Her får du et lille smugkig på nogle af de idéer, vi leger med. Det endelige udvalg, design, priser og information om bestilling bliver offentliggjort, når vi har det hele på plads.</p>
            </div>
            <div class="sf-content-special">
                <a href=${ideas}><img src=${ideas} alt="Idéer til merch 2027: kasket, bøllehat, T-shirts, hættetrøjer, tanktoppe, mulepose, bæltetaske, magnet, emaljekop og drikkedunk" class="sf-plakat" /></a>
            </div>
            <div class="sf-content">
                <h4>Tag lidt festivalstemning med hjem</h4>
                <p>Tag lidt festivalstemning med hjem, eller slip din egen kreativitet løs!</p>
                <div class="sf-downloads">
                    ${downloads.map(d => html`
                        <div class="sf-download">
                            <img src=${media + d.preview} alt="" loading="lazy" />
                            <strong>${d.title}</strong>
                            <span>${d.note}</span>
                            <a class="sf-btn" href=${media + d.file}>${d.button}</a>
                        </div>
                    `)}
                </div>
                <p>Har du lyst til at lave dit eget festivalmerch, dekorere din festivalcamp eller finde på noget helt tredje, er du velkommen til at bruge vores logo til personlig, ikke-kommerciel brug.</p>
                <p>Del gerne dine kreationer i vores <a href=${facebook_group}>Facebookgruppe</a></p>
            </div>
        `;
    }
}
