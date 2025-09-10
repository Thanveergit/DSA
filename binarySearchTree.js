//-------------- binarySearchTree -------------------//

// class Node{
//      constructor(value){
//           this.value = value;
//           this.left = null;
//           this.right = null
//      }
// }

// class binarySearchTree{
//      constructor(){
//           this.root = null
//      }
//      isEmpty(){
//           return this.root === null
//      }
//      insert(value){
//           const node = new Node(value)
//           if(this.isEmpty()){
//                this.root = node
//           }else{
//                this.insertNode(this.root,node)
//           }
//      }
//      insertNode(root,node){
//           if(node.value<root.value){
//                if(root.left == null){
//                     root.left = node;
//                }else{
//                     this.insertNode(root.left,node)
//                }
//           }else{
//                if(root.right == null){
//                     root.right = node
//                }else{
//                     this.insertNode(root.right,node)
//                }
//           }
//      }
//      search(root,value){
//           if(!root){
//                return false
//           }
//           if(root.value === value){
//                return true
//           }else if(value < root.value){
//                return this.search(root.left,value)
//           }else {
//                return this.search(root.right,value)
//           }
//      }
// }

// const res = new binarySearchTree()

// console.log(res.isEmpty())
// res.insert(23)
// res.insert(4)
// res.insert(343)
// console.log(res.search(res.root,87))
// console.log(res.search(res.root,23))


// -------------------- with the while loop ------------------//

// class Node{
//      constructor(value){
//           this.value = value;
//           this.left = null;
//           this.right = null
//      }
// }
// class binarySearchTree{
//      constructor(){
//           this.root = null
//      }
//      isEmpty(){
//           return this.root === null
//      }
//      insert(value){
//           const node = new Node(value);
//           if(this.isEmpty()){
//                this.root = node;
//                return;
//           }
//           let curr = this.root;
//           while(true){
//                if (value<curr.value){
//                     if(!curr.left){
//                          curr.left = node;
//                          return
//                     }
//                     curr = curr.left;
//                }else{
//                     if(!curr.right){
//                          curr.right = node;
//                          return 
//                     }
//                     curr = curr.right;
//                }
//           }
//      }
//      search(value){
//           let curr = this.root;
//           while(curr){
//                if(value == curr.value){
//                     return true;
//                }else if(value<curr.value){
//                     curr =curr.left;
//                }else{
//                     curr = curr.right;
//                }
//           }
//           return false;
//      }

// }

// const res = new binarySearchTree();

// res.insert(34)
// res.insert(68)
// res.insert(78)
// console.log(res.search(68))
// console.log(res.search(344))
// console.log(res.isEmpty())


//------------------ traversals in the binarySearchTree ------------------//


// class Node{
//      constructor(value){
//           this.value = value;
//           this.left = null;
//           this.right = null
//      }
// }
// class binarySearchTree{
//      constructor(){
//           this.root = null
//      }
//      isEmpty(){
//           return this.root === null
//      }
//      insert(value){
//           const node = new Node(value);
//           if(this.isEmpty()){
//                this.root = node;
//                return;
//           }
//           let curr = this.root;
//           while(true){
//                if (value<curr.value){
//                     if(!curr.left){
//                          curr.left = node;
//                          return
//                     }
//                     curr = curr.left;
//                }else{
//                     if(!curr.right){
//                          curr.right = node;
//                          return 
//                     }
//                     curr = curr.right;
//                }
//           }
//      }
//      search(value){
//           let curr = this.root;
//           while(curr){
//                if(value == curr.value){
//                     return true;
//                }else if(value<curr.value){
//                     curr =curr.left;
//                }else{
//                     curr = curr.right;
//                }
//           }
//           return false;
//      }
//      inorder(root){
//           if(root){
//                this.inorder(root.left);
//                console.log(root.value);
//                this.inorder(root.right)
//           }
//      }
//      preorder(root){
//           if(root){
//           console.log(root.value);
//           this.preorder(root.left);
//           this.preorder(root.right)
//           }
          
