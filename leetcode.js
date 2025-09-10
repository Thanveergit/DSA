//-------------------- number of steps to reduce a number to zero --------------------------//

// let num = 123;
// let count =0
// while(num){
//     if(num %2== 0){
//         num/=2
//     }else{
//         num-=1
//     }
//     count++
// }
// console.log(count) // 12


//-------------------------sort array by increasing freaquency ---------------------//


// function sort(nums){
//      let map = {}
//      for(let num of nums){
//           map[num] = (map[num] || 0)+1
//      }
//      console.log(map)
//      return nums.sort((a,b)=>{
//           if(map[a]!==map[b]){
//                return map[a] - map[b]
//           }
//           return b - a
//      })
// }

// console.log(sort([1,1,2,2,2,3])) // [3,1,1,2,2,2]


//-------------- divid array in to equal pairs ---------------//

// Input: nums = [3,2,3,2,2,2]
// Output: true
// Explanation: 
// There are 6 elements in nums, so they should be divided into 6 / 2 = 3 pairs.
// If nums is divided into the pairs (2, 2), (3, 3), and (2, 2), it will satisfy all the conditions.

// function divid(nums){
//      let map = {};
//      for(let num of nums){
//           map[num] = (map[num] || 0)+1
//      }
//      let res = true
//      for(let i in map){
//           if(map[i]%2 !==0){
//                res = false
//           }
//      }
//      return res
// }

// console.log(divid([3,2,3,2,2,2])) // true