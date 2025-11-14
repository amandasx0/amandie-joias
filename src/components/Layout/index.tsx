type LayoutProps = {
  children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="container-default">
            {children}
        </div>
    )
}

export default Layout;