// -------------------------------------------------------------
// Ros Lert Modern Bistro - Interactive Application Logic + Supabase
// -------------------------------------------------------------

// Local Fallback Menu Items Database
const localMenuItems = [
  {
    id: 1,
    nameTh: 'ผัดไทยกุ้งแม่น้ำ',
    nameEn: 'Gourmet Pad Thai with River Prawn',
    desc: 'เส้นจันท์เหนียวนุ่มผัดซอสมะขามสูตรเข้มข้น เสิร์ฟพร้อมกุ้งแม่น้ำย่างถ่านและเครื่องเคียงสดใหม่',
    price: 220,
    rating: 4.9,
    category: 'main',
    image: 'assets/pad-thai.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1626804475315-9644b37a2fe4?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    nameTh: 'ต้มยำกุ้งแม่น้ำน้ำข้น',
    nameEn: 'Creamy Tom Yum Goong',
    desc: 'ซุปต้มยำกุ้งแม่น้ำรสชาติจัดจ้าน หอมสมุนไพร ข่า ตะไคร้ ใบมะกรูด และน้ำพริกเผาสูตรเด็ด',
    price: 350,
    rating: 4.8,
    category: 'main',
    image: 'assets/tom-yum.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    nameTh: 'แกงเขียวหวานไก่ & โรตี',
    nameEn: 'Green Curry Chicken with Roti',
    desc: 'แกงเขียวหวานไก่รสเข้มข้นหอมกรุ่นเครื่องแกงสด เสิร์ฟคู่กับแป้งโรตีนวดมือทอดกรอบนอกนุ่มใน',
    price: 180,
    rating: 4.7,
    category: 'main',
    image: 'assets/green-curry.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 4,
    nameTh: 'ปอเปี๊ยะทอดไส้ผักรวม',
    nameEn: 'Crispy Veggie Spring Rolls',
    desc: 'ปอเปี๊ยะทอดเหลืองกรอบ สอดไส้วุ้นเส้น กะหล่ำปลี แครอท เห็ดหอม เสิร์ฟคู่น้ำจิ้มบ๊วยหวานเจี๊ยบ',
    price: 120,
    rating: 4.5,
    category: 'appetizer',
    image: 'assets/spring-rolls.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 5,
    nameTh: 'ส้มตำไทยไข่เค็มคัดพิเศษ',
    nameEn: 'Som Tum with Salted Egg',
    desc: 'ส้มตำมะละกอสดคลุกเคล้าครบรส เปรี้ยว หวาน เค็ม เผ็ดกำลังดี โรยถั่วลิสงคั่วเอง เสิร์ฟพร้อมไข่เค็มแดง',
    price: 150,
    rating: 4.6,
    category: 'appetizer',
    image: 'assets/som-tum.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1563379971899-660589a01cf3?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 6,
    nameTh: 'ข้าวเหนียวมะม่วงน้ำดอกไม้',
    nameEn: 'Mango Sticky Rice Duo',
    desc: 'มะม่วงน้ำดอกไม้สุกหวานฉ่ำ เสิร์ฟเคียงข้าวเหนียวมูนนุ่มละมุนราดกะทิสดเข้มข้น และถั่วทองกรอบ',
    price: 160,
    rating: 4.9,
    category: 'dessert',
    image: 'assets/mango-sticky-rice.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 7,
    nameTh: 'น้ำอัญชันมะนาวโซดา',
    nameEn: 'Butterfly Pea Lemonade Sparkler',
    desc: 'น้ำอัญชันสดผสมน้ำมะนาวคั้นสดและโซดาซ่าเย็นชื่นใจ ช่วยดับกระหายและเพิ่มความสดชื่นได้อย่างดี',
    price: 85,
    rating: 4.7,
    category: 'drink',
    image: 'assets/blue-lemonade.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 8,
    nameTh: 'ชาไทยเย็นสูตรโบราณ',
    nameEn: 'Traditional Thai Iced Milk Tea',
    desc: 'ชาไทยพรีเมียมต้มสด ชงสูตรโบราณเข้มข้น หอมหวานมัน ท็อปด้วยนมสดแท้ราดด้านบนแก้ว',
    price: 75,
    rating: 4.8,
    category: 'drink',
    image: 'assets/thai-tea.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80'
  }
];

// App State
let menuItems = [...localMenuItems]; // Loaded menu items (either Supabase or Fallback)
let cart = [];
let activeCategory = 'all';
let searchQuery = '';

