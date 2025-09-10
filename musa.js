// --------------------------- leet code kth smallest in bst --------------------------//


// var kthSmallest = function(root, k) {
//      let n = 0
//      let stack = []
//      let current = root
//      while (current || stack.length > 0) {
//          while (current) {
//              stack.push(current)
//              current = current.left
//          }
//          current = stack.pop()
//          n += 1
//          if (n === k) return current.val
//          current = current.right
//      }
//  };


// ------------------------------- 200. Number of Islands -------------------------------//

// var numIslands = function(grid) {
//   let count = 0;
//   for(let i = 0;i<grid.length;i++){
//     for(let j=0;j<grid[0].length;j++){
//         if(grid[i][j]=='1'){
//             count++
//             res(i,j,grid)
//         }
//     }
//   }  
//     return count

// };
// function res(i,j,grid){
//     if(i<0 || j<0 || i>=grid.length||j>=grid[i].length || grid[i][j] == '0'){
//         return 
//     }
//     grid[i][j] = '0';
//     res(i,j+1,grid)
//     res(i,j-1,grid)
//     res(i+1,j,grid)
//     res(i-1,j,grid)
// }
