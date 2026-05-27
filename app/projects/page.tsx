export default function Projects() {
  const projects = [
    {
      title: "Portafolio personal",
      description: "Mi sitio web personal construido con Next.js y Tailwind CSS.",
      tech: ["Next.js", "Tailwind CSS", "TypeScript"],
      github: "https://github.com/TesterTesting",
      demo: "#",
    },
  ]

  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-20">
      <h1 className="text-4xl font-bold text-center mb-4">Mis proyectos</h1>
      <p className="text-gray-400 text-center mb-12">
        Algunos de los proyectos en los que he trabajado
      </p>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-purple-500 transition">
            <h2 className="text-xl font-bold mb-2">{project.title}</h2>
            <p className="text-gray-400 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span key={t} className="bg-purple-900 text-purple-300 text-sm px-3 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href={project.github} className="text-purple-400 hover:text-purple-300 text-sm transition">
                GitHub →
              </a>
              <a href={project.demo} className="text-gray-400 hover:text-white text-sm transition">
                Demo →
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}