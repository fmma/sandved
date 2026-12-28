import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

@customElement('sf-tilmeld')
export class sf_tilmeld extends LitElement {
    renderRoot = this;

    render() {
        return html`
            <div class="sf-content">
                <h3>Pris og tilmelding</h3>
                <p> Pris: Prisen for de 4 dages festival er 1000 kr pr voksen og 250 kr pr barn og dette inkluderer:</p>
                <ul>
                    <li>Plads til telt.</li>
                    <li>Toiletfaciliteter.</li>
                    <li>Mad som laves i fællesskab til alle måltider.</li>
                    <li>Underholdning af meget lokale kunstnere.</li>
                    <li>Adgang til billig bar - vi regner med et stregesystem til indkøbspris.</li>
                </ul>
                <p> Skulle nogen ønske at deltage i en kortere del af festivalen bliver prisen som følger:</p>
                <ul>
                    <li>1 døgn: 400 kr (børn 100 kr)</li>
                    <li>2 døgn: 750 kr (børn 180 kr)</li>
                </ul>
                <p>Der vil være frokost og aftensmad, samt morgenmad dagen efter med i en døgnbillet. </p>
                <p>Der er frist for tilmelding d. 1. maj og bindende tilmelding foregår ved betaling til reg: 4451 konto: 4451017527. Skriv gerne jeres tilmelding herinde (eller privat til en af os) også, så vi ved hvor mange, og hvilke dage i kommer.</p>

                <p>Det forventes, at man er klar til at deltage i tjanser kl. 15 den dag man ankommer, så kom gerne i god tid og slå telt op, så du er klar til at deltage kl. 15.</p>
                <p>Hvis man på forhånd ved, at man ikke kan nå at være klar kl. 15, skal det meldes til arrangørerne ved tilmelding.</p>
            </div>
        `;
    }
}