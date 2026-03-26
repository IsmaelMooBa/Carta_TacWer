// Base de datos de tacos
const tacos = [
    {
        id: 1,
        name: "Taco al Pastor",
        description: "Carne marinada con piña y cebolla",
        price: 2.50,
        category: "carne",
        emoji: "🌮"
    },
    {
        id: 2,
        name: "Taco de Carnitas",
        description: "Cerdo deshebrado tierno y jugoso",
        price: 2.75,
        category: "carne",
        emoji: "🍖"
    },
    {
        id: 3,
        name: "Taco de Barbacoa",
        description: "Res cocinada lentamente",
        price: 3.00,
        category: "carne",
        emoji: "🥩"
    },
    {
        id: 4,
        name: "Pollo Asado",
        description: "Pollo marinado y a las brasas",
        price: 2.50,
        category: "pollo",
        emoji: "🍗"
    },
    {
        id: 5,
        name: "Pollo Chipotle",
        description: "Pollo con salsa chipotle picante",
        price: 2.75,
        category: "pollo",
        emoji: "🌶️"
    },
    {
        id: 6,
        name: "Tacos de Camarón",
        description: "Camarones frescos a la mantequilla",
        price: 4.00,
        category: "pescado",
        emoji: "🦐"
    },
    {
        id: 7,
        name: "Tacos de Pescado",
        description: "Pescado blanco empanizado",
        price: 3.50,
        category: "pescado",
        emoji: "🐟"
    },
    {
        id: 8,
        name: "Tacos de Nopales",
        description: "Nopales a la parrilla",
        price: 2.00,
        category: "vegetariano",
        emoji: "🌵"
    },
    {
        id: 9,
        name: "Tacos de Champiñones",
        description: "Champiñones salteados con ajo",
        price: 2.25,
        category: "vegetariano",
        emoji: "🍄"
    },
    {
        id: 10,
        name: "Tacos de Queso Fundido",
        description: "Queso oaxaca derretido",
        price: 2.50,
        category: "vegetariano",
        emoji: "🧀"
    }
];

// Carrito
let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartItemsContainer = document.getElementById('cartItems');
const totalPriceSpan = document.getElementById('totalPrice');
const checkoutBtn = document.querySelector('.checkout-btn');

let currentFilter = 'todos';

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(tacos);
    setupEventListeners();
});

// Renderizar menú
function renderMenu(items) {
    menuGrid.innerHTML = '';
    
    if (items.length === 0) {
        menuGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: white; font-size: 1.2em;">No se encontraron tacos</p>';
        return;
    }

    items.forEach(taco => {
        const card = createTacoCard(taco);
        menuGrid.appendChild(card);
    });
}

// Crear tarjeta de taco
function createTacoCard(taco) {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
        <div class="card-image">${taco.emoji}</div>
        <div class="card-content">
            <h3 class="card-title">${taco.name}</h3>
            <p class="card-description">${taco.description}</p>
            <span class="card-category">${taco.category}</span>
            <div class="card-footer">
                <span class="card-price">$${taco.price.toFixed(2)}</span>
                <button class="add-btn" onclick="addToCart(${taco.id})">Agregar</button>
            </div>
        </div>
    `;
    return card;
}

// Agregar al carrito
function addToCart(tacoId) {
    const taco = tacos.find(t => t.id === tacoId);
    
    const existingItem = cart.find(item => item.id === tacoId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...taco,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${taco.name} agregado al carrito!`);
}

// Actualizar carrito
function updateCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        totalPriceSpan.textContent = '0.00';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-quantity">Cantidad: ${item.quantity}</div>
            </div>
            <span class="item-price">$${itemTotal.toFixed(2)}</span>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Eliminar</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    totalPriceSpan.textContent = total.toFixed(2);
}

// Eliminar del carrito
function removeFromCart(tacoId) {
    cart = cart.filter(item => item.id !== tacoId);
    updateCart();
    showNotification('Artículo eliminado del carrito');
}

// Configurar eventos
function setupEventListeners() {
    // Filtros
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterMenu();
        });
    });

    // Búsqueda
    searchInput.addEventListener('input', filterMenu);

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        alert(`¡Pedido realizado! Total: $${totalPriceSpan.textContent}\n\nGracias por tu compra en Taquería El Sabor`);
        cart = [];
        updateCart();
    });
}

// Filtrar menú
function filterMenu() {
    let filtered = tacos;

    // Filtro por categoría
    if (currentFilter !== 'todos') {
        filtered = filtered.filter(taco => taco.category === currentFilter);
    }

    // Filtro por búsqueda
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(taco => 
            taco.name.toLowerCase().includes(searchTerm) ||
            taco.description.toLowerCase().includes(searchTerm)
        );
    }

    renderMenu(filtered);
}

// Notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 2000);
}

// Animación de notificación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

    (function() {
        // Si el archivo externo no define 'imprimirMenu', creamos una versión funcional.
        if (typeof imprimirMenu !== 'function') {
            window.imprimirMenu = function() {
                // Pequeña mejora: antes de imprimir, aseguramos que el botón no interfiera visualmente
                const printBtn = document.querySelector('.print-btn');
                if (printBtn) {
                    printBtn.style.opacity = '0';
                    printBtn.style.visibility = 'hidden';
                }
                // Llamamos al diálogo de impresión del navegador
                window.print();
                
                // Restauramos el botón después de imprimir (o si se cancela)
                setTimeout(function() {
                    if (printBtn) {
                        printBtn.style.opacity = '';
                        printBtn.style.visibility = '';
                    }
                }, 500);
            };
        } else {
            // Si ya existe la función, la respetamos pero aseguramos que oculte el botón al imprimir
            const originalPrint = window.imprimirMenu;
            window.imprimirMenu = function() {
                const btn = document.querySelector('.print-btn');
                if (btn) {
                    btn.style.opacity = '0';
                    btn.style.visibility = 'hidden';
                }
                // Ejecutar la función original (definida en app.js)
                originalPrint();
                // Restaurar después de un breve tiempo (para cancelación o impresión múltiple)
                setTimeout(() => {
                    if (btn) {
                        btn.style.opacity = '';
                        btn.style.visibility = '';
                    }
                }, 800);
            };
        }
    })();