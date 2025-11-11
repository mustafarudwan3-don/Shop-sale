// ملف البيانات الرئيسي للمنتجات
const products = {
    // منتجات الملابس النسائية
    women: [
        {
            id: 'w1',
            name: 'فستان أنيق',
            price: 250,
            oldPrice: 320,
            category: 'women',
            image: 'assets/images/download(17).jpg',
            description: 'فستان نسائي أنيق مناسب للمناسبات الخاصة، مصنوع من أجود أنواع الأقمشة.',
            colors: ['أسود', 'أحمر', 'أزرق'],
            sizes: ['S', 'M', 'L', 'XL'],
            inStock: 25,
            featured: true
        },
        {
            id: 'w2',
            name: 'بلوزة كاجوال',
            price: 120,
            oldPrice: 150,
            category: 'women',
            image: 'assets/images/download(18).jpg',
            description: 'بلوزة نسائية كاجوال مناسبة للاستخدام اليومي، مريحة وعملية.',
            colors: ['أبيض', 'وردي', 'أصفر'],
            sizes: ['S', 'M', 'L', 'XL'],
            inStock: 40,
            featured: false
        },
        {
            id: 'w3',
            name: 'بنطلون جينز',
            price: 180,
            oldPrice: 220,
            category: 'women',
            image: 'assets/images/download(19).jpg',
            description: 'بنطلون جينز نسائي عالي الجودة، مناسب لجميع المناسبات.',
            colors: ['أزرق غامق', 'أزرق فاتح', 'أسود'],
            sizes: ['28', '30', '32', '34', '36'],
            inStock: 35,
            featured: true
        },
        {
            id: 'w4',
            name: 'عباية عصرية',
            price: 350,
            oldPrice: 420,
            category: 'women',
            image: 'assets/images/download(20).jpg',
            description: 'عباية نسائية عصرية بتصميم أنيق، مناسبة للمناسبات الرسمية والخاصة.',
            colors: ['أسود', 'بني', 'كحلي'],
            sizes: ['S', 'M', 'L', 'XL'],
            inStock: 20,
            featured: true
        },
        {
            id: 'w5',
            name: 'تنورة قصيرة',
            price: 140,
            oldPrice: 180,
            category: 'women',
            image: 'assets/images/download(21).jpg',
            description: 'تنورة نسائية قصيرة بتصميم عصري، مناسبة للإطلالات الكاجوال.',
            colors: ['أسود', 'بيج', 'أحمر'],
            sizes: ['S', 'M', 'L'],
            inStock: 30,
            featured: false
        },
        {
            id: 'w6',
            name: 'بدلة رسمية',
            price: 450,
            oldPrice: 520,
            category: 'women',
            image: 'assets/images/download(22).jpg',
            description: 'بدلة نسائية رسمية مناسبة للعمل والمناسبات الرسمية، تمنحك إطلالة أنيقة ومحترفة.',
            colors: ['أسود', 'رمادي', 'كحلي'],
            sizes: ['S', 'M', 'L', 'XL'],
            inStock: 15,
            featured: false
        }
    ],
    
    // منتجات الملابس الرجالية
    men: [
        {
            id: 'm1',
            name: 'قميص رسمي',
            price: 150,
            oldPrice: 190,
            category: 'men',
            image: 'assets/images/download(2).jpg',
            description: 'قميص رجالي رسمي بتصميم كلاسيكي، مناسب للعمل والمناسبات الرسمية.',
            colors: ['أبيض', 'أزرق فاتح', 'أزرق غامق'],
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            inStock: 45,
            featured: true
        },
        {
            id: 'm2',
            name: 'بنطلون قماش',
            price: 180,
            oldPrice: 220,
            category: 'men',
            image: 'assets/images/download(3).jpg',
            description: 'بنطلون قماش رجالي أنيق، مناسب للعمل والمناسبات الرسمية.',
            colors: ['أسود', 'بني', 'كحلي'],
            sizes: ['30', '32', '34', '36', '38', '40'],
            inStock: 40,
            featured: false
        },
        {
            id: 'm3',
            name: 'بدلة رسمية',
            price: 650,
            oldPrice: 750,
            category: 'men',
            image: 'assets/images/download (1).jpg',
            description: 'بدلة رجالية رسمية فاخرة، مناسبة للمناسبات الخاصة والاجتماعات الرسمية.',
            colors: ['أسود', 'كحلي', 'رمادي'],
            sizes: ['48', '50', '52', '54', '56'],
            inStock: 20,
            featured: true
        },
        {
            id: 'm4',
            name: 'تيشيرت كاجوال',
            price: 90,
            oldPrice: 120,
            category: 'men',
            image: 'assets/images/download(4).jpg',
            description: 'تيشيرت رجالي كاجوال مريح، مناسب للاستخدام اليومي.',
            colors: ['أبيض', 'أسود', 'رمادي', 'أزرق'],
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            inStock: 60,
            featured: false
        },
        {
            id: 'm5',
            name: 'ثوب رجالي',
            price: 200,
            oldPrice: 250,
            category: 'men',
            image: 'assets/images/download(5).jpg',
            description: 'ثوب رجالي عربي أنيق، مصنوع من أجود أنواع الأقمشة.',
            colors: ['أبيض', 'بيج', 'رمادي'],
            sizes: ['52', '54', '56', '58', '60'],
            inStock: 35,
            featured: true
        },
        {
            id: 'm6',
            name: 'جاكيت جلد',
            price: 450,
            oldPrice: 550,
            category: 'men',
            image: 'assets/images/download (7).jpg',
            description: 'جاكيت جلد رجالي أنيق، يمنحك إطلالة عصرية وجذابة.',
            colors: ['أسود', 'بني'],
            sizes: ['M', 'L', 'XL', 'XXL'],
            inStock: 15,
            featured: false
        }
    ],
    
    // منتجات ملابس الأطفال
    kids: [
        {
            id: 'k1',
            name: 'طقم أطفال كاجوال',
            price: 120,
            oldPrice: 150,
            category: 'kids',
            image: 'assets/images/download(6).jpg',
            description: 'طقم أطفال كاجوال مريح ومناسب للاستخدام اليومي.',
            colors: ['أزرق', 'أحمر', 'أخضر'],
            sizes: ['2-3', '4-5', '6-7', '8-9'],
            inStock: 40,
            featured: true
        },
        {
            id: 'k2',
            name: 'فستان بناتي',
            price: 150,
            oldPrice: 190,
            category: 'kids',
            image: 'assets/images/download(7).jpg',
            description: 'فستان بناتي أنيق مناسب للمناسبات الخاصة والأعياد.',
            colors: ['وردي', 'أبيض', 'أزرق فاتح'],
            sizes: ['2-3', '4-5', '6-7', '8-9'],
            inStock: 30,
            featured: true
        },
        {
            id: 'k3',
            name: 'بدلة أطفال رسمية',
            price: 200,
            oldPrice: 250,
            category: 'kids',
            image: 'assets/images/download(8).jpg',
            description: 'بدلة أطفال رسمية أنيقة، مناسبة للمناسبات الخاصة والأعياد.',
            colors: ['أسود', 'كحلي', 'رمادي'],
            sizes: ['4-5', '6-7', '8-9', '10-11'],
            inStock: 25,
            featured: false
        },
        {
            id: 'k4',
            name: 'بيجامة أطفال',
            price: 80,
            oldPrice: 100,
            category: 'kids',
            image: 'assets/images/download(9).jpg',
            description: 'بيجامة أطفال مريحة ومصنوعة من قطن ناعم.',
            colors: ['أزرق', 'وردي', 'أخضر'],
            sizes: ['2-3', '4-5', '6-7', '8-9', '10-11'],
            inStock: 50,
            featured: false
        },
        {
            id: 'k5',
            name: 'جاكيت أطفال',
            price: 130,
            oldPrice: 160,
            category: 'kids',
            image: 'assets/images/download(10).jpg',
            description: 'جاكيت أطفال دافئ ومناسب لفصل الشتاء.',
            colors: ['أحمر', 'أزرق', 'أصفر'],
            sizes: ['4-5', '6-7', '8-9', '10-11'],
            inStock: 35,
            featured: true
        },
        {
            id: 'k6',
            name: 'حذاء رياضي للأطفال',
            price: 100,
            oldPrice: 130,
            category: 'kids',
            image: 'assets/images/download (11).jpg',
            description: 'حذاء رياضي للأطفال مريح ومناسب للاستخدام اليومي.',
            colors: ['أبيض', 'أسود', 'أزرق'],
            sizes: ['28', '30', '32', '34', '36'],
            inStock: 45,
            featured: false
        }
    ],
    
    // منتجات الأدوات الكهربائية
    electronics: [
        {
            id: 'e1',
            name: 'خلاط كهربائي',
            price: 350,
            oldPrice: 420,
            category: 'electronics',
            image: 'assets/images/download(11).jpg',
            description: 'خلاط كهربائي متعدد السرعات، مناسب لتحضير العصائر والمشروبات.',
            colors: ['أبيض', 'أسود'],
            power: '800 واط',
            warranty: '2 سنة',
            inStock: 30,
            featured: true
        },
        {
            id: 'e2',
            name: 'مكواة بخارية',
            price: 180,
            oldPrice: 220,
            category: 'electronics',
            image: 'assets/images/download(12).jpg',
            description: 'مكواة بخارية عالية الجودة، تساعد على كي الملابس بسهولة وسرعة.',
            colors: ['أزرق', 'أبيض'],
            power: '2200 واط',
            warranty: '1 سنة',
            inStock: 40,
            featured: false
        },
        {
            id: 'e3',
            name: 'غسالة ملابس',
            price: 1800,
            oldPrice: 2200,
            category: 'electronics',
            image: 'assets/images/download(13).jpg',
            description: 'غسالة ملابس أوتوماتيكية بسعة 7 كيلو، مع برامج متعددة للغسيل.',
            colors: ['أبيض', 'فضي'],
            power: '750 واط',
            warranty: '5 سنوات',
            inStock: 15,
            featured: true
        },
        {
            id: 'e4',
            name: 'مكنسة كهربائية',
            price: 450,
            oldPrice: 550,
            category: 'electronics',
            image: 'assets/images/download(14).jpg',
            description: 'مكنسة كهربائية قوية مع فلتر HEPA، مناسبة لتنظيف جميع أنواع الأرضيات.',
            colors: ['أحمر', 'أسود'],
            power: '2000 واط',
            warranty: '2 سنة',
            inStock: 25,
            featured: false
        },
        {
            id: 'e5',
            name: 'فرن كهربائي',
            price: 650,
            oldPrice: 750,
            category: 'electronics',
            image: 'assets/images/download(15).jpg',
            description: 'فرن كهربائي متعدد الوظائف، مناسب لطهي وشوي وخبز مختلف أنواع الطعام.',
            colors: ['أسود', 'فضي'],
            power: '2500 واط',
            warranty: '3 سنوات',
            inStock: 20,
            featured: true
        },
        {
            id: 'e6',
            name: 'خلاط يدوي',
            price: 120,
            oldPrice: 150,
            category: 'electronics',
            image: 'assets/images/download(16).jpg',
            description: 'خلاط يدوي سهل الاستخدام، مناسب لتحضير الكيك والعجائن.',
            colors: ['أبيض', 'أسود'],
            power: '300 واط',
            warranty: '1 سنة',
            inStock: 35,
            featured: false
        }
    ]
};

