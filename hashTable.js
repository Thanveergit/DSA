//-------------------------basic hash Table--------------------------//

// class hashTable{
//      constructor(size){
//           this.table = new Array(size);
//           this.size = size;
//      }
//      hash(key){
//           let total = 0;
//           for(let i=0;i<key.length;i++){
//                total += key.charCodeAt(i);
//           }
//           return total % this.size;
//      }
//      set(key,value){
//           const index = this.hash(key);
//           this.table[index]=value;
//      }
//      get(key){
//           const index = this.hash(key);
//           return this.table[index]
//      }
//      remove(key){
//           const index = this.hash(key);
//           this.table[index]=undefined
//      }
//      display(){
//           for(let i=0;i<this.table.length;i++){
//                if(this.table[i]){
//                     console.log(i,this.table[i])
//                }
//           }
//      }
// }


// const table = new hashTable(5)

// table.set('name','thanveer');
// table.set('age',22);
// table.set('job','developer');
// table.display()
// console.log(table.get('name'))
// table.remove('age')
// table.display()




//-------------------------preventing the collision--------------------------//

// class hashTable{
//      constructor(size){
//           this.table = new Array(size);
//           this.size = size;
//      }
//      hash(key){
//           let total = 0;
//           for(let i=0;i<key.length;i++){
//                total += key.charCodeAt(i)
//           }
//           return total % this.size;
//      }
//      set(key,value){
//           const index = this.hash(key);
//           let bucket = this.table[index];
//           if(!bucket){
//                bucket = [];
//                this.table[index]=bucket
//           }
//           for(let i=0;i<bucket.length;i++){
//                if(bucket[i][0]==key){
//                     bucket[i][1]=value;
//                }
//           }
//           bucket.push([key,value])
//      }
//      get(key){
//           const index = this.hash(key);
//           let bucket = this.table[index];
//           if(bucket){
//                for(let i=0;i<bucket.length;i++){
//                     if(bucket[i][0]==key){
//                          return bucket[i][1]
//                     }
//                }
//           }
//           return undefined
//      }
//      remove(key){
//           const index = this.hash(key);
//           const bucket = this.table[index];
//           if(bucket){
//                for(let i=0;i<bucket.length;i++){
//                     if(bucket[i][0]==key){
//                          bucket.splice(i,1);
//                          return true
//                     }
//                }
//           }
//           return false
//      }
//      display(){
//           for(let i=0;i<this.size;i++){
//                if(this.table[i]){
//                     console.log(i,this.table[i])
//                }
//           }
//      }
// }


// const table = new hashTable(5)

// table.set('name','thanveer');
// table.set('age',22);
// table.set('job','developer');
// table.set('place','perumanna')
// table.display()
// console.log(table.get('perumanna'))
// table.remove('name')
// table.display()


//-------------------------linear probing--------------------------//

// class hashTable{
//      constructor(size){
//           this.table = new Array(size);
//           this.size = size;
//      }
//      hash(key){
//           let hash = 0;
//           for(let i=0;i<key.length;i++){
//                hash += key.charCodeAt(i)
//           }
//           return hash % this.size;
//      }
//      set(key,value){
//           let index = this.hash(key);

//           while(this.table[index] && this.table[index][0]!==key){
//                index = (index+1)%this.size
//           }
//           this.table[index] = [key,value]
//      }
//      get(key){
//           let index = this.hash(key);

//           while(this.table[index]){
//                if(this.table[index][0] == key){
//                     return this.table[index][1]
//                }
//                index = (index+1) % this.size;
//           }
//           return undefined
//      }
//      remove(key){
//           let index = this.hash(key);

//           while(this.table[index]){
//                if(this.table[index][0]==key){
//                     this.table[index]=undefined
//                }
//                index = (index+1) % this.size
//           }
//           return false
//      }
//      display(){
//           for(let i=0;i<this.size;i++){
//                if(this.table[i]){
//                     console.log(i,this.table[i])
//                }else{
//                     console.log(i,'empty')
//                }
//           }
//      }
// }

// const table = new hashTable(5);

