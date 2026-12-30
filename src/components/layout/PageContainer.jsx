// The width and side padding every page shares.
function PageContainer({ as: Tag = 'div', className = '', children, ...rest }) {
  return <Tag className={`mx-auto w-full max-w-[1200px] px-6 md:px-8 ${className}`} {...rest}>{children}</Tag>
}

export default PageContainer
