class Node{
     constructor(){
         this.children = {}
         this.endword =false
     }
 } 
 class Trie{
     constructor(){
         this.root = new Node()         
     }
 insert(word){
     let curr = this.root
     for(let char of word){
         if(!curr.children[char]){
             curr.children[char] = new Node()
         }
         curr = curr.children[char]
     }
     curr.endword = true
 }
 search(word){
     let cur = this.root
     for(let char of word){
         if(!cur.children[char]){
             return false
         }
         cur= cur.children[char]
     }
     return cur.endword
 }    
    startWith(word){
         let cur = this.root
         for(let char of word){
             if(!cur.children[char]){
                 return false
             }
             cur = cur.children[char]
         }
         return true
    } 
     print(root = this.root,word=" "){
         if(root.endword){
             console.log(word)
         }
         for(let char in root.children){
             if(root.children[char]){
                 this.print(root.children[char],word+char)
             }
         }
     }     
     autoComplete(prifix){
         let cur = this.root
         let res = []
         for(let char of prifix){
             if(!cur.children[char]){
                 return []
             }
             cur = cur.children[char]
         }         
         function traverse(cur,prifix){
             if(cur.endword){
                 res.push(prifix)
             }
             for(let char in cur.children){
                 traverse(cur.children[char],prifix+char)
             }             
         }
             traverse(cur,prifix)
             return res
     }
     deleteWord(word){         
         function deletefn(word,cur,index){
             if(index == word.length){
                 if(!cur.endword){
                     return false
                 }
                 cur.endword=false
                 return Object.keys(cur.children).length==0
             }             
             let el = word[index]
             if(!cur.children[el]){
                 return false
             }
             let result = deletefn(word,cur.children[el],index+1)
             if(result){
                 delete cur.children[el]
                 return Object.keys(cur.children).length==0&&!cur.endword
             }
             return false
         }
         deletefn(word,this.root,0)         
     }
     longestPrifix(){
         let res = ""
         function traverse(word,root){
         if(root.endword){
             if(word.length>res.length){
                 res = word
             }
         }
         for(let el in root.children){
             if(root.children[el]){
                 traverse(word+el,root.children[el])
             }
         }             
         }
         traverse("",this.root)
         return res
     }    
 }
 
 const trie = new Trie()
 trie.insert("APPLE")
 trie.insert("APP")
 trie.insert("BANANA")
 console.log(trie.search("BANANA"))
 console.log(trie.startWith("APPL"))
//  trie.deleteWord("APPLE")
 trie.print()
 console.log(trie.autoComplete("APP"));
 console.log(trie.longestPrifix(''))




//------------------------------- Trie -----------------------------//

// class trieNode{
//     constructor(){
//         this.children = {};
//         this.isEndOfWord = false
//     }
// }
// class trie{
//     constructor(){
//         this.root = new trieNode()
//     }
//     insert(word){
//         let curr = this.root;
//         for(let char of word){
//             if(!curr.children[char]){
//                 curr.children[char] = new trieNode()
//             }
//             curr = curr.children[char]
//         }
//         curr.isEndOfWord = true
//     }
//     search(word){
//         let curr = this.root;
//         for(let char of word){
//             if(!curr.children[char]){
//                 return false
//             }
//             curr = curr.children[char]
//         }
//         return curr.isEndOfWord
//     }
//    startWith(word){
//        let curr = this.root;
//        for(let char of word){
//            if(!curr.children[char]){
//                return false
//            }
//            curr = curr.children[char]
//        }
//        return true
//    }
//    sugetion(word){
//        let curr = this.root;
//        for(let char of word){
//         if(!curr.children[char]){
//             return []
//         }
//         curr = curr.children[char]
//        }
//        return this.collectWords(curr,word)
//    }
//    collectWords(node,word){
//        let words = [];
//        if(node.isEndOfWord){
//            words.push(word)
//        }
//        for(let char in node.children){
//            words = words.concat(this.collectWords(node.children[char],word + char))
//        }
//        return words
//    }
// }

// const res = new trie();
// res.insert('patti');
// res.insert('poocha');
// res.insert('pashu');
// res.insert('ashik');
// res.insert('dilshad');

// console.log(res.search('patti'))
// console.log(res.startWith('po'))

// console.log(res.sugetion('p'))


//------------------------- finding the longest prefix -------------------------------//


// class trieNode{
//     constructor(){
//         this.children ={};
//         this.isEndOfWord = false
//     }
// }

// class trie{
//     constructor(){
//         this.root = new trieNode()
//     }
//     insert(word){
//         let curr = this.root;
//         for(let char of word){
//             if(!curr.children[char]){
//                 curr.children[char] = new trieNode()
//             }
//             curr = curr.children[char]
//         }
//         curr.isEndOfWord = true
//     }
//     search(word){
//         let curr = this.root;
//         for(let char of word){
//             if(!curr.children[char]){
//                 return false
//             }
//         }
//         return curr.isEndOfWord
//     }
//     longest(word){
//         let curr = this.root;
//         let prefix = '';
//         for(let char of word){
//             if(curr.children[char]){
//                 prefix += char;
//                 curr = curr.children[char]
//                 if(curr.isEndOfWord){
//                     break;
//                 }
//             }else{
//                 break;
//             }
//         }
//         return prefix
//     }
// }

// const res = new trie();

// res.insert('thanveer');
// console.log(res.longest('thank'))


// ---------------- craeting the distinct words --------------------- //

// class trieNode{
//     constructor(){
//         this.children = {};
//         this.isEnd = false
//     }
// }
// class trie{
//     constructor(){
//         this.root = new trieNode()
//     }
//     insert(word){
//         let curr = this.root;
//         for(let char of word){
//             if(!curr.children[char]){
//                 curr.children[char] = new trieNode()
//             }
//             curr = curr.children[char]
//         }
//         curr.isEnd = true
//     }
//     search(word){
//         let curr = this.root;
//         for(let char of word){
//             if(!curr.children[char]){
//                 return false
//             }
//             curr = curr.children[char]
//         }
//         return curr.isEnd
//     }
//     distinct(s){
//         let arr = [];
//         for(let i= 0 ;i < s.length ; i++){
//             let curr = '';
//             for(let j = i ; j < s.length ; j++){
//                 curr +=s[j];
//                 arr.push(curr)
//             }
//         }
//         return arr
//     }
// }

// const res = new trie();
// res.insert('name');
// res.insert('thanveer');
// console.log(res.search('thanveer'));
// console.log(res.distinct('name'))