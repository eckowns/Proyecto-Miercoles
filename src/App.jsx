import './App.css'
import Tarjeta from './Tarjeta.jsx'  
import Tarjeta2 from './Tarjeta2.jsx' 
import Saludo from './Saludo.jsx'
import TarjetaPersonal from './TarjetaPersonal.jsx'
import Saludo2 from './Saludo2.jsx'
import SaludoEstudiante from './SaludoEstudiante.jsx'

function App() {
  
  return (
    <>
      <Tarjeta /> 
      <Tarjeta2 titulo="Mi tarjeta personalizada" />
      <Saludo nombre="Juan" />
      <Saludo nombre="María" />
      <Saludo nombre="Carlos" />
      <TarjetaPersonal />
      <TarjetaPersonal />
      <Saludo2 nombre="Ana" edad={20} />
      <Saludo2 nombre="Luis" edad={22} />
      <Saludo2 nombre="Sofía" edad={19} />
      <SaludoEstudiante nombre="Ana" edad={20} materia="React" />
      <SaludoEstudiante nombre="Carlos" edad={22} materia="JavaScript" /> 
      <SaludoEstudiante nombre="Sofía" edad={19} materia="HTML y CSS" />
    </>
  )
}

export default App
