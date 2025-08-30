// sniper rfec
import './Layouts.css'
// -------> Importamos la imagen a la Variable "Logo"
import Logo from '../assets/img/Homero-logo.png'
import Intermedio from '../assets/Intermedio/Homero-gif.gif'
import { useState } from 'react';
import Tarjetas from './Tarjetas';
function Layouts() {
    // Espacio para hacer funciones y const
    // let Carrito=0;   
    const[Donas,setDonas]=useState(0)
    function AgregarDonas(){
        setDonas(Donas+2);
        console.log(Donas)
    }
    return (
    <div>
        <header className="encabezado">
            <img src={Logo} alt="Logo" className='Logo'/>
            <nav className="menu">
                <a href="">Nosotros</a>
                <a href="">Productos</a>
                <a href="">Contactos</a>
            </nav>
            {/* ? Signfica If (Si) : Signfica Else (Sino) */}
            <p className="carr">🍩 {Donas >=10 ? 'Homero Lleno' : Donas}</p>
        </header>
            <section className='int'>
                <img src={Intermedio} alt="" />
            </section>
        <main>
            <Tarjetas props={AgregarDonas} />
        </main>
    </div>
    )
}

export default Layouts