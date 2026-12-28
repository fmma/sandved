import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { arbejdsgruppe } from "./arbejdsgruppe.js";

@customElement('sf-contact')
export class sf_contact extends LitElement {
    renderRoot = this;

    contact = arbejdsgruppe;

    im_highway_sign = '5a423b285b69157619ee20c55ebf18fb.png'

    render_contacts() {
        return this.contact.map(c =>
            html`
            <li>${c.n}: ${c.tlf} <a href="mailto:${c.email}">${c.email}</a></li>
        `);
    }

    render_cards() {
        return this.contact.map(c =>
            html`
            <a href="https://snesl.dk/media/${c.card}"><img class="sf-person-card" src="https://snesl.dk/media/${c.card}" alt="${c.n}: ${c.role}" loading="lazy"></a>
        `);
    }

    render() {
        return html`
            <div class="sf-content">
                <h3>Kontakt</h3>
                <p>Har du spørgsmål, gode idéer eller brug for hjælp? Så er du altid velkommen til at kontakte en af os.</p>
                <h4>Arbejdsgruppen bag Ved Verdens Ende</h4>
                <p><em>Fire mennesker. Én festival. Ingen garanti for, at alt går efter planen.</em></p>
                <p>Bag dette års festival står fire ildsjæle med forskellige kompetencer, ansvarsområder og en fælles ambition om at skabe en fantastisk festival.</p>
                <ul>
                    ${this.render_contacts()}
                </ul>
                ${this.render_cards()}

                    <img alt="Vejskilt til Ved Verdens Ende" src="https://snesl.dk/media/${this.im_highway_sign}" style="width: 100%; margin-top: 1.5em;">
            </div>
        `;
    }
}