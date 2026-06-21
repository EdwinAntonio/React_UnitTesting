import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { FirstStepsApp } from "./FirstStepsApp";

const mockItemCounter = vi.fn( (props: unknown) => {
    return <div 
        data-testid='item-row'
    />
})

vi.mock('./shopping-cart/ItemCounter', () => ({
    ItemCounter : (props: unknown) => mockItemCounter(props)
}))

/* vi.mock('./shopping-cart/ItemCounter', () =>({
    ItemCounter : (props : unknown) => 
    <div 
        data-testid='item-row' 
        name = {props.name}
        quantity = {props.quantity}
    />
})) */

describe('FirstStepsApp', () =>{

    /*
        Este afterEach() nos ayuda a que cada vez que nosotros hagamos un MOCK y queramos que no se esten sumando
        o almacenando los datos de mocks por cada test que hagamos, lo mejor será que apliquemos atomicidad (O sea
        que cada prueba sea totalmente independiente y no depende de otro componente) y de esa manera hacemos
        que cada test no dependa de los datos mockeados de otros tests, así que como regla siempre ponerlo
        al inicio de cada 'describe' 
    
    */

    afterEach( () =>{
        vi.clearAllMocks()
    })

    test('should match snapshot', () =>{

        /*
            En caso de que nosotros queramos comparar un snapshot con nuestra estructura HTML podemos hacer
            esta prueba con container, ya que el snpashot es un archivo que no se debería de modificar
        */

       const { container } = render(<FirstStepsApp/>)

       expect(container).toMatchSnapshot(); 
    })

    test('should render the correct number of ItemCounter components', () =>{
        render(<FirstStepsApp/>)

        const itemCounterComponents = screen.getAllByTestId('item-row')
        //console.log(itemCounterComponents.length)
        //screen.debug()
        expect(itemCounterComponents.length).toBe(3)
    })

    test('should render ItemCounter with correct props', () =>{
        render(<FirstStepsApp/>)

        expect(mockItemCounter).toHaveBeenCalledTimes(3);
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "Television" , 
            quantity : 10
        })
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "Laptop" , 
            quantity : 5
        })
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "Sillas" , 
            quantity : 4
        })
    })
    
})