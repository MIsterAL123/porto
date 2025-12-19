import { motion } from 'framer-motion'
import { Code2, Database, Layout, Server } from 'lucide-react'

const SkillList = ({ skills }) => {
  // Ikon untuk kategori skill
  const getIcon = (skillName) => {
    const name = skillName.toLowerCase()
    if (name.includes('html') || name.includes('css') || name.includes('tailwind')) {
      return <Layout className="w-8 h-8" />
    } else if (name.includes('javascript') || name.includes('react')) {
      return <Code2 className="w-8 h-8" />
    } else if (name.includes('node') || name.includes('git')) {
      return <Server className="w-8 h-8" />
    } else {
      return <Database className="w-8 h-8" />
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {skills.map((skill, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          className="card p-6 group cursor-pointer"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 group-hover:bg-primary-600 dark:group-hover:bg-primary-500 group-hover:text-white transition-colors">
              {getIcon(skill.name)}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {skill.name}
            </h3>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            {/* <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>Kemahiran</span>
              <span className="font-semibold">{skill.level}%</span>
            </div> */}
            {/* <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3, duration: 1 }}
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
              />
            </div> */}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default SkillList