// Supabase Configuration State
let supabase = null;
let isDbConnected = false;

// DOM Elements
const foodGrid = document.getElementById('food-grid');
const categoryFilters = document.getElementById('category-filters');
const menuSearch = document.getElementById('menu-search');
const cartBadge = document.getElementById('cart-badge');
const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartItemsList = document.getElementById('cart-items-list');
const cartTotalsContainer = document.getElementById('cart-totals-container');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartServiceChargeEl = document.getElementById('cart-service-charge');
const cartVatEl = document.getElementById('cart-vat');
const cartGrandTotalEl = document.getElementById('cart-grand-total');
const emptyCartShopBtn = document.getElementById('empty-cart-shop-btn');
const checkoutBtn = document.getElementById('checkout-btn');

// Checkout Form Elements
const checkoutModal = document.getElementById('checkout-modal');
const checkoutCloseBtn = document.getElementById('checkout-close-btn');
const checkoutCancelBtn = document.getElementById('checkout-cancel-btn');
const checkoutForm = document.getElementById('checkout-form');
const serviceTypeRadios = document.getElementsByName('service-type');
const tableNumberGroup = document.getElementById('table-number-group');
const deliveryAddressGroup = document.getElementById('delivery-address-group');
const tableNumSelect = document.getElementById('table-num');
const deliveryAddressText = document.getElementById('delivery-address');
const paymentMethodRadios = document.getElementsByName('payment-method');

// Payment details elements
const paymentQr = document.getElementById('payment-qr');
const paymentCredit = document.getElementById('payment-credit');
const paymentCash = document.getElementById('payment-cash');
const checkoutQrTotal = document.getElementById('checkout-qr-total');
const checkoutCashTotal = document.getElementById('checkout-cash-total');

// Supabase Config Modal Elements
const dbSettingsBtn = document.getElementById('db-settings-btn');
const dbModal = document.getElementById('db-modal');
const dbCloseBtn = document.getElementById('db-close-btn');
const dbCancelBtn = document.getElementById('db-cancel-btn');
const dbConfigForm = document.getElementById('db-config-form');
const dbUrlInput = document.getElementById('db-url');
const dbAnonKeyInput = document.getElementById('db-anon-key');
const dbStatusBanner = document.getElementById('db-status-banner');
const dbStatusIcon = document.getElementById('db-status-icon');
const dbStatusText = document.getElementById('db-status-text');

// Receipt Modal Elements
const receiptModal = document.getElementById('receipt-modal');
const receiptCloseBtn = document.getElementById('receipt-close-btn');
const receiptPrintBtn = document.getElementById('receipt-print-btn');
const receiptDoneBtn = document.getElementById('receipt-done-btn');
const receiptPaper = document.getElementById('receipt-paper');

// Toast Container
const toastContainer = document.getElementById('toast-container');

// App Initialization
document.addEventListener('DOMContentLoaded', async () => {
  setupEventListeners();
  await initSupabase();
  await loadMenuItems();
});

// Toast system helper
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === 'danger') {
    icon = '<i class="fa-solid fa-circle-exclamation"></i>';
  } else if (type === 'info') {
    icon = '<i class="fa-solid fa-circle-info"></i>';
  }
  
  toast.innerHTML = `${icon} <span>${message}</span>`;
  toastContainer.appendChild(toast);

  // Auto-remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3000);
}

// -------------------------------------------------------------
// Supabase Database Connection Logic
// -------------------------------------------------------------

async function initSupabase() {
  const savedUrl = localStorage.getItem('supabase_url');
  const savedKey = localStorage.getItem('supabase_anon_key');

  if (savedUrl && savedKey) {
    dbUrlInput.value = savedUrl;
    dbAnonKeyInput.value = savedKey;

    try {
      // Check if global supabase JS is loaded
      if (typeof window.supabase === 'undefined') {
        throw new Error('Supabase SDK not loaded yet');
      }

      // Initialize client
      supabase = window.supabase.createClient(savedUrl, savedKey);
      
      // Perform simple validation select query to verify credential connection
      const { data, error } = await supabase.from('menu_items').select('id').limit(1);
      
      if (error) throw error;

      // Connection Success!
      isDbConnected = true;
      updateDbStatusUI(true, 'เชื่อมต่อ Supabase สำเร็จ (ใช้งานฐานข้อมูลจริง)');
    } catch (err) {
      console.warn('Supabase Connection Failed, falling back to local simulation:', err.message);
      isDbConnected = false;
      supabase = null;
      updateDbStatusUI(false, `ข้อผิดพลาด: ${err.message} (กำลังใช้ข้อมูลจำลอง)`);
    }
  } else {
    isDbConnected = false;
    supabase = null;
    updateDbStatusUI(false, 'ไม่ได้เชื่อมต่อ (ใช้งานข้อมูลจำลอง)');
  }
}

