// Mostrar productos del carrito desde localStorage
document.addEventListener("DOMContentLoaded", () => {
    const carritoItems = document.getElementById("carrito-items");
    const totalSpan = document.getElementById("total");
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let total = 0;

    if (carrito.length === 0) {
        carritoItems.innerHTML = "<p>Tu carrito está vacío.</p>";
    } else {
        carrito.forEach(producto => {
            const item = document.createElement("div");
            item.classList.add("item-carrito");
            item.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}" height="80">
                <div>
                    <h4>${producto.nombre}</h4>
                    <p>Precio: $${producto.precio} MXN</p>
                </div>
            `;
            carritoItems.appendChild(item);
            total += parseFloat(producto.precio);
        });
        totalSpan.textContent = `$${total.toFixed(2)} MXN`;
    }
});
