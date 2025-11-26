import Produtos from "./components/Produtos"
import Historico from "./components/Historico"
import Desejos from "./components/Desejos"
const App = () => {
  return (
    <div>
      <h1>Mercado Tech</h1>
      <h2>Produtos em estoque:</h2>
      <Produtos nome="Smartphone" preco="1500" />
      <Produtos nome="Notebook" preco="3500" />
      <h2>Lista de desejos:</h2>
      <Desejos nome="Smartwatch" descricao="Relógio inteligente com monitoramento de saúde" preco="800" />
      <Desejos nome="Tablet" descricao="Tablet para leitura e navegação na internet" preco="1200" />
      <h2>Histórico de compras:</h2>
      <Historico nome="Fone de ouvido" data="15/03/2024" />
      <Historico nome="Teclado mecânico" data="22/04/2024" />
    </div>
  )
}
export default App