// بيانات المستخدمين (المسؤول والعمال)
const users = [
    {
        id: 1,
        username: 'admin',
        password: 'admin123',
        name: 'مصطفي علي',
        role: 'admin',
        image: 'assets/images/admin-avatar.jpg'
    },
    {
        id: 2,
        username: 'employee1',
        password: 'emp123',
        name: 'محمد بابكر',
        role: 'employee',
        image: 'assets/images/employee-avatar.jpg'
    },
    {
        id: 3,
        username: 'employee2',
        password: 'emp456',
        name: 'وليد ادريس',
        role: 'employee',
        image: 'assets/images/employee2-avatar.jpg'
    }
];

// دالة لعرض المنتجات المميزة في الصفحة الرئيسية
function displayFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    
    // تجميع المنتجات المميزة من جميع الفئات
    const featuredProducts = [
        ...products.women.filter(product => product.featured),
        ...products.men.filter(product => product.featured),
        ...products.kids.filter(product => product.featured),
        ...products.electronics.filter(product => product.featured)
    ];
    
    // عرض المنتجات المميزة (بحد أقصى 6 منتجات)
    const productsToShow = featuredProducts.slice(0, 6);
    
    let html = '';
    productsToShow.forEach(product => {
        html += `
            <div class="product-card">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description.substring(0, 60)}...</p>
                    <div class="product-price">
                        <div class="price">
                            <span class="current-price">${product.price} ج.س</span>
                            <span class="old-price">${product.oldPrice} ج.س</span>
                        </div>
                        <button class="add-to-cart" data-id="${product.id}" data-category="${product.category}">
                            <i class="fas fa-shopping-cart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    featuredContainer.innerHTML = html;
    
    // إضافة مستمعي الأحداث لأزرار إضافة إلى السلة
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const category = this.getAttribute('data-category');
            addToCart(productId, category);
        });
    });
}

// دالة لعرض العروض الخاصة في الصفحة الرئيسية
function displaySpecialOffers() {
    const offersContainer = document.getElementById('special-offers');
    if (!offersContainer) return;
    
    // تجميع المنتجات ذات الخصومات الكبيرة (الفرق بين السعر القديم والجديد أكبر من 20%)
    const allProducts = [
        ...products.women,
        ...products.men,
        ...products.kids,
        ...products.electronics
    ];
    
    const specialOffers = allProducts.filter(product => {
        const discount = (product.oldPrice - product.price) / product.oldPrice * 100;
        return discount > 20;
    });
    
    // عرض العروض الخاصة (بحد أقصى 6 منتجات)
    const offersToShow = specialOffers.slice(0, 6);
    
    let html = '';
    offersToShow.forEach(product => {
        const discount = Math.round((product.oldPrice - product.price) / product.oldPrice * 100);
        
        html += `
            <div class="product-card">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="discount-badge">-${discount}%</div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description.substring(0, 60)}...</p>
                    <div class="product-price">
                        <div class="price">
                            <span class="current-price">${product.price} ج.س</span>
                            <span class="old-price">${product.oldPrice} ج.س</span>
                        </div>
                        <button class="add-to-cart" data-id="${product.id}" data-category="${product.category}">
                            <i class="fas fa-shopping-cart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    offersContainer.innerHTML = html;
    
    // إضافة مستمعي الأحداث لأزرار إضافة إلى السلة
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const category = this.getAttribute('data-category');
            addToCart(productId, category);
        });
    });
}

