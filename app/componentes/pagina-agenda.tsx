import { Cabecalho } from "@/app/componentes/cabecalho/cabecalho";
import { FormularioEstabelecimento } from "@/app/componentes/formulario/formulario-estabelecimento.tsx";
// src/App.jsx

export function PaginaAgenda() {
  return (
    <main>
      <Cabecalho mostrarBotaoAlterar={true} />
      <FormularioEstabelecimento />
    </main>
  );
}
