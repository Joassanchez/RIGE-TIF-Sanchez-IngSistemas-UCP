import type { ReactNode } from "react";
import { etiquetaEfecto } from "../utilidades/formato";

export type VarianteBadge = "neutral" | "ok" | "warn" | "danger" | "partial" | "accent";

export function Badge({
  variante = "neutral",
  conPunto = false,
  children,
}: {
  readonly variante?: VarianteBadge;
  readonly conPunto?: boolean;
  readonly children: ReactNode;
}) {
  const clase = variante === "neutral" ? "badge" : `badge badge--${variante}`;
  return (
    <span className={clase}>
      {conPunto ? <span className="dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

const variantesEfecto: Readonly<Record<string, VarianteBadge>> = {
  allow: "ok",
  permitida: "ok",
  ask: "warn",
  pregunta: "warn",
  deny: "danger",
  denegada: "danger",
  parcial: "partial",
};

export function BadgeEfecto({ efecto }: { readonly efecto: string | null | undefined }) {
  const variante = (efecto ? variantesEfecto[efecto] : undefined) ?? "neutral";
  return (
    <Badge variante={variante} conPunto>
      {etiquetaEfecto(efecto)}
    </Badge>
  );
}
