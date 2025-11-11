// الملف الرئيسي للوظائف المشتركة
document.addEventListener('DOMContentLoaded', function() {
    // تحديث عدد العناصر في سلة التسوق
    updateCartCount();
    
    // عرض المنتجات المميزة في الصفحة الرئيسية
    if (document.getElementById('featured-products')) {
        displayFeaturedProducts();
    }
    
    // عرض العروض الخاصة في الصفحة الرئيسية
    if (document.getElementById('special-offers')) {
        displaySpecialOffers();
    }
    
    // التحقق من حالة تسجيل الدخول
    checkLoginStatus();
});

// دالة للتحقق من حالة تسجيل الدخول
function checkLoginStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const userIcon = document.querySelector('.user-icon');
    
    if (currentUser) {
        // إذا كان المستخدم مسجل الدخول
        if (userIcon) {
            userIcon.innerHTML = `<i class="fas fa-user-check"></i>`;
            userIcon.title = `مرحباً ${currentUser.name}`;
            
            // تغيير الرابط حسب دور المستخدم
            if (currentUser.role === 'admin') {
                userIcon.href = 'admin_dashboard.html';
            } else if (currentUser.role === 'employee') {
                userIcon.href = 'employee_dashboard.html';
            }
        }
    } else {
        // إذا لم يكن المستخدم مسجل الدخول
        if (userIcon) {
            userIcon.innerHTML = `<i class="fas fa-user"></i>`;
            userIcon.title = 'تسجيل الدخول';
            userIcon.href = 'login.html';
        }
    }
}

// دالة لتسجيل الخروج
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// إضافة مستمع حدث لزر تسجيل الخروج
document.addEventListener('DOMContentLoaded', function() {
    const logoutLinks = document.querySelectorAll('a[href="index.html"]');
    
    logoutLinks.forEach(link => {
        if (link.querySelector('.fa-sign-out-alt')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
        }
    });
});

// دالة للبحث عن المنتجات
function searchProducts(query) {
    query = query.trim().toLowerCase();
    
    if (!query) return [];
    
    // البحث في جميع فئات المنتجات
    const allProducts = [
        ...products.women,
        ...products.men,
        ...products.kids,
        ...products.electronics
    ];
    
    // تصفية المنتجات التي تطابق استعلام البحث
    return allProducts.filter(product => {
        return (
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
    });
}

// إضافة مستمع حدث لنموذج البحث
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.querySelector('.search-form');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const searchInput = this.querySelector('input');
            const query = searchInput.value.trim();
            
            if (query) {
                // حفظ استعلام البحث في localStorage
                localStorage.setItem('searchQuery', query);
                
                // الانتقال إلى صفحة نتائج البحث
                window.location.href = 'search-results.html';
            }
        });
    }
});

// دالة لتنسيق السعر
function formatPrice(price) {
    return price.toLocaleString('ar-SA') + ' ج.س';
}

// دالة للحصول على معلمات URL
function getUrlParams() {
    const params = {};
    const queryString = window.location.search.substring(1);
    const pairs = queryString.split('&');
    
    for (let i = 0; i < pairs.length; i++) {
        const pair = pairs[i].split('=');
        params[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || '');
    }
    
    return params;
}
