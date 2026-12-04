/* ============================================================
   PROMOCIONES BANCARIAS - Mascotas de la Abadia
   Cargado 100% via Codigo Externo (Configuracion > Codigos
   externos > Para la tienda). No depende de archivos del tema.

   Inserta el item "Promociones bancarias" dentro del acordeon
   de la pagina de producto (#hg-acordeon-producto), como
   segundo item (entre "Descripcion" y "Disponibilidad y envio").
   El acordeon del tema maneja los clicks por delegacion de
   eventos sobre document, asi que este item se abre/cierra
   igual que los demas sin necesidad de JS adicional.

   Para actualizar las promociones, editar el HTML de
   CONTENIDO_PROMOCIONES mas abajo y volver a pegar este
   archivo en el repo / purgar jsDelivr.
   ============================================================ */
(function () {
	var CONTENIDO_PROMOCIONES =
		'<p class="hg-acordeon-subtitulo">BBVA — abonando con OpenPay</p>' +
		'<p>Tarjeta de crédito BBVA, Visa o Mastercard.</p>' +
		'<ul>' +
		'<li><strong>Martes y Jueves:</strong> 30% de reintegro, pagando en un pago (no en cuotas). Tope: $12.000 por cuenta, por mes.</li>' +
		'<li><strong>Viernes y Sábados:</strong> 3 cuotas sin interés.</li>' +
		'</ul>' +
		'<p class="hg-acordeon-subtitulo">Banco Galicia — abonando con Nave (QR, Link de pago, Tienda online)</p>' +
		'<p>Tarjeta de crédito o débito Galicia Visa o Mastercard.</p>' +
		'<ul>' +
		'<li><strong>Jueves:</strong> 30% de descuento. Tope: $15.000 por cliente, por mes.</li>' +
		'</ul>' +
		'<p class="hg-acordeon-nota">Promociones vigentes hasta el 31/12/2026. Consultá términos y condiciones en la app de tu banco.</p>';

	function insertarPromociones() {
		var acordeon = document.getElementById('hg-acordeon-producto');
		if (!acordeon) return;

		// Evita duplicados si el script corre mas de una vez
		var existente = Array.prototype.find.call(
			acordeon.querySelectorAll('.hg-acordeon-titulo'),
			function (el) { return el.textContent.trim() === 'Promociones bancarias'; }
		);
		if (existente) return;

		var item = document.createElement('div');
		item.className = 'hg-acordeon-item';
		item.innerHTML =
			'<button class="hg-acordeon-header" type="button" aria-expanded="false">' +
			'<span class="hg-acordeon-flecha" aria-hidden="true">&#9654;</span>' +
			'<span class="hg-acordeon-titulo">Promociones bancarias</span>' +
			'</button>' +
			'<div class="hg-acordeon-panel">' +
			'<div class="hg-acordeon-contenido">' + CONTENIDO_PROMOCIONES + '</div>' +
			'</div>';

		var items = acordeon.querySelectorAll(':scope > .hg-acordeon-item');
		if (items.length > 0) {
			// Se inserta despues del primer item (Descripcion)
			items[0].insertAdjacentElement('afterend', item);
		} else {
			acordeon.appendChild(item);
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', insertarPromociones);
	} else {
		insertarPromociones();
	}
})();
