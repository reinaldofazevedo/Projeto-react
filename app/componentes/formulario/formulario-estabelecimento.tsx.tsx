import { Botao } from "@/app/componentes/comuns/botao";
import { CampoTexto } from "@/app/componentes/comuns/campo-texto";

export function FormularioEstabelecimento() {
  return (
    <form id="painel-config-comercio" className="config-comercio">
      <CampoTexto
        rotulo="Nome do seu Estabelecimento / Salão:"
        id="nome-comercio"
      />
      <Botao
        id="btn-salvar-comercio"
        className="btn"
        style={{ height: 45, padding: "0 25px" }}
      >
        Salvar Nome
      </Botao>
    </form>
  );
}
