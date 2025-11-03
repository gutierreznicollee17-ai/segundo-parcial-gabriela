import {
  Ejercicio1,
  Ejercicio2,
  Ejercicio3,
  Ejercicio4,
  Ejercicio5,
} from "./components";

function App() {
  return (
    <div >
      <h1>Ejercicios </h1>
      <hr />

      <Ejercicio1 name="Gabriela" />
      <hr />

      <Ejercicio2 nombres={["Ana", "Luis", "Carlos", "Marta", "Sofía"]} />
      <hr />

      <Ejercicio3 />
      <hr />

      <Ejercicio4 />
      <hr />

      <Ejercicio5 />
    </div>
  );
}

export default App;
