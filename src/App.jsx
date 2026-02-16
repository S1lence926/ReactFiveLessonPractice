import "./App.css";
import { Header } from "./components/header/Header.jsx";
import { SearchBar } from "./components/header/products/SearchBar.jsx"; 
import { ProductCard } from "./components/header/products/ProductCard.jsx";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [loading, setLoading] = useState(true);

  // useEffect №1: Загрузка товаров
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        const top8 = data.slice(0, 8);
        setProducts(top8);
        setFilteredProducts(top8);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  // useEffect №2: Сохранение темы
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Логика поиска
  const handleSearch = (query) => {
    const lowerQuery = query.toLowerCase();
    const filtered = products.filter(p => 
      p.title.toLowerCase().includes(lowerQuery) || 
      p.description.toLowerCase().includes(lowerQuery)
    );
    setFilteredProducts(filtered);
  };

  return (
    <div className="App">
      <Header theme={theme} setTheme={setTheme} />
      
      <main className="container">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px'}}>
          <h2>Products</h2>
        </div>
        
        <SearchBar onSearch={handleSearch} />

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div style={{
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
            gap: '25px',
            paddingBottom: '50px'
          }}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => <ProductCard key={product.id} product={product} />)
            ) : (
              <p>No products found.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;