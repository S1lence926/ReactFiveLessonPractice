export const Nav = () => (
  <nav style={{display: 'flex', gap: '20px', listStyle: 'none'}}>
    {['Home', 'Shop', 'About', 'Contact', 'Blog'].map(item => <li key={item}>{item}</li>)}
  </nav>
);