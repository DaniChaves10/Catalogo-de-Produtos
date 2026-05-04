import { useState, useEffect } from 'react';
import ProdutoCard from '../components/ProdutosCard';
import '../App.css'; 

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ nome: '', preco: '', imagem: '', descricao: '' });

  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        { id: 1, nome: "Produto Exemplo", preco: "99.90", imagem: "https://picsum.photos/200", descricao: "Uma descrição legal" }
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const novoProduto = { ...form, id: Date.now() };
    setProdutos([...produtos, novoProduto]);
    setForm({ nome: '', preco: '', imagem: '', descricao: '' }); 
  };

  return (
    <div className="container">
      <h1>Catálogo de Produtos</h1>

      <form onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
        <input name="preco" placeholder="Preço" value={form.preco} onChange={handleChange} required />
        <input name="imagem" placeholder="URL da imagem" value={form.imagem} onChange={handleChange} />
        <textarea name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} required />
        <button type="submit">Adicionar Produto</button>
      </form>

      <hr />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="lista-produtos">
          {produtos.length === 0 ? (
            <p>Nenhum produto cadastrado.</p>
          ) : (
            produtos.map((produto) => (
              <ProdutoCard key={produto.id} {...produto} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Home;