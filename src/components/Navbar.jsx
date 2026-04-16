import { useAppStore } from "../store/appStore"

function Navbar() {

    const { user, logout, theme, toggleTheme } = useAppStore();

  return (
    <nav>
        <span>Theme: {theme}</span>
        <button onClick={toggleTheme}>Toggle Theme</button>
        {user ? (
        <> 
        <span>Welcome, {user.name}!</span> 
        <button onClick={logout}>Logout</button> 
        </> 
        ) : (
            <span>Guest</span>
        )}
    </nav>
  )
}

export default Navbar