//      }
//      postorder(root){
//           if(root){
//                this.postorder(root.left);
//                this.postorder(root.right);
//                console.log(root.value)
//           }
//      }

// }

// const res = new binarySearchTree();

// res.insert(10)
// res.insert(9)
// res.insert(10)
// console.log(res.search(68))
// console.log(res.search(344))
// console.log(res.isEmpty())

// res.inorder(res.root)

// res.preorder(res.root)

// res.postorder(res.root)


// ------------------------------ min value and max value -------------------------------//

// class Node{
//      constructor(value){
//           this.value = value;
//           this.left = null;
//           this.right = null
//      }
// }

// class binarySearchTree{
//      constructor(){
//           this.root = null
//      }
//      isEmpty(){
//           return this.root === null;
//      }
//      insert(value){
//           const node = new Node(value);
//           if(this.isEmpty()){
//                this.root = node;
//           }else{
//                this.insertNode(this.root,node)
//           }
//      }
//      insertNode(root,node){
//           if(node.value < root.value){
//                if(root.left == null){
//                     root.left = node
//                }else{
//                     this.insertNode(root.left,node)
//                }
//           }else{
//                if(root.right == null){
//                     root.right = node
//                }else{
//                     this.insertNode(root.right,node)
//                }
//           }
//      }
//      search(root,value){
//           if(!root){
//                return false
//           }if(value===root.value){
//                return true 
//           }else if(value<root.value){
//                return this.search(root.left,value);
//           }else{
//                return this.search(root.right,value);
//           }
//      }
//      min(root){
//           if(!root.left){
//                return root.value 
//           }else{
//                return this.min(root.left)
//           }
//      }
//      max(root){
//           if(!root.right){
//                return root.value
//           }else{
//                return this.max(root.right)
//           }
//      }
// }

// const res = new binarySearchTree();

// res.insert(19)
// res.insert(90);
// res.insert(23);
// res.insert(34)
// console.log(res.search(res.root,3))
// console.log(res.search(res.root,45));
// console.log(res.search(res.root,23))
// console.log('min of the tree:',res.min(res.root))
// console.log('max of the tree:',res.max(res.root))
// console.log(res.isEmpty())

//-------------------------------- braedth first search ---------------------------------//

// class Node{
//      constructor(value){
//           this.value = value;
//           this.left = null;
//           this.right = null;
//      }
// }
// class binarySearchTree{
//      constructor(){
//           this.root = null
//      }
//      isEmpty(){
//           return this.root === null
//      }
//      insert(value){
//           const node = new Node(value);
//           if(this.root == null){
//                this.root = node
//           }else{
//                this.insertNode(this.root,node)
//           }
//      }
//      insertNode(root,node){
//           if(node.value<root.value){
//                if(root.left == null){
//                     root.left = node
//                }else{
//                     this.insertNode(root.left,node)
//                }
//           }else{
//                if(root.right== null){
//                     root.right = node
//                }else {
//                     this.insertNode(root.right,node)
//                }
//           }
//      }
//      search(root,value){
//           if(!root){
//                return false
//           }if(value==root.value){
//                return true
//           }else if(value<root.value){
//                return this.search(root.left,value);
//           }else{
//                return this.search(root.right,value)
//           }
//      }
//      levelOrder(){
//           const queue = [];
//           queue.push(this.root);
//           while(queue.length){
//                let curr = queue.shift();
//                console.log(curr.value);
//                if(curr.left){
//                     queue.push(curr.left)
//                }
//                if(curr.right){
//                     queue.push(curr.right)
//                }
//           }
//      }
// }

// const res = new binarySearchTree();
// res.insert(10);
// res.insert(5);
// res.insert(15);
// res.insert(3);
// console.log(res.isEmpty())
// console.log(res.search(res.root,90))
// console.log(res.search(res.root,34))
// console.log(res.search(res.root,8769))
// res.levelOrder()

//-------------------------- deleting the value fromt the tree ---------------------//


