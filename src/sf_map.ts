import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

const map = 'https://snesl.dk/media/8d8fdc888479fe8d3e9189d4b916c4f2.webp';

// Samme tekst og rækkefølge som forklaringen i kortbilledet. Ret begge, når kortet skifter.
const legend = [
    'Fest telt / Scene',
    'Småbørnsområde',
    'Toiletvogne',
    'Aktivitets område',
    'Køleskab',
    'Bålhytte',
    'Teltområde',
    'Teltområde',
    'Køkken',
    'Biograf-stue',
];

@customElement('sf-map')
export class sf_map extends LitElement {
    renderRoot = this;

    render() {
        return html`

            <div class="sf-content">
                <h3>Kort</h3>
                <p><em>Festivalen afholdes 28. - 31. juli 2027 på Møllevej 44 i Sandved.</em></p>
                <p><em>Kortet kan ændres.</em></p>
            </div>
            <div class="sf-content-special">
                <a href=${map}><img src=${map} alt="Festivalkort" class="sf-map" /></a>
            </div>
            <div class="sf-content sf-map-legend-card">
                <ol class="sf-map-legend">
                    ${legend.map(text => html`<li>${text}</li>`)}
                </ol>
            </div>
        `;
    }
}
