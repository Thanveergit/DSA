
// O(n)complexity in time

// let n=10;

// let sum=0;
// for(let i=1;i<=n;i++){ 
//      sum+=i
// }
// console.log(sum)

// O(1) complexity in time 

// let m=10;
// let sum1=0;
// sum1=m*(m+1)/2 // this only works one time 
// console.log(sum1)


//fibonacci sequence

// function fibonacci(n){
//      const fib=[0,1]
//      for(let i=2;i<n;i++){
//           fib[i]=fib[i-1]+fib[i-2]
//      }
//      return fib
// }

// console.log(fibonacci(3))
// console.log(fibonacci(8))
// console.log(fibonacci(4))


// finding factorial

// function factorial(n){
//      let result=1;

//      for(let i=2;i<=n;i++){
//           result=result * i
//      }
//      return result
// }
// console.log(factorial(2))
// console.log(factorial(4))
// console.log(factorial(6))



//finding the target elements index with binary search

// function binarySearch(arr,target){
//      let left = 0;
//      let right = arr.length-1;
//      while(left<=right){
//           let midd = Math.floor((left + right)/2)
//           if(arr[midd]===target){
//                return midd
//           }
//           if(arr[midd] < target){
//                left = midd+1
//           }else{
//                right = midd-1 
//           }
//      }
//      return -1
// }

// const arr = [1,2,3,4,5,6,7,8,9,10];
// const target = 8
// console.log(binarySearch(arr,target))
     

//finding the largest substring 

// let vo = new Set(['a','e','i','o','u'])
// let max= ''
// let curr = ''
// let word = 'thanveerkjdljkkjals'
// for(let c of word){
//     if(!vo.has(c)){
//         curr +=c
//         if(curr.length>max.length){
//             max = curr
//         }
//     }else{
//         curr = ''
//     }
// }

// console.log('max:',max)


//removing a char from the string using the recursion

// function remo(str,target,result='',i=0){
//      if(i=== str.length){
//           return result
//      }
//      if(str[i]!==target){
//           result+=str[i]
//           console.log(result)
//      }
//      i++
//      return remo(str,target,result,i)
// }

// console.log(remo('malaljalfj','l'))



     
// finding factorial with recursion


// function fact(n){
//      if(n<=1){
//           return 1
//      }
//      return n * fact(n-1)
// }

// console.log(fact(5))0



//finding palindrom with recursion


// function palin(str){
//      if(str[0]!==str[str.length-1]){
//           return false
//      }
//      if(str.length<=1){
//           return true
//      }
//      console.log(str)
//      return palin(str.slice(1,str.length-1))
// }
// console.log(palin('malayalama'))
     

//binary recursion


// function binary(arr,target,left,right){
//      if(left>right){
//           return -1
//      }
     
//      let mid = Math.floor((left + right)/2)
//      if(arr[mid]==target){
//           return mid
//      }
//      if(arr[mid]<target){
//           return binary(arr,target,mid+1,right)
//      }else{
//           return binary(arr,target,left,mid-1)
//      }

// }
// const arr = [1,2,3,4,6,7,8]
// const target = 3
// console.log(binary(arr,target,0,arr.length-1))


// reversing each word

// let str = 'mohammed thanveer';
// let res = ''
// let temp = ''
// for(let char of str){
//      if(char!=' '){
//           temp=char+temp
//      }else{
//           res +=temp;
//           temp = ''
//      }
// }

// res+=' '+temp;
// console.log(res);


//rotating array by k-th times

// let arr=[1,2,3,4,5,6,7,8,9];
// let k = 3;

// let newA=arr.splice(0,k)

// console.log([...arr,...newA])


//finding the target

// let arr = [1,2,3,4,2,4,5,6,7,3,3,4,5,3,10];
// let target = 12;
// let result=''
// for(let i=0;i<arr.length;i++){
//      let value = target - arr[i]
//      if(arr.includes(value)){
//           result+=arr[i]+' and '+value+','
//      }
//      console.log(result)
// }
// console.log(result)

//finding anagram

// let str = 'thanveer';
// let st= 'rveentha';

// if(str.length!==st.length){
//      console.log('not a anagram')
// }
// let first = str.split('').sort().join()
// console.log(first)
// let second = st.split('').sort().join()
// console.log(second)
// if(first === second){
//      console.log('it an anagram')
// }else{
//      console.log('its not a anagram')
// }












//----------------- merging two sorted array in O(n) complexity------------------//

// function mergeSortedArrays(arr1, arr2) {
//      const n = Math.max(arr1.length, arr2.length);
//      const result = [];
//      let i = 0, j = 0;
     
//      for(let k = 0; k < 2 * n; k++) {
//          // If we've exhausted arr2 or current arr1 element is smaller
//          if (j >= arr2.length || (i < arr1.length && arr1[i] <= arr2[j])) {
//              if (i < arr1.length) {
//                  result.push(arr1[i++]);
//              }
//          } 
//          // If we've exhausted arr1 or current arr2 element is smaller
//          else {
//              if (j < arr2.length) {
//                  result.push(arr2[j++]);
//              }
//          }
//      }
     
//      return result;
//  }
 
//  // Test
//  const arr1 = [1, 3, 5, 7];
//  const arr2 = [2, 4, 6, 8];
//  console.log(mergeSortedArrays(arr1, arr2));
//  // Output: [1, 2, 3, 4, 5, 6, 7, 8]

