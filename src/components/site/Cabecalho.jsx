/** Topo das páginas internas. */
const Cabecalho = ({ titulo, apoio }) => (
  <header className="mg-cabecalho">
    <div className="mg-largura">
      <h1>{titulo}</h1>
      {apoio ? <p>{apoio}</p> : null}
    </div>
  </header>
);

export default Cabecalho;
