import { useState } from 'react';
import './App.css';

const sections = [
	{ id: 'inicio', label: 'Inicio' },
	{ id: 'quienes', label: 'Quienes Somos' },
	{ id: 'comprar', label: 'Cómo comprar' },
	{ id: 'envios', label: 'Envíos y devoluciones' },
	{ id: 'atencion', label: 'Atención al cliente' },
	{ id: 'contacto', label: 'Contacto' },
];


const productos = [
	{ id: 'anillos', nombre: 'ANILLOS', imagenes: [
		{ src: 'https://pandoracl.vtexassets.com/arquivos/ids/301326/198289CZ_1.png?v=638899418960700000' },
		{ src: 'https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/22136averasa2/diamond/diamond-sapphire_AAA/alloycolour/white.jpg', precio: '$32.000' }
	] },
	{ id: 'aros', nombre: 'AROS', imagenes: [
		{ src: 'https://pandoracl.vtexassets.com/arquivos/ids/306452/298427C01_1.png?v=638899458963000000', precio: '$18.000' },
		{ src: 'https://pandoracl.vtexassets.com/arquivos/ids/306546-300-300?v=638899463272630000&width=300&height=300&aspect=true', precio: '$22.000' }
	] },
	{ id: 'cadenas', nombre: 'CADENAS', imagenes: [
		{ src: 'https://misjoyas.cl/cdn/shop/files/C0229616P_1.jpg?v=1766532813&width=1100', precio: '$40.000' }
	] },
	{ id: 'colgantes', nombre: 'COLGANTES', imagenes: [
		{ src: 'https://misjoyas.cl/cdn/shop/files/D0416948P_1.jpg?v=1766531099&width=1100', precio: '$28.000' }
	] },
	{ id: 'conjuntos', nombre: 'CONJUNTOS', imagenes: [
		{ src: 'https://misjoyas.cl/cdn/shop/files/D0941717P_1.jpg?v=1766531592&width=750', precio: '$55.000' }
	] },
	{ id: 'cruces', nombre: 'CRUCES', imagenes: [
		{ src: 'https://misjoyas.cl/cdn/shop/files/CG09064826_1.jpg?v=1766531576&width=1100', precio: '$30.000' }
	] },
	{ id: 'piochas', nombre: 'PIOCHAS', imagenes: [
		{ src: 'https://misjoyas.cl/cdn/shop/files/P0705388P.jpg?v=1769022302', precio: '$20.000' }
	] },
	{ id: 'pulseras', nombre: 'PULSERAS', imagenes: [
		{ src: 'https://misjoyas.cl/cdn/shop/files/P0403698P_1.jpg?v=1766451583', precio: '$27.000' }
	] },
	{ id: 'tobillera', nombre: 'TOBILLERA', imagenes: [
		{ src: 'https://misjoyas.cl/cdn/shop/files/PU09070270.jpg?v=1767368949&width=1100', precio: '$19.000' }
	] },
];


function App() {
	const [activeSection, setActiveSection] = useState('inicio');
	const [selectedProducto, setSelectedProducto] = useState<string | null>(null);

	// Si está seleccionada una categoría de producto, mostrar galería de ese producto
	const productoActivo = productos.find(p => p.id === selectedProducto);

	return (
		<div className="app-container">
			<nav className="navbar">
				<div className="logo" style={{cursor: 'pointer'}} onClick={() => { setActiveSection('inicio'); setSelectedProducto(null); }}>Joyeria Moderna</div>
				<ul className="nav-links">
					{sections.map(sec => (
						<li key={sec.id} className={activeSection === sec.id ? 'active' : ''}>
							<button onClick={() => { setActiveSection(sec.id); setSelectedProducto(null); }}>{sec.label}</button>
						</li>
					))}
				</ul>
			</nav>
			<div className="main-layout">
				<aside className="sidebar">
					<h3>Catálogo</h3>
					<ul className="menu-productos">
						{productos.map(prod => (
							<li key={prod.id} className={selectedProducto === prod.id ? 'active' : ''}>
								<button onClick={() => { setSelectedProducto(prod.id); setActiveSection('inicio'); }}>{prod.nombre}</button>
							</li>
						))}
					</ul>
				</aside>
				<main className="main-content">
					{selectedProducto && productoActivo ? (
						<section className="galeria-producto">
							<h2>{productoActivo.nombre}</h2>
							<div className="galeria-imagenes">
								{productoActivo.imagenes.map((img, idx) => (
									<div key={idx} className="galeria-card">
										<img src={img.src} alt={productoActivo.nombre} className="galeria-img" />
										<div className="galeria-precio">{img.precio}</div>
									</div>
								))}
							</div>
						</section>
					) : (
						<>
							{activeSection === 'inicio' && (
								<section className="inicio-section">
									<h1>Bienvenido a Joyeria Moderna</h1>
									<p>
										En Joyeria Moderna nos especializamos en ofrecer piezas únicas, elegantes y de alta calidad para cada ocasión. Nuestra colección incluye anillos, aros, cadenas, colgantes, conjuntos, cruces, piochas, pulseras y tobilleras, cuidadosamente seleccionados para satisfacer todos los gustos y estilos.
									</p>
									<p>
										Nos apasiona la excelencia en el diseño y la atención personalizada. Cada joya es una expresión de arte y dedicación, ideal para regalar o para lucir en momentos especiales. Descubre nuestro catálogo y déjate sorprender por la variedad y el brillo de nuestras piezas.
									</p>
									<div className="catalogo">
										{productos.map(prod => (
											<div key={prod.id} className="producto-card" onClick={() => { setSelectedProducto(prod.id); setActiveSection('inicio'); }} style={{ cursor: 'pointer' }}>
												{prod.imagenes && prod.imagenes[0] ? (
													<img src={prod.imagenes[0].src} alt={prod.nombre} className="producto-img" />
												) : (
													<div className="producto-img-placeholder">{prod.nombre}</div>
												)}
												<div className="producto-nombre">{prod.nombre}</div>
											</div>
										))}
									</div>
								</section>
							)}
							{activeSection === 'quienes' && (
								<section>
									<h2>¿Quiénes Somos?</h2>
									<p>Somos una joyería dedicada a ofrecer calidad, diseño y atención personalizada.</p>
								</section>
							)}
							{activeSection === 'comprar' && (
								<section>
									<h2>¿Cómo comprar?</h2>
									<p>Selecciona tus productos favoritos y sigue el proceso de compra sencillo y seguro.</p>
								</section>
							)}
							{activeSection === 'envios' && (
								<section>
									<h2>Envíos y devoluciones</h2>
									<p>Realizamos envíos a todo el país. Consulta nuestra política de devoluciones para más información.</p>
								</section>
							)}
							{activeSection === 'atencion' && (
								<section>
									<h2>Atención al cliente</h2>
									<p>¿Tienes dudas? Nuestro equipo está listo para ayudarte en todo momento.</p>
								</section>
							)}
							{activeSection === 'contacto' && (
								<section>
									<h2>Contacto</h2>
									<p>Escríbenos a contacto@joyeriamoderna.com o completa nuestro formulario de contacto.</p>
								</section>
							)}
						</>
					)}
				</main>
			</div>
		</div>
	);
}

export default App;
