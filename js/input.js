/**
 * Input Module - Handles mouse, touch, and keyboard input
 * Manages drag-to-aim mechanics and control schemes
 */

const Input = (function() {
    'use strict';

    let canvas = null;
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let dragCurrent = { x: 0, y: 0 };
    let sensitivity = 1.0;
    let angleSnap = false;

    let callbacks = {
        onDragStart: null,
        onDragMove: null,
        onDragEnd: null,
        onKeyPress: null
    };

    /**
     * Initialize input system
     */
    function init(canvasElement, settings) {
        canvas = canvasElement;

        if (settings) {
            sensitivity = settings.sensitivity / 100;
            angleSnap = settings.angleSnap;
        }

        // Mouse events
        canvas.addEventListener('mousedown', handleMouseDown);
        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseup', handleMouseUp);
        canvas.addEventListener('mouseleave', handleMouseUp);

        // Touch events
        canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
        canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
        canvas.addEventListener('touchend', handleTouchEnd);
        canvas.addEventListener('touchcancel', handleTouchEnd);

        // Keyboard events
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyUp);

        return true;
    }

    /**
     * Handle mouse down
     */
    function handleMouseDown(e) {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        dragStart.x = e.clientX - rect.left;
        dragStart.y = e.clientY - rect.top;
        dragCurrent.x = dragStart.x;
        dragCurrent.y = dragStart.y;
        isDragging = true;

        if (callbacks.onDragStart) {
            callbacks.onDragStart(dragStart);
        }
    }

    /**
     * Handle mouse move
     */
    function handleMouseMove(e) {
        if (!isDragging) return;

        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        dragCurrent.x = e.clientX - rect.left;
        dragCurrent.y = e.clientY - rect.top;

        const result = calculatePowerAndAngle();

        if (callbacks.onDragMove) {
            callbacks.onDragMove(result);
        }
    }

    /**
     * Handle mouse up
     */
    function handleMouseUp(e) {
        if (!isDragging) return;

        e.preventDefault();
        isDragging = false;

        const result = calculatePowerAndAngle();

        if (callbacks.onDragEnd) {
            callbacks.onDragEnd(result);
        }
    }

    /**
     * Handle touch start
     */
    function handleTouchStart(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        dragStart.x = touch.clientX - rect.left;
        dragStart.y = touch.clientY - rect.top;
        dragCurrent.x = dragStart.x;
        dragCurrent.y = dragStart.y;
        isDragging = true;

        if (callbacks.onDragStart) {
            callbacks.onDragStart(dragStart);
        }

        // Haptic feedback (if supported)
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    }

    /**
     * Handle touch move
     */
    function handleTouchMove(e) {
        if (!isDragging) return;

        e.preventDefault();
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        dragCurrent.x = touch.clientX - rect.left;
        dragCurrent.y = touch.clientY - rect.top;

        const result = calculatePowerAndAngle();

        if (callbacks.onDragMove) {
            callbacks.onDragMove(result);
        }
    }

    /**
     * Handle touch end
     */
    function handleTouchEnd(e) {
        if (!isDragging) return;

        e.preventDefault();
        isDragging = false;

        const result = calculatePowerAndAngle();

        if (callbacks.onDragEnd) {
            callbacks.onDragEnd(result);
        }

        // Haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    }

    /**
     * Calculate power and angle from drag
     */
    function calculatePowerAndAngle() {
        const dx = dragStart.x - dragCurrent.x;
        const dy = dragCurrent.y - dragStart.y;

        // Calculate power (0-100) based on drag distance
        const distance = Math.sqrt(dx * dx + dy * dy);
        let power = Math.min(100, (distance / 2) * sensitivity);

        // Calculate angle (-45 to 85 degrees)
        let angle = Math.atan2(-dy, dx) * (180 / Math.PI);

        // Normalize angle to valid range
        angle = Math.max(-45, Math.min(85, angle));

        // Apply angle snap if enabled
        if (angleSnap) {
            angle = Math.round(angle / 5) * 5;
        }

        return {
            power: Math.round(power),
            angle: Math.round(angle),
            isDragging: isDragging
        };
    }

    /**
     * Handle keyboard down
     */
    function handleKeyDown(e) {
        if (callbacks.onKeyPress) {
            callbacks.onKeyPress(e.key, true);
        }

        // Handle specific keys
        switch (e.key.toLowerCase()) {
            case 'escape':
                // Will be handled by game logic
                break;
            case 'm':
                // Mute toggle - handled by game
                break;
            case 'r':
                // Quick restart - handled by game
                break;
            case 'f':
                // Fullscreen toggle
                toggleFullscreen();
                e.preventDefault();
                break;
        }
    }

    /**
     * Handle keyboard up
     */
    function handleKeyUp(e) {
        if (callbacks.onKeyPress) {
            callbacks.onKeyPress(e.key, false);
        }
    }

    /**
     * Toggle fullscreen
     */
    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Fullscreen request failed:', err);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }

    /**
     * Register callback for drag start
     */
    function onDragStart(callback) {
        callbacks.onDragStart = callback;
    }

    /**
     * Register callback for drag move
     */
    function onDragMove(callback) {
        callbacks.onDragMove = callback;
    }

    /**
     * Register callback for drag end
     */
    function onDragEnd(callback) {
        callbacks.onDragEnd = callback;
    }

    /**
     * Register callback for key press
     */
    function onKeyPress(callback) {
        callbacks.onKeyPress = callback;
    }

    /**
     * Update settings
     */
    function updateSettings(newSettings) {
        if (newSettings.sensitivity !== undefined) {
            sensitivity = newSettings.sensitivity / 100;
        }
        if (newSettings.angleSnap !== undefined) {
            angleSnap = newSettings.angleSnap;
        }
    }

    /**
     * Get current drag state
     */
    function getDragState() {
        return {
            isDragging,
            start: dragStart,
            current: dragCurrent
        };
    }

    /**
     * Cleanup
     */
    function destroy() {
        if (canvas) {
            canvas.removeEventListener('mousedown', handleMouseDown);
            canvas.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('mouseup', handleMouseUp);
            canvas.removeEventListener('mouseleave', handleMouseUp);
            canvas.removeEventListener('touchstart', handleTouchStart);
            canvas.removeEventListener('touchmove', handleTouchMove);
            canvas.removeEventListener('touchend', handleTouchEnd);
            canvas.removeEventListener('touchcancel', handleTouchEnd);
        }
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keyup', handleKeyUp);
    }

    // Public API
    return {
        init,
        onDragStart,
        onDragMove,
        onDragEnd,
        onKeyPress,
        updateSettings,
        getDragState,
        destroy
    };
})();
