import { useState } from "react";

export const Ejercicio5 = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [resultado, setResultado] = useState(0);

  return (
    <>
      <h2>Calculadora Simple</h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
      />
      <br />
      <button onClick={() => setResultado(num1 + num2)}>Sumar</button>
      <button onClick={() => setResultado(num1 - num2)}>Restar</button>
      <p>Resultado: {resultado}</p>
    </>
  );
};

export default Ejercicio5;
