// Include non-focusable areas and disabled controls.
function cancelOutsideName(event) {
    const cancel = document.querySelector('[data-cancel-name]');
    if (cancel && !cancel.closest('.file-name').contains(event.target)) cancel.click();
}
document.addEventListener('pointerdown', cancelOutsideName, true);
document.addEventListener('focusin', cancelOutsideName, true);

window.pickStoryCsv = () => document.getElementById('replace-csv').click();

window.downloadStoryCsv = (name, csv) => {
    const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    try {
        link.href = url;
        link.download = name.replace(/[<>:"\/\\|?*\x00-\x1F]/g, '_');
        document.body.appendChild(link);
        link.click();
    } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
};
window.pickStoryCommands = () => document.getElementById("command-file").click();
