export const Ejercicio2 = (props: { nombres: string[] }) => {
  return (
    <>
      <h2>Lista de nombres:</h2>
      <ul>
        {props.nombres.map((nombre, index) => (
          <li key={index}>{nombre}</li>
        ))}
      </ul>
    </>
  );
};

export default Ejercicio2;
