import EditorialAbout from '../components/about/EditorialAbout'
import { useExplore } from '../motion/useExplore'

// The same content, told two ways. Without Explore's code, its visitors get the Editorial page in Explore's colours.
function AboutPage() {
  const explore = useExplore()
  return explore ? <explore.ExploreAbout /> : <EditorialAbout />
}

export default AboutPage
