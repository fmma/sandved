import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import './sf_about.js';
import './sf_archive.js';
import './sf_feedback.js';
import './sf_intro.js';
import './sf_media.js';
import './sf_map.js';
import './sf_program.js';
import './sf_practical_info.js';
import './sf_contact.js';
import './sf_drinks.js';
import './sf_tilmeld.js';
import './sf_tjanser.js';
import './sf_food.js';
import './sf_merch.js';
import './sf_film.js';
import './sf_musik.js';
import './sf_sang.js';

import { configure } from '@fmma-npm/http-client';
import { facebook_group, facebook_icon } from './facebook.js';

configure({
    host: 'https://snesl.dk',
});

// Sider med indhold fra 2026. De viser en pladsholder, indtil 2027-indholdet er klar.
const pending_pages = ['merch', 'program', 'film', 'musik', 'tjanser', 'mad', 'drikkevaremenu'];

@customElement('sf-app')
export class sf_app extends LitElement {

    renderRoot = this;

    @state()
    private page: string = this.get_page();

    @state()
    private showLanding: boolean = !window.location.hash;

    // Forsiden har to trin: først videoen, så arbejdsgruppens beskedtråd.
    @state()
    private landingStep: 'video' | 'intro' = 'video';

    @state()
    private videoPlaying: boolean = false;

    @state()
    private curtainsOpening: boolean = false;

    // Kun på smalle skærme, hvor menuen foldes ud under topbjælken.
    @state()
    private menuOpen: boolean = false;

    constructor() {
        super();
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.addEventListener('hashchange', () => {
            this.menuOpen = false;
            const new_page = this.get_page();
            if (new_page !== this.page) {
                this.page = new_page;
                // Scroll to the content anchor after rendering. An empty hash is the way home, to the top.
                if (window.location.hash) {
                    setTimeout(() => this.scroll_to_content(), 0);
                }
            }
        });
    }

    firstUpdated() {
        // Topbjælken er klæbende. Dens højde bruges som scroll-afstand i stylesheetet.
        const bar = this.querySelector('.sf-topbar')!;
        new ResizeObserver(() => {
            document.documentElement.style.setProperty('--sf-bar-h', `${bar.getBoundingClientRect().height}px`);
        }).observe(bar);
    }

    // Uden animation: i WebKit stoppede en glidende scroll for tidligt, når siden skiftede.
    private scroll_to_content() {
        document.getElementById('sf-content-anchor')?.scrollIntoView({ block: 'start' });
    }

    on_nav_click(e: Event) {
        e.preventDefault();
        const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href')!;
        this.menuOpen = false;
        // Samme side: hashchange skifter ikke side, så der scrolles her.
        if (href.slice(1) === this.page) {
            this.scroll_to_content();
        }
        window.location.hash = href;
    }

    private go_home() {
        window.location.hash = '';
        window.scrollTo(0, 0);
    }

    private enterSite() {
        this.curtainsOpening = true;
        setTimeout(() => {
            this.showLanding = false;
            window.scrollTo(0, 0);
        }, 1000);
    }

    private showIntro() {
        (this.querySelector('.sf-landing-video') as HTMLVideoElement | null)?.pause();
        this.landingStep = 'intro';
        this.querySelector('.sf-landing')?.scrollTo(0, 0);
    }

    private playVideo() {
        const video = this.querySelector('.sf-landing-video') as HTMLVideoElement;
        if (video) {
            video.play();
            this.videoPlaying = true;
        }
    }

    private handleVideoClick() {
        const video = this.querySelector('.sf-landing-video') as HTMLVideoElement;
        if (video) {
            if (video.paused) {
                video.play();
                this.videoPlaying = true;
            } else {
                video.pause();
                this.videoPlaying = false;
            }
        }
    }

