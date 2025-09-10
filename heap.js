
// class minHeap{
//     constructor(){
//         this.heap = []
//     }
//     getParentIdx(index){
//         return Math.floor((index -1)/2)
//     }
//     getLeftChildIdx(index){
//         return 2*index+1
//     }
//     getRightChildIdx(index){
//         return 2*index+2
//     }
//     swap(i,j){
//         [this.heap[i],this.heap[j]] = [this.heap[j],this.heap[i]]
//     }
//     insert(value){
//         this.heap.push(value);
//         this.heapifyUp();
//     }
//     heapifyUp(){
//         let index = this.heap.length-1;
//         while(index>0){
//             let parentIdx = this.getParentIdx(index);
//             if(this.heap[index] < this.heap[parentIdx]){
//                 this.swap(index,parentIdx);
//                 index = parentIdx;
//             }else{
//                 break
//             }
//         }
//     }
//     remove(){
//         if(this.heap.length == 0){
//             return null
//         }
//         if(this.heap.length == 1){
//             return this.heap.pop()
//         }
//         let min = this.heap[0]
//         this.heap[0] = this.heap.pop();
//         this.heapifyDown();
//         return min
//     }
//     heapifyDown(){
//         let index = 0;
//         const length = this.heap.length;
//         while(true){
//             let leftChildIdx = this.getLeftChildIdx(index);
//             let rightChildIdx = this.getRightChildIdx(index);
//             let smallest = index
//             if(leftChildIdx<length && this.heap[leftChildIdx]<this.heap[smallest] ){
//                 smallest = leftChildIdx
//             }
//             if(rightChildIdx<length && this.heap[rightChildIdx]<this.heap[smallest]){
//                 smallest = rightChildIdx
//             }
//             if(smallest !== index){
//                 this.swap(index,smallest);
//                 index = smallest;
//             }else{
//                 break;
//             }
//         }
//     }
//     heapSort(){
//         const arr = [];
//         while(this.heap.length>0){
//             arr.push(this.remove())
//         }
//         return arr
//     }
// }

// const res = new minHeap()
// res.insert(10)
// res.insert(15)
// res.insert(17)
// res.insert(20)
// res.insert(8)
// // res.insert(13)
// console.log(res.heap)
// // console.log(res.remove());
// console.log(res.heap)
// console.log(res.heapSort())



//------------------ priority queue ----------------------//

// class priority{
//     constructor(){
//         this.heap = []
//     }
//     swap(i,j){
//         [this.heap[i],this.heap[j]] = [this.heap[j],this.heap[i]]
//     }
//     insert(value,priority){
//         const node = {value,priority};
//         this.heap.push(node);
//         this.bubbleUp()
//     }
//     bubbleUp(){
//         let index = this.heap.length-1;
//         while(index>0){
//             let parentIdx = Math.floor((index - 1)/2)
//             if(this.heap[index].priority<this.heap[parentIdx].priority){
//                 this.swap(index,parentIdx);
//                 index = parentIdx;
//             }else{
//                 break;
//             }
//         }
//     }
//     remove(){
//         if(this.heap.length == 0){
//             return null
//         }
//         this.swap(0,this.heap.length-1);
//         let min = this.heap.pop();
//         this.bubbleDown();
//         return min.value;

//     }
//     bubbleDown(){
//         let index = 0;
//         let length = this.heap.length;
//         while(true){
//             let leftChildIdx = 2*index+1;
//             let rightChildIdx = 2*index+2;
//             let smallest = index;
//             if(leftChildIdx<length && this.heap[leftChildIdx].priority<this.heap[smallest].priority){
//                 smallest = leftChildIdx
//             }
//             if(rightChildIdx<length && this.heap[rightChildIdx].priority<this.heap[smallest].priority){
//                 smallest = rightChildIdx
//             }
//             if(smallest !== index){
//                 this.swap(index,smallest);
//                 index = smallest
//             }else{
//                 break;
//             }
//         }
//     }
//     peek(){
//         return this.heap[0].value
//     }
//     display(){
//         console.log(this.heap)
//     }
// }

// const res = new priority();
// res.insert(12,3);
// res.insert(23,2);
// res.insert(43,1);
// console.log(res.remove())
// res.display()
// console.log(res.peek())



// class priority{
//     constructor(){
//         this.heap = []
//     }
//     swap(i,j){
//         [this.heap[i],this.heap[j]] = [this.heap[j],this.heap[i]]
//     }
//     insert(value,priority){
//         const node = {value,priority};
//         this.heap.push(node);
//         this.bubbleUp()
//     }
//     bubbleUp(){
//         let index = this.heap.length-1;
//         while(index>0){
//             let parentIdx = Math.floor((index - 1) / 2);
//             if(this.heap[index].priority<this.heap[parentIdx].priority){
//                 this.swap(index,parentIdx);
//                 index = parentIdx;
//             }else{
//                 break;
//             }
//         }
//     }
//     remove(){
//         if(this.heap.length == 0){
//             return null
//         }
//         this.swap(0,this.heap.length-1);
//         const min = this.heap.pop();
//         this.bubbleDown();
//         return min.value
//     }
//     bubbleDown(){
//         let index = 0;
//         let length = this.heap.length;
//         while(true){
//             let leftChildIdx = 2*index+1;
//             let rightChildIdx = 2*index+2;
//             let smallest = index;
//             if(leftChildIdx<length && this.heap[leftChildIdx].priority<this.heap[smallest].priority){
//                 smallest =  leftChildIdx
//             }
//             if(rightChildIdx<length && this.heap[rightChildIdx].priority<this.heap[smallest].priority){
//                 smallest = rightChildIdx
//             }
//             if(smallest !== index){
//                 this.swap(index,smallest);
//                 index = smallest
//             }else{
//                 break
//             }
//         }
//     }
//     display(){
//         console.log(this.heap)
//     }
// }

// const res = new priority();
// res.insert(10,1);
// res.insert(23,2);
// res.insert(45,4);
// res.insert(34,3);
// res.remove()
// res.display()