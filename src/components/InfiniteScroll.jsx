import { useState } from 'react'
import { useMotionOn } from '../motion/useMotionOn'
import Icon from './Icon'
import css from '../assets/akar-icons_css-fill.svg';
import java from '../assets/la_java.svg';
import javascript from '../assets/ri_javascript-fill.svg';
import html from '../assets/akar-icons_html-fill.svg';
import unity from '../assets/bi_unity.svg';
import reac from '../assets/hugeicons_react.svg';
import git from '../assets/mdi_github.svg';
import springboot from '../assets/simple-icons_springboot.svg';
import sql from '../assets/simple-icons_mysql.svg';
import figma from '../assets/solar_figma-bold-duotone.svg';
import docker from '../assets/lineicons_docker.svg';

const TOOLS = [
  ['CSS', css],
  ['Java', java],
  ['HTML', html],
  ['JavaScript', javascript],
  ['Unity', unity],
  ['React', reac],
  ['GitHub', git],
  ['Spring Boot', springboot],
  ['MySQL', sql],
  ['Figma', figma],
  ['Docker', docker],
]

function InfiniteScroll() {
  const motionOn = useMotionOn()
  const [paused, setPaused] = useState(false)

  if (!motionOn) {
    return (
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-10 px-4 py-4">
        {TOOLS.map(([name, src]) => (
          <Icon key={name} src={src} label={name} className="size-16" />
        ))}
      </div>
    )
  }

  return (
    <div className="py-4 text-center">
    <div className="w-full overflow-x-hidden whitespace-nowrap">
      <div className="inline-block animate-scroll" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
        {TOOLS.map(([name, src]) => (
          <Icon key={name} src={src} label={name} className="mx-8 size-24" />
        ))}
        {/* Second copy keeps the loop seamless, so screen readers skip it. */}
        {TOOLS.map(([name, src]) => (
          <Icon key={name} src={src} className="mx-8 size-24" />
        ))}
      </div>
    </div>
      <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}
        className="btn btn-secondary mt-4">
        Pause the icons
      </button>
    </div>
  );
}

export default InfiniteScroll;
