// An analyzeArray function that takes an array of numbers 
// and returns an object with the following properties: average, min, max, and length.

import analyzeArray from "../src/analyzeArray.js";

test('returns object with a property for average',()=>{
    expect(analyzeArray([4,2]).average).toBe(3);
})
test('checks with different numbers for property for average',()=>{
    expect(analyzeArray([100,1000,100000,56000,56660000]).average).toBe(11363420);
})
test('returns length of array',()=>{
    expect(analyzeArray([1,2,3,4,5,6,7,8,9]).length).toBe(9);
})
test('returns value of smallest element',()=>{
    expect(analyzeArray([5000,1,2,5,6,10,8]).min).toBe(1);
})
test('returns largest element',()=>{
    expect(analyzeArray([5,17,-7,966,999999999,5,6,78625633]).max).toBe(999999999);
})
test('checks whether all properties work in tandem',()=>{
    expect(analyzeArray([1,-36,89999,75,2,-6,902])).toEqual({average:12991,min:-36,max:89999,length:7})
})