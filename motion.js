// Wait only for the outgoing element. The next Blazor render starts its entrance.
window.fadeOut = async function (selector, distance = -10) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = document.querySelector(selector);
    if (!element || !element.animate) return;
    const animation = element.animate(
        [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 ' + distance + 'px' }],
        { duration: 160, easing: 'ease-in' }
    );
    await animation.finished.catch(() => {});
};
