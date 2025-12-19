import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import { profile } from '../data/profile'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>{profile.name} - Portfolio</title>
        <meta name="description" content={profile.about} />
      </Helmet>
      
      <Hero />
    </>
  )
}

export default Home