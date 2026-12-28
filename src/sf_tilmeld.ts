import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

@customElement('sf-tilmeld')
export class sf_tilmeld extends LitElement {
    renderRoot = this;

    render() {
        return html`
            <div class="sf-content">
                <h3>Pris og tilmelding</h3>
                <p>Fire dage med musik, fællesskab, god mad og festivalstemning!</p>

                <h4>Festivalpriser</h4>
                <table class="sf-prices" aria-describedby="sf-prices-note">
                    <thead>
                        <tr><th scope="col">Varighed</th><th scope="col">Voksne</th><th scope="col">Børn</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">4 dage<small>Hele festivalen</small></th><td>1.000 kr.</td><td>250 kr.</td></tr>
                        <tr><th scope="row">2 døgn</th><td>750 kr.</td><td>180 kr.</td></tr>
                        <tr><th scope="row">1 døgn</th><td>400 kr.</td><td>100 kr.</td></tr>
                    </tbody>
                </table>
                <p class="sf-prices-note" id="sf-prices-note">Børnepriser gælder børn under 15 år.</p>

                <h4>Hvad er inkluderet i prisen?</h4>
                <ul>
                    <li>Teltplads på festivalområdet.</li>
                    <li>Toiletfaciliteter.</li>
                    <li>Mad til alle måltider, som vi tilbereder i fællesskab.</li>
                    <li>Musik og underholdning fra vores meget lokale kunstnere.</li>
                    <li>Adgang til festivalens billige bar, hvor vi forventer at benytte et stregsystem med priser baseret på indkøbsprisen.</li>
                </ul>
                <p>En døgnbillet inkluderer frokost og aftensmad samt morgenmad den efterfølgende dag.</p>

                <h4>Tilmelding &amp; betaling</h4>
                <p><strong>Tilmeldingsfrist: 1. maj 2027</strong></p>
                <p>Din tilmelding er bindende ved betaling til følgende konto:</p>
                <p><strong>Reg.nr.:</strong> 4451<br><strong>Kontonr.:</strong> 4451017527</p>
                <p>Send gerne en privat besked til en af arrangørerne med oplysninger om, hvor mange voksne og børn I kommer, samt hvilke dage I deltager.</p>
                <p>Husk også at tilmelde jer vores Facebook begivenhed og angive, hvor mange I kommer.</p>
                <p><a href="https://facebook.com/events/s/ved-verdens-ende-2027/29606685365586471/">Tilmeld dig Facebook begivenheden her</a></p>

                <h4>Ankomst &amp; fælles ansvar</h4>
                <p>Festivalen Ved Verdens Ende er noget, vi skaber sammen. Vi giver alle en hånd med, så der er tid og plads til, at alle kan nyde festivalen.</p>
                <p>Det forventes derfor, at du er klar til at deltage i festivalens fælles tjanser kl. 15.00 på din ankomstdag. Kom gerne i god tid, så du kan nå at slå telt op og finde dig til rette inden da.</p>
                <p>Hvis du på forhånd ved, at du ikke kan være klar kl. 15.00, skal du blot give arrangørerne besked ved tilmeldingen.</p>
                <p><strong>Vi glæder os til at se jer Ved Verdens Ende!</strong></p>
            </div>
        `;
    }
}
