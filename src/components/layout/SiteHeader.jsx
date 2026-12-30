import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { site } from '../../lib/content'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import ModeSwitch from './ModeSwitch'
import MotionSwitch from './MotionSwitch'
import PageContainer from './PageContainer'
import SiteNav from './SiteNav'

function useScrolledPast(distance) {
  const [past, setPast] = useState(() => window.scrollY > distance)
  useEffect(() => {
    const check = () => setPast(window.scrollY > distance)
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [distance])
  return past
}

function SiteHeader() {
  const scrolled = useScrolledPast(8)
  return (
    <header className={`sticky top-0 z-sticky border-b bg-canvas/85 backdrop-blur-md ${scrolled ? 'border-subtle' : 'border-transparent'}`}>
      <PageContainer className="flex min-h-16 items-center gap-2 md:gap-4 lg:gap-8">
        <Link to="/" onClick={() => window.scrollTo(0, 0)} className="mr-auto inline-flex min-h-11 items-center gap-2.5 rounded-small font-heading text-control leading-tight font-bold md:text-body">
          <Logo className="hidden h-9 w-auto shrink-0 text-accent sm:block" />
          {/* Two lines on phones, where there isn't room for one. The very smallest screens show the name only. */}
          <span className="w-min md:w-auto">{site.name}</span>
        </Link>
        <SiteNav className="hidden gap-5 md:flex lg:gap-7" linkClass="text-control font-medium" />
        <MotionSwitch className="hidden w-24 md:inline-flex lg:w-auto" />
        <ModeSwitch />
        <MobileMenu />
      </PageContainer>
    </header>
  )
}

export default SiteHeader
