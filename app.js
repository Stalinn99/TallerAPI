const API_URL = "https://dummyjson.com/products"
const consultar = document.getElementById("consultar")
const mensjae = document.getElementById("mensaje")
const contenedor = document.getElementById("productos")

async function obtenerProductos() {
    contenedor.replaceChildren()
    mensaje.textContent = "Cargando espere nomas"
    try {
        const respuesta = await fetch(`${API_URL}?limit=5`)
        mensaje.textContent = ""
        if (!respuesta.ok) {
            throw new Error(`Código ${respuesta.status}`)
        }
        const datos = await respuesta.json()
        datos.products.forEach((producto) => {
            const tarjeta = document.createElement("div")
            tarjeta.className = "tarjeta"
            const nombre = document.createElement("h2")
            nombre.textContent = producto.title
            const categoria = document.createElement("p")
            categoria.textContent = `Categoría: ${producto.category}`
            const precio = document.createElement("p")
            precio.className = "precio"
            precio.textContent = `$${producto.price}`
            tarjeta.append(nombre, categoria, precio)
            contenedor.append(tarjeta)
        })
    } catch (error) {
        mensaje.textContent = `Ocurrio un error: ${error.message}`
    }
}
consultar.addEventListener("click", obtenerProductos)