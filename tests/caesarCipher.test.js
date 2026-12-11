import caesarCipher from "../src/caesarCipher.js"

test('encrypts string with a shift factor of 1',()=>{
    expect(caesarCipher("hello",1)).toBe("ifmmp");
})
test('encrypts with a different string',()=>{
    expect(caesarCipher("abcde",1)).toBe("bcdef");
})
test('wraps properly around the entire alphabet',()=>{
    expect(caesarCipher("xyzab",10)).toBe("hijkl");
})
test('preserves case',()=>{
    expect(caesarCipher("HhJjKKK",2)).toBe("JjLlMMM");
})
test('does not change non-alphabets or punctuation',()=>{
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
})
test('tests abnormally large shift factors',()=>{
    expect(caesarCipher("abcde",1000)).toBe("mnopq");
})

