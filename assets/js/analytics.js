// Kajal Digital — Google Analytics 4

const GA_MEASUREMENT_ID = 'G-2ZJ53LVDGR';

function enableAnalytics() {
    if (window.analyticsEnabled) return;

    // Prevent tracking during local development.
    if (window.location.hostname !== 'kajal.digital') return;

    window.analyticsEnabled = true;
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
        window.dataLayer.push(arguments);
    };

    gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });

    gtag('js', new Date());

    gtag('config', GA_MEASUREMENT_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });

    const script = document.createElement('script');
    script.async = true;
    script.src =
        'https://www.googletagmanager.com/gtag/js?id=' +
        GA_MEASUREMENT_ID;

    document.head.appendChild(script);
}