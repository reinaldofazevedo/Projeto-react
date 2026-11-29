type PropsCabecalho = {
  titulo?: string;
};
export function Cabecalho({ titulo = "Agenda-K" }: PropsCabecalho) {
  return (
    <header>
      <h1 id="titulo-logo">{titulo}</h1>
      <button>✏️ Alterar Nome do Estabelecimento</button>
    </header>
  );
}
