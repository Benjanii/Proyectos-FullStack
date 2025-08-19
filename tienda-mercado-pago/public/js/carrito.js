async function cargarProductos() {
    const res = await fetch("/api/products");
    const productos = await res.json();

    const contenedor = document.getElementById("productos");
    contenedor.innerHTML = "";

    productos.forEach(prod => {
        contenedor.innerHTML += `
            <div class="col-md-4">
                <div class="card">
                    <img src="${prod.image}" class="card-img-top" alt="${prod.name}">
                    <div class="card-body">
                        <h5 class="card-title">${prod.name}</h5>
                        <p>${prod.description}</p>
                        <p><strong>$${prod.price}</strong></p>
                        <button class="btn btn-primary" onclick='pagar(${JSON.stringify(prod)})'>Comprar</button>
                    </div>
                </div>
            </div>
        `;
    });
}

async function pagar(producto) {
    const res = await fetch("/api/payments/create_preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            items: [{ ...producto, quantity: 1 }]
        })
    });

    const data = await res.json();
    window.location.href = `https://www.mercadopago.com/checkout/v1/redirect?preference-id=${data.id}`;
}

cargarProductos();