// class Node{
//      constructor(value){
//           this.value = value;
//           this.left = null;
//           this.right = null
//      }
// }
// class binarySearchTree{
//      constructor(){
//           this.root = null
//      }
//      isEmpty(){
//           return this.root == null
//      }
//      insert(value){
//           const node = new Node(value);
//           if(this.root == null){
//                this.root = node
//           }else{
//                this.insertNode(this.root,node)
//           }
//      }
//      insertNode(root,node){
//           if(node.value<root.value){
//                if(root.left == null){
//                     root.left = node
//                }else{
//                     this.insertNode(root.left,node)
//                }
//           }else{
//                if(root.right == null){
//                     root.right = node
//                }else{
//                     this.insertNode(root.right,node)
//                }
//           }
//      }
//      search(root,value){
//           if(!root){
//                return false
//           }if(value===root.value){
//                return true
//           }else if(value<root.value){
//                return this.search(root.left,value);
//           }else{
//                return this.search(root.right,value);
//           }
//      }
//      levelOrder(){
//           const queue = [];
//           queue.push(this.root);
//           while(queue.length){
//                let curr = queue.shift();
//                console.log(curr.value);
//                if(curr.left){
//                     queue.push(curr.left)
//                }if(curr.right){
//                     queue.push(curr.right)
//                }
//           }
//      }
//      min(root){
//           if(!root.left){
//                return root.value
//           }else{
//                return this.min(root.left)
//           }
//      }
//      max(root){
//           if(!root.right){
//                return root.value
//           }else{
//                return this.max(root.right)
//           }
//      }
//      delete(value){
//           this.root = this.deleteNode(this.root,value);
//      }
//      deleteNode(root,value){
//           if(root==null){
//                return root
//           }
//           if(value<root.value){
//                root.left = this.deleteNode(root.left,value);
//           }else if(value>root.value){
//                root.right = this.deleteNode(root.right,value);
//           }else{
//                if(!root.left && !root.right){
//                     return null
//                }
//                if(!root.left){
//                     return root.right
//                }
//                if(!root.right){
//                     return root.left
//                }
//                root.value = this.min(root.right);
//                root.right = this.deleteNode(root.right,root.value)
//           }
//           return root
//      }
// }

// const res = new binarySearchTree();
// res.insert(89);
// res.insert(34);
// res.insert(45);
// res.insert(12);
// console.log(res.isEmpty())
// res.delete(12)
// res.levelOrder()

//-------------------------------- find closest value ------------------------------------//

// class Node{
//           constructor(value){
//                this.value = value;
//                this.left = null;
//                this.right = null
//           }
//      }
//      class binarySearchTree{
//           constructor(){
//                this.root = null
//           }
//           isEmpty(){
//                return this.root == null
//           }
//           insert(value){
//                const node = new Node(value);
//                if(this.root == null){
//                     this.root = node
//                }else{
//                     this.insertNode(this.root,node)
//                }
//           }
//           insertNode(root,node){
//                if(node.value<root.value){
//                     if(root.left == null){
//                          root.left = node
//                     }else{
//                          this.insertNode(root.left,node)
//                     }
//                }else{
//                     if(root.right == null){
//                          root.right = node
//                     }else{
//                          this.insertNode(root.right,node)
//                     }
//                }
//           }
//           search(root,value){
//                if(!root){
//                     return false
//                }if(value===root.value){
//                     return true
//                }else if(value<root.value){
//                     return this.search(root.left,value);
//                }else{
//                     return this.search(root.right,value);
//                } 
//           }
//           levelOrder(){
//                const queue = [];
//                queue.push(this.root);
//                while(queue.length){
//                     let curr = queue.shift();
//                     console.log(curr.value);
//                     if(curr.left){
//                          queue.push(curr.left)
//                     }if(curr.right){
//                          queue.push(curr.right)
//                     }
//                }
//           }
//           min(root){
//                if(!root.left){
//                     return root.value
//                }else{
//                     return this.min(root.left)
//                }
//           }
//           max(root){
//                if(!root.right){
//                     return root.value
//                }else{
//                     return this.max(root.right)
//                }
//           }
//           delete(value){
//                this.root = this.deleteNode(this.root,value);
//           }
//           deleteNode(root,value){
//                if(root==null){
//                     return root
//                }
//                if(value<root.value){
//                     root.left = this.deleteNode(root.left,value);
//                }else if(value>root.value){
//                     root.right = this.deleteNode(root.right,value);
//                }else{
//                     if(!root.left && !root.right){
//                          return null
//                     }
//                     if(!root.left){
//                          return root.right
//                     }
//                     if(!root.right){
//                          return root.left
//                     }
//                     root.value = this.min(root.right);
//                     root.right = this.deleteNode(root.right,root.value)
//                }
//                return root
//           }
//           findClosest(target){
//                let closest = this.root.value;
//                function traverse(node){
//                     if(!node){
//                          return null
//                     }
//                     if(Math.abs(node.value-target)<Math.abs(closest-target)){
//                          closest = node.value
//                     }
//                     if(target<node.value){
//                          return traverse(node.left)
//                     }else{
//                          return traverse(node.right)
//                     }
//                }
//                traverse(this.root);
//                return closest
//           }
//      }
     
