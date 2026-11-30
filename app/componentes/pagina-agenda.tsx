import { Cabecalho } from "@/app/componentes/cabecalho/cabecalho";

export function PaginaAgenda() {
  return (
    <main className="mx-auto max-w-[950px]">
      <Cabecalho mostrarBotaoAlterar="jose" />
      <Cabecalho mostrarBotaoAlterar="Maria" />
    </main>
  );
}
