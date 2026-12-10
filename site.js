(() => {
    // Theme toggle with localStorage persistence
    const root = document.documentElement;
    const saved = localStorage.getItem('theme');
    if (saved) {
        root.setAttribute('data-theme', saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.setAttribute('data-theme', 'dark');
    }

    const updateIcon = () => {
        const btn = document.querySelector('[data-theme-toggle]');
        if (!btn) return;
        const isDark = root.getAttribute('data-theme') === 'dark';
        btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        btn.innerHTML = isDark
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    };

    document.addEventListener('DOMContentLoaded', () => {
        updateIcon();

        const toggleBtn = document.querySelector('[data-theme-toggle]');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                root.setAttribute('data-theme', next);
                localStorage.setItem('theme', next);
                updateIcon();
            });
        }

        // Publication category filter
        const filterBtns = document.querySelectorAll('.filter-btn');
        const pubItems = document.querySelectorAll('.pub-item');
        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
                pubItems.forEach((item) => {
                    const tags = (item.dataset.tags || '').split(',');
                    const show = filter === 'all' || tags.includes(filter);
                    item.classList.toggle('hidden', !show);
                });
            });
        });

        // Lightbox for paper figures
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
        if (lightbox && lightboxImg) {
            document.querySelectorAll('.pub-thumb img').forEach((img) => {
                img.addEventListener('click', () => {
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                    lightbox.classList.add('open');
                });
            });
            lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') lightbox.classList.remove('open');
            });
        }
    });
})();
