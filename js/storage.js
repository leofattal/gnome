/**
 * Storage Module - Handles LocalStorage persistence
 * Manages player data, settings, and achievements
 */

const Storage = (function() {
    'use strict';

    const STORAGE_KEY = 'gnomeThrowData';
    const DEFAULT_DATA = {
        playerData: {
            totalThrows: 0,
            highScore: 0,
            longestDistance: 0,
            maxHeight: 0,
            totalPoints: 0,
            unlockedCharacters: ['gnome'],
            currentCharacter: 'gnome',
            upgrades: {
                power: 0,
                windResistance: 0,
                bounce: 0,
                friction: 0,
                trajectory: 0
            },
            achievements: {},
            statistics: {
                totalBounces: 0,
                totalAirTime: 0,
                perfectLaunches: 0,
                totalDistance: 0
            },
            settings: {
                musicVolume: 70,
                sfxVolume: 85,
                masterVolume: 100,
                muteAll: false,
                sensitivity: 100,
                angleSnap: false,
                colorblindMode: false,
                reduceMotion: false,
                uiScale: 100
            },
            tutorialCompleted: false,
            firstPlayed: null,
            lastPlayed: null
        },
        gameVersion: '1.0.0'
    };

    let cachedData = null;

    /**
     * Initialize storage system
     */
    function init() {
        try {
            const data = load();
            if (!data || !data.playerData) {
                save(DEFAULT_DATA);
                cachedData = JSON.parse(JSON.stringify(DEFAULT_DATA));
            } else {
                cachedData = data;
                // Migrate old data if version changed
                migrateData(cachedData);
            }
            return true;
        } catch (error) {
            console.error('Storage initialization failed:', error);
            return false;
        }
    }

    /**
     * Load data from LocalStorage
     */
    function load() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (!stored) return null;
            return JSON.parse(stored);
        } catch (error) {
            console.error('Failed to load data:', error);
            return null;
        }
    }

    /**
     * Save data to LocalStorage
     */
    function save(data) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            cachedData = JSON.parse(JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Failed to save data:', error);
            return false;
        }
    }

    /**
     * Get current cached data
     */
    function getData() {
        return cachedData || DEFAULT_DATA;
    }

    /**
     * Get player data specifically
     */
    function getPlayerData() {
        return getData().playerData;
    }

    /**
     * Update player data
     */
    function updatePlayerData(updates) {
        const data = getData();
        data.playerData = { ...data.playerData, ...updates };
        data.playerData.lastPlayed = new Date().toISOString();
        return save(data);
    }

    /**
     * Update specific field in player data
     */
    function updateField(field, value) {
        const data = getData();
        data.playerData[field] = value;
        data.playerData.lastPlayed = new Date().toISOString();
        return save(data);
    }

    /**
     * Update settings
     */
    function updateSettings(settings) {
        const data = getData();
        data.playerData.settings = { ...data.playerData.settings, ...settings };
        return save(data);
    }

    /**
     * Update upgrade level
     */
    function updateUpgrade(upgradeName, level) {
        const data = getData();
        data.playerData.upgrades[upgradeName] = level;
        return save(data);
    }

    /**
     * Unlock character
     */
    function unlockCharacter(characterId) {
        const data = getData();
        if (!data.playerData.unlockedCharacters.includes(characterId)) {
            data.playerData.unlockedCharacters.push(characterId);
            return save(data);
        }
        return false;
    }

    /**
     * Unlock achievement
     */
    function unlockAchievement(achievementId) {
        const data = getData();
        if (!data.playerData.achievements[achievementId]) {
            data.playerData.achievements[achievementId] = {
                unlocked: true,
                date: new Date().toISOString()
            };
            return save(data);
        }
        return false;
    }

    /**
     * Check if achievement is unlocked
     */
    function isAchievementUnlocked(achievementId) {
        const data = getData();
        return data.playerData.achievements[achievementId]?.unlocked || false;
    }

    /**
     * Record throw statistics
     */
    function recordThrow(throwData) {
        const data = getData();
        const player = data.playerData;

        // Update statistics
        player.totalThrows++;
        player.statistics.totalBounces += throwData.bounces || 0;
        player.statistics.totalAirTime += throwData.airTime || 0;
        player.statistics.totalDistance += throwData.distance || 0;

        // Update high scores
        if (throwData.score > player.highScore) {
            player.highScore = throwData.score;
        }
        if (throwData.distance > player.longestDistance) {
            player.longestDistance = throwData.distance;
        }
        if (throwData.maxHeight > player.maxHeight) {
            player.maxHeight = throwData.maxHeight;
        }

        // Track perfect launches
        if (throwData.bonuses && throwData.bonuses.perfectLaunch) {
            player.statistics.perfectLaunches++;
        }

        // Set first played date
        if (!player.firstPlayed) {
            player.firstPlayed = new Date().toISOString();
        }

        return save(data);
    }

    /**
     * Add points to total
     */
    function addPoints(points) {
        const data = getData();
        data.playerData.totalPoints += points;
        return save(data);
    }

    /**
     * Spend points (e.g., on upgrades)
     */
    function spendPoints(points) {
        const data = getData();
        if (data.playerData.totalPoints >= points) {
            data.playerData.totalPoints -= points;
            return save(data);
        }
        return false;
    }

    /**
     * Migrate data from old versions
     */
    function migrateData(data) {
        // Add migration logic here when version changes
        // For now, just merge with defaults for any missing fields
        const merged = mergeDeep(DEFAULT_DATA, data);
        if (JSON.stringify(merged) !== JSON.stringify(data)) {
            save(merged);
        }
    }

    /**
     * Deep merge objects
     */
    function mergeDeep(target, source) {
        const output = { ...target };
        if (isObject(target) && isObject(source)) {
            Object.keys(source).forEach(key => {
                if (isObject(source[key])) {
                    if (!(key in target)) {
                        output[key] = source[key];
                    } else {
                        output[key] = mergeDeep(target[key], source[key]);
                    }
                } else {
                    output[key] = source[key];
                }
            });
        }
        return output;
    }

    /**
     * Check if value is an object
     */
    function isObject(item) {
        return item && typeof item === 'object' && !Array.isArray(item);
    }

    /**
     * Reset all data (for testing or user request)
     */
    function reset() {
        const confirmed = confirm('Are you sure you want to reset all progress? This cannot be undone.');
        if (confirmed) {
            save(DEFAULT_DATA);
            cachedData = JSON.parse(JSON.stringify(DEFAULT_DATA));
            return true;
        }
        return false;
    }

    /**
     * Export data as JSON (for backup)
     */
    function exportData() {
        return JSON.stringify(getData(), null, 2);
    }

    /**
     * Import data from JSON
     */
    function importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (data.playerData && data.gameVersion) {
                save(data);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Failed to import data:', error);
            return false;
        }
    }

    // Public API
    return {
        init,
        getData,
        getPlayerData,
        updatePlayerData,
        updateField,
        updateSettings,
        updateUpgrade,
        unlockCharacter,
        unlockAchievement,
        isAchievementUnlocked,
        recordThrow,
        addPoints,
        spendPoints,
        reset,
        exportData,
        importData
    };
})();
