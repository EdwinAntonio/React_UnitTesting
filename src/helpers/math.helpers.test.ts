import { describe, expect, test } from 'vitest'
import { add, multiply, substract } from './math.helpers'

describe('add', () => {
    test('should add two positive numbers', () => {

    // 1.- Arrange
    const a = 1
    const b = 1

    // 2.- Act
    const result = add(a,b)

    console.log({result})

    // 3.- Accert
    expect(result).toBe(a+b)
    })

    test('should add two negatives numbers',() =>{
    // Arrange
    const a = -1
    const b = -2
    // Act
    const result = add(a,b)
    //Assert
    expect(result).toBe(a + b)
    })
})

describe('substract', () =>{
    test('should rest 2 positive numbers',() =>{
    // Arrange
    const a = 1
    const b = 1
    // Act
    const result = substract(a,b)
    // Assert
    expect(result).toBe(a-b)
    })

    test('should sum 2 negative numbers',() =>{
        // Arrange
        const a = -1
        const b = -1
        // Act
        const result = substract(a,b)
        // Assert
        expect(result).toBe(a-b)
    })
})

describe('multiply', () =>{
    test('should multiply 2 positive numbers', () =>{
        // Arrange
        const a = 1
        const b = 2
        // Act
        const result = multiply(a,b)
        // Assert
        expect(result).toBe(a*b)
    })

    test('should multiply 2 negative numbers',() =>{
        // Arrange
        const a = -1
        const b = -2
        // Act
        const result = multiply(a,b)
        // Assert
        expect(result).toBe(a*b)
    })
})