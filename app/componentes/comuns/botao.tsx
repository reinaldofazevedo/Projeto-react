import { ButtonHTMLAttributes } from "react";

type VarianteBotao = "primario" | "perigo" | "contorno";
const estilosPorVariante: Record<VarianteBotao, string> = {
  primario:
    "rounded-md bg-linear-to-br from-ouro to-ouro-hover px-5 py-3 text-base font-bold text-black transition-opacity hover:opacity-90",
  perigo:
    "rounded border border-perigo px-2.5 py-1.5 text-xs text-perigo hover:bg-perigo hover:text-white",
  contorno:
    "rounded border border-ouro px-2.5 py-1 text-xs text-ouro transition-all hover:bg-ouro hover:text-black",
};
type BotaoProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: VarianteBotao;
  children?: React.ReactNode;
};
export function Botao({
  variante = "primario",
  type = "button",
  className = "",
  children,
  ...restante
}: BotaoProps) {
  return (
    <button
      type={type}
      className={`cursor-pointer ${estilosPorVariante[variante]} ${className}`}
      {...restante}
    >
      {children}
    </button>
  );
}
