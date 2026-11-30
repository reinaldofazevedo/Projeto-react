type BotaoProps = {
  texto: string;
  onClick: () => void;
};

export function Botao({ texto, onClick }: BotaoProps) {
  return <button onClick={onClick}>{texto}</button>;
}
