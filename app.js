// ============================================
// CONFIGURACIÓN Y ESTADO
// ============================================

class HeladeriaApp {
    constructor() {
        // Precios (valores por defecto)
        this.precios = {
            '1_gusto': 1.00,
            '2_gustos': 1.80,
            '3_gustos': 2.50,
            '1_4kg': 3.00,
            '1_2kg': 6.00,
            '1kg': 11.00
        };

        // Carrito
        this.carrito = [];

        // Sabores
        this.sabores = [];

        // Ventas totales
        this.ventasTotales = 0.0;

        // Cargar datos del localStorage
        this.cargarDatos();

        // Inicializar interfaz
        this.inicializar();
    }

    // ============================================
    // ALMACENAMIENTO DE DATOS
    // ============================================

    cargarDatos() {
        try {
            console.log('Cargando datos del localStorage...');
            const datosGuardados = localStorage.getItem('heladeriaData');
            if (datosGuardados) {
                console.log('Datos encontrados en localStorage');
                const datos = JSON.parse(datosGuardados);
                this.precios = datos.precios || this.precios;
                this.sabores = datos.sabores || [];
                this.ventasTotales = datos.ventasTotales || 0.0;
                console.log('Sabores cargados desde localStorage:', this.sabores);
            } else {
                console.log('No se encontraron datos en localStorage');
            }

            // Si no hay sabores, usar valores por defecto
            if (this.sabores.length === 0) {
                console.log('Usando sabores por defecto');
                this.sabores = [
                    "Vainilla", "Chocolate", "Fresa", "Menta",
                    "Dulce de leche", "Coco", "Banana Split", "Frutilla a la crema"
                ];
                console.log('Sabores por defecto establecidos:', this.sabores);
                // Guardar los sabores por defecto en localStorage
                this.guardarDatos();
            }
        } catch (error) {
            console.error('Error al cargar datos:', error);
        }
    }

    guardarDatos() {
        try {
            const datos = {
                precios: this.precios,
                sabores: this.sabores,
                ventasTotales: this.ventasTotales
            };
            localStorage.setItem('heladeriaData', JSON.stringify(datos));
        } catch (error) {
            console.error('Error al guardar datos:', error);
        }
    }

    // ============================================
    // INICIALIZACIÓN
    // ============================================

    inicializar() {
        this.setupElementos();
        this.configurarEventos();
        this.actualizarUI();
    }

    setupElementos() {
        // Campos de precios
        this.elementos = {
            // Precios
            precio1Gusto: document.getElementById('precio1Gusto'),
            precio2Gustos: document.getElementById('precio2Gustos'),
            precio3Gustos: document.getElementById('precio3Gustos'),
            precio1_4: document.getElementById('precio1_4'),
            precio1_2: document.getElementById('precio1_2'),
            precio1kg: document.getElementById('precio1kg'),

            // Sabores
            inputSaborNuevo: document.getElementById('inputSaborNuevo'),
            listaSabores: document.getElementById('listaSabores'),

            // Tipo de helado
            tipoHeladoRadios: document.querySelectorAll('input[name="tipoHelado"]'),
            numSaboresRadios: document.querySelectorAll('input[name="numSabores"]'),
            tamanioPoteRadios: document.querySelectorAll('input[name="tamanioPote"]'),

            // Combos
            combo1: document.getElementById('combo1'),
            combo2: document.getElementById('combo2'),
            combo3: document.getElementById('combo3'),

            // Secciones
            seccionGustos: document.getElementById('seccionGustos'),
            seccionPotes: document.getElementById('seccionPotes'),

            // Tabla carrito
            tablaCarrito: document.getElementById('tablaCarrito'),
            cuerpoTabla: document.getElementById('cuerpoTabla'),
            carritoVacio: document.getElementById('carritoVacio'),

            // Botones
            btnGuardarCambios: document.getElementById('btnGuardarCambios'),
            btnAgregarSabor: document.getElementById('btnAgregarSabor'),
            btnAgregarCarrito: document.getElementById('btnAgregarCarrito'),
            btnFinalizarCompra: document.getElementById('btnFinalizarCompra'),
            btnVerVentas: document.getElementById('btnVerVentas'),
            btnVerVentasHeader: document.getElementById('btnVentasHeader'),
            btnVerVentasCompra: document.getElementById('btnVerVentasCompra'),
            btnImprimirTicket: document.getElementById('btnImprimirTicket'),
            btnImprimirTicketCompra: document.getElementById('btnImprimirTicketCompra'),
            btnGuardarPrecios: document.getElementById('btnGuardarPrecios'),

            // Tabs
            tabButtons: document.querySelectorAll('.tab-button'),
            tabContents: document.querySelectorAll('.tab-content'),

            // Modales
            modalConfirmacion: document.getElementById('modalConfirmacion'),
            modalInfo: document.getElementById('modalInfo'),
            modalError: document.getElementById('modalError'),
            modalResumen: document.getElementById('modalResumen'),

            btnConfirmarSi: document.getElementById('btnConfirmarSi'),
            btnConfirmarNo: document.getElementById('btnConfirmarNo'),
            btnCerrarInfo: document.getElementById('btnCerrarInfo'),
            btnCerrarError: document.getElementById('btnCerrarError'),
            btnCerrarResumen: document.getElementById('btnCerrarResumen'),
        };
    }

