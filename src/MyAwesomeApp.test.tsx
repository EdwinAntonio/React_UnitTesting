import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MyAwesomeApp } from './MyAwesomeApp';

describe('MyAwesomeApp', () =>{
    /*
        Para hacer pruebas unitaria con vitest siempre siempre SIEMPRE debe de hacerse en un archivo de tipo TSX con su previo
        nombre de '.test', o sea, [Nombre_del_archivo].test.tsx 

        Cada vez que nosotros vayamos a hacer pruebas con datos que seran iniciales, o datos sin manipulaciones de eventos podemos 
        hacerlo usando CONTAINER de esta manera es mas fácil el poder hacer pruebas en nuestros componentes, pero si vamos a tener 
        que evaluar valores o datos que estaran en constante cambio, entonces ahí combiene utilizar Screen en vez de Container

    */
    test('Should render firstName and lastName', ()=>{
        //1.- Declaración del componente a evaluar
        const { container } = render( <MyAwesomeApp/> )
        screen.debug();

        //2.- Que elementos del compontente vamos a evaluar
        const h1 = container.querySelector('h1')

        //3.- Que resultado esperamos encontrar en esos elementos del componente
        expect(h1?.innerHTML).toContain('Edwin')
    })

    test('Should render firstName and lastName - screen', ()=>{
        render( <MyAwesomeApp/> )
        screen.debug();

        const h1 = screen.getByRole('heading', {
            level :1
        })

        expect(h1?.innerHTML).toContain('Edwin')
    })

    /*  ----------- SNAPSHOTS*
    
        Un Snapshot es solamente como una fotografia estricta cuando queremos que se mantenga una estructura HTML
        es como forzar a que esa estructura siempre este así para evitar manipulaciones en el diseño de la estructura,
        esto genera una nueva carpeta en la arquitectura del proyecto llamada "_snapshots_" donde almacena la captura

        En caso de que se cambie la estructura y quieras realmente hacer el cambio y generar una nueva snapshot usando
        la libreria Test Library, entonces en tu consola debe de aparecerte la opcion de presionar U y generar un nuevo
        snapshot de la estructura HTML
    
    */

    test('Should match the structure by a snapshot', () =>{
        //1.- Declaración del componente a evaluar
        const { container } = render( <MyAwesomeApp/> )

        //2.- Que elementos del compontente vamos a evaluar

        //3.- Que resultado esperamos encontrar en esos elementos del componente
        expect(container).toMatchSnapshot();
    })

    test('Should match the structure by a snapshot - screen', () =>{
        //1.- Declaración del componente a evaluar
        const { container } = render( <MyAwesomeApp/> )

        //2.- Que elementos del compontente vamos a evaluar

        //3.- Que resultado esperamos encontrar en esos elementos del componente
        expect(container).toMatchSnapshot();
    })

})