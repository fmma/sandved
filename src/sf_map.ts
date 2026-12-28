import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

@customElement('sf-map')
export class sf_map extends LitElement {
    renderRoot = this;

    render() {
        return html`

            <div class="sf-content">
                <p><em>Festivalen afholdes 28. - 31. juli 2027 på Møllevej 44 i Sandved.</em></p>
                <p><em>Kortet kan ændres.</em></p>
            </div>
            <div class="sf-content-special">
                <img src="https://snesl.dk/media/8d8fdc888479fe8d3e9189d4b916c4f2.webp" alt="Festivalkort" class="sf-map" />
            </div>
        `;
    }
}