//      const res = new binarySearchTree();
//      res.insert(89);
//      res.insert(34);
//      res.insert(45);
//      res.insert(12);
//      console.log(res.isEmpty())
//      res.delete(12)
//      res.levelOrder()
//      console.log('nearest from the value is :',res.findClosest(83))

//-------------------------------- finding the second largest value ----------------------//

// class Node{
//      constructor(value){
//          this.value = value;
//          this.left = null;
//          this.right = null
//      }
//  }
//  class bst{
//      constructor(){
//          this.root = null
//      }
//      isEmpty(){
//          return this.root == null
//      }
//      insert(value){
//          const node = new Node(value);
//          if(!this.root ){
//              this.root = node;
//              return 
//          }
//          let curr = this.root;
//          while(true){
//              if(value<curr.value){
//                  if(!curr.left){
//                      curr.left = node;
//                      return 
//                  }
//                  curr = curr.left
//              }else{
//                  if(!curr.right){
//                      curr.right = node;
//                      return
//                  }
//                  curr = curr.right;
//              }
//          }
//      }
//      search(value){
//          let curr = this.root
//          while(curr){
//              if(value===curr.value){
//                  return true
//              }else if(value<curr.value){
//                  curr = curr.left
//              }else{
//                  curr = curr.right
//              }
//          }
//          return false;
//      }
//      findLarge(){
//          if(!this.root || (!this.root.right && !this.root.left)){
//              return null
//          }
//          let curr = this.root;
//          let parent = null;
//          while(curr.right){
//              parent = curr;
//              curr = curr.right;
//          }
//          if(curr.left){
//              let secondLarge = curr.left;
//              while(secondLarge.right){
//                  secondLarge = secondLarge.right
//              }
//              return secondLarge.value;
//          }
//          return parent.value
//      }
//  }
 
//  const res = new bst();
//  res.insert(79);
//  res.insert(67);
//  res.insert(87)
//  res.insert(37)
//  res.insert(86)
//  console.log(res.isEmpty())
//  console.log(res.findLarge())
//  console.log(res.search(79))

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


// class Node{
//      constructor(value){
//          this.value = value;
//          this.left = null;
//          this.right = null
//      }
//  }
 
//  class bst{
//      constructor(){
//          this.root = null
//      }
//      insert(value){
//          const node = new Node(value);
//          if(!this.root){
//              this.root = node;
//              return 
//          }
//          let curr = this.root;
//          while(true){
//              if(value<curr.value){
//                  if(!curr.left){
//                      curr.left = node;
//                      return
//                  }
//                  curr = curr.left
//              }else{
//                  if(!curr.right){
//                      curr.right = node;
//                      return 
//                  }
//                  curr = curr.right
//              }
//          }
//      }
//      findsecondLargest(){
//          if(!this.root || (!this.root.left && !this.root.right)){
//              return null
//          }
//          let curr = this.root;
//          let parent = null;
//          while(curr.right){
//              parent = curr;
//              curr = curr.right
//          }
//          if(curr.left){
//              let second = curr.left;
//              while(second.right){
//                  second = second.right
//              }
//              return second.value
//          }
//          return parent.value
//      }
//  }
 
