/** Botão de envio com o aviso de erro ou de sucesso logo abaixo. */
const EnviarFormulario = ({ nome, situacao, erro, sucesso }) => (
  <div className="mg-campo-largo">
    <button
      type="submit"
      className="mg-botao mg-botao-escuro"
      disabled={situacao === "enviando"}
    >
      {situacao === "enviando" ? "Enviando..." : nome}
    </button>
    <p className={erro ? "mg-aviso mg-aviso-erro" : "mg-aviso"} role="status">
      {erro || (situacao === "enviado" ? sucesso : "")}
    </p>
  </div>
);

export default EnviarFormulario;
