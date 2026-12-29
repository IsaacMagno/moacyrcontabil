import { validateEmail } from "./validateEmail";

/** A Vercel recusa envios acima de 4,5 MB. */
const MAX_PDF = 4 * 1024 * 1024;

/** Campos que podem ir vazios. */
const OPCIONAIS = ["agree"];

const erroDeEnvio =
  "Não foi possível enviar agora. Tente de novo ou ligue para (19) 3893-2236.";

const achaProblema = (formData, defaultData) => {
  const { file } = formData;
  if ("file" in defaultData) {
    if (!(file instanceof File) || file.size === 0) {
      return "Anexe o currículo em PDF.";
    }
    if (file.size > MAX_PDF) {
      return "O PDF precisa ter até 4 MB.";
    }
  }

  const vazio = Object.keys(defaultData).some(
    (nome) =>
      nome !== "file" &&
      !OPCIONAIS.includes(nome) &&
      !String(formData[nome] ?? "").trim(),
  );
  if (vazio) return "Preencha todos os campos.";
  if (!validateEmail(formData.email)) return "Confira o e-mail.";
  return "";
};

/** Confere e envia o formulário. Devolve true quando o e-mail saiu. */
export const handleClick = async (
  formData,
  setFormData,
  setError,
  defaultData,
  emailType,
) => {
  const problema = achaProblema(formData, defaultData);
  if (problema) {
    setError((antes) => ({ ...antes, fields: problema }));
    return false;
  }

  const corpo = new FormData();
  Object.keys(defaultData).forEach((nome) => {
    const valor = formData[nome];
    corpo.append(nome, valor instanceof File ? valor : String(valor));
  });
  corpo.append("emailType", emailType);

  try {
    const resposta = await fetch("/api/send", { method: "POST", body: corpo });
    if (!resposta.ok) {
      const detalhe = await resposta.json().catch(() => null);
      console.error("Erro ao enviar formulário:", resposta.status, detalhe);
      setError((antes) => ({
        ...antes,
        fields:
          resposta.status === 403 && detalhe?.error
            ? detalhe.error
            : erroDeEnvio,
      }));
      return false;
    }
    setFormData(defaultData);
    setError({ email: "", fields: "" });
    return true;
  } catch (error) {
    console.error("Erro ao enviar formulário:", error);
    setError((antes) => ({ ...antes, fields: erroDeEnvio }));
    return false;
  }
};
