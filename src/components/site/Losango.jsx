/**
 * O símbolo do logo em tamanho grande: o losango claro vira uma janela para o
 * relatório, e a pupila escura é a lente que marca uma das linhas.
 * As linhas são áreas de trabalho do escritório, sem nenhum dado.
 */
const LINHAS = [
  "ICMS",
  "Estoques",
  "Notas fiscais",
  "Folha de pagamento",
  "Férias e FGTS",
  "Livro caixa",
  "Balanços",
  "INSS",
];

const ALTURA = 52;
const PRIMEIRA = 118;

const Losango = () => (
  <svg
    className="mg-losango"
    viewBox="0 0 630 630"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <clipPath id="mg-janela">
        <path d="M300 0 600 300 300 600 0 300Z" />
      </clipPath>
    </defs>
    <path className="mg-losango-sombra" d="M330 30 630 330 330 630 30 330Z" />
    <path className="mg-losango-folha" d="M300 0 600 300 300 600 0 300Z" />
    <g clipPath="url(#mg-janela)">
      <rect
        className="mg-losango-faixa"
        x="0"
        y={PRIMEIRA - ALTURA / 2}
        width="600"
        height={ALTURA}
      />
      {LINHAS.map((texto, i) => {
        const y = PRIMEIRA + i * ALTURA;
        const meia = Math.min(y, 600 - y) - ALTURA / 2;
        return (
          <g key={texto}>
            <line x1="0" x2="600" y1={y + ALTURA / 2} y2={y + ALTURA / 2} />
            <text x={300 - meia + 14} y={y + 9}>
              {texto}
            </text>
          </g>
        );
      })}
    </g>
    <g className="mg-losango-lente">
      <path
        d={`M0 ${PRIMEIRA - 50} 50 ${PRIMEIRA} 0 ${PRIMEIRA + 50} -50 ${PRIMEIRA}Z`}
      />
      <text x="0" y={PRIMEIRA + 18} textAnchor="middle">
        ?
      </text>
    </g>
  </svg>
);

export default Losango;
