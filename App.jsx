import React from "react";
import MeteorSimulator from "./MeteorSimulator";
import useDarkMode from "./useDarkMode";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [theme, setTheme] = useDarkMode();

  return (
    <div className="w-full h-full bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-500">
      {/* BOTÓN CAMBIO DE TEMA CON ANIMACIÓN */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-3 rounded-full bg-gray-300 dark:bg-gray-700 shadow flex items-center justify-center w-12 h-12"
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === "dark" ? (
              <motion.span
                key="sun"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.4 }}
              >
                ☀️
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.4 }}
              >
                🌙
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* HERO con fondo de imagen */}
      <header
        className="relative text-left text-white h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center p-12">
          <h1 className="text-5xl font-bold">Meteor</h1>
          <h2 className="text-4xl font-light">madness</h2>
          <p className="mt-2">Detector de meteoritos</p>
          <div className="mt-4 flex gap-4">
            <a
              href="#simulador"
              className="px-5 py-2 bg-cyan-800 rounded-lg hover:bg-cyan-900 transition-all duration-300 hover:scale-105"
            >
              Ver simulación
            </a>
            <a
              href="#explorar"
              className="px-5 py-2 bg-gray-700 rounded-lg hover:bg-gray-800 transition-all duration-300 hover:scale-105"
            >
              Explorar sistema
            </a>
          </div>
        </div>
      </header>

      {/* FEATURES */}
      <section id="explorar" className="p-10 text-center">
        <h3 className="text-2xl font-bold">Capacidades de detección avanzadas</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Nuestra tecnología de vanguardia proporciona servicios integrales de
          seguimiento de meteoritos y predicción de impactos.
        </p>
        <div className="grid md:grid-cols-4 gap-6 mt-6">
          <div className="bg-gray-200 dark:bg-gray-700 p-6 rounded-lg">
            📡<br />
            Detección en tiempo real
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 p-6 rounded-lg">
            🎯<br />
            Predicción de impacto
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 p-6 rounded-lg">
            🧊<br />
            Simulación 3D
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 p-6 rounded-lg">
            🌐<br />
            Red global
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="bg-cyan-950 text-white text-center p-12">
        <h4 className="text-3xl font-bold text-blue-300">24/7</h4>
        <p>Monitoreo continuo</p>
        <h4 className="text-3xl font-bold text-blue-300 mt-6">+150</h4>
        <p>Estaciones globales</p>
        <h4 className="text-3xl font-bold text-blue-300 mt-6">99.8%</h4>
        <p>Precisión de detección</p>
      </div>

      {/* LIVE DATA */}
      <section className="p-10 bg-gray-100 dark:bg-gray-800 rounded-lg m-6">
        <h3 className="text-2xl font-bold">Datos de detección en vivo</h3>
        <p className="text-gray-600 dark:text-gray-300">
          Monitoreo en tiempo real de objetos cercanos a la Tierra y amenazas
          potenciales.
        </p>

        <div className="bg-white dark:bg-gray-700 p-4 mt-4 rounded-lg flex justify-between">
          <div>
            <p>
              <strong>2024 MX1</strong>
            </p>
            <p>Size: 150m | Distance: 2.3 AU</p>
          </div>
          <span className="text-green-600 font-bold">Low Risk</span>
        </div>

        <div className="bg-white dark:bg-gray-700 p-4 mt-4 rounded-lg flex justify-between">
          <div>
            <p>
              <strong>2024 NY7</strong>
            </p>
            <p>Size: 85m | Distance: 0.8 AU</p>
          </div>
          <span className="text-orange-400 font-bold">Medium Risk</span>
        </div>

        <div className="bg-white dark:bg-gray-700 p-4 mt-4 rounded-lg flex justify-between">
          <div>
            <p>
              <strong>2024 PQ3</strong>
            </p>
            <p>Size: 220m | Distance: 1.5 AU</p>
          </div>
          <span className="text-green-600 font-bold">Low Risk</span>
        </div>
      </section>

      {/* MAPA */}
      <section className="p-10">
        <h3 className="text-2xl font-bold mb-4">Global Coverage Map</h3>
        <iframe
          src="https://www.google.com/maps/embed?pb=!2m2!1sen!2sus!4v163301225"
          className="w-full h-80 rounded-lg"
          allowFullScreen
        ></iframe>
      </section>

      {/* SIMULADOR */}
      <section id="simulador" className="p-10 bg-gray-100 dark:bg-black">
        <h3 className="text-2xl font-bold mb-4">Simulador en tiempo real</h3>
        <MeteorSimulator />
      </section>

      {/* FOOTER */}
      <footer className="text-center p-6 bg-gray-200 text-gray-700 dark:bg-gray-900 dark:text-gray-400">
        © 2025 Estrellas BeyondSight | Todos los derechos reservados
      </footer>
    </div>
  );
}
