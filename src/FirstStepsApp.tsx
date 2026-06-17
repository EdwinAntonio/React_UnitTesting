import { MyAwesomeApp } from './MyAwesomeApp';
import { ItemCounter } from './shopping-cart/ItemCounter';

interface Product {
    productName : string
    quantity : number
}

const productsInCart : Product[] = [
    {productName : "Television" , quantity : 10 },
    {productName : "Laptop" , quantity : 5 },
    {productName : "Sillas" , quantity : 4 },
]

export function FirstStepsApp(){
    return (
    <> /* ---- Esto es un fragmento donde podemos elegir encerrar componentes dentro de 1 solo */ 
    <h1> Hola Mundo </h1>
    <p>Esto es un parrafo</p>

    <button>Click me</button>
    <div>
      <h2>Este es otro div</h2>
      <MyAwesomeApp/>
    </div>
    <div>
        <h1>Carrito de Compras del usuario</h1>

        {/* Es sumamente IMPORTANTE que cada elemento de una lista debe de tener un KEY/ID unico, para evitar que existan elementos
            duplicados, para este caso en particular, como no tenemos un ID usaremos el nombre del producto, pero en caso de tener 
            un ID, usar siempre el ID unico para identificar un objeto en especifico y evitar el siguiente caso:
                   sin KEY
                Television - 1    El KEY nos ayuda a que NO se creen mas instancias del mismo elemento
                Television - 1

                   con Key
                Television - 2    y de esta manera se vayan incrementando en caso de que encuentre un elemento ya existente

            */}

        {productsInCart.map( (item) => (
            <ItemCounter key={item.productName} name={item.productName} quantity={item.quantity}/>
        ))}

        {/* <ItemCounter name={"Television"} quantity={10}/>
        <ItemCounter name={"Laptops"} quantity={10}/>
        <ItemCounter name={"Sillas"} quantity={10}/> */}
    </div>
    </>
    )
}