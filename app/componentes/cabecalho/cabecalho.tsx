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
    <header>
      <h1 id="titulo-logo">{titulo}</h1>
      {mostrarBotaoAlterar && (
        <Botao
          id="btn-mudar-comercio"
          className="btn-editar-comercio"
          style={{ display: "none" }}
        >
          ✏️ Alterar Nome do Estabelecimento
        </Botao>
      )}
    </header>
  );
}
