import { useEffect, useState } from "react";
import { onToast } from "../toast";

export default function Toaster() {
  const [items, setItems] = useState([]);

  useEffect(
    () =>
      onToast((t) => {
        setItems((prev) => [...prev, t]);
        setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== t.id)), 3500);
      }),
    []
  );

  return (
    <div className="toasts" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>
      ))}
    </div>
  );
}