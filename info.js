window.showToolInfo = dialog => {
    if (dialog.open) return;
    const events = new AbortController();
    const options = { signal: events.signal };
    const close = async event => {
        event.preventDefault();
        if (dialog.classList.contains('closing')) return;
        dialog.classList.add('closing');
        try {
            if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
                await dialog.animate([{opacity: 1}, {opacity: 0, translate: '0 -10px'}],
                    { duration: 150, easing: 'ease-in' }).finished;
            }
        } finally {
            events.abort();
            dialog.close();
            dialog.classList.remove('closing');
        }
    };
    dialog.addEventListener('cancel', close, options);
    dialog.addEventListener('submit', close, options);
    dialog.addEventListener('click', event => {
        if (event.target === dialog) close(event);
    }, options);
    dialog.showModal();
    dialog.querySelector('.info-body').scrollTop = 0;
};
