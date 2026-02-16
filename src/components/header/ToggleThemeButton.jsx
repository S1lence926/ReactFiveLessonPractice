export const ToggleThemeButton = ({theme, setTheme}) => {
    const togleTheme = () => {
        const newTheme = theme === 'lighy' ? 'dark' : 'light';
        setTheme(newTheme)
    }
 return (
    <button onClick={toggle} style={{cursor: 'pointer', padding: '5px 10px'}}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
};
