let articulos = [
    { "codigo": 1, "descripcion": "mouse Inalámbrico", "precio": 25.99, "tipo": "Periféricos" },
    { "codigo": 2, "descripcion": "teclado Mecánico", "precio": 49.99, "tipo": "Periféricos" },
    { "codigo": 3, "descripcion": "Monitor 24 pulgadas", "precio": 179.99, "tipo": "Electrónica" },
    { "codigo": 4, "descripcion": "Disco duro externo 1TB", "precio": 89.99, "tipo": "Electrónica" },
    { "codigo": 5, "descripcion": "Auriculares con micrófono", "precio": 34.99, "tipo": "Periféricos" },
    { "codigo": 6, "descripcion": "Cable HDMI 2m", "precio": 12.99, "tipo": "Accesorios" },
    { "codigo": 7, "descripcion": "Cargador USB-C", "precio": 19.99, "tipo": "Accesorios" },
    { "codigo": 8, "descripcion": "lámpara LED de escritorio", "precio": 29.99, "tipo": "Mobiliario" },
    { "codigo": 9, "descripcion": "Silla ergonómica", "precio": 199.99, "tipo": "Mobiliario" },
    { "codigo": 10, "descripcion": "webcam Full HD", "precio": 69.99, "tipo": "Electrónica" },
    { "codigo": 11, "descripcion": "Tarjeta de memoria 128GB", "precio": 24.99, "tipo": "Accesorios" },
    { "codigo": 12, "descripcion": "Base para laptop ajustable", "precio": 39.99, "tipo": "Mobiliario" },
    { "codigo": 13, "descripcion": "Router WiFi 6", "precio": 129.99, "tipo": "Electrónica" },
    { "codigo": 14, "descripcion": "Impresora multifuncional", "precio": 249.99, "tipo": "Electrónica" },
    { "codigo": 15, "descripcion": "smartwatch deportivo", "precio": 59.99, "tipo": "Electrónica" },
    { "codigo": 16, "descripcion": "Cámara de seguridad inalámbrica", "precio": 99.99, "tipo": "Electrónica" },
    { "codigo": 17, "descripcion": "Micrófono de condensador", "precio": 74.99, "tipo": "Periféricos" },
    { "codigo": 18, "descripcion": "Controlador MIDI", "precio": 119.99, "tipo": "Periféricos" },
    { "codigo": 19, "descripcion": "altavoz Bluetooth Portátil", "precio": 45.99, "tipo": "Electrónica" },
    { "codigo": 20, "descripcion": "Kit de herramientas para PC", "precio": 18.99, "tipo": "Accesorios" }
  ]

// Ejercicio 1.1
function filtrarPorTipoYPrecio(arr, tipo, maxPrecio) {
  return arr.filter(item => item.tipo === tipo && item.precio <= maxPrecio);
}
console.log("Ejercicio 1.1: ", filtrarPorTipoYPrecio(articulos, "Electrónica", 100));


// Ejercicio 1.2
function mayusculasDesc(array) {
  return array.map(articulo => {
    let desc = articulo.descripcion;
    articulo.descripcion = desc.charAt(0).toUpperCase() + desc.slice(1).toLowerCase();
    return articulo;
  });
}
console.log("Ejercicio 1.2:", mayusculasDesc(articulos));

// Ejercicio 1.3
function contieneCadena(array, cadena) {
  const cadenaLower = cadena.toLowerCase();
  return array.filter(articulo => articulo.descripcion.toLowerCase().includes(cadenaLower));
}

console.log("Ejercicio 1.3:", contieneCadena(articulos, "condensador"));

// Ejercicio 1.4
function resumenPorTipo(arr, tipo) {
  const filtrados = arr.filter(item => item.tipo === tipo);
  const cantidad = filtrados.length;
  const total = filtrados.reduce((sum, item) => sum + item.precio, 0);
  const promedio = cantidad ? (total / cantidad).toFixed(2) : 0;
  return { cantidad, preciomedio: Number(promedio) };
}
console.log("Ejercicio 1.4:", resumenPorTipo(articulos, "Electrónica"));


// Ejercicio 1.5
function ordenarPorPrecio(arr, ascendente = true) {
  return [...arr].sort((a, b) => ascendente ? a.precio - b.precio : b.precio - a.precio);
}

console.log("Ejercicio 1.5 ascendente:", ordenarPorPrecio(articulos, true));
console.log("Ejercicio 1.5 descendente:", ordenarPorPrecio(articulos, false));

