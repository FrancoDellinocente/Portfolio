// eslint-disable-next-line no-unused-vars
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scroller } from 'react-scroll';
import SECCIONES from '../Navbar/secciones';
import Welcome from '../Welcome/Welcome';
import Proyectos from '../Proyectos/Proyectos';
import SobreMi from '../SobreMi/SobreMi';
import Navbar from "../Navbar/Navbar";
import Contactame from '../Contactame/Contactame';
import Footer from '../Footer/Footer';


const Home = () => {
  const location = useLocation();

  // Al volver desde una página de caso, baja directo a la sección pedida (ej. Proyectos)
  useEffect(() => {
    const destino = location.state?.irA;
    if (!destino) return;
    const seccion = SECCIONES.find((s) => s.id === destino);
    const espera = setTimeout(() => scroller.scrollTo(destino, { smooth: false, offset: seccion?.offset ?? 0 }), 0);
    return () => clearTimeout(espera);
  }, [location.state]);

  return (
    <div>
      <Navbar/>
      <Welcome />
      <Proyectos/>
      <SobreMi/>
      <Contactame/>
      <Footer/>
    </div>
  );
};

export default Home;
