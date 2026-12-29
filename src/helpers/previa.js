/**
 * Endereços da Vercel (*.vercel.app) são prévias: o site de verdade responde
 * pelo domínio próprio. Usado para não mandar e-mail real durante um teste.
 */
export const ehPrevia = (host, ambiente) =>
  ambiente === "preview" ||
  /\.vercel\.app$/i.test(
    String(host || "")
      .split(":")[0]
      .trim(),
  );
