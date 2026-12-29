"use client";

import Campo from "@/components/site/Campo";
import EnviarFormulario from "@/components/site/EnviarFormulario";
import { useFormulario } from "@/components/site/useFormulario";

const VAZIO = { name: "", phone: "", email: "", message: "", agree: false };

const ContactForm = () => {
  const { dados, erro, situacao, mudar, conferirEmail, enviar, campo } =
    useFormulario(VAZIO, "Contact");

  return (
    <form className="mg-formulario" onSubmit={enviar} noValidate>
      <Campo rotulo="Seu nome" autoComplete="name" {...campo("name")} />
      <Campo rotulo="Telefone com DDD" tipo="tel" {...campo("phone")} />
      <Campo
        rotulo="E-mail"
        tipo="email"
        autoComplete="email"
        largo
        erro={erro.email}
        onBlur={conferirEmail}
        {...campo("email")}
      />
      <Campo rotulo="Sua dúvida" tipo="area" largo {...campo("message")} />
      <label className="mg-aceite">
        <input
          type="checkbox"
          name="agree"
          checked={dados.agree}
          onChange={mudar}
        />
        Quero receber novidades por e-mail (opcional)
      </label>
      <EnviarFormulario
        nome="Enviar dúvida"
        situacao={situacao}
        erro={erro.fields}
        sucesso="Mensagem enviada."
      />
    </form>
  );
};

export default ContactForm;
