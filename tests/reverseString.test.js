import reverseString from "../src/reverseString.js";
test('reverses the input',()=>{
    expect(reverseString("chatgpt")).toBe("tpgtahc")
})
test('checks with a different string',()=>{
    expect(reverseString("claude")).toBe("edualc")
})