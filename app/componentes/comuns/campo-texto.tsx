import { InputHTMLAttributes } from "react";

type CampoTextoProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  /** Texto do rótulo. Sem rótulo, o campo é exibido sozinho. */
  rotulo?: string;
};

export function CampoTexto({ id, rotulo, ...restante }: CampoTextoProps) {
  return (
    <div className="input-group">
      {rotulo && <label htmlFor={id}>{rotulo}</label>}
      <input id={id} {...restante} />
    </div>
  );
}
