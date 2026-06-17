import { useState, type CSSProperties, type MouseEventHandler } from "react"

import './ItemCounter.css'

interface Props {
    name : string
    quantity : number
}


export const ItemCounter = ( props : Props) =>{

    /* */

    const [count, setCount] = useState(props.quantity)


    const handleClick = () => {
        console.log(event)
        console.log(`${props.name}`)
    }

    const handleAdd = () => {
        if(count===10) { console.log("Maximo alcanzado") 
                        return}
        setCount(count + 1)
    }

    const handleSubstract = () => {
        if(count===0) return
        setCount(count-1)
    }


    return <div className="item-row">
        <span className="pamWidth" style={{color : count === 0 ? 'red': 'black'}}>{props.name}</span>
        <button onClick={handleAdd}>+1</button>
        {/* <button 
            onMouseEnter={ () => {}}
            onClick={ (event) => {
            console.log(event)
            console.log(`Click ${props.name}`)
            }}>+1</button> */}
        <span>{count}</span>
        <button onClick={handleSubstract}>-1</button>
    </div>
}