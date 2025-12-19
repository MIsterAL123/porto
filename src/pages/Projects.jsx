import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import { profile } from '../data/profile'

const Projects = () => {
  return (
    <>
      <Helmet>
        <title>Proyek - {profile.name}</title>
        <meta name="description" content="Portfolio proyek yang telah saya kerjakan" />
      </Helmet>

      <section className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="section-title">Proyek Saya</h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              Berikut adalah beberapa proyek yang telah saya kerjakan dengan berbagai teknologi
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {profile.projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="card p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Tertarik Bekerja Sama?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Saya terbuka untuk proyek freelance dan kolaborasi. Mari wujudkan ide Anda menjadi kenyataan!
              </p>
              <button
                onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) {
                    const offsetTop = element.offsetTop - 80
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' })
                  }
                }}
                className="btn-primary inline-block"
              >
                Hubungi Saya
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Projects