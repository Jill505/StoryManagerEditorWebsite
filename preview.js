window.scrollStoryPreview = panel => {
    const target = panel || document.querySelector('.editor');
    target?.scrollIntoView({
        block: 'start',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
};