    configurarEventos() {
        // Botones de precios
        this.elementos.btnGuardarCambios.addEventListener('click', () => this.guardarPrecios());
        this.elementos.btnGuardarPrecios.addEventListener('click', () => this.guardarPrecios());

        // Botones de sabores
        this.elementos.btnAgregarSabor.addEventListener('click', () => this.agregarSabor());
        this.elementos.inputSaborNuevo.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.agregarSabor();
        });

        // Botones de carrito
        this.elementos.btnAgregarCarrito.addEventListener('click', () => this.agregarAlCarrito());
        this.elementos.btnFinalizarCompra.addEventListener('click', () => this.finalizarCompra());

        // Botones de ventas
        this.elementos.btnVerVentas.addEventListener('click', () => this.verVentasTotales());
        this.elementos.btnVerVentasHeader.addEventListener('click', () => this.verVentasTotales());
        this.elementos.btnVerVentasCompra.addEventListener('click', () => this.verVentasTotales());

        // Botones de impresión
        this.elementos.btnImprimirTicket.addEventListener('click', () => this.imprimirTicket());
        this.elementos.btnImprimirTicketCompra.addEventListener('click', () => this.imprimirTicket());

        // Tabs
        this.elementos.tabButtons.forEach((btn, index) => {
            btn.addEventListener('click', () => this.abrirTab(btn, index));
        });

        // Radio buttons de tipo de helado
        this.elementos.tipoHeladoRadios.forEach(radio => {
            radio.addEventListener('change', () => this.actualizarTipoProducto());
        });

        // Radio buttons de número de sabores
        this.elementos.numSaboresRadios.forEach(radio => {
            radio.addEventListener('change', () => this.actualizarEstadoSabores());
        });

        // Cerrar modales
        this.elementos.btnConfirmarNo.addEventListener('click', () => this.cerrarModal('confirmacion'));
        this.elementos.btnCerrarInfo.addEventListener('click', () => this.cerrarModal('info'));
        this.elementos.btnCerrarError.addEventListener('click', () => this.cerrarModal('error'));
        this.elementos.btnCerrarResumen.addEventListener('click', () => this.cerrarModal('resumen'));

        // Atajos de teclado
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.guardarPrecios();
            }
            if (e.ctrlKey && e.key === 'v') {
                e.preventDefault();
                this.verVentasTotales();
            }
            if (e.key === 'Delete') {
                this.eliminarItemSeleccionado();
            }
        });
    }

    actualizarUI() {
        console.log('Actualizando interfaz de usuario...');
        try {
            console.log('Actualizando campos de precios...');
            this.actualizarCamposPrecios();
            
            console.log('Actualizando lista de sabores...');
            this.actualizarListaSabores();
            
            console.log('Actualizando combos de sabores...');
            this.actualizarCombosSabores();
            
            console.log('Actualizando tipo de producto...');
            this.actualizarTipoProducto();
            
            console.log('Actualizando tabla del carrito...');
            this.actualizarTablaCarrito();
            
            console.log('Interfaz de usuario actualizada correctamente');
        } catch (error) {
            console.error('Error al actualizar la interfaz de usuario:', error);
        }
    }

    // ============================================
    // TABS
    // ============================================

    abrirTab(boton, index) {
        // Remover clase active de todos los botones y contenidos
        this.elementos.tabButtons.forEach(btn => btn.classList.remove('active'));
        this.elementos.tabContents.forEach(content => content.classList.remove('active'));

        // Agregar clase active al botón y contenido clickeado
        boton.classList.add('active');
        this.elementos.tabContents[index].classList.add('active');
    }

    // ============================================
    // PRECIOS
    // ============================================

    validarPrecio(valor) {
        let precioStr = valor.trim();
        if (!precioStr) {
            throw new Error('El precio no puede estar vacío');
        }

        // Standardize decimal separator to '.'
        precioStr = precioStr.replace(',', '.');

        const parts = precioStr.split('.');
        if (parts.length > 2) {
            // More than one dot, assume thousands separators
            // e.g., "1.500.50" -> "1500.50"
            const decimalPart = parts.pop();
            const integerPart = parts.join('');
            precioStr = integerPart + '.' + decimalPart;
        } else if (parts.length === 2) {
            // One dot. Could be "1.50" (decimal) or "1.000" (thousands)
            const decimalPart = parts[1];
            if (decimalPart.length === 3) {
                // Likely a thousands separator, e.g., "1.000" -> "1000"
                precioStr = parts.join('');
            }
        }

        const precio = parseFloat(precioStr);

        if (isNaN(precio)) {
            throw new Error('Formato de número no válido. Use punto o coma para decimales (ej: 1.50 o 1,50). Los miles se manejan automáticamente.');
        }

        if (precio <= 0) {
            throw new Error('El precio debe ser mayor a cero');
        }

        return precio;
    }

    actualizarCamposPrecios() {
        this.elementos.precio1Gusto.value = this.precios['1_gusto'].toFixed(2);
        this.elementos.precio2Gustos.value = this.precios['2_gustos'].toFixed(2);
        this.elementos.precio3Gustos.value = this.precios['3_gustos'].toFixed(2);
        this.elementos.precio1_4.value = this.precios['1_4kg'].toFixed(2);
        this.elementos.precio1_2.value = this.precios['1_2kg'].toFixed(2);
        this.elementos.precio1kg.value = this.precios['1kg'].toFixed(2);
    }

    guardarPrecios() {
        this.mostrarConfirmacion(
            '¿Estás seguro de que deseas actualizar los precios?',
            () => {
                try {
                    console.log('Iniciando validación de precios...');
                    
                    // Validar y actualizar precios
                    const precio1 = this.validarPrecio(this.elementos.precio1Gusto.value);
                    const precio2 = this.validarPrecio(this.elementos.precio2Gustos.value);
                    const precio3 = this.validarPrecio(this.elementos.precio3Gustos.value);
                    const precio1_4 = this.validarPrecio(this.elementos.precio1_4.value);
                    const precio1_2 = this.validarPrecio(this.elementos.precio1_2.value);
                    const precio1kg = this.validarPrecio(this.elementos.precio1kg.value);
                    
                    console.log('Precios validados:', {
                        '1_gusto': precio1,
                        '2_gustos': precio2,
                        '3_gustos': precio3,
                        '1_4kg': precio1_4,
                        '1_2kg': precio1_2,
                        '1kg': precio1kg
                    });
                    
                    // Actualizar objeto de precios
                    this.precios['1_gusto'] = precio1;
                    this.precios['2_gustos'] = precio2;
                    this.precios['3_gustos'] = precio3;
                    this.precios['1_4kg'] = precio1_4;
                    this.precios['1_2kg'] = precio1_2;
                    this.precios['1kg'] = precio1kg;

                    // Guardar datos en localStorage
                    this.guardarDatos();
                    console.log('Datos guardados en localStorage');
                    
                    // Actualizar campos visuales
                    this.actualizarCamposPrecios();
                    console.log('Campos de precios actualizados en UI');

                    this.mostrarInfo('✅ Precios actualizados correctamente');
                } catch (error) {
                    console.error('Error al guardar precios:', error);
                    this.mostrarError('❌ ' + (error.message || 'Error al guardar los precios'));
                }
            }
        );
    }

    // ============================================
    // SABORES
    // ============================================

    actualizarListaSabores() {
        console.log('Actualizando lista de sabores...');
        console.log('Elemento listaSabores:', this.elementos.listaSabores);
        console.log('Sabores a mostrar:', this.sabores);
        
        // Limpiar la lista
        if (this.elementos.listaSabores) {
            this.elementos.listaSabores.innerHTML = '';
            
            // Verificar si hay sabores para mostrar
            if (this.sabores && this.sabores.length > 0) {
                this.sabores.forEach((sabor, index) => {
                    const li = document.createElement('li');
                    li.innerHTML = `
                        <span>${sabor}</span>
                        <button type="button" data-index="${index}" class="btn-eliminar">✕</button>
                    `;
                    li.querySelector('button').addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.eliminarSabor(index);
                    });
                    this.elementos.listaSabores.appendChild(li);
                });
                console.log('Lista de sabores actualizada');
            } else {
                console.log('No hay sabores para mostrar');
                const li = document.createElement('li');
                li.textContent = 'No hay sabores disponibles';
                li.style.color = '#666';
                li.style.fontStyle = 'italic';
                this.elementos.listaSabores.appendChild(li);
            }
        } else {
            console.error('No se encontró el elemento listaSabores en el DOM');
        }
    }

    actualizarCombosSabores() {
        [this.elementos.combo1, this.elementos.combo2, this.elementos.combo3].forEach(combo => {
            const valorActual = combo.value;
            combo.innerHTML = '';
            this.sabores.forEach(sabor => {
                const option = document.createElement('option');
                option.value = sabor;
                option.textContent = sabor;
                combo.appendChild(option);
            });
            if (valorActual && this.sabores.includes(valorActual)) {
                combo.value = valorActual;
            }
        });
    }

    agregarSabor() {
        const sabor = this.elementos.inputSaborNuevo.value.trim();

        if (!sabor) {
            this.mostrarError('No se puede agregar un sabor vacío');
            return;
        }

        if (this.sabores.some(s => s.toLowerCase() === sabor.toLowerCase())) {
            this.mostrarInfo(`El sabor '${sabor}' ya existe`);
            return;
        }

        this.sabores.push(sabor);
        this.elementos.inputSaborNuevo.value = '';
        this.guardarDatos();
        this.actualizarListaSabores();
        this.actualizarCombosSabores();
        this.mostrarInfo(`Sabor '${sabor}' agregado correctamente`);
    }

    eliminarSabor(index) {
        const sabor = this.sabores[index];
        this.mostrarConfirmacion(
            `¿Estás seguro de que deseas eliminar el sabor '${sabor}'?`,
            () => {
                this.sabores.splice(index, 1);
                this.guardarDatos();
                this.actualizarListaSabores();
                this.actualizarCombosSabores();
            }
        );
    }

    // ============================================
    // COMPRA
    // ============================================

    actualizarTipoProducto() {
        const esGustos = document.querySelector('input[name="tipoHelado"]:checked').value === 'gustos';
        this.elementos.seccionGustos.style.display = esGustos ? 'block' : 'none';
        this.elementos.seccionPotes.style.display = esGustos ? 'none' : 'block';
    }

    actualizarEstadoSabores() {
        const numSabores = parseInt(document.querySelector('input[name="numSabores"]:checked').value);
        document.getElementById('grupo-combo2').style.display = numSabores >= 2 ? 'block' : 'none';
        document.getElementById('grupo-combo3').style.display = numSabores === 3 ? 'block' : 'none';
    }

    agregarAlCarrito() {
        try {
            const esGustos = document.querySelector('input[name="tipoHelado"]:checked').value === 'gustos';

            if (esGustos) {
                const numSabores = parseInt(document.querySelector('input[name="numSabores"]:checked').value);
                const sabor1 = this.elementos.combo1.value;
                let desc, precio;

                if (numSabores === 1) {
                    desc = `Helado 1 sabor: ${sabor1}`;
                    precio = this.precios['1_gusto'];
                } else if (numSabores === 2) {
                    const sabor2 = this.elementos.combo2.value;
                    desc = `Helado 2 sabores: ${sabor1}, ${sabor2}`;
                    precio = this.precios['2_gustos'];
                } else {
                    const sabor2 = this.elementos.combo2.value;
                    const sabor3 = this.elementos.combo3.value;
                    desc = `Helado 3 sabores: ${sabor1}, ${sabor2}, ${sabor3}`;
                    precio = this.precios['3_gustos'];
                }

                this.carrito.push({ descripcion: desc, precio: precio });
            } else {
                const tamanio = document.querySelector('input[name="tamanioPote"]:checked').value;
                let desc, precio;

                if (tamanio === '1_4') {
                    desc = 'Helado 1/4 Kg';
                    precio = this.precios['1_4kg'];
                } else if (tamanio === '1_2') {
                    desc = 'Helado 1/2 Kg';
                    precio = this.precios['1_2kg'];
                } else {
                    desc = 'Helado 1 Kg';
                    precio = this.precios['1kg'];
                }

                this.carrito.push({ descripcion: desc, precio: precio });
            }

            this.actualizarTablaCarrito();
            this.mostrarInfo('Producto agregado al carrito');
        } catch (error) {
            this.mostrarError(error.message);
        }
    }

    actualizarTablaCarrito() {
        this.elementos.cuerpoTabla.innerHTML = '';

        if (this.carrito.length === 0) {
            this.elementos.tablaCarrito.style.display = 'none';
            this.elementos.carritoVacio.style.display = 'block';
            return;
        }

        this.elementos.tablaCarrito.style.display = 'table';
        this.elementos.carritoVacio.style.display = 'none';

        this.carrito.forEach((item, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.descripcion}</td>
                <td>$${item.precio.toFixed(2)}</td>
                <td>
                    <button class="btn btn-danger btn-small" data-index="${index}">✕ Eliminar</button>
                </td>
            `;
            tr.querySelector('button').addEventListener('click', () => this.eliminarItem(index));
            this.elementos.cuerpoTabla.appendChild(tr);
        });
    }

    eliminarItem(index) {
        if (index >= 0 && index < this.carrito.length) {
            this.carrito.splice(index, 1);
            this.actualizarTablaCarrito();
        }
    }

    eliminarItemSeleccionado() {
        // Implementación si se necesita eliminar por tecla Delete
    }

    finalizarCompra() {
        if (this.carrito.length === 0) {
            this.mostrarInfo('No hay productos en el carrito');
            return;
        }

        const totalCompra = this.carrito.reduce((suma, item) => suma + item.precio, 0);
        this.ventasTotales += totalCompra;

        // Mostrar resumen
        let resumen = '<div class="resumen-contenido">';
        this.carrito.forEach(item => {
            resumen += `<p>${item.descripcion} - $${item.precio.toFixed(2)}</p>`;
        });
        resumen += `<p class="total">Total: $${totalCompra.toFixed(2)}</p>`;
        resumen += '</div>';

        this.mostrarResumen(resumen);

        // Limpiar carrito
        this.carrito = [];
        this.actualizarTablaCarrito();
        this.guardarDatos();
    }

    verVentasTotales() {
        this.mostrarInfo(`Las ventas acumuladas son: <strong>$${this.ventasTotales.toFixed(2)}</strong>`);
    }

    imprimirTicket() {
        if (this.carrito.length === 0) {
            this.mostrarError('No hay productos en el carrito para imprimir');
            return;
        }

        // Crear ventana de impresión
        const ventanaImpresion = window.open('', '_blank');
        const fecha = new Date().toLocaleDateString('es-ES') + ' ' + new Date().toLocaleTimeString('es-ES');

        let html = `
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <title>Ticket de Compra</title>
                <style>
                    body {
                        font-family: 'Courier New', monospace;
                        max-width: 400px;
                        margin: 0;
                        padding: 20px;
                        background-color: #f5f5f5;
                    }
                    .ticket {
                        background-color: white;
                        padding: 20px;
                        text-align: center;
                        border: 1px solid #ddd;
                    }
                    h1 {
                        margin: 0;
                        font-size: 18px;
                        font-weight: bold;
                    }
                    .separador {
                        border-top: 2px dashed #000;
                        margin: 10px 0;
                    }
                    .fecha {
                        font-size: 12px;
                        margin: 10px 0;
                    }
                    .producto {
                        text-align: left;
                        font-size: 12px;
                        margin: 8px 0;
                        display: flex;
                        justify-content: space-between;
                    }
                    .total {
                        font-weight: bold;
                        font-size: 16px;
                        margin: 15px 0;
                        text-align: right;
                    }
                    .pie {
                        font-size: 12px;
                        margin-top: 20px;
                        font-style: italic;
                    }
                    @media print {
                        body {
                            background-color: white;
                            padding: 0;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="ticket">
                    <h1>🍦 HELADERÍA DELICIAS 🍦</h1>
                    <div class="separador"></div>
                    <div style="font-weight: bold;">TICKET DE COMPRA</div>
                    <div class="separador"></div>
                    <div class="fecha">Fecha: ${fecha}</div>
                    <div class="separador"></div>
        `;

        this.carrito.forEach(item => {
            html += `
                <div class="producto">
                    <span>${item.descripcion}</span>
                    <span>$${item.precio.toFixed(2)}</span>
                </div>
            `;
        });

        const total = this.carrito.reduce((suma, item) => suma + item.precio, 0);
        html += `
                    <div class="separador"></div>
                    <div class="total">TOTAL: $${total.toFixed(2)}</div>
                    <div class="pie">
                        ¡Gracias por su compra!<br>
                        Vuelva pronto
                    </div>
                </div>
            </body>
            </html>
        `;

        ventanaImpresion.document.write(html);
        ventanaImpresion.document.close();
        
        // Esperar a que se cargue y luego imprimir
        setTimeout(() => {
            ventanaImpresion.print();
            ventanaImpresion.close();
        }, 250);

        this.mostrarInfo('Se abrió la ventana de impresión');
    }

    // ============================================
    // MODALES
    // ============================================

    mostrarConfirmacion(mensaje, callback) {
        document.getElementById('textoConfirmacion').textContent = mensaje;
        this.elementos.modalConfirmacion.classList.add('active');

        // Remover cualquier event listener anterior del botón Sí
        const btnSiNuevo = this.elementos.btnConfirmarSi.cloneNode(true);
        this.elementos.btnConfirmarSi.parentNode.replaceChild(btnSiNuevo, this.elementos.btnConfirmarSi);
        this.elementos.btnConfirmarSi = btnSiNuevo;

        const handler = () => {
            this.cerrarModal('confirmacion');
            try {
                callback();
            } catch (error) {
                this.mostrarError(error.message || 'Ocurrió un error');
            }
        };

        this.elementos.btnConfirmarSi.addEventListener('click', handler, { once: true });
    }

    mostrarInfo(mensaje) {
        document.getElementById('textoInfo').innerHTML = mensaje;
        this.elementos.modalInfo.classList.add('active');
    }

    mostrarError(mensaje) {
        document.getElementById('textoError').textContent = mensaje;
        this.elementos.modalError.classList.add('active');
    }

    mostrarResumen(contenido) {
        document.getElementById('contenidoResumen').innerHTML = contenido;
        this.elementos.modalResumen.classList.add('active');
    }

    cerrarModal(tipo) {
        const modales = {
            confirmacion: this.elementos.modalConfirmacion,
            info: this.elementos.modalInfo,
            error: this.elementos.modalError,
            resumen: this.elementos.modalResumen
        };
        if (modales[tipo]) {
            modales[tipo].classList.remove('active');
        }
    }

    // Cerrar modales al hacer click fuera
    setupModalEvents() {
        [this.elementos.modalConfirmacion, this.elementos.modalInfo, this.elementos.modalError, this.elementos.modalResumen].forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM completamente cargado, inicializando aplicación...');
    
    // Pequeño retraso para asegurar que todo el DOM esté listo
    setTimeout(() => {
        try {
            const app = new HeladeriaApp();
            app.setupModalEvents();
            
            // Forzar una actualización de la UI después de un pequeño retraso
            // para asegurar que todos los elementos del DOM estén listos
            setTimeout(() => {
                console.log('Forzando actualización de la UI...');
                app.actualizarUI();
                
                // Si después de 1 segundo aún no se ven los sabores, intentar de nuevo
                setTimeout(() => {
                    const listaSabores = document.getElementById('listaSabores');
                    if (listaSabores && listaSabores.children.length === 0) {
                        console.warn('La lista de sabores sigue vacía después de la inicialización, intentando nuevamente...');
                        app.actualizarListaSabores();
                    }
                }, 1000);
                
            }, 100);
        } catch (error) {
            console.error('Error al inicializar la aplicación:', error);
        }
    }, 100);
});
