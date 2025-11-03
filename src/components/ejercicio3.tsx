import { useState } from "react";

export const Ejercicio3 = () => {
  const [nombre, setNombre] = useState("");

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Formulario enviado por: ${nombre}`);
  };

  return (
    <>
      <h2>Formulario Básico</h2>
      <form onSubmit={manejarEnvio}>
        <input
          type="text"
          
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
    </>
  );
};

export default Ejercicio3;
