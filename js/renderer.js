/**
 * Renderer Module - Handles all canvas rendering
 * Draws game objects, terrain, UI overlays, and effects
 */

const Renderer = (function() {
    'use strict';

    let canvas = null;
    let ctx = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let camera = { x: 0, y: 0 };

    /**
     * Initialize renderer
     */
    function init(canvasElement) {
        canvas = canvasElement;
        ctx = canvas.getContext('2d');

        // Set up high-DPI canvas
        dpr = window.devicePixelRatio || 1;
        resize();

        // Listen for window resize
        window.addEventListener('resize', resize);

        return true;
    }

    /**
     * Resize canvas to match window size
     */
    function resize() {
        const rect = canvas.getBoundingClientRect();
        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';

        // Reset transform before scaling to prevent cumulative scaling
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
    }

    /**
     * Clear canvas
     */
    function clear() {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
    }

    /**
     * Draw background (sky gradient)
     */
    function drawBackground() {
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, '#87CEEB'); // Sky blue
        gradient.addColorStop(0.5, '#b8e6f5');
        gradient.addColorStop(1, '#7EC850'); // Grass green

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Draw some clouds
        drawClouds();
    }

    /**
     * Draw decorative clouds
     */
    function drawClouds() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';

        // Static clouds for simplicity
        drawCloud(100, 80, 60);
        drawCloud(300, 120, 80);
        drawCloud(500, 60, 50);
        drawCloud(700, 100, 70);
    }

    /**
     * Draw a single cloud
     */
    function drawCloud(x, y, size) {
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.arc(x + size * 0.6, y, size * 0.8, 0, Math.PI * 2);
        ctx.arc(x + size * 1.2, y, size * 0.7, 0, Math.PI * 2);
        ctx.fill();
    }

    /**
     * Draw terrain/ground
     */
    function drawTerrain(terrain) {
        const groundY = terrain.baseY || height * 0.7;

        // Draw ground
        ctx.fillStyle = '#7EC850';
        ctx.fillRect(0, groundY, width, height - groundY);

        // Draw ground line
        ctx.strokeStyle = '#6ab83f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        ctx.lineTo(width, groundY);
        ctx.stroke();

        // Draw grass details
        drawGrassDetails(groundY);
    }

    /**
     * Draw grass details
     */
    function drawGrassDetails(groundY) {
        ctx.strokeStyle = '#6ab83f';
        ctx.lineWidth = 2;

        for (let i = 0; i < width; i += 20) {
            ctx.beginPath();
            ctx.moveTo(i, groundY);
            ctx.lineTo(i + 3, groundY - 8);
            ctx.stroke();
        }
    }

    /**
     * Draw launcher (catapult/slingshot)
     */
    function drawLauncher(x, y, angle, power) {
        ctx.save();
        ctx.translate(x, y);

        // Draw base platform
        ctx.fillStyle = '#6B5A3D';
        ctx.fillRect(-30, 0, 60, 30);

        // Draw base outline
        ctx.strokeStyle = '#4A3820';
        ctx.lineWidth = 2;
        ctx.strokeRect(-30, 0, 60, 30);

        // Draw arm (rotates with angle)
        ctx.save();
        ctx.rotate(-angle * Math.PI / 180);

        // Launcher arm
        ctx.strokeStyle = '#8B7355';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -60);
        ctx.stroke();

        // Slingshot cup/bucket
        ctx.fillStyle = '#A8A8A8';
        ctx.strokeStyle = '#666666';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -65, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Draw gnome in launcher
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText('🧙', 0, -30);

        ctx.restore();
    }

    /**
     * Draw projectile (gnome or other character)
     */
    function drawProjectile(projectile) {
        ctx.save();
        ctx.translate(projectile.x, projectile.y);
        ctx.rotate(projectile.rotation);

        // Draw character based on type
        const size = 20;
        drawCharacter(projectile.character.id, size);

        ctx.restore();
    }

    /**
     * Draw character sprite (placeholder - emoji-based)
     */
    function drawCharacter(characterId, size) {
        ctx.font = `${size * 2}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const characters = {
            'gnome': '🧙',
            'duck': '🦆',
            'ball': '🎳',
            'balloon': '🎈',
            'rocket': '🚀',
            'beach': '🏖️',
            'golden': '⭐'
        };

        ctx.fillText(characters[characterId] || '🧙', 0, 0);
    }

    /**
     * Draw trajectory prediction line
     */
    function drawTrajectory(points, launcherX, launcherY) {
        if (!points || points.length === 0) return;

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);

        ctx.beginPath();
        ctx.moveTo(launcherX, launcherY);

        for (let i = 0; i < points.length; i++) {
            const point = points[i];
            ctx.lineTo(launcherX + point.x, launcherY + point.y);
        }

        ctx.stroke();
        ctx.setLineDash([]);
    }

    /**
     * Draw distance markers
     */
    function drawDistanceMarkers(currentDistance, launcherX) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';

        // Draw markers every 50m
        for (let d = 50; d <= currentDistance + 100; d += 50) {
            const x = launcherX + (d * 10);
            if (x > 0 && x < width) {
                ctx.fillText(`${d}m`, x, height * 0.65);
            }
        }
    }

    /**
     * Draw wind indicator arrow on terrain
     */
    function drawWindIndicator(wind, groundY) {
        const x = width - 100;
        const y = groundY - 50;

        ctx.save();
        ctx.translate(x, y);

        // Rotate based on wind direction
        if (wind.direction === 'left') {
            ctx.rotate(Math.PI);
        }

        // Draw arrow
        ctx.strokeStyle = '#FF6B6B';
        ctx.fillStyle = '#FF6B6B';
        ctx.lineWidth = 3;

        const length = 30 + (wind.strength * 0.5);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(length, 0);
        ctx.stroke();

        // Arrowhead
        ctx.beginPath();
        ctx.moveTo(length, 0);
        ctx.lineTo(length - 10, -5);
        ctx.lineTo(length - 10, 5);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    }

    /**
     * Draw particle effects (bounce dust, etc.)
     */
    function drawParticles(particles) {
        particles.forEach(particle => {
            ctx.save();
            ctx.globalAlpha = particle.life;
            ctx.fillStyle = particle.color || '#D2B48C';
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }

    /**
     * Draw debug info (optional)
     */
    function drawDebugInfo(projectile, fps) {
        if (!projectile) return;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(10, height - 120, 200, 110);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '12px monospace';
        ctx.textAlign = 'left';

        ctx.fillText(`FPS: ${fps}`, 20, height - 100);
        ctx.fillText(`X: ${Math.round(projectile.x)}`, 20, height - 80);
        ctx.fillText(`Y: ${Math.round(projectile.y)}`, 20, height - 60);
        ctx.fillText(`VX: ${Math.round(projectile.vx)}`, 20, height - 40);
        ctx.fillText(`VY: ${Math.round(projectile.vy)}`, 20, height - 20);
    }

    /**
     * Get canvas dimensions
     */
    function getDimensions() {
        return { width, height };
    }

    /**
     * Get canvas element
     */
    function getCanvas() {
        return canvas;
    }

    /**
     * Get rendering context
     */
    function getContext() {
        return ctx;
    }

    // Public API
    return {
        init,
        resize,
        clear,
        drawBackground,
        drawTerrain,
        drawLauncher,
        drawProjectile,
        drawTrajectory,
        drawDistanceMarkers,
        drawWindIndicator,
        drawParticles,
        drawDebugInfo,
        getDimensions,
        getCanvas,
        getContext
    };
})();