//  const res = new bst();
//  res.insert(89);
//  res.insert(890);
//  res.insert(46);
//  res.insert(467);
//  console.log(res.findsecondLargest())

//------------------------ kth smallest value --------------------//

// class Node{
//      constructor(value){
//           this.value = value;
//           this.left = null;
//           this.right = null
//      }
// }

// class bst{
//      constructor(){
//           this.root = null;
//      }
//      insert(value){
//           const node = new Node(value);
//           if(!this.root){
//                this.root = node
//           }else{
//                this.insertNode(this.root,node)
//           }
//      }
//      insertNode(root,node){
//           if(node.value<root.value){
//                if(root.left == null){
//                     root.left = node
//                }else{
//                     this.insertNode(root.left,node)
//                }
//           }else{
//                if(root.right == null){
//                     root.right = node
//                }else{
//                     this.insertNode(root.right,node)
//                }
//           }
//      }
//      kthSmallest(k){
//           let count = 0;
//           let res = null
//           function inorder(node){
//                if(!node || !res == null){
//                     return;
//                };
//                inorder(node.left);


//                count++;
//                if(count == k){
//                     res = node.value;
//                     return 
//                }
//                inorder(node.right)
//           }
//           inorder(this.root);
//           return res
//      }
// }

// const res = new bst();
// res.insert(10);
// res.insert(90);
// res.insert(678);
// res.insert(67);
// console.log(res.kthSmallest(2))

//------------------------ find the count of all the left nodes --------------------------//

class Node{
    constructor(value){
        this.value = value;
        this.left = null;
        this.right = null
    }
}
class bst{
    constructor(){
        this.root = null
    }
    insert(value){
        const node = new Node(value);
        if(!this.root){
            this.root = node
        }else{
            this.insertNode(this.root,node)
        }
    }
    insertNode(root,node){
        if(node.value<root.value){
            if(!root.left){
                root.left = node
            }else{
                this.insertNode(root.left,node)
            }
        }else{
            if(!root.right){
                root.right = node
            }else{
                this.insertNode(root.right,node)
            }
        }
    }
    leftCount(root){
        if(!root){
            return 0;
        }
        let count = 0;
        if(root.left){
            count = 1
        }
        return count + this.leftCount(root.left) + this.leftCount(root.right)
    }
}


const res = new bst();
res.insert(12);
res.insert(15);
res.insert(9);
res.insert(5);
res.insert(3);
console.log(res.leftCount(res.root))


//------------------------- count the children of the left parent ----------------------------//

// class Node{
//     constructor(value){
//         this.value = value;
//         this.left = null;
//         this.right = null
//     }
// }
// class bst{
//     constructor(){
//         this.root = null
//     }
//     insert(value){
//         const node = new Node(value);
//         if(!this.root){
//             this.root = node
//         }else{
//             this.insertNode(this.root,node)
//         }
//     }
//     insertNode(root,node){
//         if(node.value<root.value){
//             if(!root.left){
//                 root.left = node
//             }else{
//                 this.insertNode(root.left,node)
//             }
//         }else{
//             if(!root.right){
//                 root.right = node
//             }else{
//                 this.insertNode(root.right,node)
//             }
//         }
//     }
//     countLeftChild(){
//         if(!this.root || !this.root.left){
//             return 0
//         }
//         return this.countNode(this.root.left);
//     }
//     countNode(node){
//         if(!node){
//             return 0
//         }
//         return 1 + this.countNode(node.left) + this.countNode(node.right)
//     }
// }

// const res = new bst();
// res.insert(10);
// res.insert(13);
// res.insert(3);
// res.insert(7);
// console.log(res.countLeftChild(res.root))


//-------------------------- checking the tree balanced or not -----------------------------//

