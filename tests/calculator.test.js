import calculator from "../src/calculator.js"
test('adds two numbers',()=>{
    expect(calculator.add(1,2)).toEqual(3);
})
test('subtracts second number from first',()=>{
    expect(calculator.subtract(5,4)).toEqual(1);
})
test('multiplies two numbers',()=>{
    expect(calculator.multiply(1,2)).toEqual(2);
})
test('divides first number by second',()=>{
    expect(calculator.divide(10,0)).toEqual(Infinity);
})