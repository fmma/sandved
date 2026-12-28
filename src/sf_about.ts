import { html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import { facebook_group, facebook_icon } from "./facebook.js";

@customElement('sf-about')
export class sf_about extends LitElement {
    renderRoot = this;



    private getCountdown() {
        const target = new Date(2027, 6, 28, 9, 0, 0, 0); // July 28, 2027
        const now = new Date();
        const diff = target.getTime() - now.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        return { days, hours, minutes, seconds };
    }


    @state()
    private countdown: {days: number, hours: number, minutes: number, seconds: number} = this.getCountdown();

    private countdownInterval?: number;


    connectedCallback() {
        super.connectedCallback();
        this.countdownInterval = window.setInterval(() => {
            this.countdown = this.getCountdown();
        }, 1000);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
    }



    render() {

        const { days } = this.countdown;
        const countdownBanner = html`<div class="sf-countdown">${days} dage tilbage</div>`;

        return html`
            <div class="sf-content">
                <h3>Om Festivalen</h3>

            ${countdownBanner}

                <p><em>Festivalen afholdes 28. - 31. juli 2027 på Møllevej 44 i Sandved.</em></p>
                <p>Ved Verdens Ende er vores lille, hyggelige familiefestival, hvor børn og voksne mødes til fire dage fyldt med musik, fællesskab, skøre indslag, afslapning og masser af festivalstemning.</p>
                <p>Festivalen så dagens lys i 2025, og i 2027 samles vi for tredje gang hjemme hos Sif og Michael på deres landsted i Sandved. Her er der masser af plads til telte, musik, pool, bål, leg, sjov og ballade - og alt det andet, der hører en rigtig sommerfestival til.</p>
                <p>Ved Verdens Ende er en non-profit festival, som vi skaber i fællesskab. Vi sørger for rammerne og strikker et fedt program sammen, men det er alle jer, der er med til at gøre festivalen til noget helt særligt. Hvad enten du har lyst til at spille musik, arrangere en aktivitet, stå for et sjovt indslag eller bidrage med en skør idé, er der plads til det.</p>
                <p>Her er der højt til loftet, plads til forskelligheder og mulighed for både at kaste sig ud i alle festivalens aktiviteter eller bare læne sig tilbage og nyde stemningen.</p>
                <p>Ved Verdens Ende handler om at skabe minder, dyrke fællesskabet og nyde sommeren sammen. Om at grine, danse, synge, snakke og glemme hverdagens travlhed for en stund.</p>
                <p>Så pak teltet, find festivalhumøret frem, og kom med til fire skønne dage med sol på næsen og verdens bedste selskab.</p>

                <h4>Fællesskabet lever videre</h4>
                <p>Festivalen Ved Verdens Ende er mere end nogle få festlige sommerdage. Det er også et fællesskab, der lever før, under og efter festivalen.</p>
                <p>Derfor har vi oprettet vores egen lukkede Facebook-gruppe, hvor festivalens deltagere kan holde kontakten, dele billeder og minder, udveksle idéer og glæde sig sammen til næste festival.</p>
                <p>Det er også her, vi fremover opretter årets festivalbegivenhed og deler nyheder og praktiske informationer.</p>
                <p>Vi håber, du vil være en del af fællesskabet - også når musikken er stoppet, og teltene er pakket sammen.</p>
                <a class="sf-btn sf-fb-btn" href=${facebook_group}>${facebook_icon} Bliv en del af fællesskabet</a>

                <p><strong>Vi glæder os til at se jer Ved Verdens Ende!</strong></p>

                <img src="https://snesl.dk/media/7f3129d99fb471685992f9bb960868e0.png" alt="Festival Logo" class="sf-logo-inline" />
            </div>
        `;
    }
}