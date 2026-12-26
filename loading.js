(() => {
    const loader = document.getElementById('loader');
    const placeholder = document.getElementById('boot-placeholder');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const percentLabel = document.getElementById('loading-percent');
    const targetVersion = Number(loader.dataset.version.replaceAll('.', ''));

    function countVersion(label, duration, delay = 0) {
        if (!label) return;
        const start = performance.now() + delay;
        function frame(now) {
            const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - start) / duration));
            const eased = 1 - (1 - t) ** 2;
            const step = Math.min(targetVersion, Math.floor(targetVersion * eased));
            const version = 'v' + String(step).padStart(3, '0').split('').join('.');
            if (label.textContent !== version) label.textContent = version;
            if (t < 1) requestAnimationFrame(frame);
        }
        frame(performance.now());
    }

    countVersion(document.getElementById('loading-version'), 1100);
    let previous = performance.now();
    let value = 0;
    let reached99;

    function show(percent) {
        if (percentLabel.textContent === percent + '%') return;
        percentLabel.textContent = percent + '%';
        loader.setAttribute('aria-valuenow', percent);
    }

    function tick(now) {
        // Simulated progress. Only Blazor's first render unlocks 100%.
        if (reached99 === undefined) {
            const dt = Math.max(0, Math.min(now - previous, 64));
            previous = now;
            const t = reduced.matches ? 1 : 1 - Math.exp(-dt / 200);
            value += (99 - value) * t;
            show(Math.round(value));
            if (Math.round(value) === 99) reached99 = now;
        }
        if (reached99 === undefined || now - reached99 < 150 || placeholder.isConnected) {
            requestAnimationFrame(tick);
            return;
        }

        show(100);
        const exit = loader.animate([
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: reduced.matches ? 'none' : 'translateY(-3rem)' }
        ], { delay: 300, duration: 500, easing: 'ease-in-out', fill: 'forwards' });
        exit.finished.then(() => {
            loader.remove();
            countVersion(document.getElementById("header-version"), 1500, 350);
        });
    }

    requestAnimationFrame(tick);
})();
