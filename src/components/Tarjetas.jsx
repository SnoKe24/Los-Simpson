// ----> RFEC


function Tarjetas({props}) {
    return (
        <div>
            <section className='Contenedor'>
                <div className='Tarjeta'>
                    <h1>Homero Simpson</h1>
                    <p>Homero tiene hambre dale de comer hasta que se llene</p>
                    {/* Esto hace q se llame a la funcion agregaralcarrito */}
                    <button onClick={props}>Dar 2 donas</button>
                </div>
            </section>
        </div>
    )
}

export default Tarjetas