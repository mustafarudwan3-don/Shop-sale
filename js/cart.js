// ملف خاص بوظائف سلة التسوق
document.addEventListener('DOMContentLoaded', function() {
    // تحديث عدد العناصر في سلة التسوق
    updateCartCount();
    
    // إذا كنا في صفحة السلة، عرض محتوى السلة
    if (window.location.pathname.includes('cart.html')) {
        displayCart();
    }
    
    // إذا كنا في صفحة الدفع، عرض ملخص الطلب
    if (window.location.pathname.includes('checkout.html')) {
        displayCheckoutSummary();
    }
});

// دالة لعرض محتوى السلة
function displayCart() {
    const cartContentContainer = document.getElementById('cart-content');
    if (!cartContentContainer) return;
    
    // الحصول على سلة التسوق من localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        // إذا كانت السلة فارغة
        cartContentContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart fa-4x"></i>
                <h2>سلة التسوق فارغة</h2>
                <p>لم تقم بإضافة أي منتجات إلى سلة التسوق بعد.</p>
                <a href="index.html" class="btn">العودة للتسوق</a>
            </div>
        `;
        return;
    }
    
    // حساب إجمالي السلة
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 20 : 0; // رسوم الشحن
    const total = subtotal + shipping;
    
    // إنشاء HTML لمحتوى السلة
    let html = `
        <div class="cart-items">
    `;
    
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <div class="cart-item-meta">
                        ${item.color ? `<span>اللون: ${item.color}</span>` : ''}
                        ${item.size ? `<span>المقاس: ${item.size}</span>` : ''}
                    </div>
                    <div class="cart-item-price">${item.price} ج.س</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus" data-index="${index}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-index="${index}">
                    <button class="quantity-btn plus" data-index="${index}">+</button>
                </div>
                <div class="cart-item-total">
                    ${item.price * item.quantity} ج.س
                </div>
                <button class="cart-item-remove" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="cart-actions">
            <button id="clear-cart" class="btn btn-secondary">إفراغ السلة</button>
            <a href="index.html" class="btn">مواصلة التسوق</a>
        </div>
        <div class="cart-summary">
            <h3>ملخص الطلب</h3>
            <div class="summary-row">
                <span>المجموع الفرعي:</span>
                <span>${subtotal} ج.س</span>
            </div>
            <div class="summary-row">
                <span>رسوم الشحن:</span>
                <span>${shipping} ج.س</span>
            </div>
            <div class="summary-row">
                <span>المجموع الكلي:</span>
                <span>${total} ج.س</span>
            </div>
            <a href="checkout.html" class="checkout-btn">إتمام الطلب</a>
        </div>
    `;
    
    cartContentContainer.innerHTML = html;
    
    // إضافة مستمعي الأحداث
    setupCartEvents();
}

// دالة لإعداد مستمعي الأحداث للسلة
function setupCartEvents() {
    // أزرار تغيير الكمية
    const minusButtons = document.querySelectorAll('.quantity-btn.minus');
    const plusButtons = document.querySelectorAll('.quantity-btn.plus');
    const quantityInputs = document.querySelectorAll('.cart-item-quantity .quantity-input');
    const removeButtons = document.querySelectorAll('.cart-item-remove');
    const clearCartButton = document.getElementById('clear-cart');
    
    // أزرار تقليل الكمية
    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            updateCartItemQuantity(index, -1);
        });
    });
    
    // أزرار زيادة الكمية
    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            updateCartItemQuantity(index, 1);
        });
    });
    
    // حقول إدخال الكمية
    quantityInputs.forEach(input => {
        input.addEventListener('change', function() {
            const index = parseInt(this.getAttribute('data-index'));
            const quantity = parseInt(this.value);
            
            if (quantity < 1) {
                this.value = 1;
                updateCartItemQuantity(index, 0, 1);
            } else {
                updateCartItemQuantity(index, 0, quantity);
            }
        });
    });
    
    // أزرار حذف العناصر
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            removeCartItem(index);
        });
    });
    
    // زر إفراغ السلة
    if (clearCartButton) {
        clearCartButton.addEventListener('click', function() {
            if (confirm('هل أنت متأكد من إفراغ سلة التسوق؟')) {
                clearCart();
            }
        });
    }
}

