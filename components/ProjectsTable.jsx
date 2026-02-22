import { projects } from "@/lib/projects";

export default function ProjectsTable() {
  return (
    <section id="projects" className="py-24 bg-black px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-4xl font-bold mb-12">
          Projects
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/20 text-gray-400">
                <th className="py-4">Project</th>
                <th>Tech Stack</th>
                <th>Live</th>
                <th>GitHub</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((project, index) => (
                <tr
                  key={index}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  <td className="py-4 text-white">{project.name}</td>
                  <td className="text-gray-400">{project.tech}</td>
                  <td>
                    <a
                      href={project.live}
                      target="_blank"
                      className="text-blue-400 hover:underline"
                    >
                      Live
                    </a>
                  </td>
                  <td>
                    <a
                      href={project.github}
                      target="_blank"
                      className="text-green-400 hover:underline"
                    >
                      Code
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}