// Tells the editor what vite-imagetools returns for these imports.
type BuiltImage = { src: string, srcset?: string, w: number, h: number }
declare module '*?wide' { const image: BuiltImage; export default image }
declare module '*?phone' { const image: BuiltImage; export default image }
declare module '*.jsx' { const component: import('react').ComponentType; export default component }
