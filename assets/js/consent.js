// Kajal Digital — Analytics Consent
// Version 1.0

document.addEventListener('DOMContentLoaded', () => {

    const CONSENT_KEY = 'kd_analytics_consent_v1';

    function getConsent() {
        try {
            return localStorage.getItem(CONSENT_KEY);
        } catch {
            return null;
        }
    }

    function saveConsent(value) {
        try {
            localStorage.setItem(CONSENT_KEY, value);
        } catch {
            // Storage may be unavailable.
        }
    }

    const panel = document.createElement('section');

    panel.id = 'consent-panel';
    panel.className = 'consent-panel';
    panel.setAttribute('aria-label', 'Analytics preferences');
    panel.hidden = true;

    panel.innerHTML = `
        <h3>Your privacy matters.</h3>

        <p>I use optional analytics to understand how
        visitors engage with this website and improve
        their experience. The choice is yours.</p>

        <div class="consent-actions">
            <button id="consent-accept" type="button">
                Accept analytics
            </button>

            <button id="consent-decline" type="button">
                Decline
            </button>
        </div>

        <a href="/privacy.html">Privacy notice</a>
    `;

    document.body.appendChild(panel);

    function applyConsent(value) {
        saveConsent(value);
        panel.hidden = true;

        if (value === 'accepted') {
            enableAnalytics();
        } else {
            window['ga-disable-G-2ZJ53LVDGR'] = true;

            if (typeof window.gtag === 'function') {
                window.gtag('consent', 'update', {
                    analytics_storage: 'denied'
                });
            }

            // Remove existing GA cookies where accessible.
            document.cookie.split(';').forEach(cookie => {
                const name = cookie.split('=')[0].trim();

                if (name === '_ga' || name.startsWith('_ga_')) {
                    ['', 'kajal.digital', '.kajal.digital']
                        .forEach(domain => {
                            document.cookie =
                                name +
                                '=; Max-Age=0; path=/' +
                                (domain ? '; domain=' + domain : '');
                        });
                }
            });

            if (window.analyticsEnabled) {
                window.location.reload();
            }
        }
    }

    document.getElementById('consent-accept')
        .addEventListener('click', () => {
            window['ga-disable-G-2ZJ53LVDGR'] = false;
            applyConsent('accepted');
        });

    document.getElementById('consent-decline')
        .addEventListener('click', () => {
            applyConsent('declined');
        });

    window.openPrivacyPreferences = function () {
        panel.hidden = false;
        document.getElementById('consent-accept').focus();
    };

    const consent = getConsent();

    if (consent === 'accepted') {
        enableAnalytics();
    } else if (consent !== 'declined') {
        panel.hidden = false;
    }

});