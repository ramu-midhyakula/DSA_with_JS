class Sorting{
    minimum(stIndex,arr){
        let minIndex = stIndex;
        for(let i = stIndex+1; i < arr.length; i++){
            if(arr[i] < arr[minIndex]){
                minIndex = i;
            }
        }
        return minIndex;
    }
    selectionSort(array){
        for (let i = 0; i< array.length -1; i++) { // we can reduce only last iteration
            const minIndex = this.minimum(i,array);
            [array[i],array[minIndex]] = [array[minIndex], array[i]];
        }
        return array;
    }
    bubbleSort(arr){
        for(let i = 0; i < arr.length; i++){
            let swapped = false;
            for(let j = 1; j < arr.length - i; j++){
                if(arr[j-1] > arr[j]){
                    [arr[j-1],arr[j]] = [arr[j],arr[j-1]];
                    swapped = true;
                    console.log("j-1,j :",arr[j-1],arr[j])
                }
            }
            if(!swapped) break;
        }
        return arr;
    }
    insertionsort(arr){
        for(let i = 0;i < arr.length -1; i++){
            for(let j = i + 1; j > 0; j--){
                if(arr[j] < arr[j-1]){
                    [arr[j], arr[j-1]] = [arr[j-1],arr[j]];
                }else{
                    break;
                }
            }
        }
        return arr;
    }
    insertionsortUsingWhile(arr){
        for(let i = 0;i < arr.length -1; i++){
            let j = i+1;
            while(j > 0 && arr[j] < arr[j-1]){
                [arr[j], arr[j-1]] = [arr[j-1],arr[j]];
                j-- ;
            }
        }
        return arr;
    }
    cyclicSort1_N(arr){
        let i = 0;
        let  duplicates = new Set(); // ?
        while(i < arr.length){
            let correctIndex = arr[i] -1;
            if(arr[i] !== arr[correctIndex]){
                [arr[i], arr[correctIndex]] = [arr[correctIndex],arr[i]];
            }else{
                i++;
            }
        }
        for(let i = 0; i < arr.length; i++){ // for duplicates. if the number is not in it's position then it is missing. for the given array of 1- n
            if(arr[i] !== i + 1) duplicates.add( arr[i]); // is a set
        }
        return duplicates;
    }
    cyclicSort0_N(arr){
        let i = 0;
        let  duplicates = []; // ?
        while(i < arr.length ){
            let correctIndex = arr[i];
            if(arr[i] > i){
                [arr[i], arr[correctIndex]] = [arr[correctIndex],arr[i]];
            }else{
                i++;
            }
        }
        return arr;
    }
}
const sa = new Sorting();
const arr = [5,4,2,3,1];
const sortedArr = sa.selectionSort(arr);
// console.log(sortedArr)
// console.log(sa.bubbleSort([5, 1, 2, 3, 4,7 ]));
// console.log(sa.insertionsortUsingWhile([5, 1, 2, 3, 4,7 ]));
console.log(sa.cyclicSort1_N([5, 1, 2, 3, 6,4,2,4,5,6]));