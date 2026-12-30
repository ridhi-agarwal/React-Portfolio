import file from '../../assets/logo.svg?raw'

// The mark without the empty space around it in the file. The browser tab icon is made from the same file.
const MARK = '2.18 45.45 52.53 69.59'
const paths = { __html: file.replace(/<\/?svg[^>]*>/g, '').replaceAll('fill="white"', 'fill="currentColor"') }

// Decoration: it always sits beside the name.
function Logo({ className }) {
  return <svg viewBox={MARK} aria-hidden="true" className={className} dangerouslySetInnerHTML={paths} />
}

export default Logo
