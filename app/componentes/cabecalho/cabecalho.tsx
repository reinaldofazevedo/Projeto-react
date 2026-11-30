import { Botao } from "@/app/componentes/comuns/botao";

type PropsCabecalho = {
  titulo?: string;
  mostrarBotaoAlterar?: boolean;
};

export function Cabecalho({
  titulo = "Agenda-K",
  mostrarBotaoAlterar,
}: PropsCabecalho) {
  return (
    <header className="mb-6 pt-2.5 text-center">
      <h1 className="font-assinatura text-[4.5rem] font-normal tracking-[2px] text-ouro">
        {titulo}
      </h1>
      {mostrarBotaoAlterar && (
        <Botao variante="primario">Alterar Nome do Estabelecimento</Botao>
      )}
      <Botao variante="perigo">Cuidado</Botao>
      <Botao variante="contorno">Excluir</Botao>
    </header>
  );
}
