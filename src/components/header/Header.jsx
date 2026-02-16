
import { Logo } from "./Logo.jsx";
import { Nav } from "./Nav.jsx";
import { ToggleThemeButton } from "./ToggleThemeButton.jsx";

export const Header = ({ theme, setTheme }) => (
  <header style={{
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '20px', 
    borderBottom: '1px solid #ccc'
  }}>
    <Logo />
    <Nav />
    <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
      <div style={{width: '30px', height: '30px', background: '#ccc', borderRadius: '50%'}}></div>
      <ToggleThemeButton theme={theme} setTheme={setTheme} />
    </div>
  </header>
);