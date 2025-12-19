import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, Clock } from 'lucide-react'

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="card overflow-hidden group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={experience.image}
          alt={experience.company}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay with Type Badge */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
              {experience.type}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {experience.title}
            </h3>
            <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold mb-2">
              <Briefcase className="w-4 h-4" />
              <span>{experience.company}</span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
            <Calendar className="w-4 h-4" />
            <span>{experience.period}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{experience.location}</span>
          </div>
        </div>

        {/* Description */}
        <ul className="space-y-2">
          {experience.description.map((desc, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + idx * 0.05, duration: 0.4 }}
              className="flex items-start gap-2 text-gray-600 dark:text-gray-400 text-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400 mt-1.5 flex-shrink-0"></span>
              <span>{desc}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default ExperienceCard