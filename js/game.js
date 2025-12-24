/**
 * Game Module - Core game loop and state management
 * Orchestrates physics, rendering, input, and game logic
 */

const Game = (function() {
    'use strict';

    let config = null;
    let gameState = 'aiming'; // aiming, flying, landed
    let projectile = null;
    let currentPower = 0;
    let currentAngle = 45;
    let wind = null;
    let currentCharacter = null;
    let upgrades = null;
    let terrain = null;
    let particles = [];
    let score = 0;
    let throwCount = 0;

    let launcherPos = { x: 100, y: 0 };
    let animationFrameId = null;
    let lastFrameTime = 0;
    let fps = 60;

    /**
     * Initialize game
     */
    async function init() {
        // Load configuration
        config = await loadConfig();

        if (!config) {
            throw new Error('Failed to load game configuration');
        }

        // Initialize subsystems
        Physics.init(config);

        // Setup terrain
        const dims = Renderer.getDimensions();
        terrain = {
            baseY: dims.height * 0.7,
            getGroundY: function(x) {
                return this.baseY;
            },
            getSurfaceAt: function(x) {
                return config.surfaces.grass;
            }
        };

        // Load player data
        const playerData = Storage.getPlayerData();
        currentCharacter = getCharacter(playerData.currentCharacter);
        upgrades = getUpgradesData(playerData.upgrades);

        // Generate initial wind
        wind = Physics.generateWind(config.gameplay.maxWindStrength);

        // Setup input handlers
        Input.onDragMove(handleDragMove);
        Input.onDragEnd(handleDragEnd);

        // Setup custom events
        window.addEventListener('startGame', startGame);
        window.addEventListener('throwAgain', resetThrow);
        window.addEventListener('resumeGame', resumeGame);

        return true;
    }

    /**
     * Load game configuration
     */
    async function loadConfig() {
        try {
            const response = await fetch('data/config.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Failed to load config:', error);
            return null;
        }
    }

    /**
     * Get character data
     */
    function getCharacter(characterId) {
        const character = config.characters.find(c => c.id === characterId);
        return character || config.characters[0];
    }

    /**
     * Get upgrades data
     */
    function getUpgradesData(playerUpgrades) {
        const result = {};

        for (const [key, level] of Object.entries(playerUpgrades)) {
            if (level > 0 && config.upgrades[key]) {
                const tier = config.upgrades[key].tiers[level - 1];
                if (tier) {
                    result[key] = tier.bonus || tier.reduction || tier.previewTime || 0;
                }
            } else {
                result[key] = 0;
            }
        }

        return result;
    }

    /**
     * Start game
     */
    function startGame() {
        UI.showScreen('game');

        // Wait a frame for the screen to render and canvas to resize
        requestAnimationFrame(() => {
            // Recalculate terrain after canvas is properly sized
            const dims = Renderer.getDimensions();
            terrain.baseY = dims.height * 0.7;
            console.log('Terrain recalculated:', terrain.baseY, 'Canvas dims:', dims);

            resetThrow();
            gameLoop();
        });
    }

    /**
     * Reset for new throw
     */
    function resetThrow() {
        gameState = 'aiming';
        projectile = null;
        currentPower = 0;
        currentAngle = 45;
        particles = [];

        // Update wind occasionally
        if (throwCount > 0 && throwCount % config.gameplay.windChangeInterval === 0) {
            wind = Physics.generateWind(config.gameplay.maxWindStrength);
        }

        // Update HUD
        updateHUD();

        // Resume game loop if not running
        if (!animationFrameId) {
            gameLoop();
        }
    }

    /**
     * Resume game from pause
     */
    function resumeGame() {
        if (!animationFrameId) {
            gameLoop();
        }
    }

    /**
     * Handle drag move (aiming)
     */
    function handleDragMove(data) {
        if (gameState !== 'aiming') return;

        currentPower = data.power;
        currentAngle = data.angle;

        updateHUD();
    }

    /**
     * Handle drag end (launch)
     */
    function handleDragEnd(data) {
        if (gameState !== 'aiming') return;

        currentPower = data.power;
        currentAngle = data.angle;

        launch();
    }

    /**
     * Launch projectile
     */
    function launch() {
        if (currentPower < 10) return; // Minimum power required

        gameState = 'flying';

        // Create projectile
        const dims = Renderer.getDimensions();
        launcherPos.y = terrain.baseY;

        projectile = Physics.createProjectile(
            currentPower,
            currentAngle,
            currentCharacter,
            upgrades,
            wind
        );

        projectile.x = launcherPos.x;
        projectile.y = launcherPos.y;

        // Play launch sound
        Audio.playSFX('launch');

        // Increment throw counter
        throwCount++;

        // Screen reader announcement
        UI.announceToScreenReader(`Launched with ${currentPower}% power at ${currentAngle} degrees`);
    }

    /**
     * Main game loop
     */
    function gameLoop(timestamp = 0) {
        const deltaTime = timestamp - lastFrameTime;
        lastFrameTime = timestamp;

        // Calculate FPS
        if (deltaTime > 0) {
            fps = Math.round(1000 / deltaTime);
        }

        // Update game state
        update(deltaTime);

        // Render frame
        render();

        // Continue loop
        animationFrameId = requestAnimationFrame(gameLoop);
    }

    /**
     * Update game state
     */
    function update(deltaTime) {
        if (gameState === 'flying' && projectile) {
            // Update physics
            const prevBounces = projectile.bounces;
            Physics.updateProjectile(projectile, deltaTime, terrain);

            // Check for new bounce
            if (projectile.bounces > prevBounces) {
                Audio.playSFX('bounce', { force: Math.abs(projectile.vy) / 10 });
                createBounceParticles(projectile.x, projectile.y);
            }

            // Update score display
            const distance = Physics.calculateDistance(projectile);
            score = distance * config.scoring.distanceMultiplier;
            updateHUD();

            // Check if landed
            if (!projectile.isFlying) {
                handleLanding();
            }
        }

        // Update particles
        updateParticles(deltaTime);
    }

    /**
     * Render frame
     */
    function render() {
        Renderer.clear();
        Renderer.drawBackground();

        const dims = Renderer.getDimensions();

        // Update terrain baseY in case canvas was resized
        const currentBaseY = dims.height * 0.7;
        if (terrain.baseY !== currentBaseY) {
            terrain.baseY = currentBaseY;
            console.log('Terrain baseY updated to:', terrain.baseY, 'from dims:', dims);
        }

        Renderer.drawTerrain(terrain);

        // Set launcher position AFTER updating terrain
        launcherPos.y = terrain.baseY;

        console.log('Game state:', gameState, 'Launcher pos:', launcherPos, 'Terrain baseY:', terrain.baseY);

        if (gameState === 'aiming') {
            // Draw launcher
            console.log('Drawing launcher at', launcherPos.x, launcherPos.y);
            Renderer.drawLauncher(launcherPos.x, launcherPos.y, currentAngle, currentPower);

            // Draw trajectory prediction
            const trajectoryPreview = upgrades.trajectory || 2;
            const steps = trajectoryPreview * 25;
            const trajectory = Physics.predictTrajectory(
                currentPower,
                currentAngle,
                currentCharacter,
                upgrades,
                wind,
                steps
            );
            Renderer.drawTrajectory(trajectory, launcherPos.x, launcherPos.y);
        }

        if (gameState === 'flying' && projectile) {
            // Draw projectile
            Renderer.drawProjectile(projectile);

            // Draw distance markers
            const distance = Physics.calculateDistance(projectile);
            Renderer.drawDistanceMarkers(distance, launcherPos.x);
        }

        // Draw wind indicator
        Renderer.drawWindIndicator(wind, terrain.baseY);

        // Draw particles
        Renderer.drawParticles(particles);

        // Draw debug info (enabled for debugging)
        Renderer.drawDebugInfo(projectile, fps);

        // Additional debug: Draw a red circle at launcher position
        const ctx = Renderer.getContext();
        ctx.fillStyle = 'red';
        ctx.beginPath();
        ctx.arc(launcherPos.x, launcherPos.y, 20, 0, Math.PI * 2);
        ctx.fill();

        // Draw debug text showing dimensions
        ctx.fillStyle = 'black';
        ctx.font = '20px Arial';
        ctx.fillText(`Dims: ${dims.width}x${dims.height}`, 10, 30);
        ctx.fillText(`LauncherPos: ${launcherPos.x}, ${launcherPos.y}`, 10, 60);
        ctx.fillText(`GameState: ${gameState}`, 10, 90);
    }

    /**
     * Handle projectile landing
     */
    function handleLanding() {
        gameState = 'landed';

        Audio.playSFX('land');

        // Calculate final score
        const throwParams = {
            power: currentPower,
            angle: currentAngle
        };

        const results = Physics.calculateScore(projectile, throwParams, config.scoring);

        // Record throw
        Storage.recordThrow({
            distance: results.distance,
            score: results.score,
            bounces: results.bounces,
            maxHeight: results.maxHeight,
            airTime: results.airTime,
            bonuses: results.bonuses
        });

        Storage.addPoints(results.score);

        // Check for achievements
        checkAchievements(results);

        // Check if new record
        const playerData = Storage.getPlayerData();
        const wasNewRecord = results.distance > (playerData.longestDistance - results.distance);

        // Show results
        setTimeout(() => {
            UI.showResults(results, wasNewRecord);

            // Stop game loop
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
        }, 1000);
    }

    /**
     * Check and unlock achievements
     */
    function checkAchievements(results) {
        const playerData = Storage.getPlayerData();

        config.achievements.forEach(achievement => {
            if (Storage.isAchievementUnlocked(achievement.id)) return;

            let unlocked = false;

            switch (achievement.type) {
                case 'distance':
                    unlocked = results.distance >= achievement.value;
                    break;
                case 'bounces':
                    unlocked = results.bounces >= achievement.value;
                    break;
                case 'height':
                    unlocked = results.maxHeight >= achievement.value;
                    break;
                case 'score':
                    unlocked = results.score >= achievement.value;
                    break;
                case 'throws':
                    unlocked = playerData.totalThrows >= achievement.value;
                    break;
            }

            if (unlocked) {
                Storage.unlockAchievement(achievement.id);
                UI.showAchievement(achievement);
            }
        });
    }

    /**
     * Create bounce particle effects
     */
    function createBounceParticles(x, y) {
        for (let i = 0; i < 10; i++) {
            particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 4,
                vy: -Math.random() * 3,
                size: Math.random() * 3 + 1,
                life: 1.0,
                color: '#D2B48C'
            });
        }
    }

    /**
     * Update particles
     */
    function updateParticles(deltaTime) {
        const dt = deltaTime / 1000;

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];

            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.2; // Gravity
            p.life -= dt * 2;

            if (p.life <= 0) {
                particles.splice(i, 1);
            }
        }
    }

    /**
     * Update HUD
     */
    function updateHUD() {
        UI.updateHUD({
            wind: wind,
            score: score,
            power: currentPower,
            angle: currentAngle
        });
    }

    /**
     * Pause game
     */
    function pause() {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        UI.showModal('pause');
    }

    /**
     * Get current game state
     */
    function getState() {
        return {
            state: gameState,
            projectile: projectile,
            power: currentPower,
            angle: currentAngle,
            wind: wind
        };
    }

    // Public API
    return {
        init,
        startGame,
        pause,
        getState
    };
})();
