// ملف خاص بوظائف المصادقة وتسجيل الدخول
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من وجود نموذج تسجيل الدخول
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        setupLoginForm();
        setupUserTypeSelector();
    }
});

// إعداد نموذج تسجيل الدخول
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const userType = document.querySelector('.user-type.active').id === 'admin-type' ? 'admin' : 'employee';
        
        // التحقق من بيانات تسجيل الدخول
        const user = authenticateUser(username, password, userType);
        
        if (user) {
            // تخزين بيانات المستخدم في localStorage
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // توجيه المستخدم إلى الصفحة المناسبة
            if (user.role === 'admin') {
                window.location.href = 'admin_dashboard.html';
            } else if (user.role === 'employee') {
                window.location.href = 'employee_dashboard.html';
            }
        } else {
            // عرض رسالة خطأ
            alert('اسم المستخدم أو كلمة المرور غير صحيحة');
        }
    });
}

// إعداد محدد نوع المستخدم
function setupUserTypeSelector() {
    const adminType = document.getElementById('admin-type');
    const employeeType = document.getElementById('employee-type');
    
    adminType.addEventListener('click', function() {
        adminType.classList.add('active');
        employeeType.classList.remove('active');
    });
    
    employeeType.addEventListener('click', function() {
        employeeType.classList.add('active');
        adminType.classList.remove('active');
    });
}

// التحقق من بيانات تسجيل الدخول
function authenticateUser(username, password, userType) {
    // البحث عن المستخدم في قائمة المستخدمين
    const user = users.find(user => 
        user.username === username && 
        user.password === password && 
        user.role === userType
    );
    
    return user || null;
}

// التحقق من حالة تسجيل الدخول والصلاحيات
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // التحقق من وجود مستخدم مسجل الدخول
    if (!currentUser) {
        window.location.href = 'login.html';
        return null;
    }
    
    // التحقق من الصلاحيات للصفحات المحمية
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'admin_dashboard.html' && currentUser.role !== 'admin') {
        alert('ليس لديك صلاحية الوصول إلى هذه الصفحة');
        window.location.href = 'login.html';
        return null;
    }
    
    if (currentPage === 'employee_dashboard.html' && currentUser.role !== 'employee' && currentUser.role !== 'admin') {
        alert('ليس لديك صلاحية الوصول إلى هذه الصفحة');
        window.location.href = 'login.html';
        return null;
    }
    
    return currentUser;
}

// تحميل بيانات المستخدم في لوحة التحكم
function loadUserData() {
    const currentUser = checkAuth();
    if (!currentUser) return;
    
    // تحديث اسم المستخدم وصورته في لوحة التحكم
    const userNameElement = document.querySelector('.dashboard-user-name');
    const userRoleElement = document.querySelector('.dashboard-user-role');
    const userImgElement = document.querySelector('.dashboard-user-img img');
    
    if (userNameElement) userNameElement.textContent = currentUser.name;
    if (userRoleElement) userRoleElement.textContent = currentUser.role === 'admin' ? 'مسؤول النظام' : 'عامل';
    if (userImgElement) userImgElement.src = currentUser.image;
}

// تنفيذ التحقق من الصلاحيات عند تحميل صفحات لوحة التحكم
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من وجود عناصر لوحة التحكم
    if (document.querySelector('.dashboard-wrapper')) {
        loadUserData();
    }
});
