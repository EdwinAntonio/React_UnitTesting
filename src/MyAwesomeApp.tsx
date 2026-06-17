import type { CSSProperties } from "react"

interface Props {
    firstName : String
    lastName : String
}
const favoriteGames = ['GoW 2', 'BF 6','Smash']
const isActive = true

const secondName = "Mata"

const address = {
    zipCode : '63175',
    country : 'Mexico'
}

/*  Si nosotros queremos tener Intelly Sentse (Ayuda del editor para encontrar funciones de un tipo), entonces debemos de colocar la
    propiedad que vamos a estar utilizando para que nos ayude el editor, en este caso una propiedad de CSS, ya que si no especificamos
    el tipo de propiedad, JSX entiende que este es otro objeto cualquiera con diferentes propiedades y caracteristicas
    
    por eso agregamos el CSSProperties 
    
    Propiedades de tipo BOOLEAN tambien son permitidas dentro de las caracteristicas*/

const myStyle : CSSProperties = {
    backgroundColor : isActive ? '#fafafa' : 'blue',
    borderRadius : 10,
    padding : 10,
    marginTop : 10,
    width : 450
}

const Greeting = ( {firstName} : Props ) => {
    return <>
    <h1> Hola {firstName}! </h1>
    <p> Lista de juegos favoritos de {firstName}: {favoriteGames.join(', ')}</p>
    <p> Esta activa la variable? {isActive ? 'SI' : 'NO'} </p>

    <p style={myStyle}> direccion de la persona : {JSON.stringify(address)}</p>
    </>
    /* Siempre que vayamos a usar objetos de tipo JSON, para poder mostrar el contenido del JSON, hay que usar este metodo
            JSON.stringify([Propiedad a mostrar])
        Ya que solo funciona con JSONs NO funciona con arreglos u otras estructuras de datos
    */
}

export function MyAwesomeApp(){
    return (
        <div>
            <Greeting firstName={"Edwin"} lastName={secondName}/>
        </div>
        /* Vemos como en esta parte estamos usando una INTERFAZ para cumplir con las propiedades de la interfaz, pero no
           utilizamos la variable LastName dentro de nuestra constante?.... sin embargo es necesario definirle al componente
           todas las propiedades que necesita para que funcione Greeting, sin importar que se vayan a usar o no, ya que seguimos
           una estructura basada en la INTERFAZ Props que SIEMPRE se debe de satisfacer */
    )
}