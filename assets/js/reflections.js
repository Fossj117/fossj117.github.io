// Collapsible reflections. The heading that opens a .reflection becomes a
// toggle that hides or shows the rest of the card. Reflections start open.
// Styles live in _sass/_layout.scss.
(function () {
    function setCollapsed(reflection, collapsed) {
        reflection.classList.toggle('is-collapsed', collapsed);
        reflection
            .querySelector('.reflection-toggle')
            .setAttribute('aria-expanded', String(!collapsed));
    }

    for (const reflection of document.querySelectorAll('.reflection')) {
        const heading = reflection.firstElementChild;
        if (!heading || !/^H[1-6]$/.test(heading.tagName)) continue;

        // A button inside the heading keeps the heading semantics and makes
        // the toggle reachable and operable from the keyboard.
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'reflection-toggle';
        toggle.setAttribute('aria-expanded', 'true');
        toggle.append(...heading.childNodes);
        heading.append(toggle);

        toggle.addEventListener('click', () => {
            setCollapsed(reflection, !reflection.classList.contains('is-collapsed'));
        });
    }

    // Following a link to a collapsed reflection, or to something inside one,
    // opens it.
    function revealTarget() {
        const target = document.querySelector(':target');
        const reflection = target && target.closest('.reflection.is-collapsed');
        if (!reflection) return;
        setCollapsed(reflection, false);
        target.scrollIntoView();
    }

    window.addEventListener('hashchange', revealTarget);

    // Clicking a link whose hash is already in the URL fires no hashchange,
    // so check again once the click's own navigation has happened.
    document.addEventListener('click', (event) => {
        if (event.target.closest('a[href*="#"]')) setTimeout(revealTarget);
    });
})();
