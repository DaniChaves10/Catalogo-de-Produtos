function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="card-produto" style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
      <img 
        src={imagem || 'https://via.placeholder.com/150'} 
        alt={nome} 
        style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }} 
      />
      <h3 style={{ margin: '10px 0' }}>{nome}</h3>
      <p style={{ color: '#666', fontSize: '14px' }}>{descricao}</p>
      <p style={{ fontWeight: 'bold', color: '#2ecc71' }}>R$ {preco}</p>
    </div>
  );
}

export default ProdutoCard;