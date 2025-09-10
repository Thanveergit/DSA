//----------------- bubble sorting ---------------//

// let arr  = [18,5,22,6,8,3,7,4,2,1,6,732,6,2,5,434];
// for(let i=0;i<arr.length;i++){
//      for(let j=0;j<arr.length-i-1;j++){
//           if(arr[j]>arr[j+1]){
//                [arr[j],arr[j+1]] = [arr[j+1],arr[j]]
//           }
//      }
// }
// console.log(arr)


//------------------- selection sorting ---------------//

// let arr = [18,5,22,6,8,3,7,4,2,1,6,732,6,2,5,434];
//  for(let i=0;i<arr.length;i++){
//      let min = i;
//      for(let j=i+1;j<arr.length;j++){
//           if(arr[j] < arr[min]){
//                min = j
//           }
//      }
//      if(min !== i){
//           [arr[i],arr[min]] = [arr[min],arr[i]]
//      }
// }

// console.log(arr)

//-------------------- insertion sort ------------------//

// let arr = [5,3,8,6,2]

// for(let i =1;i<arr.length;i++){
//      let key = arr[i];
//      let j = i-1;
//      while(j>=0 && arr[j] > key){
//           arr[j+1] = arr[j];
//           j--;
//      }
//      arr[j+1] = key
// }

// console.log(arr)



//------------ merge sort --------------//

// function mergeSort(arr) {
//      if (arr.length <= 1) return arr;
//      let mid = Math.floor(arr.length / 2);
//      let left = mergeSort(arr.slice(0, mid));
//      let right = mergeSort(arr.slice(mid));
//      console.log(right)
//      console.log(left)
//      return merge(left, right);
//  }
 
//  function merge(left, right) {
     
//      let result = [];
//      while (left.length && right.length) {
//          if (left[0] < right[0]) result.push(left.shift());
//          else result.push(right.shift());
//          console.log(right)
//      }
//      return result.concat(left, right);
//  }
 
//  console.log(mergeSort([5, 3, 8, 4, 2]));


//--------------- quick sort ---------------//

// function quickSort(arr) {
//      if (arr.length <= 1) return arr;
//      let pivot = arr[arr.length - 1];
//      let left = [], right = [];
//      for (let i = 0; i < arr.length - 1; i++) {
//          if (arr[i] < pivot) left.push(arr[i]);
//          else right.push(arr[i]);
//      }
//      console.log(left,right)
//      return [...quickSort(left), pivot, ...quickSort(right)];
//  }
//  console.log(quickSort([5, 3, 8, 4, 2]));