function updateDbStatusUI(isOnline, statusMessage) {
  if (isOnline) {
    dbStatusBanner.className = 'db-status-banner online';
    dbStatusIcon.className = 'fa-solid fa-circle-check';
    dbStatusText.className = 'status-online';
    dbStatusText.textContent = statusMessage;
    dbSettingsBtn.style.color = 'var(--color-success)';
    dbSettingsBtn.style.borderColor = 'rgba(21, 128, 61, 0.2)';
    dbSettingsBtn.style.backgroundColor = '#F0FDF4';
  } else {
    dbStatusBanner.className = 'db-status-banner offline';
    dbStatusIcon.className = 'fa-solid fa-triangle-exclamation';
    dbStatusText.className = 'status-offline';
    dbStatusText.textContent = statusMessage;
    dbSettingsBtn.style.color = '';
    dbSettingsBtn.style.borderColor = '';
    dbSettingsBtn.style.backgroundColor = '';
  }
}

async function loadMenuItems() {
  if (isDbConnected && supabase) {
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;

      if (data && data.length > 0) {
        // Map database columns to application schema properties
        menuItems = data.map(dbItem => ({
          id: parseInt(dbItem.id),
          nameTh: dbItem.name_th,
          nameEn: dbItem.name_en,
          desc: dbItem.desc,
          price: parseFloat(dbItem.price),
          rating: parseFloat(dbItem.rating || 5.0),
          category: dbItem.category,
          image: dbItem.image_url,
          fallbackImage: dbItem.fallback_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'
        }));
        console.log('Loaded menu items from Supabase database.');
      } else {
        console.warn('Supabase menu_items table is empty. Loading local fallback items.');
        menuItems = [...localMenuItems];
      }
    } catch (err) {
      console.error('Error fetching menu items from Supabase:', err.message);
      showToast('ไม่สามารถดึงข้อมูลจากฐานข้อมูลได้ กำลังใช้เมนูสำรอง', 'danger');
      menuItems = [...localMenuItems];
    }
  } else {
    menuItems = [...localMenuItems];
  }
  renderMenu();
}

// -------------------------------------------------------------
// UI Menu Rendering
// -------------------------------------------------------------

function renderMenu() {
  foodGrid.innerHTML = '';
  
  // Filter items
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.nameTh.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  document.getElementById('items-count').textContent = filteredItems.length;

  if (filteredItems.length === 0) {
    foodGrid.innerHTML = `
      <div class="empty-cart-state" style="grid-column: 1 / -1; padding: 60px 0;">
        <div class="empty-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
        <p>ไม่พบเมนูอาหารที่คุณค้นหา ลองระบุคำค้นอื่นนะคะ</p>
      </div>
    `;
    return;
  }

  filteredItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'food-card';
    
    const catLabel = {
      'main': 'อาหารจานหลัก',
      'appetizer': 'ทานเล่น',
      'dessert': 'ของหวาน',
      'drink': 'เครื่องดื่ม'
    }[item.category];

    card.innerHTML = `
      <div class="card-img-wrapper">
        <img 
          src="${item.image}" 
          alt="${item.nameTh}" 
          class="food-img"
          onerror="this.onerror=null; this.src='${item.fallbackImage}';"
        >
        <span class="card-badge">${catLabel}</span>
      </div>
      <div class="card-body">
        <div class="card-rating">
          <i class="fa-solid fa-star"></i>
          <span class="card-rating-val">${item.rating}</span>
        </div>
        <h3 class="card-title">${item.nameTh}</h3>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer">
          <div class="card-price">
            ฿${item.price.toFixed(2)}
            <span class="card-price-unit">/จาน</span>
          </div>
          <button class="btn-add-cart" onclick="addToCart(${item.id})" aria-label="เพิ่มลงตะกร้า">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    `;
    foodGrid.appendChild(card);
  });
}

// -------------------------------------------------------------
// Cart Logic
// -------------------------------------------------------------

