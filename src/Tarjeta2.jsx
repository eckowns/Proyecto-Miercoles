function Tarjeta2({ titulo }) {    // 2. props recibidos
  const fecha = new Date();        // 3. lógica / variables

  return (                         // 4. devuelve JSX
    <div className="tarjeta">
      <h2>{titulo}</h2>
      <small>{fecha.toLocaleDateString()}</small>
    </div>
  );
}

export default Tarjeta2;            // 5. exportar