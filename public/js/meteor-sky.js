const meteorLength = 96;
const meteorsMax = 3;
const pointerGapMs = 450;
const launchGapMs = { min: 650, spread: 900 };
const msPerPixel = 1.7;
const meteorMinMs = 260;
const twinkleSize = 26;

const isMark = (column, row) => column >= 1 && row >= 1 && (column + row) % 2 === 0;
const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

export function lineStops({ length, index, horizontal, step }) {
    const stops = [{ at: 0, mark: false }];
    const count = Math.floor(length / step);

    for (let n = 1; n <= count; n += 1) {
        const mark = horizontal ? isMark(n, index) : isMark(index, n);
        if (mark) stops.push({ at: n * step, mark: true });
    }

    stops.push({ at: length, mark: false });
    return stops;
}

function pointOn({ horizontal, index, at, step }) {
    const fixed = index * step;
    return horizontal ? { x: at, y: fixed } : { x: fixed, y: at };
}

function meteorAngle(horizontal, forward) {
    if (horizontal) return forward ? 0 : 180;

    return forward ? 90 : 270;
}

function twinkle(sky, { x, y }) {
    const star = document.createElement('i');
    star.className = 'twinkle';
    sky.append(star);

    const half = twinkleSize / 2;
    const place = `translate(${x - half}px, ${y - half}px)`;

    star.animate([
        { easing: 'cubic-bezier(.2,.8,.3,1)', opacity: 0, transform: `${place} scale(0) rotate(0deg)` },
        { easing: 'ease-in', offset: 0.3, opacity: 1, transform: `${place} scale(1) rotate(90deg)` },
        { opacity: 0, transform: `${place} scale(0.3) rotate(225deg)` },
    ], { duration: 1000, easing: 'linear' }).finished.then(() => star.remove());
}

export function initMeteorSky(frame, { calmMotion }) {
    if (!frame) return;

    const sky = document.createElement('div');
    sky.className = 'sky';
    sky.setAttribute('aria-hidden', 'true');
    frame.append(sky);

    const step = parseFloat(getComputedStyle(frame).getPropertyValue('--grid-step')) || 141;

    let visible = true;
    let active = 0;
    let pointerLast = 0;

    const canLaunch = () => visible && !document.hidden && !calmMotion.matches && active < meteorsMax;
    const lengthAlong = (horizontal) => (horizontal ? frame.clientWidth : frame.clientHeight);
    const lineCount = (horizontal) => Math.floor((horizontal ? frame.clientHeight : frame.clientWidth) / step);
    const stopsOn = (horizontal, index) => lineStops({ length: lengthAlong(horizontal), index, horizontal, step });

    function launch(horizontal, index, from, to) {
        const start = pointOn({ horizontal, index, at: from.at, step });
        const end = pointOn({ horizontal, index, at: to.at, step });
        const angle = meteorAngle(horizontal, to.at > from.at);
        const pose = ({ x, y }) => `translate(${x}px, ${y}px) rotate(${angle}deg) translate(${-meteorLength}px, -0.75px)`;

        const meteor = document.createElement('i');
        meteor.className = 'meteor';
        sky.append(meteor);
        active += 1;

        const duration = Math.max(meteorMinMs, Math.abs(to.at - from.at) * msPerPixel);
        const flight = meteor.animate([
            { opacity: 0, transform: pose(start) },
            { offset: 0.15, opacity: 1 },
            { offset: 0.85, opacity: 1 },
            { opacity: 0, transform: pose(end) },
        ], { duration, easing: 'cubic-bezier(.5,0,.75,1)' });

        flight.finished
            .then(() => { if (to.mark) twinkle(sky, end); })
            .catch(() => {})
            .finally(() => {
                meteor.remove();
                active -= 1;
            });
    }

    function launchRandom() {
        const horizontal = Math.random() < 0.5;
        const lines = lineCount(horizontal);
        if (lines < 1) return;

        const index = 1 + Math.floor(Math.random() * lines);
        const stops = stopsOn(horizontal, index);
        const segment = Math.floor(Math.random() * (stops.length - 1));
        const first = stops[segment];
        const second = stops[segment + 1];
        const towardSecond = second.mark || (!first.mark && Math.random() < 0.5);

        if (towardSecond) launch(horizontal, index, first, second);
        else launch(horizontal, index, second, first);
    }

    function launchToward(x, y) {
        const column = Math.round(x / step);
        const row = Math.round(y / step);
        const candidates = [[column, row], [column + 1, row], [column, row + 1], [column - 1, row], [column, row - 1]];
        const target = candidates.find(([c, r]) => isMark(c, r));
        if (!target) return;

        const [targetColumn, targetRow] = target;
        const horizontal = Math.random() < 0.5;
        const index = horizontal ? targetRow : targetColumn;
        const at = (horizontal ? targetColumn : targetRow) * step;
        const stops = stopsOn(horizontal, index);
        const position = stops.findIndex((stop) => stop.at === at);
        if (position < 0) return;

        const neighbour = randomItem([stops[position - 1], stops[position + 1]].filter(Boolean));
        launch(horizontal, index, neighbour, stops[position]);
    }

    function loop() {
        if (canLaunch()) launchRandom();
        setTimeout(loop, launchGapMs.min + Math.random() * launchGapMs.spread);
    }

    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(frame);

    frame.addEventListener('pointermove', (event) => {
        const now = performance.now();
        if (now - pointerLast < pointerGapMs || !canLaunch()) return;

        pointerLast = now;
        const box = frame.getBoundingClientRect();
        launchToward(event.clientX - box.left, event.clientY - box.top);
    });

    loop();
}
