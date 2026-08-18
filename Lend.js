// ========== Logo Animation ==========
window.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('.logo');
    const logoContainer = document.querySelector('.logo-container');

    if (logo && logoContainer) {
        // تكبير اللوجو
        logo.style.width = '280px';
        logo.style.height = '280px';

        // الحالة الأولية قبل الأنيميشن
        logo.style.opacity = '0';
        logo.style.transform = 'scale(0.3) rotate(-15deg)';
        logo.style.filter = 'blur(12px)';
        logo.style.transition = 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)';

        // بدء الأنيميشن بعد 200ms
        setTimeout(() => {
            logo.style.opacity = '1';
            logo.style.transform = 'scale(1) rotate(0deg)';
            logo.style.filter = 'blur(0)';

            // ارتداد ناعم بعد انتهاء الحركة الأساسية
            setTimeout(() => {
                logo.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
                logo.style.transform = 'scale(0.95)';

                setTimeout(() => {
                    logo.style.transform = 'scale(1)';

                    // ========== After 1.5 Seconds: Move Logo to Top & Show Message ==========
                    setTimeout(() => {
                        // تصغير اللوجو
                        logo.style.width = '100px';
                        logo.style.height = '100px';

                        // تحريك الحاوية لأعلى الصفحة
                        logoContainer.style.top = '80px';
                        logoContainer.style.transform = 'translate(-50%, 0)';

                        // إظهار رسالة الترحيب مع الخيارات
                        showWelcomeMessage();
                    }, 1500);
                }, 400);
            }, 1200);
        }, 200);
    }

    // ========== Click / Touch to Go to Menu ==========
    document.body.addEventListener('click', goToMenu);
    document.body.addEventListener('touchstart', goToMenu, { once: true });
});

// ========== Welcome Message with Options ==========
function showWelcomeMessage() {
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'welcome-message';
    welcomeDiv.innerHTML = `
        <h2 class="welcome-title">مرحباً بك في لند</h2>
        <p class="welcome-text">ايش حاب تطلب اليوم؟</p>
        <div class="options-container">
            <button class="option-btn" id="coffeeBtn">قهوة</button>
            <button class="option-btn" id="dessertBtn">حلا</button>
        </div>
    `;

    document.body.appendChild(welcomeDiv);

    // تفعيل الأنيميشن بعد الإضافة
    requestAnimationFrame(() => {
        welcomeDiv.style.opacity = '1';
    });

    // منع انتقال الحدث للأب (body) عند النقر على الأزرار
    welcomeDiv.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // أحداث الأزرار
    document.getElementById('coffeeBtn').addEventListener('click', () => {
        window.location.href = 'menu.html?category=coffee';
    });

    document.getElementById('dessertBtn').addEventListener('click', () => {
        window.location.href = 'menu.html?category=dessert';
    });
}

// ========== Go to Menu Page (if clicked anywhere else) ==========
function goToMenu() {
    window.location.href = 'menu.html';
}