window.addToCart = function(itemId) {
  const item = menuItems.find(i => i.id === itemId);
  if (!item) return;

  const existingItemIndex = cart.findIndex(cartItem => cartItem.item.id === itemId);
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cart.push({ item, quantity: 1 });
  }

  cartToggleBtn.style.transform = 'scale(1.1)';
  setTimeout(() => cartToggleBtn.style.transform = 'none', 150);

  updateCartUI();
  showToast(`เพิ่ม "${item.nameTh}" ลงในตะกร้าแล้ว`);
};

function updateQuantity(itemId, amount) {
  const itemIndex = cart.findIndex(cartItem => cartItem.item.id === itemId);
  if (itemIndex > -1) {
    cart[itemIndex].quantity += amount;
    if (cart[itemIndex].quantity <= 0) {
      const removedName = cart[itemIndex].item.nameTh;
      cart.splice(itemIndex, 1);
      showToast(`นำ "${removedName}" ออกจากตะกร้าเรียบร้อย`, 'info');
    }
    updateCartUI();
  }
}

function deleteItem(itemId) {
  const itemIndex = cart.findIndex(cartItem => cartItem.item.id === itemId);
  if (itemIndex > -1) {
    const removedName = cart[itemIndex].item.nameTh;
    cart.splice(itemIndex, 1);
    updateCartUI();
    showToast(`นำ "${removedName}" ออกจากตะกร้าเรียบร้อย`, 'info');
  }
}

