
import Header from './Header'
import NavBar from './NavBar'

function Layout({ children }) {
  return (
    <>
      <Header />
      <NavBar />

      <main>
        {children}
      </main>
    </>
  )
}

export default Layout
