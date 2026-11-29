const keyTargets = {
    ArrowLeft: (index, count) => (index + count - 1) % count,
    ArrowRight: (index, count) => (index + 1) % count,
    End: (index, count) => count - 1,
    Home: () => 0,
};

const opensElsewhere = (event) => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

export function initCompareSwitch(section) {
    if (!section) return;

    const list = section.querySelector('[data-options]');
    const options = Array.from(list.querySelectorAll('[data-option]'), (tab) => ({
        tab,
        panel: document.getElementById(tab.hash.slice(1)),
    }));
    const optionByHash = new Map(options.map((option) => [option.tab.hash, option]));

    const select = (chosen) => {
        for (const option of options) {
            const selected = option === chosen;
            option.tab.setAttribute('aria-selected', String(selected));
            option.tab.tabIndex = selected ? 0 : -1;
            option.panel.hidden = !selected;
        }
    };

    const choose = (option) => {
        select(option);
        option.tab.focus();
        history.replaceState(null, '', option.tab.hash);
    };

    list.setAttribute('role', 'tablist');

    for (const { tab, panel } of options) {
        tab.parentElement.setAttribute('role', 'presentation');
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', panel.id);

        panel.setAttribute('role', 'tabpanel');
        panel.tabIndex = 0;
    }

    list.addEventListener('click', (event) => {
        const option = optionByHash.get(event.target.closest('[data-option]')?.hash);
        if (!option || opensElsewhere(event)) return;

        event.preventDefault();
        choose(option);
    });

    list.addEventListener('keydown', (event) => {
        if (event.key === ' ') {
            event.preventDefault();
            return;
        }

        const target = keyTargets[event.key];
        const index = options.findIndex(({ tab }) => tab === event.target);
        if (!target || index < 0 || opensElsewhere(event)) return;

        event.preventDefault();
        choose(options[target(index, options.length)]);
    });

    section.addEventListener('click', (event) => {
        if (!event.target.closest('.compare__back') || opensElsewhere(event)) return;

        event.preventDefault();
        list.scrollIntoView({ block: 'center' });
        list.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
    });

    addEventListener('hashchange', () => {
        const option = optionByHash.get(location.hash);
        if (!option) return;

        select(option);
        option.panel.scrollIntoView();
    });

    select(optionByHash.get(location.hash) ?? options[0]);
    section.dataset.ready = '';
}