    render() {
        const menu_items = [
            { id: 'om', title: 'Om' },
            { id: 'praktisk', title: 'Praktisk Info' },
            { id: 'kort', title: 'Kort' },
            { id: 'sang', title: 'Sang' },
            { id: 'tilmeld', title: 'Pris og Tilmelding' },
            { id: 'kontakt', title: 'Kontakt' },
            // Skjult indtil indhold er klar (se også pending_pages):
            // { id: 'merch', title: 'Merch' },
            // { id: 'program', title: 'Program' },
            // { id: 'film', title: 'Film' },
            // { id: 'musik', title: 'Musik' },
            // { id: 'tjanser', title: 'Tjanser' },
            // { id: 'mad', title: 'Mad' },
            // { id: 'drikkevaremenu', title: 'Drikkevaremenu' },
            // { id: 'feedback', title: 'Feedback' },
            // { id: 'media', title: 'Billeder og Videoer' },
            // { id: 'archive', title: 'Arkiv' },
        ];
        const render_menu = (({id, title}: {id: string, title: string}) => {
            const class_names = this.page === id ? "sf-active" : ""
            return html`
                <li><a class="${class_names}" @click=${this.on_nav_click} href="#${id}">${title}</a></li>
            `;
        });

        return html`
            <div class="sf-app">
                <header class="sf-topbar">
                    <h1 @click=${() => this.go_home()}>
                        <img src="https://snesl.dk/media/7f3129d99fb471685992f9bb960868e0.png" alt="" class="sf-logo" />
                        Ved Verdens Ende
                    </h1>
                    <button class="sf-menu-btn" aria-controls="sf-menu" aria-expanded=${this.menuOpen ? 'true' : 'false'} @click=${() => this.menuOpen = !this.menuOpen}>Menu</button>
                    <nav id="sf-menu" class="sf-nav ${this.menuOpen ? 'sf-open' : ''}">
                        <ul>
                            ${menu_items.map(render_menu)}
                        </ul>
                    </nav>
                </header>
                <div class="sf-front">
                    <img src="https://snesl.dk/media/65be6271bd54c5f4edb60ab6b6ccde9a.webp" alt="Festivalen Ved Verdens Ende, fra onsdag den 28. juli til lørdag den 31. juli 2027" class="sf-hero" />
                    <div class="sf-lead">
                        <div>
                            <h2>Hvor himlen møder jorden</h2>
                            <p>28. - 31. juli 2027 på Møllevej 44 i Sandved</p>
                        </div>
                        ${this.page === 'tilmeld' ? '' : html`<a class="sf-btn" href="#tilmeld" @click=${this.on_nav_click}>Pris og tilmelding</a>`}
                    </div>
                </div>
                <div id="sf-content-anchor"></div>
                    ${this.renderPage()}
                <div class="sf-horizon" aria-hidden="true"><span></span><span></span></div>
                <footer class="sf-footer">
                    <p class="sf-footer-head">Fællesskabet lever videre</p>
                    <p><em>Langt fra alting. Tæt på hinanden.</em></p>
                    <p>Del billeder, minder og forventningsglæde i vores lukkede Facebook-gruppe - også mellem festivalerne.</p>
                    <a class="sf-fb-link" href=${facebook_group}>${facebook_icon} Find os på Facebook</a>
                    <div class="sf-footer-base">
                        <p class="sf-footer-name">Festivalen Ved Verdens Ende</p>
                        <p><em>Hvor himlen møder jorden</em></p>
                        <p class="sf-footer-copy">&copy; 2027 Festivalen Ved Verdens Ende</p>
                    </div>
                </footer>
            </div>
            ${this.showLanding ? html`
                <div class="sf-landing ${this.curtainsOpening ? 'curtains-opening' : ''}">
                    <div class="sf-curtain sf-curtain-left"></div>
                    <div class="sf-curtain sf-curtain-right"></div>
                    <div class="sf-landing-content">
                        ${this.landingStep === 'intro' ? html`
                        <sf-intro @sf-enter=${() => this.enterSite()}></sf-intro>
                        ` : html`
                        <div class="sf-video-container" @click=${() => this.handleVideoClick()}>
                            <video loop playsinline class="sf-landing-video"
                                @ended=${() => this.videoPlaying = false}
                                @pause=${() => this.videoPlaying = false}
                                @play=${() => this.videoPlaying = true}>
                                <source src="https://snesl.dk/media/bb447ee0f2d32d6358d88b26b2695bc6.mp4#t=0.001" type="video/mp4">
                            </video>
                            ${!this.videoPlaying ? html`
                                <button class="sf-play-btn" @click=${(e: Event) => { e.stopPropagation(); this.playVideo(); }}>
                                    ▶ Afspil video
                                </button>
                            ` : ''}
                        </div>
                        <button class="sf-enter-btn" @click=${() => this.showIntro()}>Kom ind</button>
                        `}
                    </div>
                </div>
            ` : ''}`;
    }

    private get_page() {
        const page = window.location.hash.replace('#', '') || 'om';
        return page.split(':')[0]; // Return the first part of the hash (e.g., 'om', 'kort', etc.)
    }


    private renderPage() {
        if (pending_pages.includes(this.page)) {
            return html`
                <div class="sf-content">
                    <h3>Kommer snart</h3>
                    <p>Denne side bliver opdateret, når indholdet for 2027 er klar.</p>
                </div>
            `;
        }
        switch (this.page) {
            case 'om':
                return html`<sf-about></sf-about>`;
            case 'kort':
                return html`
                    <sf-map></sf-map>
                `;
            case 'program':
                return html`<sf-program></sf-program>`;
            case 'film':
                return html`<sf-film></sf-film>`;
            case 'tjanser':
                return html`<sf-tjanser></sf-tjanser>`;
            case 'praktisk':
                return html`<sf-practical-info></sf-practical-info>`;
            case 'drikkevaremenu':
                return html`<sf-drinks></sf-drinks>`;
            case 'kontakt':
                return html`<sf-contact></sf-contact>`;
            case 'tilmeld':
                return html`<sf-tilmeld></sf-tilmeld>`;
            case 'mad':
                return html`<sf-food></sf-food>`;
            case 'merch':
                return html`
                    <sf-merch></sf-merch>
                `;
            case 'musik':
                return html`<sf-musik></sf-musik>`;
            case 'sang':
                return html`<sf-sang></sf-sang>`;
            case 'feedback':
                return html`<sf-feedback></sf-feedback>`;
            case 'media':
                return html`<sf-media></sf-media>`;
            case 'archive':
                return html`<sf-archive></sf-archive>`;
            default:
                return html`<h3>Velkommen</h3><p>Vælg en side i menuen.</p>`;
        }
    }
}
