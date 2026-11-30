type BotaoProps = {
  texto: string;
  onClick: () => void;
};

export function Botao({ Agendar, onClick }: BotaoProps) {
  return <button onClick={onClick}>{texto}</button>;
}
