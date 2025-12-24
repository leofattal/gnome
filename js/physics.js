/**
 * Physics Module - Handles all physics calculations
 * Projectile motion, gravity, wind, bounces, friction
 */

const Physics = (function() {
    'use strict';

    let config = null;

    /**
     * Initialize physics engine with game config
     */
    function init(gameConfig) {
        config = gameConfig.physics;
        return true;
    }

    /**
     * Create a projectile object
     */
    function createProjectile(power, angle, character, upgrades, wind) {
        const angleRad = (angle * Math.PI) / 180;
        const velocity = (power / 100) * config.maxVelocity;

        // Apply power upgrade
        const powerBonus = upgrades.power || 0;
        const adjustedVelocity = velocity * (1 + powerBonus);

        return {
            x: 0,
            y: 0,
            vx: Math.cos(angleRad) * adjustedVelocity,
            vy: -Math.sin(angleRad) * adjustedVelocity, // Negative because canvas Y increases downward
            rotation: 0,
            rotationSpeed: adjustedVelocity / 10,
            bounces: 0,
            airTime: 0,
            maxHeight: 0,
            isFlying: true,
            character: character,
            wind: wind,
            upgrades: upgrades,
            startTime: Date.now()
        };
    }

    /**
     * Update projectile position and physics
     */
    function updateProjectile(projectile, deltaTime, terrain) {
        if (!projectile.isFlying) {
            return projectile;
        }

        const dt = deltaTime / 1000; // Convert to seconds

        // Apply gravity
        projectile.vy += config.gravity * dt * 10; // Scale for visible effect

        // Apply wind (affects horizontal velocity)
        const windEffect = projectile.wind.strength * projectile.character.windEffect;
        const windResistance = projectile.upgrades.windResistance || 0;
        const effectiveWind = windEffect * (1 - windResistance);

        const windForce = (projectile.wind.direction === 'left' ? -1 : 1) * effectiveWind * 0.5;
        projectile.vx += windForce * dt;

        // Apply air resistance
        const speed = Math.sqrt(projectile.vx * projectile.vx + projectile.vy * projectile.vy);
        const resistance = speed * config.airResistance;

        if (speed > 0) {
            projectile.vx -= (projectile.vx / speed) * resistance * dt;
            projectile.vy -= (projectile.vy / speed) * resistance * dt;
        }

        // Update position
        projectile.x += projectile.vx * dt * 10; // Scale for visible movement
        projectile.y += projectile.vy * dt * 10;

        // Update rotation
        projectile.rotation += projectile.rotationSpeed * dt;

        // Track max height (remember Y increases downward)
        if (projectile.y < projectile.maxHeight) {
            projectile.maxHeight = projectile.y;
        }

        // Track air time
        projectile.airTime += dt;

        // Check ground collision
        const groundY = terrain.getGroundY(projectile.x);
        if (projectile.y >= groundY && projectile.vy > 0) {
            handleGroundCollision(projectile, terrain, groundY);
        }

        // Check if projectile has stopped
        if (!projectile.isFlying || checkIfStopped(projectile)) {
            projectile.isFlying = false;
            projectile.vx = 0;
            projectile.vy = 0;
        }

        return projectile;
    }

    /**
     * Handle collision with ground
     */
    function handleGroundCollision(projectile, terrain, groundY) {
        projectile.y = groundY;

        const surface = terrain.getSurfaceAt(projectile.x);

        // Calculate elasticity with character and upgrade bonuses
        const bounceUpgrade = projectile.upgrades.bounce || 0;
        const baseElasticity = surface.elasticity * projectile.character.elasticity;
        const elasticity = baseElasticity + bounceUpgrade;

        // Bounce
        projectile.vy = -projectile.vy * elasticity;
        projectile.vx *= elasticity;

        // Apply friction
        const frictionUpgrade = projectile.upgrades.friction || 0;
        const friction = surface.friction + (frictionUpgrade * 0.01);
        projectile.vx *= Math.min(friction, 0.99);

        // Increment bounce counter
        projectile.bounces++;

        // Adjust rotation speed on bounce
        projectile.rotationSpeed *= elasticity;

        // Very small bounces should stop bouncing
        if (Math.abs(projectile.vy) < 0.5) {
            projectile.vy = 0;
        }
    }

    /**
     * Check if projectile has effectively stopped
     */
    function checkIfStopped(projectile) {
        const speed = Math.sqrt(projectile.vx * projectile.vx + projectile.vy * projectile.vy);
        return speed < 0.1 && Math.abs(projectile.vy) < 0.1;
    }

    /**
     * Calculate trajectory prediction for aiming
     */
    function predictTrajectory(power, angle, character, upgrades, wind, steps = 100) {
        const points = [];
        const projectile = createProjectile(power, angle, character, upgrades, wind);

        // Simple terrain for prediction (flat ground)
        const simpleTerrain = {
            getGroundY: () => 500, // Arbitrary ground level for prediction
            getSurfaceAt: () => ({ elasticity: 0.6, friction: 0.98 })
        };

        const dt = 0.016; // ~60 FPS

        for (let i = 0; i < steps; i++) {
            points.push({ x: projectile.x, y: projectile.y });

            updateProjectile(projectile, dt * 1000, simpleTerrain);

            if (!projectile.isFlying) break;
        }

        return points;
    }

    /**
     * Calculate final distance traveled
     */
    function calculateDistance(projectile) {
        return Math.max(0, Math.round(projectile.x / 10)); // Convert to meters
    }

    /**
     * Calculate score based on distance and bonuses
     */
    function calculateScore(projectile, throwParams, scoringConfig) {
        const distance = calculateDistance(projectile);
        const baseScore = distance * scoringConfig.distanceMultiplier;

        const bonuses = {};
        let multiplier = 1.0;

        // Perfect Launch bonus
        if (throwParams.power >= scoringConfig.perfectLaunchPowerMin &&
            throwParams.power <= scoringConfig.perfectLaunchPowerMax &&
            Math.abs(throwParams.angle - scoringConfig.perfectLaunchAngle) <= scoringConfig.perfectLaunchAngleTolerance) {
            bonuses.perfectLaunch = true;
            multiplier += scoringConfig.perfectLaunchBonus;
        }

        // Wind Master bonus
        if (projectile.wind.strength >= scoringConfig.windMasterThreshold) {
            bonuses.windMaster = true;
            multiplier += scoringConfig.windMasterBonus;
        }

        // Multi-Bounce bonus
        if (projectile.bounces >= scoringConfig.multiBounceThreshold) {
            bonuses.multiBounce = true;
            const extraBounces = projectile.bounces - scoringConfig.multiBounceThreshold;
            multiplier += scoringConfig.multiBounceBonus * (1 + extraBounces * 0.1);
        }

        // Height Achievement bonus
        const maxHeightMeters = Math.abs(projectile.maxHeight) / 10;
        if (maxHeightMeters >= scoringConfig.heightThreshold) {
            bonuses.heightAchievement = true;
            multiplier += scoringConfig.heightBonus;
        }

        // Character multiplier (e.g., Golden Gnome)
        if (projectile.character.pointsMultiplier) {
            multiplier *= projectile.character.pointsMultiplier;
        }

        const finalScore = Math.round(baseScore * multiplier);

        return {
            score: finalScore,
            distance: distance,
            bonuses: bonuses,
            multiplier: multiplier,
            maxHeight: maxHeightMeters,
            bounces: projectile.bounces,
            airTime: projectile.airTime
        };
    }

    /**
     * Generate random wind
     */
    function generateWind(maxStrength) {
        return {
            direction: Math.random() > 0.5 ? 'right' : 'left',
            strength: Math.random() * maxStrength
        };
    }

    /**
     * Vector utility: Calculate magnitude
     */
    function magnitude(vx, vy) {
        return Math.sqrt(vx * vx + vy * vy);
    }

    /**
     * Vector utility: Normalize
     */
    function normalize(vx, vy) {
        const mag = magnitude(vx, vy);
        if (mag === 0) return { x: 0, y: 0 };
        return { x: vx / mag, y: vy / mag };
    }

    // Public API
    return {
        init,
        createProjectile,
        updateProjectile,
        predictTrajectory,
        calculateDistance,
        calculateScore,
        generateWind,
        magnitude,
        normalize
    };
})();
