const STORAGE_KEYS = {
    theme: 'sheetup-theme',
    favorites: 'sheetup-favorites',
    recents: 'sheetup-recents',
    setlists: 'sheetup-setlists'
};

const PDF_CACHE_NAME = 'sheetup-pdfs-v1';

const CATEGORY_META = {
    hymns: {
        name: 'Hymns',
        description: 'CSI Malayalam hymns (1–465)'
    },
    lyrics: {
        name: 'Lyrics',
        description: 'CSI Malayalam lyrics (1–148)'
    }
};

class SheetUpApp {
    constructor() {
        this.songs = getSongsData();
        this.songById = new Map(this.songs.map((s) => [s.id, s]));

        // State
        this.currentView = 'all';
        this.currentRange = 'all';
        this.currentSearch = '';
        this.activeCategory = null;
        this.activeSetlistId = null;
        this.editingSetlistId = null;
        this.pickerSongId = null;

        // Persistent data
        this.theme = this.loadString(STORAGE_KEYS.theme, 'light');
        this.favorites = new Set(this.loadJson(STORAGE_KEYS.favorites, []));
        this.recents = this.loadJson(STORAGE_KEYS.recents, []);
        this.setlists = this.loadJson(STORAGE_KEYS.setlists, []);

        // PWA state
        this.deferredPrompt = null;
        this.isInstalled =
            window.matchMedia('(display-mode: standalone)').matches ||
            window.navigator.standalone === true;
        this.isIOS = /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());

        // Precompute phonetic search keys
        this.searchIndex = new Map(
            this.songs.map((s) => [s.id, {
                raw: `${this.getDisplayNumber(s)} ${s.title} ${s.mlTitle || ''}`.toLowerCase(),
                phonetic: this.phoneticKey(s.title)
            }])
        );

        this.toastTimer = null;
        this.isCaching = false;

