import capitalize from "../src/capitalize.js"
test('capitalizes first letter of input string',()=>{
    expect(capitalize("abcde")).toBe("Abcde");
})
test('capitalizes a different string',()=>{
    expect(capitalize("yasin")).toEqual("Yasin");
})