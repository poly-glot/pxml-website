export function initPipelineSteps(list, pipeline) {
    if (!list || !pipeline) return;

    const steps = Array.from(list.querySelectorAll('[data-step]'), (button) => ({
        button,
        panel: document.getElementById(button.getAttribute('aria-controls')),
    }));

    const select = (chosen) => {
        for (const { button, panel } of steps) {
            const open = button === chosen;
            button.setAttribute('aria-expanded', String(open));
            panel.hidden = !open;
        }

        pipeline.dataset.active = chosen.dataset.step;
    };

    for (const { button } of steps) {
        button.addEventListener('click', () => select(button));
        button.addEventListener('pointerenter', () => select(button));
    }
}
