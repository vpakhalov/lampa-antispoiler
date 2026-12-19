(function () {
    'use strict';

    var id = 'lampa-antispoiler';
    var key = 'lampa_antispoiler_enabled';
    if (document.getElementById(id)) return;

    // Showy and Lampa place the episode number over the entire still.
    // Movie rows use the same image container but have no episode number.
    var css =
        '.online-prestige__img > .online-prestige__episode-number,' +
        '.season-episode__img > .season-episode__episode-number {' +
            'background:#292c32 !important;color:#fff !important;' +
        '}' +
        '.online-prestige__img > .online-prestige__viewed,' +
        '.season-episode__img > .season-episode__viewed {' +
            'z-index:1;' +
        '}' +
        // Lampa keeps the episode details beside the image in compact cards.
        '.full-episode__img > img {' +
            'visibility:hidden !important;' +
        '}' +
        '.full-episode--small:not(.full-episode--next) > .full-episode__body,' +
        '.card-episode .full-episode__body {' +
            'display:-webkit-flex;display:flex;' +
            'background:#292c32 !important;color:#fff !important;' +
        '}';

    var style = document.createElement('style');
    style.id = id;
    document.head.appendChild(style);

    function apply() {
        var enabled = Lampa.Storage.get(key, true);
        style.textContent = enabled === false || enabled === 'false' ? '' : css;
    }

    apply();

    function register() {
        Lampa.SettingsApi.addParam({
            component: 'interface',
            param: { name: key, type: 'trigger', default: true },
            field: {
                name: 'Антиспойлер',
                description: 'Скрывать кадры в списке серий'
            },
            onChange: apply
        });
    }

    if (window.appready) register();
    else Lampa.Listener.follow('app', function (event) {
        if (event.type === 'ready') {
            apply();
            register();
        }
    });
})();
