import { Cabecalho } from "@/app/componentes/cabecalho/cabecalho";
import { FormularioEstabelecimento } from "@/app/componentes/formulario/formulario-estabelecimento.tsx";
// src/App.jsx

export function PaginaAgenda() {
  return (
    <main className="mx-auto max-w-[950px]">
      <Cabecalho />
      <Cabecalho mostrarBotaoAlterar={true} />
      <FormularioEstabelecimento />
    </main>
  );
}
