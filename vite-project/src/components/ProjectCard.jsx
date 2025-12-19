export default function ProjectCard({ title, description, tech, image }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-600 text-sm mt-2">{description}</p>

        <div className="flex gap-2 mt-4 flex-wrap">
          {tech.map((item, index) => (
            <span
              key={index}
              className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
