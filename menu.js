// ========== Accordion Toggle ==========
document.addEventListener('DOMContentLoaded', () => {
    const coldToggle = document.getElementById('coldToggle');
    const coldItems = document.getElementById('coldItems');
    const coldArrow = document.getElementById('coldArrow');

    coldToggle.addEventListener('click', () => {
        coldItems.classList.toggle('open');
        coldArrow.classList.toggle('open');
    });

    // ========== Draggable Coffee Cup ==========
    initDraggableCup();
});

// ========== Draggable Cup Function ==========
function initDraggableCup() {
    const poster = document.getElementById('poster1');
    const cup = document.getElementById('coffeeCup');

    if (!poster || !cup) return;

    let isDragging = false;
    let startX, startY;
    let baseX = 0;
    let baseY = 0;
    let currentX = 0;
    let currentY = 0;
    let posterWidth, posterHeight, cupWidth, cupHeight;

    // تحديث الأبعاد
    function updateDimensions() {
        posterWidth = poster.offsetWidth;
        posterHeight = poster.offsetHeight;
        cupWidth = cup.offsetWidth;
        cupHeight = cup.offsetHeight;
    }

    // الحدود القصوى = نفس أبعاد الخلفية بالضبط
    function getBoundaries() {
        const maxX = (posterWidth - cupWidth) / 2;
        const maxY = (posterHeight - cupHeight) / 2;
        return { maxX, maxY };
    }

    // تقييد الحركة داخل حدود الخلفية
    function clampPosition(x, y) {
        const { maxX, maxY } = getBoundaries();
        return {
            x: Math.max(-maxX, Math.min(maxX, x)),
            y: Math.max(-maxY, Math.min(maxY, y))
        };
    }

    // تحديث موقع الكوب
    function updateCupPosition(x, y) {
        const clamped = clampPosition(x, y);
        cup.style.transform = `translate(-50%, -50%) translate(${clamped.x}px, ${clamped.y}px) rotate(-6deg)`;
    }

    // بدء السحب
    function startDrag(e) {
        e.preventDefault();
        isDragging = true;
        cup.classList.add('dragging');
        updateDimensions();

        const touch = e.touches ? e.touches[0] : e;
        startX = touch.clientX;
        startY = touch.clientY;

        const cupRect = cup.getBoundingClientRect();
        const posterRect = poster.getBoundingClientRect();

        // الموقع الحالي للكوب بالنسبة للبوستر
        baseX = cupRect.left - posterRect.left + cupWidth / 2 - posterWidth / 2;
        baseY = cupRect.top - posterRect.top + cupHeight / 2 - posterHeight / 2;
    }

    // أثناء السحب
    function moveDrag(e) {
        if (!isDragging) return;
        e.preventDefault();

        const touch = e.touches ? e.touches[0] : e;
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;

        currentX = baseX + deltaX;
        currentY = baseY + deltaY;

        updateCupPosition(currentX, currentY);
    }

    // نهاية السحب
    function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        cup.classList.remove('dragging');
    }

    // أحداث الماوس
    poster.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', moveDrag);
    document.addEventListener('mouseup', endDrag);

    // أحداث اللمس
    poster.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', moveDrag, { passive: false });
    document.addEventListener('touchend', endDrag);
}