// class Node{
//     constructor(value){
//         this.value = value;
//         this.left = null;
//         this.right = null;
//     }
// }
// class bst{
//     constructor(){
//         this.root = null
//     }
//     insert(value){
//         const node = new Node(value);
//         if(!this.root){
//             this.root = node
//         }else{
//             this.insertNode(this.root,node)
//         }
//     }
//     insertNode(root,node){
//         if(node.value<root.value){
//             if(!root.left){
//                 root.left = node
//             }else{
//                 this.insertNode(root.left,node)
//             }
//         }else{
//             if(!root.right){
//                 root.right = node
//             }else{
//                 this.insertNode(root.right,node)
//             }
//         }
//     }
//     isBlanced(){
//         function checkHieght(node){
//             if(!node){
//                 return 0
//             }
//             let leftHieght = checkHieght(node.left);
//             let rightHieght = checkHieght(node.right);
//             if(leftHieght == -1 || rightHieght == -1 || Math.abs(leftHieght-rightHieght)){
//                 return -1
//             }
//             return Math.max(leftHieght,rightHieght)
//        }
//        return checkHieght(this.root)!==-1
//     }
// }

// const res = new bst();
// res.insert(24);
// res.insert(23);
// res.insert(26);
// res.insert(22);
// res.insert(25);
// res.insert(21);
// console.log(res.isBlanced())

// ----------------------- checking the bst is valid or not --------------------------//


// class Node{
//     constructor(value){
//         this.value = value;
//         this.left = null;
//         this.right = null;

//     }
// }
// class bst{
//     constructor(){
//         this.root = null
//     }
//     insert(value){
//         const node = new Node(value);
//         if(!this.root){
//             this.root = node
//         }else{
//             this.insertNode(this.root,node);
//         }
//     }
//     insertNode(root,node){
//         if(node.value<root.value){
//             if(!root.left){
//                 root.left = node;
//             }else{
//                 this.insertNode(root.left,node)
//             }
//         }else{
//             if(!root.right){
//                 root.right = node;
//             }else{
//                 this.insertNode(root.right,node)
//             }
//         }
//     }
//     isValid(root,min = -Infinity, max = Infinity){
//         if(!root){
//             return true
//         }
//         if(root.value<=min || root.value>=max){
//             return false
//         }
//         return (this.isValid(root.left,min,root.value) && this.isValid(root.right,root.value,max))
//     }
// }

// const res = new bst();
// res.insert(26);
// res.insert(28);
// res.insert(25);
// res.insert(24);
// res.insert(27);
// res.insert(29);
// res.insert(23);
// console.log(res.isValid(res.root));

// //violating the bst properties
// const fin = new bst();
// fin.root = new Node(26);
// fin.root.left = new Node(28);
// fin.root.right = new Node(27);
// console.log(fin.isValid(fin.root))



//------------------------- N-ary tree --------------------//

// class Node{
//     constructor(value){
//         this.value = value;
//         this.children = []
//     }
// }
// class bst{
//     constructor(){
//         this.root = null
//     }
//     insert(value,parentVal = null){
//         const node = new Node(value);
//         if(!this.root){
//             this.root = node
//         }else{
//             const parent = this.search(this.root,parentVal);
//             if(parent){
//                 parent.children.push(node);
//             }
//         }
//     }
//     search(node,value){
//         if(!node){
//             return null
//         }
//         if(value==node.value){
//             return node
//         }
//         for(let child of node.children){
//             const res = this.search(child,value);
//             if(res){
//                 return res
//             }
//         }
//         return null
//     }
//     inorder(node){
//         if(node){
//             for(let child of node.children){
//                 this.inorder(child)
//             }
//             console.log(node.value)
//         }
//     }
// }


// const fin = new bst();
// fin.insert(1);
// fin.insert(2,1);
// fin.insert(3,1);
// fin.insert(4,2);
// fin.insert(5,2);
// fin.insert(6,3);
// fin.insert(7,3);
// console.log(fin.search(fin.root,4)?'found':'not found');
// fin.inorder(fin.root)