        this.init();
    }

    init() {
        this.applyTheme();
        this.bindEvents();
        this.registerServiceWorker();
        this.updateOnlineStatus();
        this.updateInstallButton();
        this.render();
    }

    // ---------- Storage helpers ----------
    loadJson(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    saveJson(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignore storage quota errors
        }
    }

    loadString(key, fallback) {
        try {
            return localStorage.getItem(key) || fallback;
        } catch {
            return fallback;
        }
    }

    // ---------- Utilities ----------
    escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    parsePdfPath(pdfPath) {
        const [base, hash = ''] = String(pdfPath || '').split('#');
        const pageMatch = hash.match(/page=(\d+)/i);
        return {
            basePath: base,
            page: pageMatch ? Math.max(1, parseInt(pageMatch[1], 10)) : 1
        };
    }

    phoneticKey(str) {
        let s = String(str || '').toLowerCase();
        s = s.replace(/[^a-z0-9]/g, '');
        s = s
            .replace(/yesh|yeesh|jes/g, 'yes')
            .replace(/aa/g, 'a')
            .replace(/ee|ei|ie/g, 'i')
            .replace(/oo/g, 'u')
            .replace(/ai/g, 'e')
            .replace(/au|ou/g, 'o')
            .replace(/th/g, 't')
            .replace(/dh/g, 'd')
            .replace(/bh/g, 'b')
            .replace(/ph/g, 'f')
            .replace(/kh/g, 'k')
            .replace(/gh/g, 'g')
            .replace(/zh/g, 'l')
            .replace(/sh/g, 's')
            .replace(/ch/g, 'c')
            .replace(/gn|nj/g, 'n')
            .replace(/v/g, 'w')
            .replace(/(.)\1+/g, '$1');
        return s;
    }

    formatRelativeTime(ts) {
        const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
        if (diffSec < 60) return 'Just now';
        const diffMin = Math.floor(diffSec / 60);
        if (diffMin < 60) return `${diffMin}m ago`;
        const diffHr = Math.floor(diffMin / 60);
        if (diffHr < 24) return `${diffHr}h ago`;
        const diffDay = Math.floor(diffHr / 24);
        if (diffDay < 7) return `${diffDay}d ago`;
        return new Date(ts).toLocaleDateString();
    }

    showToast(message) {
        const el = document.getElementById('toast');
        if (!el) return;
        el.textContent = message;
        el.classList.remove('hidden');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
    }

    getDisplayNumber(song) {
        return song ? (song.number ?? song.id) : '';
    }

    formatCategoryName(slug) {
        if (!slug) return 'Uncategorized';
        if (CATEGORY_META[slug]?.name) return CATEGORY_META[slug].name;
        return String(slug)
            .replace(/[-_]+/g, ' ')
            .replace(/\b\w/g, (ch) => ch.toUpperCase());
    }

    getCategories() {
        const grouped = new Map();
        for (const song of this.songs) {
            const slug = String(song.category || 'uncategorized').trim().toLowerCase() || 'uncategorized';
            if (!grouped.has(slug)) grouped.set(slug, []);
            grouped.get(slug).push(song);
        }
        const metaOrder = Object.keys(CATEGORY_META);
        return Array.from(grouped.entries())
            .sort(([a], [b]) => {
                const ia = metaOrder.indexOf(a);
                const ib = metaOrder.indexOf(b);
                if (ia !== -1 && ib !== -1) return ia - ib;
                if (ia !== -1) return -1;
                if (ib !== -1) return 1;
                return a.localeCompare(b);
            })
            .map(([slug, songs]) => ({
                slug,
                name: this.formatCategoryName(slug),
                description: CATEGORY_META[slug]?.description || '',
                count: songs.length
            }));
    }

    openExternal(song) {
        if (!song || !song.pdfPath) return;
        this.recordRecent(song.id);
        window.open(song.pdfPath, '_blank', 'noopener,noreferrer');
    }

    // ---------- Theme ----------
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        const meta = document.getElementById('themeColorMeta');
        if (meta) {
            meta.setAttribute('content', this.theme === 'dark' ? '#0E1117' : '#1E40AF');
        }
        const btn = document.getElementById('themeToggle');
        if (btn) {
            btn.innerHTML =
                this.theme === 'dark'
                    ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
                    : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        try {
            localStorage.setItem(STORAGE_KEYS.theme, this.theme);
        } catch {
            // ignore
        }
        this.applyTheme();
    }

    // ---------- PWA & Service Worker ----------
    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch((err) => {
                console.warn('Service worker registration failed:', err);
            });
        }
    }

    updateOnlineStatus() {
        const banner = document.getElementById('offlineBanner');
        if (!banner) return;
        banner.classList.toggle('hidden', navigator.onLine);
    }

    updateInstallButton() {
        const btn = document.getElementById('installAppBtn');
        if (!btn) return;
        const shouldShow = !this.isInstalled && (!!this.deferredPrompt || this.isIOS);
        btn.classList.toggle('hidden', !shouldShow);
    }

    async handleInstallClick() {
        if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            const { outcome } = await this.deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                this.isInstalled = true;
                this.deferredPrompt = null;
                this.updateInstallButton();
                this.showToast('Sheet Up installed');
            }
            return;
        }
        if (this.isIOS) {
            this.openModal('iosInstallModal');
        }
    }

    async getUniquePdfPaths(songs) {
        const set = new Set();
        songs.forEach((s) => {
            if (!s || !s.pdfPath) return;
            const { basePath } = this.parsePdfPath(s.pdfPath);
            if (basePath) set.add(basePath.startsWith('/') ? basePath : `/${basePath}`);
        });
        return Array.from(set);
    }

    async refreshOfflineStats() {
        const el = document.getElementById('offlineCacheCount');
        if (!el) return;
        if (!('caches' in window)) {
            el.textContent = 'Unavailable in this browser';
            return;
        }
        const allPaths = await this.getUniquePdfPaths(this.songs);
        const cache = await caches.open(PDF_CACHE_NAME);
        const keys = await cache.keys();
        el.textContent = `${keys.length} of ${allPaths.length}`;
    }

    async cachePdfBatch(songs, label) {
        if (this.isCaching) return;
        if (!('caches' in window)) {
            this.showToast('Offline caching is not supported in this browser');
            return;
        }
        const paths = await this.getUniquePdfPaths(songs);
        if (paths.length === 0) {
            this.showToast(`No songs in ${label} to save`);
            return;
        }

        this.isCaching = true;
        const wrap = document.getElementById('offlineProgressWrap');
        const bar = document.getElementById('offlineProgressBar');
        const text = document.getElementById('offlineProgressText');
        const saveSavedBtn = document.getElementById('cacheSavedBtn');
        const saveAllBtn = document.getElementById('cacheAllBtn');

        wrap.classList.remove('hidden');
        saveSavedBtn.disabled = true;
        saveAllBtn.disabled = true;

        const cache = await caches.open(PDF_CACHE_NAME);
        let done = 0;
        let failed = 0;

        for (const url of paths) {
            const fullUrl = new URL(url, window.location.origin).href;
            try {
                const existing = await cache.match(fullUrl);
                if (!existing) {
                    const res = await fetch(fullUrl);
                    if (res.ok) {
                        await cache.put(fullUrl, res);
                    } else {
                        failed++;
                    }
                }
            } catch {
                failed++;
            }
            done++;
            const pct = Math.round((done / paths.length) * 100);
            bar.style.width = `${pct}%`;
            text.textContent = `Saved ${done} of ${paths.length} files (${pct}%)`;
        }

        this.isCaching = false;
        saveSavedBtn.disabled = false;
        saveAllBtn.disabled = false;
        await this.refreshOfflineStats();

        if (failed === 0) {
            this.showToast(`Saved ${paths.length} PDF files for offline use`);
        } else {
            this.showToast(`Saved with ${failed} unavailable file${failed === 1 ? '' : 's'}`);
        }
    }

    async clearPdfCache() {
        if (!('caches' in window)) return;
        await caches.delete(PDF_CACHE_NAME);
        const wrap = document.getElementById('offlineProgressWrap');
        if (wrap) wrap.classList.add('hidden');
        await this.refreshOfflineStats();
        this.showToast('Cleared cached PDFs');
    }

    // ---------- Events ----------
    bindEvents() {
        // Brand home
        document.getElementById('brandLink').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchView('all');
        });

        // View tabs (top + bottom)
        document.querySelectorAll('[data-view]').forEach((btn) => {
            btn.addEventListener('click', () => {
                this.switchView(btn.dataset.view);
            });
        });

        // Range tabs
        document.querySelectorAll('[data-range]').forEach((btn) => {
            btn.addEventListener('click', () => {
                this.currentRange = btn.dataset.range;
                document.querySelectorAll('[data-range]').forEach((b) => {
                    b.classList.toggle('active', b.dataset.range === this.currentRange);
                });
                this.renderList();
            });
        });

        // Search
        const searchInput = document.getElementById('searchInput');
        const clearSearchBtn = document.getElementById('clearSearchBtn');
        searchInput.addEventListener('input', (e) => {
            this.currentSearch = e.target.value;
            clearSearchBtn.classList.toggle('hidden', !this.currentSearch);
            if (this.currentView === 'setlists' && this.activeSetlistId === null && this.currentSearch.trim()) {
                this.switchView('all', { preserveSearch: true });
                return;
            }
            this.renderList();
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.clearSearch();
                searchInput.blur();
            } else if (e.key === 'Enter') {
                const match = this.currentSearch.trim().match(/^#?(\d+)$/);
                if (match) {
                    const num = parseInt(match[1], 10);
                    const pool = this.activeCategory
                        ? this.songs.filter((s) => (s.category || 'hymns') === this.activeCategory)
                        : this.songs;
                    const song = pool.find((s) => this.getDisplayNumber(s) === num);
                    if (song) {
                        e.preventDefault();
                        this.openExternal(song);
                        return;
                    }
                }
                searchInput.blur();
            }
        });
        clearSearchBtn.addEventListener('click', () => this.clearSearch());

        // Header actions
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        document.getElementById('installAppBtn').addEventListener('click', () => this.handleInstallClick());
        document.getElementById('offlineBtn').addEventListener('click', () => {
            this.openModal('offlineModal');
            this.refreshOfflineStats();
        });

        // Offline modal actions
        document.getElementById('cacheSavedBtn').addEventListener('click', () => {
            const ids = new Set(this.favorites);
            this.setlists.forEach((sl) => sl.songIds.forEach((id) => ids.add(id)));
            const savedSongs = Array.from(ids).map((id) => this.songById.get(id)).filter(Boolean);
            this.cachePdfBatch(savedSongs, 'Favorites & Setlists');
        });
        document.getElementById('cacheAllBtn').addEventListener('click', () => {
            this.cachePdfBatch(this.songs, 'library');
        });
        document.getElementById('clearPdfCacheBtn').addEventListener('click', () => {
            this.clearPdfCache();
        });

        // Dialog close handlers
        document.querySelectorAll('[data-close-modal]').forEach((btn) => {
            btn.addEventListener('click', () => this.closeModal(btn.dataset.closeModal));
        });
        document.querySelectorAll('.dialog-backdrop').forEach((backdrop) => {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) {
                    backdrop.classList.add('hidden');
                }
            });
        });

        // Setlist create/rename form
        document.getElementById('setlistForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('setlistNameInput');
            const name = input.value.trim();
            if (!name) return;

            if (this.editingSetlistId) {
                const sl = this.setlists.find((x) => x.id === this.editingSetlistId);
                if (sl) {
                    sl.name = name;
                    sl.updatedAt = Date.now();
                    this.saveJson(STORAGE_KEYS.setlists, this.setlists);
                    this.showToast('Setlist renamed');
                }
            } else {
                const created = {
                    id: `sl_${Date.now()}`,
                    name,
                    songIds: [],
                    updatedAt: Date.now()
                };
                this.setlists.unshift(created);
                this.saveJson(STORAGE_KEYS.setlists, this.setlists);
                this.showToast(`Created "${name}"`);
            }
            this.editingSetlistId = null;
            this.closeModal('setlistModal');
            this.render();
        });

        // Quick create inside Add to Setlist modal
        document.getElementById('quickSetlistForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('quickSetlistName');
            const name = input.value.trim();
            if (!name || !this.pickerSongId) return;
            const created = {
                id: `sl_${Date.now()}`,
                name,
                songIds: [this.pickerSongId],
                updatedAt: Date.now()
            };
            this.setlists.unshift(created);
            this.saveJson(STORAGE_KEYS.setlists, this.setlists);
            input.value = '';
            this.renderCounts();
            this.renderSetlistPicker();
            this.showToast(`Added to "${name}"`);
        });

        // Delegated click handler on list container
        document.getElementById('listContainer').addEventListener('click', (e) => {
            this.handleListClick(e);
        });

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeydown(e));

        // PWA events
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            this.updateInstallButton();
        });
        window.addEventListener('appinstalled', () => {
            this.isInstalled = true;
            this.deferredPrompt = null;
            this.updateInstallButton();
        });
        window.addEventListener('online', () => this.updateOnlineStatus());
        window.addEventListener('offline', () => this.updateOnlineStatus());
    }

    handleKeydown(e) {
        const tag = e.target.tagName;
        const inInput = tag === 'INPUT' || tag === 'TEXTAREA';

        if (e.key === 'Escape') {
            const openDialog = document.querySelector('.dialog-backdrop:not(.hidden)');
            if (openDialog) {
                openDialog.classList.add('hidden');
            }
            return;
        }

        if (e.key === '/' && !inInput) {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        }
    }

    // ---------- View & Filtering ----------
    switchView(view, opts = {}) {
        this.currentView = view;
        if (view !== 'setlists') this.activeSetlistId = null;
        if (view === 'all') {
            this.activeCategory = opts.category || null;
        } else {
            this.activeCategory = null;
        }
        if (opts.resetRange) {
            this.currentRange = 'all';
            document.querySelectorAll('[data-range]').forEach((b) => {
                b.classList.toggle('active', b.dataset.range === 'all');
            });
        }
        if (!opts.preserveSearch && (view === 'setlists' || (view === 'all' && !this.activeCategory))) {
            this.currentSearch = '';
            document.getElementById('searchInput').value = '';
            document.getElementById('clearSearchBtn').classList.add('hidden');
        }
        this.render();
    }

    clearSearch() {
        this.currentSearch = '';
        const input = document.getElementById('searchInput');
        input.value = '';
        document.getElementById('clearSearchBtn').classList.add('hidden');
        this.renderList();
    }

    matchesRange(song) {
        if (this.currentRange === 'all') return true;
        const [min, max] = this.currentRange.split('-').map(Number);
        const num = this.getDisplayNumber(song);
        return num >= min && num <= max;
    }

    matchesSearch(song, query) {
        const trimmed = query.trim();
        if (!trimmed) return true;
        const numMatch = trimmed.match(/^#?(\d+)$/);
        if (numMatch) {
            const num = parseInt(numMatch[1], 10);
            const displayNum = this.getDisplayNumber(song);
            return displayNum === num || String(displayNum).startsWith(numMatch[1]);
        }
        const lower = trimmed.toLowerCase();
        const entry = this.searchIndex.get(song.id);
        if (entry.raw.includes(lower)) return true;

        const qPhon = this.phoneticKey(trimmed);
        if (qPhon && entry.phonetic.includes(qPhon)) return true;

        const words = lower.split(/\s+/).filter(Boolean);
        return words.every((w) => {
            if (entry.raw.includes(w)) return true;
            const wp = this.phoneticKey(w);
            return wp.length >= 2 && entry.phonetic.includes(wp);
        });
    }

    getFilteredSongs() {
        let base = this.songs;
        if (this.currentView === 'all' && this.activeCategory) {
            base = this.songs.filter(
                (s) => (String(s.category || 'uncategorized').trim().toLowerCase() || 'uncategorized') === this.activeCategory
            );
            if (!this.currentSearch.trim() && this.activeCategory === 'hymns') {
                base = base.filter((s) => this.matchesRange(s));
            }
        } else if (this.currentView === 'favorites') {
            base = this.songs.filter((s) => this.favorites.has(s.id));
        } else if (this.currentView === 'recents') {
            base = this.recents
                .map((r) => this.songById.get(r.id))
                .filter(Boolean);
        } else if (this.currentView === 'all' && !this.currentSearch.trim()) {
            base = this.songs.filter((s) => this.matchesRange(s));
        }

        if (this.currentSearch.trim()) {
            base = base.filter((s) => this.matchesSearch(s, this.currentSearch));
            const numMatch = this.currentSearch.trim().match(/^#?(\d+)$/);
            if (numMatch) {
                const exact = parseInt(numMatch[1], 10);
                base.sort((a, b) => {
                    const na = this.getDisplayNumber(a);
                    const nb = this.getDisplayNumber(b);
                    if (na === exact && nb !== exact) return -1;
                    if (nb === exact && na !== exact) return 1;
                    if (na !== nb) return na - nb;
                    return a.id - b.id;
                });
            }
        }
        return base;
    }

    // ---------- Rendering ----------
    render() {
        document.querySelectorAll('[data-view]').forEach((el) => {
            el.classList.toggle('active', el.dataset.view === this.currentView);
        });
        this.renderCounts();
        this.renderList();
    }

    renderCounts() {
        document.getElementById('navFavCount').textContent = this.favorites.size;
        document.getElementById('navSetlistCount').textContent = this.setlists.length;
    }

    renderList() {
        const container = document.getElementById('listContainer');
        const rangeBar = document.getElementById('rangeBar');
        const searchToolbar = document.getElementById('searchToolbar');
        const titleEl = document.getElementById('currentViewTitle');
        const countEl = document.getElementById('songCount');
        const viewActions = document.getElementById('viewActions');

        viewActions.innerHTML = '';
        const isSearching = !!this.currentSearch.trim();
        const isFolderHome = this.currentView === 'all' && !this.activeCategory && !isSearching;
        const isCategoryDetail = this.currentView === 'all' && this.activeCategory !== null;
        const showRangeBar = isCategoryDetail && this.activeCategory === 'hymns' && !isSearching;
        rangeBar.classList.toggle('hidden', !showRangeBar);
        searchToolbar.classList.toggle('hidden', this.currentView === 'setlists' && this.activeSetlistId !== null);

        if (this.currentView === 'setlists') {
            if (this.activeSetlistId) {
                this.renderSetlistDetail(container, titleEl, countEl, viewActions);
            } else {
                this.renderSetlistsIndex(container, titleEl, countEl, viewActions);
            }
            return;
        }

        if (isFolderHome) {
            this.renderCategoriesIndex(container, titleEl, countEl);
            return;
        }

        const songs = this.getFilteredSongs();
        const categories = this.getCategories();
        const showCategoryBadge = categories.length > 1 && !isCategoryDetail;
        const activeCategoryName = isCategoryDetail ? this.formatCategoryName(this.activeCategory) : '';
        const viewTitles = {
            all: isCategoryDetail ? activeCategoryName : 'Search Results',
            favorites: 'Favorites',
            recents: 'Recents'
        };
        titleEl.textContent = viewTitles[this.currentView] || 'All Songs';
        countEl.textContent = `${songs.length} song${songs.length !== 1 ? 's' : ''}`;

        if (this.currentView === 'recents' && this.recents.length > 0) {
            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'text-danger-btn';
            clearBtn.textContent = 'Clear history';
            clearBtn.addEventListener('click', () => {
                this.recents = [];
                this.saveJson(STORAGE_KEYS.recents, this.recents);
                this.renderList();
                this.showToast('Recents cleared');
            });
            viewActions.appendChild(clearBtn);
        }

        const backBarHtml = isCategoryDetail
            ? `
                <div class="folder-detail-bar">
                    <button type="button" class="back-link" data-action="back-categories">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        All Songs
                    </button>
                </div>
            `
            : '';

        if (songs.length === 0) {
            container.innerHTML = backBarHtml + this.renderEmptyState();
            return;
        }

        const recentMap = new Map(this.recents.map((r) => [r.id, r.at]));
        container.innerHTML =
            backBarHtml +
            `<div class="song-grid">${songs
                .map((song) => {
                    const isFav = this.favorites.has(song.id);
                    const metaParts = [];
                    if (song.mlTitle) metaParts.push(this.escapeHtml(song.mlTitle));
                    if (showCategoryBadge && song.category) {
                        metaParts.push(this.escapeHtml(this.formatCategoryName(song.category)));
                    }
                    if (this.currentView === 'recents' && recentMap.has(song.id)) {
                        metaParts.push(this.formatRelativeTime(recentMap.get(song.id)));
                    }
                    return `
                        <div class="song-row">
                            <a class="song-link" href="${this.escapeHtml(song.pdfPath)}" target="_blank" rel="noopener noreferrer" data-action="track-open" data-song-id="${song.id}">
                                <span class="song-num">${this.getDisplayNumber(song)}</span>
                                <div class="song-main">
                                    <span class="song-title">${this.escapeHtml(song.title)}</span>
                                    ${metaParts.length ? `<span class="song-meta">${metaParts.join(' · ')}</span>` : ''}
                                </div>
                            </a>
                            <div class="song-row-actions">
                                <button type="button" class="row-icon-btn ${isFav ? 'is-favorite' : ''}" data-action="fav" data-song-id="${song.id}" title="${isFav ? 'Remove from Favorites' : 'Save to Favorites'}" aria-label="${isFav ? 'Remove from favorites' : 'Save to favorites'}">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                    </svg>
                                </button>
                                <button type="button" class="row-icon-btn" data-action="add-setlist" data-song-id="${song.id}" title="Add to Setlist" aria-label="Add to setlist">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <path d="M12 5v14M5 12h14"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    `;
                })
                .join('')}</div>`;
    }

    renderFolderCard(cat) {
        return `
            <button type="button" class="folder-card" data-action="open-category" data-category="${this.escapeHtml(cat.slug)}">
                <span class="folder-icon-wrap" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                    </svg>
                </span>
                <span class="folder-info">
                    <span class="folder-name">${this.escapeHtml(cat.name)}</span>
                    <span class="folder-meta tabular-nums">${cat.count} song${cat.count !== 1 ? 's' : ''}</span>
                </span>
            </button>
        `;
    }

    renderCategoriesIndex(container, titleEl, countEl) {
        const categories = this.getCategories();
        titleEl.textContent = 'All Songs';
        countEl.textContent = `${this.songs.length} song${this.songs.length !== 1 ? 's' : ''}`;

        if (categories.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No songs yet</h3>
                    <p>Songs organized into folders will appear here.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = `<div class="categories-grid">${categories
            .map((cat) => this.renderFolderCard(cat))
            .join('')}</div>`;
    }

    renderEmptyState() {
        if (this.currentView === 'favorites') {
            return `
                <div class="empty-state">
                    <h3>No favorites saved yet</h3>
                    <p>Tap the star next to any song to keep it handy for services and rehearsals.</p>
                    <button type="button" class="primary-btn" data-action="go-all">Browse Songs</button>
                </div>
            `;
        }
        if (this.currentView === 'recents') {
            return `
                <div class="empty-state">
                    <h3>No recently opened songs</h3>
                    <p>Songs you open will appear here for quick access.</p>
                    <button type="button" class="primary-btn" data-action="go-all">Browse Songs</button>
                </div>
            `;
        }
        return `
            <div class="empty-state">
                <h3>No matching songs</h3>
                <p>Try a song number (like 450) or a simpler spelling of the title.</p>
                <button type="button" class="secondary-btn" data-action="reset-filters">Show All Songs</button>
            </div>
        `;
    }

    renderSetlistsIndex(container, titleEl, countEl, viewActions) {
        titleEl.textContent = 'Setlists';
        countEl.textContent = `${this.setlists.length} list${this.setlists.length !== 1 ? 's' : ''}`;

        const newBtn = document.createElement('button');
        newBtn.type = 'button';
        newBtn.className = 'primary-btn';
        newBtn.textContent = 'New Setlist';
        newBtn.addEventListener('click', () => this.openSetlistForm(null));
        viewActions.appendChild(newBtn);

        if (this.setlists.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No service setlists yet</h3>
                    <p>Group songs in order for Sunday worship, rehearsals, or special services.</p>
                    <button type="button" class="primary-btn" data-action="new-setlist">Create First Setlist</button>
                </div>
            `;
            return;
        }

        container.innerHTML = `<div class="setlists-grid">${this.setlists
            .map((sl) => {
                const songs = sl.songIds.map((id) => this.songById.get(id)).filter(Boolean);
                const preview = songs.slice(0, 3);
                return `
                    <article class="setlist-card">
                        <div class="setlist-card-top">
                            <div>
                                <div class="setlist-card-title">${this.escapeHtml(sl.name)}</div>
                                <div class="setlist-card-meta tabular-nums">${songs.length} song${songs.length !== 1 ? 's' : ''}</div>
                            </div>
                        </div>
                        <div class="setlist-card-preview">
                            ${
                                preview.length
                                    ? preview
                                          .map(
                                              (s) =>
                                                  `<div class="setlist-preview-line"><span class="setlist-preview-num">${this.getDisplayNumber(s)}</span>${this.escapeHtml(s.title)}</div>`
                                          )
                                          .join('') +
                                      (songs.length > 3 ? `<div class="setlist-card-meta">+${songs.length - 3} more</div>` : '')
                                    : `<div class="setlist-card-meta">No songs added yet</div>`
                            }
                        </div>
                        <div class="setlist-card-actions">
                            <button type="button" class="primary-btn" data-action="open-setlist" data-setlist-id="${sl.id}">Open</button>
                            <button type="button" class="row-icon-btn" data-action="share-setlist" data-setlist-id="${sl.id}" title="Share setlist" aria-label="Share setlist">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                            </button>
                        </div>
                    </article>
                `;
            })
            .join('')}</div>`;
    }

    renderSetlistDetail(container, titleEl, countEl, viewActions) {
        const sl = this.setlists.find((x) => x.id === this.activeSetlistId);
        if (!sl) {
            this.activeSetlistId = null;
            this.renderSetlistsIndex(container, titleEl, countEl, viewActions);
            return;
        }
        const songs = sl.songIds.map((id) => this.songById.get(id)).filter(Boolean);
        titleEl.textContent = sl.name;
        countEl.textContent = `${songs.length} song${songs.length !== 1 ? 's' : ''}`;

        const barHtml = `
            <div class="setlist-detail-bar">
                <button type="button" class="back-link" data-action="back-setlists">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
                    All Setlists
                </button>
                <div class="setlist-detail-actions">
                    <button type="button" class="secondary-btn" data-action="share-setlist" data-setlist-id="${sl.id}">Share</button>
                    <button type="button" class="secondary-btn" data-action="rename-setlist" data-setlist-id="${sl.id}">Rename</button>
                    <button type="button" class="text-danger-btn" data-action="delete-setlist" data-setlist-id="${sl.id}">Delete</button>
                </div>
            </div>
        `;

        if (songs.length === 0) {
            container.innerHTML =
                barHtml +
                `
                <div class="empty-state">
                    <h3>This setlist is empty</h3>
                    <p>Open All Songs and tap the + button on any song to add it here.</p>
                    <button type="button" class="primary-btn" data-action="go-all">Add Songs</button>
                </div>
            `;
            return;
        }

        container.innerHTML =
            barHtml +
            `<div class="song-grid" style="grid-template-columns: 1fr;">${songs
                .map(
                    (s, idx) => `
                    <div class="song-row" style="border-right: none;">
                        <a class="song-link" href="${this.escapeHtml(s.pdfPath)}" target="_blank" rel="noopener noreferrer" data-action="track-open" data-song-id="${s.id}">
                            <span class="song-num">${idx + 1}.</span>
                            <div class="song-main">
                                <span class="song-title">${this.escapeHtml(s.title)}</span>
                                <span class="song-meta tabular-nums">${this.escapeHtml(this.formatCategoryName(s.category || 'hymns'))} · #${this.getDisplayNumber(s)}</span>
                            </div>
                        </a>
                        <div class="song-row-actions">
                            <button type="button" class="row-icon-btn" data-action="move-up" data-setlist-id="${sl.id}" data-index="${idx}" ${idx === 0 ? 'disabled' : ''} title="Move up" aria-label="Move up">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15"></polyline></svg>
                            </button>
                            <button type="button" class="row-icon-btn" data-action="move-down" data-setlist-id="${sl.id}" data-index="${idx}" ${idx === songs.length - 1 ? 'disabled' : ''} title="Move down" aria-label="Move down">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </button>
                            <button type="button" class="row-icon-btn" data-action="remove-from-setlist" data-setlist-id="${sl.id}" data-index="${idx}" title="Remove from setlist" aria-label="Remove from setlist">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </div>
                    </div>
                `
                )
                .join('')}</div>`;
    }

    handleListClick(e) {
        const target = e.target.closest('[data-action]');
        if (!target) return;
        const action = target.dataset.action;

        if (action === 'track-open') {
            this.recordRecent(parseInt(target.dataset.songId, 10));
        } else if (action === 'fav') {
            e.stopPropagation();
            this.toggleFavorite(parseInt(target.dataset.songId, 10));
        } else if (action === 'add-setlist') {
            e.stopPropagation();
            this.openAddToSetlist(parseInt(target.dataset.songId, 10));
        } else if (action === 'go-all') {
            this.switchView('all');
        } else if (action === 'open-category') {
            this.switchView('all', { category: target.dataset.category, resetRange: true });
        } else if (action === 'back-categories') {
            this.switchView('all');
        } else if (action === 'reset-filters') {
            this.currentRange = 'all';
            document.querySelectorAll('[data-range]').forEach((b) => {
                b.classList.toggle('active', b.dataset.range === 'all');
            });
            this.clearSearch();
        } else if (action === 'new-setlist') {
            this.openSetlistForm(null);
        } else if (action === 'open-setlist') {
            this.activeSetlistId = target.dataset.setlistId;
            this.renderList();
        } else if (action === 'back-setlists') {
            this.activeSetlistId = null;
            this.renderList();
        } else if (action === 'rename-setlist') {
            this.openSetlistForm(target.dataset.setlistId);
        } else if (action === 'delete-setlist') {
            this.setlists = this.setlists.filter((x) => x.id !== target.dataset.setlistId);
            this.saveJson(STORAGE_KEYS.setlists, this.setlists);
            this.activeSetlistId = null;
            this.render();
            this.showToast('Setlist deleted');
        } else if (action === 'share-setlist') {
            this.shareSetlist(target.dataset.setlistId);
        } else if (action === 'move-up' || action === 'move-down') {
            e.stopPropagation();
            this.moveSetlistItem(target.dataset.setlistId, parseInt(target.dataset.index, 10), action === 'move-up' ? -1 : 1);
        } else if (action === 'remove-from-setlist') {
            e.stopPropagation();
            this.removeSetlistItem(target.dataset.setlistId, parseInt(target.dataset.index, 10));
        }
    }

    // ---------- Favorites & Recents ----------
    toggleFavorite(songId) {
        const song = this.songById.get(songId);
        const label = song ? `${this.formatCategoryName(song.category || 'hymns')} #${this.getDisplayNumber(song)}` : `#${songId}`;
        if (this.favorites.has(songId)) {
            this.favorites.delete(songId);
            this.showToast(`Removed ${label} from Favorites`);
        } else {
            this.favorites.add(songId);
            this.showToast(`Saved ${label} to Favorites`);
        }
        this.saveJson(STORAGE_KEYS.favorites, Array.from(this.favorites));
        this.renderCounts();
        this.renderList();
    }

    recordRecent(songId) {
        if (!songId) return;
        const now = Date.now();
        this.recents = [{ id: songId, at: now }, ...this.recents.filter((r) => r.id !== songId)].slice(0, 20);
        this.saveJson(STORAGE_KEYS.recents, this.recents);
    }

    // ---------- Setlists ----------
    openSetlistForm(setlistId) {
        this.editingSetlistId = setlistId;
        const title = document.getElementById('setlistModalTitle');
        const btn = document.getElementById('setlistSaveBtn');
        const input = document.getElementById('setlistNameInput');
        if (setlistId) {
            const sl = this.setlists.find((x) => x.id === setlistId);
            title.textContent = 'Rename Setlist';
            btn.textContent = 'Save';
            input.value = sl ? sl.name : '';
        } else {
            title.textContent = 'New Setlist';
            btn.textContent = 'Create';
            input.value = '';
        }
        this.openModal('setlistModal');
        setTimeout(() => input.focus(), 50);
    }

    openAddToSetlist(songId) {
        this.pickerSongId = songId;
        const song = this.songById.get(songId);
        document.getElementById('addToSetlistSong').textContent = song
            ? `${this.formatCategoryName(song.category || 'hymns')} #${this.getDisplayNumber(song)}. ${song.title}`
            : '';
        this.renderSetlistPicker();
        this.openModal('addToSetlistModal');
    }

    renderSetlistPicker() {
        const list = document.getElementById('setlistPickerList');
        if (this.setlists.length === 0) {
            list.innerHTML = `<div class="picker-empty">No setlists yet — create one below.</div>`;
            return;
        }
        list.innerHTML = this.setlists
            .map((sl) => {
                const has = sl.songIds.includes(this.pickerSongId);
                return `
                    <button type="button" class="picker-item" data-pick-setlist="${sl.id}">
                        <span>${this.escapeHtml(sl.name)}</span>
                        <span class="picker-item-state">${has ? 'Added' : 'Add'}</span>
                    </button>
                `;
            })
            .join('');

        list.querySelectorAll('[data-pick-setlist]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const sl = this.setlists.find((x) => x.id === btn.dataset.pickSetlist);
                if (!sl || !this.pickerSongId) return;
                const idx = sl.songIds.indexOf(this.pickerSongId);
                if (idx >= 0) {
                    sl.songIds.splice(idx, 1);
                    this.showToast(`Removed from "${sl.name}"`);
                } else {
                    sl.songIds.push(this.pickerSongId);
                    this.showToast(`Added to "${sl.name}"`);
                }
                sl.updatedAt = Date.now();
                this.saveJson(STORAGE_KEYS.setlists, this.setlists);
                this.renderCounts();
                this.renderSetlistPicker();
                if (this.currentView === 'setlists') this.renderList();
            });
        });
    }

    moveSetlistItem(setlistId, index, delta) {
        const sl = this.setlists.find((x) => x.id === setlistId);
        if (!sl) return;
        const target = index + delta;
        if (target < 0 || target >= sl.songIds.length) return;
        const [item] = sl.songIds.splice(index, 1);
        sl.songIds.splice(target, 0, item);
        sl.updatedAt = Date.now();
        this.saveJson(STORAGE_KEYS.setlists, this.setlists);
        this.renderList();
    }

    removeSetlistItem(setlistId, index) {
        const sl = this.setlists.find((x) => x.id === setlistId);
        if (!sl) return;
        sl.songIds.splice(index, 1);
        sl.updatedAt = Date.now();
        this.saveJson(STORAGE_KEYS.setlists, this.setlists);
        this.renderList();
    }

    async shareSetlist(setlistId) {
        const sl = this.setlists.find((x) => x.id === setlistId);
        if (!sl) return;
        const lines = sl.songIds
            .map((id, idx) => {
                const s = this.songById.get(id);
                return s ? `${idx + 1}. ${this.formatCategoryName(s.category || 'hymns')} #${this.getDisplayNumber(s)} – ${s.title}` : null;
            })
            .filter(Boolean);
        const text = `${sl.name}\n${lines.join('\n')}`;

        if (navigator.share) {
            try {
                await navigator.share({ title: sl.name, text });
                return;
            } catch {
                // Fallback to clipboard
            }
        }
        try {
            await navigator.clipboard.writeText(text);
            this.showToast('Setlist copied to clipboard');
        } catch {
            this.showToast('Unable to copy setlist');
        }
    }

    // ---------- Modals ----------
    openModal(id) {
        document.getElementById(id)?.classList.remove('hidden');
    }

    closeModal(id) {
        document.getElementById(id)?.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new SheetUpApp();
});
