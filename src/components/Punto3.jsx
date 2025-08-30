
    import '../components/Layouts.css'
    import Tarjetas2 from './Tarjetas2';
    import { useState } from 'react'
    function Punto3() {
        // Espacio para hacer funciones y const
        // let Carrito=0;   
        const[Cerveza,setCerveza]=useState(0)
        function AgregarCerveza(){
            setCerveza(Cerveza+1);
            console.log(Cerveza)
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
                <p className="carr">🍻</p>
            </header>
                <section className='int'>
                    <img src={Intermedio} alt="" />
                </section>
            <main>
                <Tarjetas2 props={AgregarCerveza} />
            </main>
        </div>
        )
    }

    export default Punto3