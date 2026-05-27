export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-20">
      <h1 className="text-4xl font-bold text-center mb-4">Contacto</h1>
      <p className="text-gray-400 text-center mb-12">
        ¿Tienes un proyecto en mente? Hablemos.
      </p>

      <div className="max-w-lg mx-auto flex flex-col gap-6">

        {/* Email */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center gap-4 hover:border-purple-500 transition">
          <div className="bg-purple-900 text-purple-300 text-xl px-4 py-3 rounded-lg">@</div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Email</p>
            <a href="mailto:itemos.aqp2@gmail.com" className="text-white hover:text-purple-400 transition">
              robertito_tu_terror@gmail.com
            </a>
          </div>
        </div>

        {/* GitHub */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center gap-4 hover:border-purple-500 transition">
          <div className="bg-purple-900 text-purple-300 text-xl px-4 py-3 rounded-lg">GH</div>
          <div>
            <p className="text-sm text-gray-400 mb-1">GitHub</p>
            <a href="https://github.com/TesterTesting" target="_blank" className="text-white hover:text-purple-400 transition">
              github.com/TesterTesting
            </a>
          </div>
        </div>

        {/* LinkedIn */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center gap-4 hover:border-purple-500 transition">
          <div className="bg-purple-900 text-purple-300 text-xl px-4 py-3 rounded-lg">in</div>
          <div>
            <p className="text-sm text-gray-400 mb-1">LinkedIn</p>
            <a href="#" target="_blank" className="text-white hover:text-purple-400 transition">
              Agregar tu LinkedIn aquí
            </a>
          </div>
        </div>

      </div>
    </main>
  )
}