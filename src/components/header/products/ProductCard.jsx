export const ProductCard = ({ product }) => {
  const { title, image, description, price, rating } = product;
  
  return (
    <div className="product-card" style={{
      background: 'var(--bg-card)', padding: '15px', borderRadius: '12px', 
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column'
    }}>
      <img src={image} alt={title} style={{width: '100%', height: '200px', objectFit: 'contain'}} />
      <h4 style={{fontSize: '1rem', margin: '15px 0 10px'}}>{title.slice(0, 30)}...</h4>
      <p style={{fontSize: '0.8rem', flexGrow: 1}}>{description.slice(0, 70)}...</p>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{fontWeight: 'bold'}}>${price}</span>
        <span style={{fontSize: '0.8rem'}}>⭐ {rating?.rate || 'No rating'}</span>
      </div>
      <button 
        onClick={() => alert(title)}
        style={{marginTop: '15px', padding: '10px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer'}}
      >
        MORE
      </button>
    </div>
  );
};