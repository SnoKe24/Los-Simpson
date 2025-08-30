import '../components/Layouts.css'

import { useState } from 'react'

function Punto4() {
    const [Puntaje, setPuntaje] = useState(0);

    return (
        <div>
            <section className='Contenedorpuntos'>
                <h2>🪙 Contador de Puntos</h2>
                <p>Puntos: {Puntaje} </p>
                <button onClick={() => setPuntaje(puntos + 10)}>Sumar 10 puntos</button>
                <button onClick={() => setPuntaje(puntos - 5)}>Restar 5 puntos</button>

            </section>
        </div>
    )
}

export default Punto4