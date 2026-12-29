import InputMask from "@mona-health/react-input-mask";

/** Campo com nome visível. `tipo`: text, email, tel, number ou area. */
const Campo = ({ rotulo, name, tipo = "text", erro, largo, ...resto }) => {
  const id = `campo-${name}`;
  const comuns = {
    id,
    name,
    "aria-invalid": erro ? true : undefined,
    "aria-describedby": erro ? `${id}-erro` : undefined,
    ...resto,
  };

  return (
    <div className={largo ? "mg-campo mg-campo-largo" : "mg-campo"}>
      <label htmlFor={id}>{rotulo}</label>
      {tipo === "area" ? (
        <textarea rows={4} {...comuns} />
      ) : tipo === "tel" ? (
        <InputMask
          mask="(99) 99999-9999"
          maskPlaceholder=""
          type="tel"
          autoComplete="tel"
          {...comuns}
        />
      ) : (
        <input type={tipo} {...comuns} />
      )}
      {erro ? (
        <p id={`${id}-erro`} className="mg-campo-erro">
          {erro}
        </p>
      ) : null}
    </div>
  );
};

export default Campo;
