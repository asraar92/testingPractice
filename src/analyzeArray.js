export default function analyzeArray(arr){
    let sumOfArray=0;
    let min;
    let max;
    for (let i=0;i<=arr.length-1;i++){
        sumOfArray+=arr[i];

    }
    let averageOfArray=sumOfArray/arr.length;
    for(let i=0;i<=arr.length-2;i++){
        if(i===0){
            min=arr[i];
            max=arr[i];
            continue;
        }
        if(arr[i]<=min){
            
            min=arr[i];
        }
        else if(arr[i]>=max){
            max=arr[i];
        }
    }
    return {average:averageOfArray,min:min,max:max,length:arr.length};
}