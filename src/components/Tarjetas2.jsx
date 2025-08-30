function Tarjetas2({props}) {
    return (
        <div>
            <section className='Contenedor'>
                <div className='Tarjeta'>
                    <h1>Barney</h1>
                    <p>Dale cervezas a Barney</p>
                    {/* Esto hace q se llame a la funcion agregaralcarrito */}
                    <button onClick={props}>Dar 1 Cerveza</button>
                </div>
            </section>
        </div>
    )
}

export default Tarjetas2