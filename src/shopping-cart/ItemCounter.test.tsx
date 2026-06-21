import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "./ItemCounter";

describe('ItemCounter', () =>{
    test('should render with default values', () =>{

        const name = 'Test item'

        render(<ItemCounter name={name} quantity={1}/>)
        
        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(name)).not.toBeNull();

    })

    test('should render with custom quantities', () =>{

        const name = 'Test item'
        const quantity = 1

        render(<ItemCounter name={name} quantity={quantity}/>)
        /*
            Cuando queramos buscar un numero dentro de un dato tambien podemos utilizar getByText, hace la conversion
            automaticamente a numero
        */
        expect(screen.getByText(quantity)).toBeDefined();

    })

    test('should increase count when +1 button is pressed', () => {

        /*
            Los datos o valores que vamos a asignar al momento de llamar a un componente, son los que va a utilizar
            la prueba de testing para evaluar el comportamiento del componente, así que hay que asegurarnos de
            asignar valores esperados que se puedan insertar al componente para que el testing pueda probar
            los metodos que se encuentran funcionando en el componente
        
        */

        render(<ItemCounter name='Test item' quantity={1}/>)

        /* 
            En caso de querer agarrar un conjunto de botones, podemos almacenarlos dentro de un arreglo de botones
            hay que tener en cuenta que al mandar a llamar cada role, estos van a estar ordenados segun el orden en
            la que se encuentren estructurados en el HTML y podemos nombrarlos como queramos haciendo una 
            des-estructuración con []

            O dejarlo dentro de una variable global y mandarlo a llamar conforme a su indice
        */

        const buttons = screen.getAllByRole('button')

        /*
            En caso de que nosotros queramos testear el evento de un boton, utilizamos la funcion fireEvent, para
            especificar el tipo de evento que se espera realizar con ese boton

            ¡¡¡OJO!!!
            Mucho cuidado con utilizar el evento fireEvent, ya que al momento de implementarlo el boton que se vaya
            a testear se presionara tal cual, por ende, si hay alguna ejecución de cobro o borrado por parte del
            boton, tener mucho cuidado al manejarlo y usar otras alternativas

        */
        fireEvent.click(buttons[0])

        expect(screen.getByText('2')).toBeDefined()

    })

    test('should decrease count when -1 button is pressed', () => {

        render(<ItemCounter name='Test item' quantity={1}/>)

        const buttons = screen.getAllByRole('button')

        fireEvent.click(buttons[1])

        expect(screen.getByText('0')).toBeDefined()

    })

    test('should not decrease count when -1 button is pressed and quantity is 0', () => {

        render(<ItemCounter name='Test item' quantity={1}/>)

        const buttons = screen.getAllByRole('button')

        fireEvent.click(buttons[1])

        expect(screen.getByText('0')).toBeDefined()

    })

    test('should change to red when count is 0', () =>{
        const textColor = 'pamWidth'
        render(<ItemCounter name={textColor} quantity={0}/>)

        const itemText = screen.getByText(textColor)
        console.log(itemText.style.color)
        expect(itemText.style.color).toBe('red')
    })

    test('should not decrease count when quantity is 0 if -1 button is pressed', () =>{
        render(<ItemCounter name="Test Item" quantity={0}/>)

        const buttons = screen.getAllByRole('button')

        fireEvent.click(buttons[1])

        expect(screen.getByText('0'))
    })

    test('should not increase count when quantity is 10 if +1 button is pressed', () =>{
        render(<ItemCounter name="Test Item" quantity={10}/>)

        const buttons = screen.getAllByRole('button')

        fireEvent.click(buttons[0])

        expect(screen.getByText('10'))
    })

    test('should change to black when count is greater than 0', () =>{
        const textColor = 'pamWidth'
        render(<ItemCounter name={textColor} quantity={1}/>)

        const itemText = screen.getByText(textColor)

        console.log(itemText.style.color)

        expect(itemText.style.color).toBe('black')
    })
})