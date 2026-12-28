import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

@customElement('sf-contact')
export class sf_contact extends LitElement {
    renderRoot = this;

    contact = [
        { n: 'Sif', tlf: '51893559', email: 'wogsteen@gmail.com' },
        { n: 'Michael', tlf: '53581406', email: 'pumbas71@hotmail.com' },
        { n: 'Oanh', tlf: '52525283', email: 'Oanh.Mi.Thai@gmail.com' },
        { n: 'Simon', tlf: '21275231', email: 'simonfunkyberg@gmail.com' },
    ]

    im_highway_sign = '5a423b285b69157619ee20c55ebf18fb.png'

    render_contacts() {
        return this.contact.map(c =>
            html`
            <li>${c.n}: ${c.tlf} <a href="mailto:${c.email}">${c.email}</a></li>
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

                    <img alt="Vejskilt til Ved Verdens Ende" src="https://snesl.dk/media/${this.im_highway_sign}" style="width: 100%;"> 
            </div>
        `;
    }
}