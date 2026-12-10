export function Toast({ texto }: { readonly texto: string }) {
  if (!texto) return null;
  return (
    <div className="toast" role="status">
      {texto}
    </div>
  );
}
