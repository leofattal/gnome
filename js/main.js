/**
 * Main Module - Application entry point
 * Initializes all systems and handles app lifecycle
 */

(function() {
    'use strict';

    /**
     * Initialize application
     */
    async function init() {
        try {
            console.log('Initializing Gnome Throw...');

            // Initialize storage system
            if (!Storage.init()) {
                throw new Error('Storage initialization failed');
            }

            // Get player settings
            const playerData = Storage.getPlayerData();
            const settings = playerData.settings;

            // Initialize audio
            Audio.init(settings);

            // Initialize UI
            UI.init();

            // Initialize renderer
            const canvas = document.getElementById('game-canvas');
            if (!canvas) {
                throw new Error('Canvas element not found');
            }
            Renderer.init(canvas);

            // Initialize input
            Input.init(canvas, settings);

            // Initialize game
            await Game.init();

            // Hide loading screen and show main menu
            setTimeout(() => {
                UI.showScreen('main-menu');

                // Check if first time playing (show tutorial)
                if (!playerData.tutorialCompleted) {
                    showTutorial();
                }

                // Play background music (if enabled)
                if (!settings.muteAll) {
                    Audio.playMusic();
                }

                console.log('Gnome Throw initialized successfully!');
            }, 500);

        } catch (error) {
            console.error('Initialization failed:', error);
            showError('Failed to initialize game. Please refresh the page.');
        }
    }

    /**
     * Show tutorial for first-time players
     */
    function showTutorial() {
        // TODO: Implement tutorial system
        // For now, just mark as completed
        Storage.updateField('tutorialCompleted', true);
        console.log('Tutorial would be shown here for first-time players');
    }

    /**
     * Show error message
     */
    function showError(message) {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.innerHTML = `
                <div class="loading-content">
                    <h1>Error</h1>
                    <p style="color: white; margin-top: 20px;">${message}</p>
                </div>
            `;
        }
    }

    /**
     * Handle visibility change (tab focus/blur)
     */
    function handleVisibilityChange() {
        if (document.hidden) {
            // Pause game if playing
            const gameState = Game.getState();
            if (gameState.state === 'flying') {
                Game.pause();
            }
            Audio.stopMusic();
        } else {
            // Resume music if not muted
            const settings = Storage.getPlayerData().settings;
            if (!settings.muteAll) {
                Audio.playMusic();
            }
        }
    }

    /**
     * Handle page unload (save data)
     */
    function handleUnload() {
        // Data is saved automatically via Storage module
        // This is just a safety check
        console.log('Page unloading, data saved');
    }

    /**
     * Handle keyboard shortcuts
     */
    function handleKeyboard(e) {
        switch (e.key.toLowerCase()) {
            case 'escape':
                // Pause game or close modals
                const gameState = Game.getState();
                if (gameState.state === 'flying') {
                    Game.pause();
                }
                break;

            case 'm':
                // Toggle mute
                const muted = Audio.toggleMute();
                const settings = Storage.getPlayerData().settings;
                settings.muteAll = muted;
                Storage.updateSettings(settings);
                break;

            case 'r':
                // Quick restart (if on results screen)
                window.dispatchEvent(new CustomEvent('throwAgain'));
                break;
        }
    }

    /**
     * Register service worker for PWA
     */
    function registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/service-worker.js')
                .then(registration => {
                    console.log('Service Worker registered:', registration);
                })
                .catch(error => {
                    console.log('Service Worker registration failed:', error);
                });
        }
    }

    /**
     * Setup event listeners
     */
    function setupEventListeners() {
        // Visibility change (tab focus/blur)
        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Page unload
        window.addEventListener('beforeunload', handleUnload);

        // Keyboard shortcuts
        document.addEventListener('keydown', handleKeyboard);

        // Prevent context menu on canvas (mobile)
        const canvas = document.getElementById('game-canvas');
        if (canvas) {
            canvas.addEventListener('contextmenu', e => e.preventDefault());
        }

        // Prevent pull-to-refresh on mobile
        document.body.addEventListener('touchmove', function(e) {
            if (e.target === document.body || e.target === canvas) {
                e.preventDefault();
            }
        }, { passive: false });

        // Handle window resize
        window.addEventListener('resize', () => {
            Renderer.resize();
        });
    }

    /**
     * Application entry point
     */
    window.addEventListener('DOMContentLoaded', () => {
        setupEventListeners();
        init();

        // Register service worker for PWA (optional)
        // registerServiceWorker();
    });

    // Debug: Expose modules to window for console access
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.GnomeThrow = {
            Storage,
            Audio,
            Physics,
            Renderer,
            Input,
            UI,
            Game
        };
        console.log('Debug mode: GnomeThrow object available in console');
    }

})();