// table.set('name','thanveer');
// table.set('age',22);
// table.set('job','developer');
// table.display()
// console.log(table.get('name'))
// console.log(table.get('age'))
// table.remove('name')
// table.display()


//-------------------------rehashing the hash table--------------------------//

// class hashTable{
//      constructor(size){
//          this.table = new Array(size);
//          this.size = size;
//          this.count = 0;
//      }
//      hash(key){
//          let hash = 0;
//          for(let i=0;i<key.length;i++){
//              hash += key.charCodeAt(i)
//          }
//          return hash % this.size
//      }
//      set(key,value){
//          let index = this.hash(key);
         
//          while(this.table[index] && this.table[index][0] !== key){
//              index = (index + 1) % this.size
//          }
//          if(!this.table[index]){
//              this.count++
//          }
//          this.table[index] = [key,value]
         
//          let load = this.count / this.size
//          if(load > 0.7){
//              this.rehash()
//          }
//      }
//      rehash(){
//          let oldTable = this.table;
//          this.size = this.size * 2;
//          this.table = new Array(this.size);
//          this.count = 0;
         
//          for(let i=0;i<oldTable.length;i++){
//              if(oldTable[i]){
//                  const [key,value] = oldTable[i]
//                  this.set(key,value)
//              }
//          }
//      }
//      get(key){
//          let index = this.hash(key);
         
//          while(this.table[index]){
//              if(this.table[index][0]==key){
//                  return this.table[index][1]
//              }
//              index= (index + 1) % this.size
//          }
//          return undefined
//      }
     
//      display(){
//          for(let i=0;i<this.size;i++){
//              if(this.table[i]){
//                  console.log(i,this.table[i])
//              }
//          }
//      }
//  }
 
//  const table = new hashTable(6);
//  table.set('name','thanveer');
//  table.set('age',22);
//  table.set('job','developer');
//  table.set('place','perumanna')
//  table.display()
//  console.log(table.count)



// --------------------- quadratic probing -------------------- //

// class hashTable{
//      constructor(size){
//           this.table = new Array(size);
//           this.size = size;
//           this.count = 0;
//      }
//      hash(key){
//           let hash = 0 ;
//           for(let char of key){
//                hash += char.charCodeAt(0)
//           }
//           return hash % this.size;
//      }
//      set(key,value){
//           let index = this.hash(key);
//           let i = 0;
//           while(this.table[(index + i * i) % this.size] && this.table[(index + i * i)%this.size][0]!==key){
//                i++;
//           }
//           this.table[(index + i * i)%this.size] = [key,value];
//           this.count++;
//           const load = this.count / this.size;
//           if(load > 0.7){
//            this.rehash()
//           }
//      }
//      rehash(){
//           let oldTable = this.table;
//           this.size*= 2;
//           this.table = new Array(this.size);
//           this.count = 0;
//           for(let entry of oldTable){
//                if(entry){
//                     const [key,value] = entry
//                     this.set(key,value)
//                }
//           }
//      }
//      get(key){
//           let index = this.hash(key);
//           let i = 0;
//           while(this.table[(index + i * i)% this.size]){
//                if(this.table[(index + i * i) % this.size][0]===key){
//                    return this.table[(index + i *i)%this.size][1]
//                }
//           }
//           return undefined
//      }
//      display(){
//           for(let i=0;i<this.table.length;i++){
//                if(this.table[i]){
//                     console.log(i,this.table[i])
//                }
//           }
//      }
// }

// const table = new hashTable(5)

// table.set('name','thanveer');
// table.set('age',22);
// table.set('place','perumanna')
// table.set('job','developer')
// table.display()
// console.log(table.size)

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
//      set(key,value){
//          let index = this.hash(key);
//          while(this.table[index] && this.table[index][0]!==key){
//              index = (index+1) %this.size
//          }
//          this.table[index]=[key,value]
//      }
//      display(){
//          for(let i=0;i<this.table.length;i++){
//              if(this.table[i]){
//                  console.log(i,this.table[i])
//              }
//          }
//      }
//  }
 
//  const table = new hashTable(8)
 
//  table.set('name','thanveer')
//  table.set('place','perumanna');
//  table.set('age',22)
//  table.display()