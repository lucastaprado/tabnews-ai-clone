"use client";

import { useState } from "react";

export default function Home() {
  const [mostrar, setMostrar] = useState(false);

  return (
    <>
      <div className="nome">Lucas</div>
      <div className="nome">Maria</div>
      <div className="nome">...</div>
      <button type="button" onClick={() => setMostrar(true)}>?</button>
      {mostrar && (
        <div className="mensagem">Qual será o tamanho da nossa família?</div>
      )}
    </>
  );
}
