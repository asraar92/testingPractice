export default function caesarCipher(str,shiftFactor){
    let result="";
    for(let i=0;i<=str.length-1;i++){
        result+=helper(str.charAt(i),shiftFactor);

    }
    return result;
}

function helper(char,shiftFactor){
    let arr=["a","b","c","d","e","f","g","h","i","j","k","l","m",
        "n","o","p","q","r","s","t","u","v","w","x","y","z"];
    let arrUpperCase=["A","B","C","D","E","F","G","H","I","J","K"
        ,"L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
        if(arr.includes(char)){
    return arr[(arr.indexOf(char)+shiftFactor)%26];}
    else if(arrUpperCase.includes(char)){
        return arrUpperCase[(arrUpperCase.indexOf(char)+shiftFactor)%26];

    }
    else{
        return char;
    }
}

