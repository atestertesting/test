export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white px-6">

      {/* Saludo */}
      <p className="text-lg text-purple-400 mb-2">
        Hola, mi nombre es
      </p>

      {/* Tu nombre */}
      <h1 className="text-5xl font-bold mb-4 text-white">
        Roberto Quispe Mamani
      </h1>

      {/* Tu rol */}
      <h2 className="text-2xl text-gray-400 mb-6">
        Traficador
      </h2>

      {/* Descripción corta */}
      <p className="text-gray-400 text-center max-w-lg mb-10">
        Apasionado por obtener tu Iphone legalmente para un mejor uso en mi manos.
        Actualmente aprendiz en el mundo del trueque.
      </p>

      {/* Botones */}
      <div className="flex gap-4">
        <a
          href="/projects"
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition"
        >
          Ver proyectos
        </a>
        <a
          href="/contact"
          className="border border-gray-600 hover:border-purple-400 text-gray-300 px-6 py-3 rounded-lg font-medium transition"
        >
          Contacto
        </a>
      </div>

    </main>
  )
}