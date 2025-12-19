import ProjectCard from '../components/ProjectCard'
import img from '../assets//projects/design.jpg'
import portfolio from '../assets//projects/portofolio.png'


export default function Projects() {
  const projects = [
    {
      title: 'Website Portofolio',
      description: 'SPA menggunakan React Router dan Tailwind.',
      tech: ['React', 'Vite', 'Tailwind'],
      image: portfolio
    },
    {
      title: 'Design UI/UX',
      description: 'Tampilan pada aplikasi',
      tech: ['Figma'],
      image: img
    }
  ]

  return (
    <section className="py-20">
      <h1 className="text-3xl font-bold mb-10">Proyek Saya</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  )
}
