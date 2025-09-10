//-------------------- implimenting stack ----------------//

// class Stack{
//      constructor(){
//           this.stack = [];
//      }
//      push(element){
//           this.stack.push(element)
//      }
//      pop(){
//           this.stack.pop()
//      }
//      peek(){
//           return this.stack[this.stack.length-1]
//      }
//      display(){
//           console.log(this.stack)
//      }
// }

// const stack = new Stack()

// stack.push(25)
// stack.push(520)
// stack.push(55)
// stack.push(65)
// stack.push(63)
// // stack.pop()
// stack.display()
// console.log(stack.peek())

//--------------- stack using linked list --------------//

// class Node{
//      constructor(value){
//           this.value = value;
//           this.next = null
//      }

// }
// class stack{
//      constructor(){
//           this.head = null;
//           this.size = 0;
//      }
//      push(value){
//           const node = new Node(value);
//           node.next = this.head;
//           this.head = node
//      }
//      pop(){
//           let value = this.head.value
//           this.head = this.head.next
//           this.size--;
//            return value
//      }
//      peek(){
//           return this.head.value
//      }
//      display(){
//           let curr = this.head;
//           let values = ''
//           while(curr){
//                values += ' '+curr.value;
//                curr = curr.next
//           }
//           console.log(values)
//      }
// }

// const Stack = new stack()

// Stack.push(52)
// Stack.push(25)
// Stack.push(563)
// Stack.push(52)
// Stack.push(62)
// // console.log(Stack.pop())
// // console.log(Stack.peek() )  
// Stack.display()



//--------------- finding valid paranthasis----------------//

// class Stack{
//      constructor(){
//           this.stack = []
//      }
//      push(value){
//           this.stack.push(value)
//      }
//      pop(){
//           return this.stack.pop()
//      }
//      isEmpty(){
//           return this.stack.length === 0;
//      }
     
// }
// function valid(s){
//      const stack = new Stack();
//      const matchingBracket = {
//           ")":"(",
//           "}":"{",
//           "]":"["
//      };
//      for(let char of s){
//           if(char == "(" || char == "{" || char== "["){
//                stack.push(char);
//           }else if(char == ")" || char == "}" || char == "]"){
//           if(stack.pop() !== matchingBracket[char]){
//                return false
//           }
//          }
//      }
//      return stack.isEmpty()
// }


// console.log(valid('[]()'))
// console.log(valid('[{()}]'))
// console.log(valid('[{{}}]'))
// console.log(valid('[}'))


// ---------------- reversing the string using the stack-----------------//

// class Stack{
//      constructor(){
//           this.stack = []
//      }
//      push(value){
//           this.stack.push(value)
//      }
//      pop(){
//           return this.stack.pop()
//      }
//      isEmpty(){
//           return this.stack.length == 0;
//      }
// }

// function reverese(str){
//      const stack = new Stack();

//      for(let s of str){
//             stack.push(s)
//      }
//      // let reverse = ''
//      // while(!stack.isEmpty()){
//      //      reverse += stack.pop()
//      // }
//      // return reverse
//      return stack
// }

// console.log(reverese("abbaca"))



//--------------- avoiding the duplicate element from adding to the stack ----------------//

// class stack {
//      constructor(){
//          this.stack = [];
//          this.set = new Set()
//      }
//      push(value){
//          if(!this.set.has(value)){
//              this.stack.push(value)
//              this.set.add(value)
//          }else{
//              console.log(`the ${value} is already in the stack`)
//          }
//      }
//      pop(){
//          let value = this.stack.pop()
//          this.set.delete(value)
//          return value;
//      }
//      display(){
//          console.log(this.stack)
//      }
//  }
 
//  const stac = new stack();
 
//  stac.push(12);
//  stac.push(45)
//  stac.push(65)
//  // stac.pop()
//  stac.push(12)
//  stac.display()