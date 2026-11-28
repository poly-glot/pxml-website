const emptyLine = ' ';

export function initLiveDemo(demo) {
    if (!demo) return;

    const input = demo.querySelector('[data-demo-input]');
    const output = demo.querySelector('[data-demo-output]');
    const status = demo.querySelector('[data-demo-status]');

    input.addEventListener('input', () => {
        output.textContent = input.textContent || emptyLine;
        status.value = 'Preview redrawn';
    });

    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') event.preventDefault();
    });
}
