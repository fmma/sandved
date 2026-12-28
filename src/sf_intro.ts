import { html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import { arbejdsgruppe } from "./arbejdsgruppe.js";

const DOTS_MS = 700;
const CHAR_MS = 32;
const PAUSE_MS = 600;

// Arbejdsgruppens citater som en beskedtråd, der skrives ét tegn ad gangen.
// Sender 'sf-enter', når der trykkes på knappen til sidst.
@customElement('sf-intro')
export class sf_intro extends LitElement {
    renderRoot = this;

    // Beskeden der skrives lige nu. Beskederne før den er færdige.
    @state()
    private current = 0;

    @state()
    private chars = 0;

    // false: beskeden viser prikker, før teksten skrives
    @state()
    private typing = false;

    @state()
    private done = false;

    private timer?: number;

    connectedCallback() {
        super.connectedCallback();
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.finish();
        } else {
            this.start_message(0);
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        clearTimeout(this.timer);
    }

    private start_message(i: number) {
        this.current = i;
        this.chars = 0;
        this.typing = false;
        this.timer = window.setTimeout(() => {
            this.typing = true;
            this.type();
        }, DOTS_MS);
        this.scroll_to('.sf-intro-msg:last-of-type');
    }

    private type() {
        if (this.chars < arbejdsgruppe[this.current].quote.length) {
            this.chars++;
            this.timer = window.setTimeout(() => this.type(), CHAR_MS);
        } else if (this.current + 1 < arbejdsgruppe.length) {
            this.timer = window.setTimeout(() => this.start_message(this.current + 1), PAUSE_MS);
        } else {
            this.timer = window.setTimeout(() => this.finish(), PAUSE_MS);
        }
    }

    // Også ved klik på tråden: vis resten med det samme.
    private finish() {
        clearTimeout(this.timer);
        this.current = arbejdsgruppe.length - 1;
        this.typing = true;
        this.done = true;
        this.scroll_to('.sf-enter-btn');
    }

    private async scroll_to(selector: string) {
        await this.updateComplete;
        this.querySelector(selector)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    private enter(e: Event) {
        e.stopPropagation();
        this.dispatchEvent(new CustomEvent('sf-enter'));
    }

    private render_text(i: number) {
        const text = arbejdsgruppe[i].quote;
        const written = this.done || i < this.current;
        if (written) {
            return html`<p class="sf-intro-text">${text}</p>`;
        }
        // Resten af teksten er usynlig, så taleboblen har sin endelige størrelse fra start.
        if (!this.typing) {
            return html`<p class="sf-intro-text" aria-label=${text}><span class="sf-intro-dots"><i></i><i></i><i></i></span><span class="sf-intro-rest">${text}</span></p>`;
        }
        return html`<p class="sf-intro-text" aria-label=${text}><span>${text.slice(0, this.chars)}</span><span class="sf-intro-caret"></span><span class="sf-intro-rest">${text.slice(this.chars)}</span></p>`;
    }

    render() {
        return html`
            <div class="sf-intro-thread" @click=${() => this.finish()}>
                ${arbejdsgruppe.slice(0, this.current + 1).map((p, i) => html`
                    <div class="sf-intro-msg">
                        <div class="sf-intro-portrait">
                            <img src="https://snesl.dk/media/${p.card}" alt="${p.n}">
                        </div>
                        <div class="sf-intro-bubble">
                            <div class="sf-intro-who"><strong>${p.n}</strong> ${p.role}</div>
                            ${this.render_text(i)}
                        </div>
                    </div>
                `)}
            </div>
            ${this.done ? html`<button class="sf-enter-btn" @click=${this.enter}>Kom ind</button>` : ''}
        `;
    }
}
