/**
 * UI Module - Handles all UI interactions and screen management
 * Manages menus, modals, HUD updates, and screen transitions
 */

const UI = (function() {
    'use strict';

    let currentScreen = 'loading';
    let elements = {};

    /**
     * Initialize UI system
     */
    function init() {
        // Cache all UI elements
        cacheElements();

        // Setup event listeners
        setupEventListeners();

        return true;
    }

    /**
     * Cache DOM elements for quick access
     */
    function cacheElements() {
        // Screens
        elements.loadingScreen = document.getElementById('loading-screen');
        elements.mainMenu = document.getElementById('main-menu');
        elements.gameScreen = document.getElementById('game-screen');
        elements.resultsScreen = document.getElementById('results-screen');

        // Modals
        elements.settingsModal = document.getElementById('settings-modal');
        elements.upgradesModal = document.getElementById('upgrades-modal');
        elements.achievementsModal = document.getElementById('achievements-modal');
        elements.helpModal = document.getElementById('help-modal');
        elements.pauseMenu = document.getElementById('pause-menu');

        // HUD elements
        elements.windDirection = document.getElementById('wind-direction');
        elements.windStrength = document.getElementById('wind-strength');
        elements.currentScore = document.getElementById('current-score');
        elements.powerFill = document.getElementById('power-fill');
        elements.powerText = document.getElementById('power-text');
        elements.angleText = document.getElementById('angle-text');

        // Menu elements
        elements.menuHighScore = document.getElementById('menu-high-score');
        elements.menuBestDistance = document.getElementById('menu-best-distance');

        // Results elements
        elements.newRecordBanner = document.getElementById('new-record-banner');
        elements.resultDistance = document.getElementById('result-distance');
        elements.resultScore = document.getElementById('result-score');
        elements.bonusesList = document.getElementById('bonuses-list');
        elements.previousBest = document.getElementById('previous-best');

        // Achievement toast
        elements.achievementToast = document.getElementById('achievement-toast');
        elements.achievementName = document.getElementById('achievement-name');
    }

    /**
     * Setup event listeners for all buttons and controls
     */
    function setupEventListeners() {
        // Main menu buttons
        document.getElementById('btn-quick-play')?.addEventListener('click', () => {
            Audio.playSFX('click');
            window.dispatchEvent(new CustomEvent('startGame'));
        });

        document.getElementById('btn-upgrades')?.addEventListener('click', () => {
            Audio.playSFX('click');
            showModal('upgrades');
        });

        document.getElementById('btn-achievements')?.addEventListener('click', () => {
            Audio.playSFX('click');
            showModal('achievements');
        });

        document.getElementById('btn-settings')?.addEventListener('click', () => {
            Audio.playSFX('click');
            showModal('settings');
        });

        document.getElementById('btn-help')?.addEventListener('click', () => {
            Audio.playSFX('click');
            showModal('help');
        });

        // Results screen buttons
        document.getElementById('btn-throw-again')?.addEventListener('click', () => {
            Audio.playSFX('click');
            window.dispatchEvent(new CustomEvent('throwAgain'));
        });

        document.getElementById('btn-results-menu')?.addEventListener('click', () => {
            Audio.playSFX('click');
            showScreen('main-menu');
        });

        document.getElementById('btn-share')?.addEventListener('click', () => {
            Audio.playSFX('click');
            shareScore();
        });

        // Pause menu buttons
        document.getElementById('btn-resume')?.addEventListener('click', () => {
            Audio.playSFX('click');
            hideModal('pause');
            window.dispatchEvent(new CustomEvent('resumeGame'));
        });

        document.getElementById('btn-restart')?.addEventListener('click', () => {
            Audio.playSFX('click');
            hideModal('pause');
            window.dispatchEvent(new CustomEvent('throwAgain'));
        });

        document.getElementById('btn-menu')?.addEventListener('click', () => {
            Audio.playSFX('click');
            hideModal('pause');
            showScreen('main-menu');
        });

        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                Audio.playSFX('click');
                const modal = e.target.closest('.modal');
                if (modal) modal.style.display = 'none';
            });
        });

        // Settings controls
        setupSettingsControls();
    }

    /**
     * Setup settings controls
     */
    function setupSettingsControls() {
        const settings = Storage.getPlayerData().settings;

        // Volume sliders
        const masterVolume = document.getElementById('master-volume');
        const musicVolume = document.getElementById('music-volume');
        const sfxVolume = document.getElementById('sfx-volume');
        const muteAll = document.getElementById('mute-all');

        if (masterVolume) {
            masterVolume.value = settings.masterVolume;
            masterVolume.addEventListener('input', (e) => {
                document.getElementById('master-volume-value').textContent = e.target.value + '%';
            });
        }

        if (musicVolume) {
            musicVolume.value = settings.musicVolume;
            musicVolume.addEventListener('input', (e) => {
                document.getElementById('music-volume-value').textContent = e.target.value + '%';
            });
        }

        if (sfxVolume) {
            sfxVolume.value = settings.sfxVolume;
            sfxVolume.addEventListener('input', (e) => {
                document.getElementById('sfx-volume-value').textContent = e.target.value + '%';
            });
        }

        if (muteAll) {
            muteAll.checked = settings.muteAll;
        }

        // Other settings
        const sensitivity = document.getElementById('sensitivity');
        const angleSnap = document.getElementById('angleSnap');
        const colorblindMode = document.getElementById('colorblind-mode');
        const reduceMotion = document.getElementById('reduce-motion');
        const uiScale = document.getElementById('ui-scale');

        if (sensitivity) {
            sensitivity.value = settings.sensitivity;
            sensitivity.addEventListener('input', (e) => {
                document.getElementById('sensitivity-value').textContent = (e.target.value / 100).toFixed(1) + 'x';
            });
        }

        if (angleSnap) angleSnap.checked = settings.angleSnap;
        if (colorblindMode) colorblindMode.checked = settings.colorblindMode;
        if (reduceMotion) reduceMotion.checked = settings.reduceMotion;

        if (uiScale) {
            uiScale.value = settings.uiScale;
            uiScale.addEventListener('input', (e) => {
                document.getElementById('ui-scale-value').textContent = e.target.value + '%';
            });
        }

        // Save button
        document.getElementById('settings-save')?.addEventListener('click', saveSettings);
    }

    /**
     * Save settings
     */
    function saveSettings() {
        const newSettings = {
            masterVolume: parseInt(document.getElementById('master-volume').value),
            musicVolume: parseInt(document.getElementById('music-volume').value),
            sfxVolume: parseInt(document.getElementById('sfx-volume').value),
            muteAll: document.getElementById('mute-all').checked,
            sensitivity: parseInt(document.getElementById('sensitivity').value),
            angleSnap: document.getElementById('angle-snap').checked,
            colorblindMode: document.getElementById('colorblind-mode').checked,
            reduceMotion: document.getElementById('reduce-motion').checked,
            uiScale: parseInt(document.getElementById('ui-scale').value)
        };

        Storage.updateSettings(newSettings);
        Audio.updateSettings(newSettings);
        Input.updateSettings(newSettings);

        Audio.playSFX('click');
        hideModal('settings');

        showNotification('Settings saved!');
    }

    /**
     * Show a screen and hide others
     */
    function showScreen(screenName) {
        // Hide all screens
        elements.loadingScreen.style.display = 'none';
        elements.mainMenu.style.display = 'none';
        elements.gameScreen.style.display = 'none';
        elements.resultsScreen.style.display = 'none';

        // Show requested screen
        switch (screenName) {
            case 'loading':
                elements.loadingScreen.style.display = 'flex';
                break;
            case 'main-menu':
                elements.mainMenu.style.display = 'flex';
                updateMainMenuStats();
                break;
            case 'game':
                elements.gameScreen.style.display = 'block';
                break;
            case 'results':
                elements.resultsScreen.style.display = 'flex';
                break;
        }

        currentScreen = screenName;
    }

    /**
     * Show a modal
     */
    function showModal(modalName) {
        const modals = {
            'settings': elements.settingsModal,
            'upgrades': elements.upgradesModal,
            'achievements': elements.achievementsModal,
            'help': elements.helpModal,
            'pause': elements.pauseMenu
        };

        const modal = modals[modalName];
        if (modal) {
            modal.style.display = 'flex';

            // Populate dynamic content
            if (modalName === 'upgrades') populateUpgrades();
            if (modalName === 'achievements') populateAchievements();
        }
    }

    /**
     * Hide a modal
     */
    function hideModal(modalName) {
        const modals = {
            'settings': elements.settingsModal,
            'upgrades': elements.upgradesModal,
            'achievements': elements.achievementsModal,
            'help': elements.helpModal,
            'pause': elements.pauseMenu
        };

        const modal = modals[modalName];
        if (modal) {
            modal.style.display = 'none';
        }
    }

    /**
     * Update HUD elements
     */
    function updateHUD(data) {
        if (data.wind) {
            elements.windDirection.textContent = data.wind.direction === 'left' ? '←' : '→';
            elements.windStrength.textContent = Math.round(data.wind.strength) + '%';
        }

        if (data.score !== undefined) {
            elements.currentScore.textContent = data.score;
        }

        if (data.power !== undefined) {
            elements.powerFill.style.width = data.power + '%';
            elements.powerText.textContent = `Power: ${data.power}%`;
        }

        if (data.angle !== undefined) {
            elements.angleText.textContent = `Angle: ${data.angle}°`;
        }
    }

    /**
     * Update main menu statistics
     */
    function updateMainMenuStats() {
        const playerData = Storage.getPlayerData();
        elements.menuHighScore.textContent = playerData.highScore.toLocaleString();
        elements.menuBestDistance.textContent = playerData.longestDistance + 'm';
    }

    /**
     * Show results screen with throw data
     */
    function showResults(throwData, wasNewRecord) {
        const playerData = Storage.getPlayerData();

        // Show/hide new record banner
        elements.newRecordBanner.style.display = wasNewRecord ? 'block' : 'none';

        // Update stats
        elements.resultDistance.textContent = throwData.distance + 'm';
        elements.resultScore.textContent = throwData.score.toLocaleString();
        elements.previousBest.textContent = playerData.longestDistance + 'm';

        // Show bonuses
        elements.bonusesList.innerHTML = '';
        if (throwData.bonuses) {
            for (const [key, value] of Object.entries(throwData.bonuses)) {
                if (value) {
                    const li = document.createElement('li');
                    li.textContent = `✓ ${formatBonusName(key)} +${Math.round((throwData.multiplier - 1) * 100)}%`;
                    elements.bonusesList.appendChild(li);
                }
            }
        }

        if (wasNewRecord) {
            Audio.playSFX('record');
        }

        showScreen('results');
    }

    /**
     * Format bonus name for display
     */
    function formatBonusName(bonusKey) {
        const names = {
            perfectLaunch: 'Perfect Launch',
            windMaster: 'Wind Master',
            multiBounce: 'Multi-Bounce',
            heightAchievement: 'Height Achievement',
            speedDemon: 'Speed Demon'
        };
        return names[bonusKey] || bonusKey;
    }

    /**
     * Show achievement notification
     */
    function showAchievement(achievement) {
        elements.achievementName.textContent = achievement.name;
        elements.achievementToast.style.display = 'block';

        Audio.playSFX('achievement');

        setTimeout(() => {
            elements.achievementToast.classList.add('hide');
            setTimeout(() => {
                elements.achievementToast.style.display = 'none';
                elements.achievementToast.classList.remove('hide');
            }, 500);
        }, 3000);
    }

    /**
     * Show temporary notification
     */
    function showNotification(message) {
        // Simple alert for now - could be improved with custom toast
        console.log('Notification:', message);
    }

    /**
     * Populate upgrades modal
     */
    function populateUpgrades() {
        // TODO: Implement upgrades list population
        console.log('Populating upgrades...');
    }

    /**
     * Populate achievements modal
     */
    function populateAchievements() {
        // TODO: Implement achievements list population
        console.log('Populating achievements...');
    }

    /**
     * Share score functionality
     */
    function shareScore() {
        const playerData = Storage.getPlayerData();
        const text = `I just threw a gnome ${playerData.longestDistance}m in Gnome Throw! Can you beat that?`;

        if (navigator.share) {
            navigator.share({
                title: 'Gnome Throw',
                text: text,
                url: window.location.href
            }).catch(err => console.log('Share failed:', err));
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(text + ' ' + window.location.href);
            showNotification('Score copied to clipboard!');
        }
    }

    /**
     * Screen reader announcement
     */
    function announceToScreenReader(message) {
        const srElement = document.getElementById('sr-announcements');
        if (srElement) {
            srElement.textContent = message;
        }
    }

    // Public API
    return {
        init,
        showScreen,
        showModal,
        hideModal,
        updateHUD,
        showResults,
        showAchievement,
        showNotification,
        announceToScreenReader
    };
})();
