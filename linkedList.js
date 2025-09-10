//linked list 

// class Node{
//      constructor(value){
//           this.value=value
//           this.next=null
//      }
// }

// class LinkedList{
//      constructor(){
//           this.head=null
//           this.size=0
//      }
//      isEmpty(){
//           return this.size==0
//      }

//      getSize(){
//           return  this.size
//      }
// }

// const list= new LinkedList()

// console.log('list is empty:',list.isEmpty())
// console.log('list size:',list.getSize())




// adding values to the linked list

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null
//      }
// }

// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
     
//      prepend(value){
//           const node= new Node(value)
//           if(this.size===0){
//                this.head=node
//           }else{
//                node.next=this.head;
//                this.head=node
//           }
//           this.size++
//      }
//      print(){
//           if(this.size===0){
//                console.log('list is empty')
//           }else{
//                let curr= this.head;
//                let listValues=''
//                while(curr){
//                     listValues +=`${curr.value} `
//                     curr=curr.next
//                }
//                console.log(listValues)
//           }
//      }
// }

// const list= new linkedList()
// console.log('list is empty?:',list.size==0)
// console.log('list size:',list.size)
// list.print()
// list.prepend(20)
// list.prepend(40)
// list.prepend(30)
// list.prepend(10)
// list.print()


//appending the linkedList

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null
//      }
// }

// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      append(value){
//           const node= new Node(value)
//           if(this.size==0){
//                this.head= node
//           }else{
//                let prev=this.head;
//                while(prev.next){
//                     prev=prev.next;
//                }
//                prev.next=node
//           }
//           this.size++
//      }
//      print(){
//           if(this.size==0){
//                console.log('list is empty')
//           }else{
//                let curr=this.head;
//                let listValues=''
//                while(curr){
//                     listValues +=`${curr.value} `
//                     curr=curr.next
//                }
//                console.log(listValues)
//           }
//      }
// }

// const list = new linkedList()

// list.print()
// list.append(12)
// list.append(20)
// list.append(50)
// list.print()




//inserting value to the linkedList


// class Node{
//      constructor(value){
//           this.value=value
//           this.next=null
//      }
// }

// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      Insert(value,index){
//           if(index < 0 || index > this.size){
//                return 
//           }

//           const node=new Node(value)
          
//           if(index === 0){
//                node.next=this.head;
//                this.head=node
//           }else{
//                let prev= this.head;
//                for(let i=0;i<index-1;i++){
//                     prev=prev.next
//                }
//                node.next=prev.next
//                prev.next=node
//           }
//           this.size++
//      }

//      print(){
//           if(this.size==0){
//                console.log('list is empty')
//           }else{
//                let curr= this.head;
//                let listValues=''
//                while(curr){
//                     listValues += `${curr.value} `
//                     curr=curr.next
//                }
//                console.log(listValues)
//           }
//      }
// }

// const list = new linkedList()

// list.print()

// list.Insert(12,0)
// list.print()

// list.Insert(23,1)
// list.Insert(232,1)
// list.print()




// removing node from the specific index

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null;
//      }
// }

// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      insert(value,index){
//           if(index < 0 || index > this.size){
//                return 
//           }
//           const node = new Node(value)
//           if(index === 0){
//                node.next=this.head;
//                this.head=node
//           }else{
//                let prev= this.head;
//                for(let i=0;i<index-1;i++){
//                     prev=prev.next
//                }
//                node.next=prev.next;
//                prev.next=node;
//           }
//           this.size++
//      }
//      removeFrom(index){
//           if(index < 0 || index >=this.size){
//                return console.log('invalid index')
//           }
//           let removedFrom;
//           if(index == 0){
//                removedFrom = this.head.value;
//                this.head=this.head.next;
//           }else{
//                let prev = this.head;
//                for(let i=0;i<index-1;i++){
//                     prev=prev.next
//                }
//                removedFrom = prev.next.value;
//                prev.next = prev.next.next
//           }
//           this.size--;
//           console.log(`removedFrom ${removedFrom}`)
//      }
//      print(){
//           if(this.size==0){
//                console.log('list is empty')
//           }else{
//                let curr = this.head;
//                let listValues = ''
//                while(curr){
//                     listValues += `${curr.value} `
//                     curr = curr.next
//                }
//                console.log(listValues)
//           }
//      }
// }


// const list = new linkedList()

// list.print()
// list.insert(23,0)
// list.insert(56,1)
// list.insert(22,2)
// list.insert(34,3)
// list.insert(10,1)
// list.print()
// list.removeFrom(2)
// list.print()



// removing value from the list

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null;
//      }
// }
// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      append(value){
//           const node = new Node(value)
//           if(this.size == 0){
//                this.head=node
//           }else{
//                let prev = this.head;
//                while(prev.next){
//                     prev=prev.next
//                }

