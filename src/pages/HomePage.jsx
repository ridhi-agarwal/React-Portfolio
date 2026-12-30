import EditorialHome from '../components/home/EditorialHome'
import { useExplore } from '../motion/useExplore'

// The same content, told two ways. If Explore's code can't load, its visitors get the Editorial page in Explore's colours.
function HomePage() {
  const explore = useExplore()
  return explore ? <explore.ExploreHome /> : <EditorialHome />
}

export default HomePage
