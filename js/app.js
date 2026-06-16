// Función para simular el inicio de sesión
function iniciarSesion(){

    alert("Bienvenido al sistema Registrar");

}
// Arreglo para almacenar clientes
let clientes = [];

// Función para registrar clientes
function guardarCliente(){

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let cedula = document.getElementById("cedula").value;
    let telefono = document.getElementById("telefono").value;
    let correo = document.getElementById("correo").value;

    // Validar campos vacíos
    if(
        nombre === "" ||
        apellido === "" ||
        cedula === "" ||
        telefono === "" ||
        correo === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    // Crear objeto cliente
    let cliente = {
        nombre,
        apellido,
        cedula,
        telefono,
        correo
    };

    // Guardar en arreglo
    clientes.push(cliente);
    // Agregar cliente a la tabla
let tabla = document.querySelector("#tablaClientes tbody");

let fila = document.createElement("tr");

fila.innerHTML = `
    <td>${nombre}</td>
    <td>${apellido}</td>
    <td>${cedula}</td>
    <td>${telefono}</td>
    <td>${correo}</td>
`;

tabla.appendChild(fila);

    console.log(clientes);

    alert("Cliente registrado correctamente");

    // Limpiar formulario
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("cedula").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("correo").value = "";
}
// Arreglo para almacenar productos
let inventario = [];

// Función para agregar productos
function agregarProducto(){

    let codigo = document.getElementById("codigo").value;
    let repuesto = document.getElementById("repuesto").value;
    let cantidad = document.getElementById("cantidad").value;
    let precio = document.getElementById("precio").value;

    if(
        codigo === "" ||
        repuesto === "" ||
        cantidad === "" ||
        precio === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    let producto = {
        codigo,
        repuesto,
        cantidad,
        precio
    };

    inventario.push(producto);

    let tabla = document.querySelector("#tablaInventario tbody");

    let fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${codigo}</td>
        <td>${repuesto}</td>
        <td>${cantidad}</td>
        <td>$ ${precio}</td>
    `;

    tabla.appendChild(fila);

    alert("Producto agregado correctamente");

    document.getElementById("codigo").value = "";
    document.getElementById("repuesto").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";
}
// Función para generar factura
function generarFactura(){

    let cliente = document.getElementById("cliente").value;
    let producto = document.getElementById("producto").value;
    let cantidad = document.getElementById("cantidadFactura").value;
    let precio = document.getElementById("precioUnitario").value;

    if(
        cliente === "" ||
        producto === "" ||
        cantidad === "" ||
        precio === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    let total = cantidad * precio;

    document.getElementById("resultadoFactura").innerHTML = `
        <h3>Factura Generada</h3>

        <p><strong>Cliente:</strong> ${cliente}</p>

        <p><strong>Producto:</strong> ${producto}</p>

        <p><strong>Cantidad:</strong> ${cantidad}</p>

        <p><strong>Precio Unitario:</strong> $${precio}</p>

        <p><strong>Total:</strong> $${total}</p>
    `;
}
// Función para mostrar reporte
function mostrarReporte(){

    document.getElementById("reporteSistema").innerHTML = `
        <h3>Reporte General</h3>

        <p><strong>Total Clientes:</strong> ${clientes.length}</p>

        <p><strong>Total Productos:</strong> ${inventario.length}</p>

        <p><strong>Estado:</strong> Sistema Operativo</p>
    `;
}