//                prev.next=node
//           }
//           this.size++
//      }
     
//      remoValue(value){
//           if(this.size == 0){
//                console.log('list is empty')
//                return 
//           }
//           if(this.head.value === value){
//                this.head=this.head.next
//                this.size--
//                console.log(`remo ${value}`)
//                return
//           }
//           let curr = this.head;
//           while(curr.next){
//                if(curr.next.value===value){
//                     curr.next=curr.next.next
//                     this.size--
//                     console.log(`remo ${value}`)
//                     return 
//                }
//                curr = curr.next
//           }
//      }
//      print(){
//           if(this.size == 0){
//                console.log('list is empty')
//           }else{
//                let curr = this.head;
//                let listValues = ''
//                while(curr){
//                     listValues+=`${curr.value} `
//                     curr = curr.next
//                }
//                console.log(listValues)
//           }
//      }
// }

// const list = new linkedList()


// list.print()
// list.append(23)
// list.append(54)
// list.append(14)
// list.append(54)
// list.print()
// list.remoValue(14)
// list.print()



//converting array to the linkedlist

// class Node{
//      constructor(value){
//           this.value=value
//           this.next=null;
//      }
// }

// class linkeList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      append(value){
//           const node = new Node(value)
//           if(this.size==0){
//                this.head=node
//           }else{
//                let prev = this.head;
//                while(prev.next){
//                     prev=prev.next
//                }
//                prev.next=node
//           }
//           this.size++
//      }
//      fromArray(arr){
//           for(let value of arr){
//                this.append(value)
//           }
//      }
//      print(){
//           if(this.size==0){
//                console.log('list is empty')
//           }else{
//                let curr = this.head;
//                let listValues=''
//                while(curr){
//                     listValues += `${curr.value} `
//                     curr = curr.next
//                }
//                console.log(listValues)
//           }
//      }
// }


// const list = new linkeList()
// let arr=[12,33,4456,67,6,4,32,5,3,2,78]

// list.print()
// list.fromArray(arr)
// list.print()
// console.log(list.size)



// reverse the linkedList

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null
//      }
// }
// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      append(value){
//           const node = new Node(value);
//           if(this.size == 0){
//                this.head=node
//           }else{
//                let pre = this.head
//                while(pre.next){
//                     pre=pre.next
//                }
//                pre.next=node
//           }
//           this.size++
//      }
//      reverse(){
//           let curr = this.head;
//           let prev = null;
//           while(curr){
//                let next = curr.next;
//                curr.next = prev;
//                prev = curr;
//                curr = next
//           }
//           this.head=prev
//      }
//      print(){
//           if(this.size == 0){
//                console.log('list is empty')
//           }else{
//                let curr = this.head;
//                let value = ''
//                while(curr){
//                     value += ' '+curr.value
//                     curr = curr.next
//                }
//                console.log(value)
//           }
//      }
// }

// const list = new linkedList()

// list.print()

// list.append(23)
// list.append(56)
// list.append(35)
// list.print()

// list.reverse()
// list.print()


// finding the middle element 

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null
//      }
// }
// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      append(value){
//           const node = new Node(value)
//           if(this.size == 0){
//                this.head=node
//           }else{
//                let prev = this.head;
//                while(prev.next){
//                     prev = prev.next;
//                }
//                prev.next = node;
//           }
//           this.size++
//      }
//      middle(){
//           if(this.size == 0){
//                console.log('lsit is empty')
//                return 
//           }else{
//                let prev = null
//                let slow = this.head;
//                let fast = this.head
//                while(fast && fast.next){
//                     prev = slow;
//                     slow = slow.next;
//                     fast = fast.next.next
//                }
//                if(this.size%2==0){
//                     console.log(`middle elements ${prev.value} ${slow.value}`)
//                }else{
//                     console.log(`middle ${slow.value}`)
//                }
//           }
//      }
//      print(){
//           let curr = this.head;
//           let values = ''
//           while(curr){
//                values += " "+curr.value
//                curr = curr.next
//           }
//           console.log(values)

//      }
// }


// const list = new linkedList()

// list.append(12)
// list.append(45)
// list.append(45)
// list.append(68)
// list.print()
// list.middle()
// list.print()



