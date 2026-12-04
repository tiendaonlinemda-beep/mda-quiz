/* ============================================================
   PROMOCIONES BANCARIAS + DISPONIBILIDAD Y ENVIO - Mascotas de la Abadia
   Cargado 100% via Codigo Externo (Configuracion > Codigos
   externos > Para la tienda). No depende de archivos del tema.

   Inserta dos items dentro del acordeon de la pagina de producto
   (#hg-acordeon-producto):
     1. "Promociones bancarias" - justo despues de "Descripcion"
     2. "Disponibilidad y envio" - al final del acordeon

   El acordeon del tema maneja los clicks por delegacion de
   eventos sobre document, asi que estos items se abren/cierran
   igual que los demas sin necesidad de JS adicional.

   Para actualizar el contenido, editar el HTML de
   CONTENIDO_PROMOCIONES o CONTENIDO_ENVIO mas abajo y volver a
   pegar este archivo en el repo / purgar jsDelivr.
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

	var CONTENIDO_ENVIO =
		'<p class="hg-acordeon-subtitulo">Retiro sin cargo en nuestras sucursales (CABA)</p>' +
		'<ul>' +
		'<li>Av. Cabildo 505</li>' +
		'<li>Av. Jorge Newbery 1761</li>' +
		'</ul>' +
		'<p class="hg-acordeon-subtitulo">Envío a todo el país</p>' +
		'<p>Hacemos envíos con Andreani a cualquier punto del país.</p>' +
		'<p class="hg-acordeon-subtitulo">Envío rápido con e-Pick (CABA, GBA, Córdoba y Rosario)</p>' +
		'<p>En estas zonas también podés elegir e-Pick: entrega en 24 horas (en el día si tu domicilio está en CABA), de 48 a 72 horas entre ciudades, y de 96 a 120 horas hábiles para el resto de la provincia de Buenos Aires.</p>' +
		'<p class="hg-acordeon-subtitulo">Envío el mismo día en CABA</p>' +
		'<p>Si estás en CABA, también podés elegir motomensajería, con entrega en el día.</p>';

	function crearItem(titulo, contenidoHtml) {
		var item = document.createElement('div');
		item.className = 'hg-acordeon-item';
		item.innerHTML =
			'<button class="hg-acordeon-header" type="button" aria-expanded="false">' +
			'<span class="hg-acordeon-flecha" aria-hidden="true">&#9654;</span>' +
			'<span class="hg-acordeon-titulo">' + titulo + '</span>' +
			'</button>' +
			'<div class="hg-acordeon-panel">' +
			'<div class="hg-acordeon-contenido">' + contenidoHtml + '</div>' +
			'</div>';
		return item;
	}

	function yaExiste(acordeon, titulo) {
		return !!Array.prototype.find.call(
			acordeon.querySelectorAll('.hg-acordeon-titulo'),
			function (el) { return el.textContent.trim() === titulo; }
		);
	}

	function insertarItems() {
		var acordeon = document.getElementById('hg-acordeon-producto');
		if (!acordeon) return;

		// Promociones bancarias: justo despues del primer item (Descripcion)
		if (!yaExiste(acordeon, 'Promociones bancarias')) {
			var itemPromos = crearItem('Promociones bancarias', CONTENIDO_PROMOCIONES);
			var items = acordeon.querySelectorAll(':scope > .hg-acordeon-item');
			if (items.length > 0) {
				items[0].insertAdjacentElement('afterend', itemPromos);
			} else {
				acordeon.appendChild(itemPromos);
			}
		}

		// Disponibilidad y envio: siempre al final
		if (!yaExiste(acordeon, 'Disponibilidad y envío')) {
			var itemEnvio = crearItem('Disponibilidad y envío', CONTENIDO_ENVIO);
			acordeon.appendChild(itemEnvio);
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', insertarItems);
	} else {
		insertarItems();
	}
})();
