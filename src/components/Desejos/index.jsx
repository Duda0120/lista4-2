const Desejos = (props) => {
  return (
    <div>
        <h3>{props.nome}</h3>
        <p>Descrição: {props.descricao}</p>
        <p>Preço: R$ {props.preco}</p>
    </div>
  )
}
export default Desejos