import { Botao } from "@/app/componentes/comuns/botao";

type PropsCabecalho = {
  titulo?: string;
  mostrarBotaoAlterar?: string;
};
export function Cabecalho({
  titulo = "Agenda-K",
  mostrarBotaoAlterar,
}: PropsCabecalho) {
  return (
    <header className="mb-6 pt-2.5 text-center">
      <h1 className="font-assinatura text-[4.5rem] font-normal tracking-[2px] text-ouro [text-shadow:0_2px_4px_rgba(0,0,0,0.5)]">
        {titulo}
      </h1>
      {mostrarBotaoAlterar == "Maria" && (
        <Botao variante="primario">✏️ Alterar Nome do Estabelecimento</Botao>
      )}
      {mostrarBotaoAlterar == "jose" && (
        <Botao variante="contorno">Excluir</Botao>
      )}
    </header>
  );
}
