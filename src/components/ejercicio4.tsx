import { useState } from "react";

export const Ejercicio4 = () => {
  const [texto, setTexto] = useState("");

  return (
    <>
      <h2>Entrada en tiempo real</h2>
      <input
        type="text"
       
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p>Estás escribiendo: {texto}</p>
    </>
  );
};

export default Ejercicio4;