// دالة لتحديث كمية عنصر في السلة
function updateCartItemQuantity(index, change, newQuantity = null) {
    // الحصول على سلة التسوق من localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (index >= 0 && index < cart.length) {
        if (newQuantity !== null) {
            // تعيين كمية جديدة
            cart[index].quantity = newQuantity;
        } else {
            // تغيير الكمية بمقدار معين
            cart[index].quantity += change;
            
            // التأكد من أن الكمية لا تقل عن 1
            if (cart[index].quantity < 1) {
                cart[index].quantity = 1;
            }
        }
        
        // حفظ السلة المحدثة في localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // تحديث عرض السلة
        displayCart();
        
        // تحديث عدد العناصر في السلة
        updateCartCount();
    }
}

// دالة لحذف عنصر من السلة
function removeCartItem(index) {
    // الحصول على سلة التسوق من localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (index >= 0 && index < cart.length) {
        // حذف العنصر من السلة
        cart.splice(index, 1);
        
        // حفظ السلة المحدثة في localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // تحديث عرض السلة
        displayCart();
        
        // تحديث عدد العناصر في السلة
        updateCartCount();
    }
}

// دالة لإفراغ السلة
function clearCart() {
    // إفراغ السلة في localStorage
    localStorage.setItem('cart', JSON.stringify([]));
    
    // تحديث عرض السلة
    displayCart();
    
    // تحديث عدد العناصر في السلة
    updateCartCount();
}

// دالة لعرض ملخص الطلب في صفحة الدفع
function displayCheckoutSummary() {
    const orderSummaryContainer = document.getElementById('order-summary');
    if (!orderSummaryContainer) return;
    
    // الحصول على سلة التسوق من localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        // إذا كانت السلة فارغة، إعادة التوجيه إلى صفحة السلة
        window.location.href = 'cart.html';
        return;
    }
    
    // حساب إجمالي السلة
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 20 : 0; // رسوم الشحن
    const total = subtotal + shipping;
    
    // إنشاء HTML لملخص الطلب
    let html = `
        <h3>ملخص الطلب</h3>
        <div class="order-items">
    `;
    
    cart.forEach(item => {
        html += `
            <div class="order-item">
                <div>
                    <span>${item.name}</span>
                    <small>${item.quantity} × ${item.price} ج.س</small>
                </div>
                <span>${item.price * item.quantity} ج.س</span>
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="summary-row">
            <span>المجموع الفرعي:</span>
            <span>${subtotal} ج.س</span>
        </div>
        <div class="summary-row">
            <span>رسوم الشحن:</span>
            <span>${shipping} ج.س</span>
        </div>
        <div class="summary-row">
            <span>المجموع الكلي:</span>
            <span>${total} ج.س</span>
        </div>
    `;
    
    orderSummaryContainer.innerHTML = html;
    
    // إضافة مستمع حدث لنموذج الدفع
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // إرسال الطلب (في تطبيق حقيقي، سيتم إرسال البيانات إلى الخادم)
            placeOrder();
        });
    }
}

// دالة لإرسال الطلب
function placeOrder() {
    // في تطبيق حقيقي، سيتم إرسال بيانات الطلب إلى الخادم
    // هنا نقوم فقط بإفراغ السلة وعرض رسالة تأكيد
    
    // إفراغ السلة
    localStorage.setItem('cart', JSON.stringify([]));
    
    // تحديث عدد العناصر في السلة
    updateCartCount();
    
    // عرض رسالة تأكيد
    alert('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً لتأكيد الطلب.');
    
    // إعادة التوجيه إلى الصفحة الرئيسية
    window.location.href = 'index.html';
}
