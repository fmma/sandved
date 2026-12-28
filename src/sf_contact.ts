import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

@customElement('sf-contact')
export class sf_contact extends LitElement {
    renderRoot = this;

    contact = [
        { n: 'Sif', tlf: '51893559', email: 'wogsteen@gmail.com', role: 'Administrerende kaosdirektør', card: 'cd2cee8990f17820537ff43c9f5dba24.webp' },
        { n: 'Michael', tlf: '53581406', email: 'pumbas71@hotmail.com', role: 'Køkkenchef og scenemester', card: '6d37a4f15b4d56960dfe02e04805f454.webp' },
        { n: 'Oanh', tlf: '52525283', email: 'Oanh.Mi.Thai@gmail.com', role: 'Driftschef for organiseret kaos', card: 'c6383cd323ce1d11c1f8fbade24fe466.webp' },
        { n: 'Simon', tlf: '21275231', email: 'simonfunkyberg@gmail.com', role: 'Finans- og pladsforvalter', card: '573572c70cc58d4f38e753c95b06cc4a.webp' },
    ]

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