//remove the middle elements

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null
//      }
// }
// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      append(value){
//           const node = new Node(value)
//           if(this.size == 0){
//                this.head=node;
//           }else{
//                let prev = this.head;
//                while(prev.next){
//                     prev = prev.next
//                }
//                prev.next = node
//           }
//           this.size++
//      }
//      removeFrom(index){
//           if(index < 0 || index >= this.size){
//                return 
//           }
//           let remoValue;
//           if(index == 0 ){
//                remoValue = this.head.value;
//                this.head=this.head.next
//           }else{
//                let prev = this.head;
//                for(let i=0;i<index - 1;i++){
//                     prev = prev.next
//                }
//                remoValue = prev.next.value;
//                prev.next=prev.next.next
//           }
//           this.size--
//           console.log('remo',remoValue)
//      }
//      removeMiddle(){
//           if(this.size == 0){
//                console.log('list is empty')
//                return
//           }
//           const middle = Math.floor(this.size/2)
//           const middle1 = Math.floor(this.size/2)-1
//           if(this.size%2==0){
//                this.removeFrom(middle)
//                this.removeFrom(middle1)
//           }else{
//                this.removeFrom(middle)
//           }
//      }
//      print(){
//           let curr = this.head;
//           let values = ''
//           while(curr){
//                values += ' '+curr.value
//                curr = curr.next
//           }
//           console.log(values)
//      }
// }

// const list = new linkedList()

// list.append(23)
// list.append(56)
// list.append(34)
// list.append(12)
// list.append(18)
// list.append(45)
// list.print()
// console.log(list.size)
// list.removeMiddle()
// list.print()



// removing the duplicate elements

// class Node{
//      constructor(value){
//           this.value=value;
//           this.next=null
//      }
// }
// class linkedList{
//      constructor(){
//           this.head=null;
//           this.size=0
//      }
//      append(value){
//           const node = new Node(value)
//           if(this.size==0){
//                this.head=node
//           }else{
//                let prev = this.head
//                while(prev.next){
//                     prev = prev.next
//                }
//                prev.next=node
//           }
//           this.size++
//      }
//      removeDuplicates(){
//           if(this.size == 0){
//                console.log("list is empty")
//                return 
//           }
//           const seen = new Set()
//           let curr = this.head;
//           let prev = null;
//           while(curr){
//                if(seen.has(curr.value)){
//                     prev.next=curr.next
//                }else{
//                     seen.add(curr.value)
//                     prev=curr;
//                }
//                curr = curr.next
//           }
//      }
//      print(){
//           let curr = this.head;
//           let values = ''
//           while(curr){
//                values += ' '+curr.value
//                curr = curr.next
//           }
//           console.log(values)
//      }
// }

// const list = new linkedList()

// list.append(45)
// list.append(23)
// list.append(12)
// list.append(12)
// list.append(23)
// list.print()

// list.removeDuplicates()
// list.print()



//finding the odd elements

// class Node{
//           constructor(value){
//                this.value=value;
//                this.next=null
//           }
//      }
//      class linkedList{
//           constructor(){
//                this.head=null;
//                this.size=0
//           }
//           append(value){
//                const node = new Node(value)
//                if(this.size==0){
//                     this.head=node
//                }else{
//                     let prev = this.head
//                     while(prev.next){
//                          prev = prev.next
//                     }
//                     prev.next=node
//                }
//                this.size++
//           }
//           findOdd(){
//                if(this.size == 0){
//                     console.log('list is empty')
//                     return 
//                }
//                let curr = this.head;
//                while(curr){
//                     if(curr.value %2!==0){
//                          console.log('odd',curr.value)
//                     }
//                     curr= curr.next
//                }
//           }
//           print(){
//                let curr = this.head;
//                let values = ''
//                while(curr){
//                     values += ' '+curr.value
//                     curr = curr.next
//                }
//                console.log(values)
//           }
//      }
     
//      const list = new linkedList()
     
//      list.append(45)
//      list.append(23)
//      list.append(12)
//      list.append(12)
//      list.append(23)
//      list.print()
     
//      list.findOdd()
//      list.print()




//removing the odd elements

// class Node{
//           constructor(value){
//                this.value=value;
//                this.next=null
//           }
//      }
//      class linkedList{
//           constructor(){
//                this.head=null;
//                this.size=0
//           }
//           append(value){
//                const node = new Node(value)
//                if(this.size==0){
//                     this.head=node
//                }else{
//                     let prev = this.head
//                     while(prev.next){
//                          prev = prev.next
//                     }
//                     prev.next=node
//                }
//                this.size++
//           }
//          removeOdd(){
//               while(this.head && this.head.value %2!==0){
//                this.head=this.head.next
//                this.size--
//               }
//               let curr = this.head;

//               while(curr && curr.next){
//                     if(curr.next.value %2!==0){
//                          curr.next = curr.next.next;
//                          this.size--
//                     }else{
//                          curr = curr.next
//                     }
//               }
//          }
//           print(){
//                let curr = this.head;
//                let values = ''
//                while(curr){
//                     values += ' '+curr.value
//                     curr = curr.next
//                }
//                console.log(values)
//           }
//      }
     
//      const list = new linkedList()
     
//      list.append(45)
//      list.append(23)
//      list.append(12)
//      list.append(12)
//      list.append(23)
//      list.print()
     
//      list.removeOdd()
//      list.print()


