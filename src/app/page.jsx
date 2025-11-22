"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container my-5 fade-in home-page">
      <div className="text-center mb-5">
        <h1 className="display-4 neon-title">Bienvenido a JS Store</h1>
        <p className="lead neon-text">
          Compra, vende e intercambia productos y servicios dentro de la comunidad universitaria
        </p>

        <Link href="/products" className="btn neon-btn btn-lg mt-3">
          Ver Productos
        </Link>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="neon-card text-center">
            <h5>Libros</h5>
            <p>Compra y vende libros de tus cursos.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="neon-card text-center">
            <h5>Accesorios</h5>
            <p>Encuentra accesorios útiles y gadgets.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="neon-card text-center">
            <h5>Servicios</h5>
            <p>Ofrece o solicita servicios entre estudiantes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
