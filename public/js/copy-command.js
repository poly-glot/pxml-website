const resetAfterMs = 1600;

export function initCopyCommand(container) {
    if (!container) return;

    const source = container.querySelector('[data-copy-source]');
    const button = container.querySelector('[data-copy-button]');
    const idleLabel = button.textContent;

    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(source.textContent);
            button.textContent = 'Copied';
        } catch {
            getSelection().selectAllChildren(source);
            button.textContent = 'Selected';
        }

        setTimeout(() => { button.textContent = idleLabel; }, resetAfterMs);
    });
}
