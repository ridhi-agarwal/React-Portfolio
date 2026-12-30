/*
  An image with smaller versions for smaller screens.
  Images come from /content as { src, alt }, where src is an imported file. Import it with ?wide or
  ?phone (set up in vite.config.js) to get those versions made at build time.
  sizes says how wide the image is shown, so the browser can pick one.
*/
function Picture({ image, sizes, eager = false, className }) {
  const { src: file, alt } = image
  return (
    <img
      src={file.src}
      srcSet={file.srcset}
      sizes={sizes}
      alt={alt}
      width={file.w}
      height={file.h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  )
}

export default Picture
