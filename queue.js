
//-------------- queue ----------------//

// class queue{
//      constructor(){
//           this.item = []
          
//      }
//      enqueue(value){
//           this.item.push(value)
//      }
//      dequeue(){
//           this.item.shift()
//      }
//      display(){
//           console.log(this.item)
//      }

// }

// const que = new queue();

// que.enqueue(52)
// que.enqueue(25)
// que.enqueue(63)
// que.enqueue(89)
// que.dequeue()
// que.display()


// -------------- stack using queue -----------------//


// class Stack{
//      constructor(){
//           this.queue1 = [];
//           this.queue2 = [];
//      }
//      push(value){
//           this.queue1.push(value)
          
//                while(this.queue2.length ){
//                     this.queue1.push(this.queue2.shift())
//                }

          
//           [this.queue1,this.queue2] = [this.queue2,this.queue1]
//      }
//      pop(){
//           return this.queue2.pop()
//      }
//      display(){
//           console.log(this.queue2)
//      }
// }

// const stack = new Stack()

// stack.push(52)
// stack.push(53)
// stack.pop()
// stack.display()


// --------------------- queue using stack ------------------ //

// class queue{
//      constructor(){
//           this.stack1 = [];
//           this.stack2 = [];
//      }
//      enqueue(value){
//           this.stack1.push(value)
         
//      }
//      dequeue(){
//           if(this.stack2.length == 0){
//                while(this.stack1.length>0){
//                     this.stack2.push(this.stack1.shift())
//                }
//           }
//           return this.stack2.pop()
//      }
//      display(){
//           let copy = [...this.stack2].reverse()
//           let res = [...copy,...this.stack1]
//           console.log(res)
//      }
// }

// const que = new queue()

// que.enqueue(52)
// que.enqueue(63)
// que.dequeue()
// que.display()


//----------------- queue using linked list ----------------//

// class Node{
//      constructor(value){
//           this.value = value;
//           this.next = null
//      }
// }
// class que{
//      constructor(){
//           this.front = null;
//           this.rear = null;
//           this.size = 0;
//      }
//      enque(value){
//           const node =new Node(value)
//           if(this.front==null){
//                this.front = this.rear = node
//           }else{
//                this.rear.next=node
//                this.rear = node
//           }
//           this.size++
//      }
//      deque(){
//           this.front = this.front.next;
//           if(this.front==null){
//                this.rear = null;
//           }
//           this.size--
//           return 
//      }
//      display(){
//           let curr = this.front;
//           let values = '';
//           while(curr){
//                values += ' '+curr.value
//                curr = curr.next
//           }
//           console.log(values)
//      }
// }


// const quee = new que()

// quee.enque(89)
// quee.enque(909)
// quee.deque()
// quee.display()


//---------------- circular queue ---------------------//


// class CircularQueue {
//      constructor(size) {
//          this.queue = new Array(size);
//          this.size = size;
//          this.front = -1;
//          this.rear = -1;
//      }
 
//      // Add an element to the queue
//      enqueue(value) {
//          // Check if the queue is full
//          if ((this.rear + 1) % this.size === this.front) {
//              console.log("Queue is full!");
//              return;
//          }
//          // If the queue is empty
//          if (this.front === -1) {
//              this.front = 0;
//          }
//          // Increment rear and insert the value
//          this.rear = (this.rear + 1) % this.size;
//          this.queue[this.rear] = value;
//          console.log(`Enqueued: ${value}`);
//      }
 
//      // Remove an element from the queue
//      dequeue() {
//          // Check if the queue is empty
//          if (this.front === -1) {
//              console.log("Queue is empty!");
//              return null;
//          }
//          const value = this.queue[this.front];
//          // If the queue becomes empty after this operation
//          if (this.front === this.rear) {
//              this.front = -1;
//              this.rear = -1;
//          } else {
//              // Increment front
//              this.front = (this.front + 1) % this.size;
//          }
//          console.log(`Dequeued: ${value}`);
//          return value;
//      }
 
//      // Display the queue
//      display() {
//          if (this.front === -1) {
//              console.log("Queue is empty!");
//              return;
//          }
//          let i = this.front;
//          let result = [];
//          while (true) {
//              result.push(this.queue[i]);
//              if (i === this.rear) break;
//              i = (i + 1) % this.size;
//          }
//          console.log(`Queue: [${result.join(", ")}]`);
//      }
//  }
 
//  // Example usage
//  const cq = new CircularQueue(5);
 
//  cq.enqueue(10);
//  cq.enqueue(20);
//  cq.enqueue(30);
//  cq.enqueue(40);
//  cq.enqueue(50); // Queue is now full
//  cq.display();
 
//  cq.dequeue();
//  cq.dequeue();
//  cq.enqueue(60); // Wrap-around occurs here
//  cq.enqueue(70);
//  cq.display();
 
//  cq.dequeue();
//  cq.display();
 


//------------------ priority queue ----------------//

// class queue{
//      constructor(){
//           this.queue = []
//      }
//      enqueue(value,priority){
//           const node = {value,priority};
//           this.queue.push(node);

//           this.queue.sort((a,b)=>a.priority-b.priority);
//      }
//      dequeue(){
//           if(this.isEmpty()){
//                return null
//           }
//           return this.queue.shift()
//      }
//      peek(){
//           return this.isEmpty() ? null : this.queue[0];
//      }
//      isEmpty(){
//           return this.queue.length == 0
//      }
//      display(){
//           for(let i=0;i<this.queue.length;i++){
//                console.log(this.queue[i])
//           }
//      }
// }


// const dq = new queue()

// dq.enqueue('nala',10)
// dq.enqueue('nallath',1)

// dq.enqueue('malar',2)
// console.log(dq.dequeue())
// dq.display()
// console.log('deleted:',dq.dequeue())
// console.log('peek:',dq.peek())



// class hashTable{
//      constructor(size){
//          this.table = new Array(size);
//          this.size = size
//      }
//      hash(key){
//          let hash = 0;
//          for(let i=0;i<key.length;i++){
//              hash += key.charCodeAt(i)
//          }
//          return hash % this.size
//      }
//      push(key,value){
//          let index = this.hash(key);
//          while(this.table[index] && this.table[index][0] !== key){
//              index = (index+1) % this.size
//          }
//          this.table[index] = [key,value]
//      }
//      display(){
//          for(let i=0;i<this.table.length;i++){
//              if(this.table[i]){
//                  console.log(i,this.table[i])
//              }
//          }
//      }
//  }
 
//  const table = new hashTable();
 
//  table.push('name','thanveer')
//  table.push('age',22);
//  table.push('job','developer')
//  table.display()





 