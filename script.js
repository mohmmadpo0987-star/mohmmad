// ========================================
// 🎬 Loving Homes - Simple JavaScript
// 🔤 مع ميزة تكبير الخط فقط
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 🔄 إخفاء شاشة التحميل
    setTimeout(() => {
        const loader = document.querySelector('.loading');
        if(loader) {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 500);
        }
    }, 1000);

    // 🍔 قائمة الموبايل
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if(hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            const icon = hamburger.querySelector('i');
            if(icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                const icon = hamburger.querySelector('i');
                if(icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 📜 تأثير الهيدر عند التمرير
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if(header) {
            header.classList.toggle('scrolled', window.pageYOffset > 100);
        }
    });

    // ✨ أنيميشن العناصر عند الظهور
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // ✅ معالجة نموذج الحجز
    const bookingForm = document.getElementById('bookingForm');
    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            
            if(btn) {
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
                btn.disabled = true;
                
                setTimeout(() => {
                    alert('✅ تم استلام طلب الحجز بنجاح!\nسنتواصل معك قريباً.');
                    bookingForm.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }, 1500);
            }
        });
    }

    // ✅ معالجة نموذج تواصل معنا
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            
            if(btn) {
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
                btn.disabled = true;
                
                setTimeout(() => {
                    showSuccessMessage('✅ تم إرسال رسالتك بنجاح!\nسنتواصل معك خلال 24 ساعة.');
                    contactForm.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }, 1500);
            }
        });
    }

    // 🔹 دالة عرض رسالة النجاح
    function showSuccessMessage(text) {
        const oldMsg = document.getElementById('tempSuccessMsg');
        if(oldMsg) oldMsg.remove();
        
        const msg = document.createElement('div');
        msg.id = 'tempSuccessMsg';
        msg.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #25D366;
            color: #fff;
            padding: 12px 24px;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 500;
            z-index: 9999;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            text-align: center;
            white-space: pre-line;
            animation: slideDown 0.3s ease;
        `;
        msg.textContent = text;
        
        const style = document.createElement('style');
        style.textContent = `@keyframes slideDown { from { opacity: 0; transform: translate(-50%, -20px); } to { opacity: 1; transform: translate(-50%, 0); }}`;
        document.head.appendChild(style);
        
        document.body.appendChild(msg);
        
        setTimeout(() => {
            msg.style.opacity = '0';
            msg.style.transition = 'opacity 0.3s ease';
            setTimeout(() => msg.remove(), 300);
        }, 4000);
    }

    // 🔤 ========== ميزة تكبير الخط فقط ==========
    
    const largeTextBtn = document.getElementById('largeTextBtn');
    
    // تحميل الإعداد المحفوظ عند فتح الصفحة
    if(localStorage.getItem('largeTextEnabled') === 'true') {
        document.documentElement.classList.add('large-text');
        if(largeTextBtn) largeTextBtn.classList.add('active');
    }
    
    // زر تكبير/تصغير الخط
    if(largeTextBtn) {
        largeTextBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('large-text');
            largeTextBtn.classList.toggle('active');
            
            // حفظ الإعداد
            const isEnabled = document.documentElement.classList.contains('large-text');
            localStorage.setItem('largeTextEnabled', isEnabled);
            
            // إشعار بسيط
            showAccessNotification(isEnabled ? '🔤 تم تكبير الخط' : '🔤 تم إعادة الخط للحجم الطبيعي');
        });
    }
    
    // دالة عرض إشعار بسيط
    function showAccessNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--primary-purple, #6b4c9a);
            color: #fff;
            padding: 10px 20px;
            border-radius: 8px;
            font-size: 0.9rem;
            z-index: 10000;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideDown 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2500);
    }
});