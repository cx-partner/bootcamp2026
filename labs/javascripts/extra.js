// Inline <copy> tags: click to copy their text.
// One delegated listener on `document` (instead of one listener per element)
// so it keeps working after Material's instant navigation swaps the page
// content, which does not re-run scripts or re-fire DOMContentLoaded.
(function () {
    if (window.__copyTagHandlerInstalled) return;
    window.__copyTagHandlerInstalled = true;

    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } finally { document.body.removeChild(ta); }
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
        }
        fallbackCopy(text);
        return Promise.resolve();
    }

    document.addEventListener('click', function (event) {
        var el = event.target.closest && event.target.closest('copy');
        if (!el) return;
        copyText(el.innerText).then(function () {
            el.classList.add('copied');
            setTimeout(function () { el.classList.remove('copied'); }, 1500);
        });
    });
})();

// Playback speed selector for every <video controls> on the page.
// A MutationObserver covers pages swapped in by instant navigation.
// The chosen speed is remembered in localStorage (best effort).
(function () {
    if (window.__videoSpeedInstalled) return;
    window.__videoSpeedInstalled = true;

    var SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
    var KEY = 'bootcampVideoSpeed';

    function savedSpeed() {
        try { var v = parseFloat(localStorage.getItem(KEY)); return SPEEDS.indexOf(v) >= 0 ? v : 1; }
        catch (e) { return 1; }
    }
    function saveSpeed(v) { try { localStorage.setItem(KEY, String(v)); } catch (e) {} }

    function enhance(video) {
        if (video.dataset.speedControl) return;
        video.dataset.speedControl = '1';

        var wrap = document.createElement('div');
        wrap.className = 'video-speed';
        wrap.style.cssText = 'margin:4px 0 8px;font-size:0.8rem;';

        var label = document.createElement('label');
        label.textContent = 'Speed: ';
        var select = document.createElement('select');
        select.setAttribute('aria-label', 'Video playback speed');
        SPEEDS.forEach(function (s) {
            var o = document.createElement('option');
            o.value = String(s);
            o.textContent = s + 'x';
            select.appendChild(o);
        });
        var start = savedSpeed();
        select.value = String(start);
        video.defaultPlaybackRate = start;
        video.playbackRate = start;

        select.addEventListener('change', function () {
            var v = parseFloat(select.value);
            video.defaultPlaybackRate = v;
            video.playbackRate = v;
            saveSpeed(v);
        });
        // Keep the selector in sync if the browser's own menu changes the speed.
        video.addEventListener('ratechange', function () {
            var v = String(video.playbackRate);
            if (select.value !== v && SPEEDS.indexOf(video.playbackRate) >= 0) select.value = v;
        });

        label.appendChild(select);
        wrap.appendChild(label);
        video.insertAdjacentElement('afterend', wrap);
    }

    function scan() {
        var vids = document.querySelectorAll('video[controls]');
        for (var i = 0; i < vids.length; i++) enhance(vids[i]);
    }

    scan();
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
})();