function calculateTotals() {
  const subtotal = cart.reduce((total, cartItem) => total + (cartItem.item.price * cartItem.quantity), 0);
  const serviceCharge = subtotal * 0.10;
  const vat = (subtotal + serviceCharge) * 0.07;
  const grandTotal = subtotal + serviceCharge + vat;
  
  return {
    subtotal,
    serviceCharge,
    vat,
    grandTotal
  };
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, cartItem) => sum + cartItem.quantity, 0);
  cartBadge.textContent = totalQty;
  cartBadge.style.display = totalQty > 0 ? 'flex' : 'none';

  cartItemsList.innerHTML = '';
  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-cart-state">
        <div class="empty-icon"><i class="fa-solid fa-basket-shopping"></i></div>
        <p>ยังไม่มีอาหารในตะกร้าของคุณ</p>
        <button class="btn btn-secondary btn-sm" id="empty-cart-shop-btn-dynamic">เลือกดูเมนูอาหาร</button>
      </div>
    `;
    cartTotalsContainer.style.display = 'none';
    
    document.getElementById('empty-cart-shop-btn-dynamic').addEventListener('click', () => {
      closeCart();
    });
    return;
  }

  cartTotalsContainer.style.display = 'block';

  cart.forEach(cartItem => {
    const itemRow = document.createElement('div');
    itemRow.className = 'cart-item';
    itemRow.innerHTML = `
      <img 
        src="${cartItem.item.image}" 
        alt="${cartItem.item.nameTh}" 
        class="cart-item-img"
        onerror="this.onerror=null; this.src='${cartItem.item.fallbackImage}';"
      >
      <div class="cart-item-details">
        <div class="cart-item-name">${cartItem.item.nameTh}</div>
        <div class="cart-item-price">฿${(cartItem.item.price * cartItem.quantity).toFixed(2)}</div>
      </div>
      <div class="cart-item-actions">
        <div class="quantity-controller">
          <button class="btn-qty" onclick="adjustQty(${cartItem.item.id}, -1)">
            <i class="fa-solid fa-minus"></i>
          </button>
          <span class="qty-val">${cartItem.quantity}</span>
          <button class="btn-qty" onclick="adjustQty(${cartItem.item.id}, 1)">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
        <button class="btn-delete-item" onclick="triggerDelete(${cartItem.item.id})" aria-label="ลบรายการ">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `;
    cartItemsList.appendChild(itemRow);
  });

  const totals = calculateTotals();
  cartSubtotalEl.textContent = `฿${totals.subtotal.toFixed(2)}`;
  cartServiceChargeEl.textContent = `฿${totals.serviceCharge.toFixed(2)}`;
  cartVatEl.textContent = `฿${totals.vat.toFixed(2)}`;
  cartGrandTotalEl.textContent = `฿${totals.grandTotal.toFixed(2)}`;

  checkoutQrTotal.textContent = `฿${totals.grandTotal.toFixed(2)}`;
  checkoutCashTotal.textContent = `฿${totals.grandTotal.toFixed(2)}`;
}

window.adjustQty = function(itemId, amount) {
  updateQuantity(itemId, amount);
};

window.triggerDelete = function(itemId) {
  deleteItem(itemId);
};

function openCart() {
  cartDrawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('open');
  document.body.style.overflow = '';
}

// -------------------------------------------------------------
// Event Listeners Configuration
// -------------------------------------------------------------

function setupEventListeners() {
  cartToggleBtn.addEventListener('click', openCart);
  cartCloseBtn.addEventListener('click', closeCart);
  cartDrawerOverlay.addEventListener('click', closeCart);
  if (emptyCartShopBtn) {
    emptyCartShopBtn.addEventListener('click', closeCart);
  }

  // Category Selector tabs
  categoryFilters.addEventListener('click', (e) => {
    const targetTab = e.target.closest('.category-tab');
    if (!targetTab) return;

    document.querySelectorAll('.category-tab').forEach(tab => tab.classList.remove('active'));
    targetTab.classList.add('active');

    activeCategory = targetTab.dataset.category;
    renderMenu();
  });

  menuSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  // Supabase Configuration Modal Toggle
  dbSettingsBtn.addEventListener('click', () => {
    dbModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeDbModal = () => {
    dbModal.classList.remove('open');
    document.body.style.overflow = '';
  };
  
  dbCloseBtn.addEventListener('click', closeDbModal);
  dbCancelBtn.addEventListener('click', closeDbModal);

  dbConfigForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = dbUrlInput.value.trim();
    const key = dbAnonKeyInput.value.trim();

    localStorage.setItem('supabase_url', url);
    localStorage.setItem('supabase_anon_key', key);

    closeDbModal();
    showToast('กำลังลองบันทึกและเชื่อมต่อฐานข้อมูล Supabase...', 'info');

    await initSupabase();
    await loadMenuItems();
  });

  // Checkout Modal Events
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('กรุณาเลือกรายการอาหารก่อนเข้าสู่หน้าชำระเงินนะคะ', 'danger');
      return;
    }
    closeCart();
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeCheckout = () => {
    checkoutModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  checkoutCloseBtn.addEventListener('click', closeCheckout);
  checkoutCancelBtn.addEventListener('click', closeCheckout);

  serviceTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      if (e.target.value === 'dinein') {
        tableNumberGroup.classList.remove('hidden');
        deliveryAddressGroup.classList.add('hidden');
        tableNumSelect.setAttribute('required', '');
        deliveryAddressText.removeAttribute('required');
      } else {
        tableNumberGroup.classList.add('hidden');
        deliveryAddressGroup.classList.remove('hidden');
        tableNumSelect.removeAttribute('required');
        deliveryAddressText.setAttribute('required', '');
      }
    });
  });

  paymentMethodRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      const selectedMethod = e.target.value;
      paymentQr.classList.add('hidden');
      paymentCredit.classList.add('hidden');
      paymentCash.classList.add('hidden');

      const cardNum = document.getElementById('card-number');
      const cardExp = document.getElementById('card-expiry');
      const cardCvv = document.getElementById('card-cvv');
      const cardName = document.getElementById('card-name');

      cardNum.removeAttribute('required');
      cardExp.removeAttribute('required');
      cardCvv.removeAttribute('required');
      cardName.removeAttribute('required');

      if (selectedMethod === 'qr') {
        paymentQr.classList.remove('hidden');
      } else if (selectedMethod === 'credit') {
        paymentCredit.classList.remove('hidden');
        cardNum.setAttribute('required', '');
        cardExp.setAttribute('required', '');
        cardCvv.setAttribute('required', '');
        cardName.setAttribute('required', '');
      } else if (selectedMethod === 'cash') {
        paymentCash.classList.remove('hidden');
      }
    });
  });

  // Credit Card formatting
  const cardNum = document.getElementById('card-number');
  if (cardNum) {
    cardNum.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      let formatted = '';
      for (let i = 0; i < value.length && i < 16; i++) {
        if (i > 0 && i % 4 === 0) formatted += ' ';
        formatted += value[i];
      }
      e.target.value = formatted;
    });
  }

  const cardExp = document.getElementById('card-expiry');
  if (cardExp) {
    cardExp.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 2) {
        e.target.value = value.substring(0, 2) + '/' + value.substring(2, 4);
      } else {
        e.target.value = value;
      }
    });
  }

  const cardCvv = document.getElementById('card-cvv');
  if (cardCvv) {
    cardCvv.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '');
    });
  }

  // Handle Checkout submission
  checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      showToast('ไม่มีรายการอาหารในระบบชำระเงิน', 'danger');
      return;
    }

    const placeBtn = document.getElementById('place-order-btn');
    const originalBtnText = placeBtn.innerHTML;
    
    placeBtn.disabled = true;
    placeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังบันทึกออเดอร์...';

    try {
      // Gather Form Data
      const cName = document.getElementById('cust-name').value.trim();
      const cPhone = document.getElementById('cust-phone').value.trim();
      const sType = document.querySelector('input[name="service-type"]:checked').value;
      const payMethod = document.querySelector('input[name="payment-method"]:checked').value;
      
      let tableNum = null;
      let deliveryAddress = null;

      if (sType === 'dinein') {
        tableNum = document.getElementById('table-num').value;
      } else {
        deliveryAddress = document.getElementById('delivery-address').value.trim();
      }

      const totals = calculateTotals();

      // Generate Receipt Code
      const now = new Date();
      const formattedDateCode = now.getFullYear().toString() + (now.getMonth() + 1).toString().padStart(2, '0') + now.getDate().toString().padStart(2, '0');
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const receiptNumber = `RL-${formattedDateCode}-${randomSuffix}`;

      let orderId = null;

      // 1. Save to Supabase if connected
      if (isDbConnected && supabase) {
        const orderRecord = {
          receipt_number: receiptNumber,
          customer_name: cName,
          customer_phone: cPhone,
          service_type: sType,
          table_number: tableNum,
          delivery_address: deliveryAddress,
          payment_method: payMethod,
          subtotal: totals.subtotal,
          service_charge: totals.serviceCharge,
          vat: totals.vat,
          grand_total: totals.grandTotal,
          status: 'paid'
        };

        // Insert order record
        const { data: orderData, error: orderError } = await supabase
          .from('orders')
          .insert([orderRecord])
          .select();

        if (orderError) throw orderError;
        if (!orderData || orderData.length === 0) throw new Error('เกิดข้อผิดพลาดในการรับข้อมูลออเดอร์หลังบันทึก');

        orderId = orderData[0].id;

        // Prepare order items
        const orderItemsRecords = cart.map(cartItem => ({
          order_id: orderId,
          menu_item_id: cartItem.item.id,
          quantity: cartItem.quantity,
          price: cartItem.item.price
        }));

        // Insert order items
        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItemsRecords);

        if (itemsError) throw itemsError;

        console.log('Order successfully synced to Supabase database. OrderID:', orderId);
      }

      // 2. Generate and open digital receipt modal
      closeCheckout();
      generateDigitalReceipt(receiptNumber, cName, cPhone, sType, tableNum, deliveryAddress, payMethod, totals);
      showToast('สั่งซื้อสำเร็จ! บันทึกข้อมูลลงฐานข้อมูล Supabase เรียบร้อย', 'success');

    } catch (error) {
      console.error('Checkout / Supabase Insertion Error:', error);
      showToast(`ไม่สามารถยืนยันคำสั่งซื้อได้: ${error.message}`, 'danger');
    } finally {
      placeBtn.disabled = false;
      placeBtn.innerHTML = originalBtnText;
    }
  });

  // Receipt Modal actions
  receiptCloseBtn.addEventListener('click', closeReceipt);
  receiptDoneBtn.addEventListener('click', resetAppAndShopAgain);
  receiptPrintBtn.addEventListener('click', () => {
    window.print();
  });
}

// Generate Receipt Logic
function generateDigitalReceipt(receiptNumber, name, phone, sType, tableNum, deliveryAddress, payMethod, totals) {
  // Service Type Friendly text
  let serviceText = 'ส่งถึงบ้าน (Delivery)';
  if (sType === 'dinein') {
    serviceText = `ทานที่ร้าน (โต๊ะ ${tableNum || 'ไม่ระบุ'})`;
  } else {
    serviceText = `เดลิเวอรี (ที่อยู่: ${deliveryAddress.substring(0, 30)}${deliveryAddress.length > 30 ? '...' : ''})`;
  }

  // Payment Method Friendly text
  let paymentText = 'เงินสด (Cash)';
  if (payMethod === 'qr') {
    paymentText = 'Thai QR PromptPay';
  } else if (payMethod === 'credit') {
    const cardNum = document.getElementById('card-number').value;
    const maskedCard = cardNum ? `บัตรเครดิต (*-${cardNum.substring(cardNum.length - 4)})` : 'บัตรเครดิต/เดบิต';
    paymentText = maskedCard;
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('th-TH', { year: 'numeric', month: '2-digit', day: '2-digit' });
  const timeStr = now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });

  // Populate HTML elements
  document.getElementById('receipt-id').textContent = `#${receiptNumber}`;
  document.getElementById('receipt-datetime').textContent = `${dateStr} ${timeStr}`;
  document.getElementById('receipt-cust-name').textContent = name;
  document.getElementById('receipt-cust-phone').textContent = phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  document.getElementById('receipt-service-type').textContent = serviceText;
  document.getElementById('receipt-payment-method').textContent = paymentText;

  // Items table population
  const receiptItemsBody = document.getElementById('receipt-items-body');
  receiptItemsBody.innerHTML = '';
  
  cart.forEach(cartItem => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="col-item">
        <strong>${cartItem.item.nameTh}</strong><br>
        <small style="color: #555;">${cartItem.item.nameEn}</small>
      </td>
      <td class="col-qty">${cartItem.quantity}</td>
      <td class="col-price">฿${(cartItem.item.price * cartItem.quantity).toFixed(2)}</td>
    `;
    receiptItemsBody.appendChild(tr);
  });

  // Populate totals
  document.getElementById('receipt-subtotal').textContent = `฿${totals.subtotal.toFixed(2)}`;
  document.getElementById('receipt-service-charge').textContent = `฿${totals.serviceCharge.toFixed(2)}`;
  document.getElementById('receipt-vat').textContent = `฿${totals.vat.toFixed(2)}`;
  document.getElementById('receipt-grand-total').textContent = `฿${totals.grandTotal.toFixed(2)}`;

  // Draw receipt Barcode
  drawBarcode(receiptNumber);

  // Open Receipt Modal
  receiptModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeReceipt() {
  receiptModal.classList.remove('open');
  document.body.style.overflow = '';
}

// Generate printable barcode in SVG
function drawBarcode(codeString) {
  const svg = document.getElementById('barcode');
  svg.innerHTML = ''; // reset content

  let val = 0;
  for (let i = 0; i < codeString.length; i++) {
    val += codeString.charCodeAt(i);
  }

  let currentX = 10;
  const barcodeWidth = 130;
  const numLines = 36;
  const svgWidth = 150;
  
  svg.appendChild(createBar(currentX, 2, 40)); currentX += 3;
  svg.appendChild(createBar(currentX, 1, 40)); currentX += 2;

  for (let i = 0; i < numLines; i++) {
    const thick = ((val + i * 7) % 3 === 0) ? 2 : 1;
    const space = ((val + i * 13) % 3 === 0) ? 2 : 1;
    
    svg.appendChild(createBar(currentX, thick, 40));
    currentX += thick + space;
    if (currentX >= barcodeWidth) break;
  }

  svg.appendChild(createBar(currentX, 2, 40)); currentX += 3;
  svg.appendChild(createBar(currentX, 1, 40));

  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.setAttribute('x', '75');
  text.setAttribute('y', '50');
  text.setAttribute('text-anchor', 'middle');
  text.setAttribute('font-size', '8px');
  text.setAttribute('font-family', 'monospace');
  text.textContent = codeString;
  svg.appendChild(text);
}

function createBar(x, width, height) {
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('x', x.toString());
  rect.setAttribute('y', '5');
  rect.setAttribute('width', width.toString());
  rect.setAttribute('height', height.toString());
  rect.setAttribute('fill', 'black');
  return rect;
}

// Reset entire session state to order again
function resetAppAndShopAgain() {
  cart = [];
  updateCartUI();
  closeReceipt();
  checkoutForm.reset();
  
  tableNumberGroup.classList.remove('hidden');
  deliveryAddressGroup.classList.add('hidden');
  tableNumSelect.setAttribute('required', '');
  deliveryAddressText.removeAttribute('required');

  paymentQr.classList.remove('hidden');
  paymentCredit.classList.add('hidden');
  paymentCash.classList.add('hidden');

  window.scrollTo({
    top: document.getElementById('menu-section').offsetTop - 120,
    behavior: 'smooth'
  });
}
