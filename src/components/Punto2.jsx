import '../components/Layouts.css';

import { useState } from "react";

function Punto2() {
    const [PjSimpson, setPjSimpson] = useState("Homero")

    return (
        <div>

            <section className='Contenedorpersonaje'>
                <h2>Cambiar de Personaje de Simpsons</h2>
                <p>Personaje: {PjSimpson} </p>
                <button onClick={() => setPjSimpson(personaje === "Homero" ? "Bart" : "Homero")}>Pasar a Bart</button>
            </section>
        </div>
    )
}

export default Punto2