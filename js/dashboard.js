// ملف خاص بوظائف لوحة التحكم
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من وجود لوحة التحكم
    if (document.querySelector('.dashboard-wrapper')) {
        // تحميل بيانات المستخدم
        loadUserData();
        
        // إعداد الإحصائيات
        setupDashboardStats();
        
        // إعداد جداول البيانات
        setupDataTables();
        
        // إعداد أزرار الإجراءات
        setupActionButtons();
    }
});

// إعداد الإحصائيات في لوحة التحكم
function setupDashboardStats() {
    // هذه الوظيفة ستقوم بتحميل الإحصائيات الحقيقية من قاعدة البيانات
    // في هذا المثال، نستخدم بيانات ثابتة للعرض فقط
    
    // يمكن إضافة رسوم بيانية أو إحصائيات إضافية هنا
}

// إعداد جداول البيانات
function setupDataTables() {
    // إعداد جدول الطلبات
    setupOrdersTable();
    
    // إعداد جدول المنتجات
    setupProductsTable();
    
    // إعداد جدول المستخدمين (للمسؤول فقط)
    setupUsersTable();
}

// إعداد جدول الطلبات
function setupOrdersTable() {
    // هذه الوظيفة ستقوم بتحميل بيانات الطلبات من قاعدة البيانات
    // في هذا المثال، نستخدم بيانات ثابتة للعرض فقط
}

// إعداد جدول المنتجات
function setupProductsTable() {
    // هذه الوظيفة ستقوم بتحميل بيانات المنتجات من قاعدة البيانات
    // في هذا المثال، نستخدم بيانات ثابتة للعرض فقط
}

// إعداد جدول المستخدمين
function setupUsersTable() {
    // هذه الوظيفة ستقوم بتحميل بيانات المستخدمين من قاعدة البيانات
    // في هذا المثال، نستخدم بيانات ثابتة للعرض فقط
    
    // التحقق من صلاحيات المستخدم (المسؤول فقط)
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'admin') return;
}

// إعداد أزرار الإجراءات
function setupActionButtons() {
    // أزرار العرض
    const viewButtons = document.querySelectorAll('.dashboard-action-btn.view');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // الحصول على معرف العنصر من الصف
            const row = this.closest('tr');
            const id = row.querySelector('td:first-child').textContent;
            
            // عرض تفاصيل العنصر
            showItemDetails(id);
        });
    });
    
    // أزرار التعديل
    const editButtons = document.querySelectorAll('.dashboard-action-btn.edit');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            // الحصول على معرف العنصر من الصف
            const row = this.closest('tr');
            const id = row.querySelector('td:first-child').textContent;
            
            // فتح نموذج التعديل
            openEditForm(id);
        });
    });
    
    // أزرار الحذف
    const deleteButtons = document.querySelectorAll('.dashboard-action-btn.delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            // الحصول على معرف العنصر من الصف
            const row = this.closest('tr');
            const id = row.querySelector('td:first-child').textContent;
            
            // تأكيد الحذف
            if (confirm('هل أنت متأكد من حذف هذا العنصر؟')) {
                deleteItem(id);
            }
        });
    });
}

// عرض تفاصيل عنصر
function showItemDetails(id) {
    // هذه الوظيفة ستقوم بعرض تفاصيل العنصر في نافذة منبثقة
    alert(`عرض تفاصيل العنصر: ${id}`);
}

// فتح نموذج التعديل
function openEditForm(id) {
    // هذه الوظيفة ستقوم بفتح نموذج لتعديل العنصر
    alert(`تعديل العنصر: ${id}`);
}

// حذف عنصر
function deleteItem(id) {
    // هذه الوظيفة ستقوم بحذف العنصر من قاعدة البيانات
    alert(`تم حذف العنصر: ${id}`);
    
    // تحديث الجدول بعد الحذف
    // في التطبيق الحقيقي، يجب إعادة تحميل البيانات من قاعدة البيانات
}