// دالة للحصول على منتج معين بناءً على المعرف والفئة
function getProduct(productId, category) {
    return products[category].find(product => product.id === productId);
}

// دالة لإضافة منتج إلى سلة التسوق
function addToCart(productId, category) {
    // الحصول على المنتج
    const product = getProduct(productId, category);
    if (!product) return;
    
    // الحصول على سلة التسوق الحالية من localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // التحقق مما إذا كان المنتج موجوداً بالفعل في السلة
    const existingProductIndex = cart.findIndex(item => item.id === productId && item.category === category);
    
    if (existingProductIndex !== -1) {
        // إذا كان المنتج موجوداً بالفعل، زيادة الكمية
        cart[existingProductIndex].quantity += 1;
    } else {
        // إذا لم يكن المنتج موجوداً، إضافته إلى السلة
        cart.push({
            id: productId,
            category: category,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // حفظ السلة المحدثة في localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // تحديث عدد العناصر في السلة
    updateCartCount();
    
    // عرض رسالة تأكيد
    alert('تمت إضافة المنتج إلى سلة التسوق');
}

// دالة لتحديث عدد العناصر في السلة
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (!cartCountElement) return;
    
    // الحصول على سلة التسوق الحالية من localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // حساب إجمالي عدد العناصر في السلة
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    // تحديث عدد العناصر في السلة
    cartCountElement.textContent = totalItems;
}

// تصدير الدوال والبيانات
window.products = products;
window.users = users;
window.getProduct = getProduct;
window.addToCart = addToCart;
window.updateCartCount = updateCartCount;
window.displayFeaturedProducts = displayFeaturedProducts;
window.displaySpecialOffers = displaySpecialOffers;
