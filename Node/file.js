const fs = require("fs");

//Syncronus file 
// fs.writeFileSync("./test.txt", 'Hello Word')


//Asyncronus file
// fs.writeFile("./test.txt", "Hello pranav", (err, req)=>{

// })

//Sync
// const result = fs.readFileSync('./contact.txt','utf-8')
// console.log(result)

//Async
// fs.readFile('./contact.txt','utf-8',(err,res)=>{
//     if(err){
//         console.log("Error",err)
//     }
//     else{
//         console.log(res)
//     }
// })

fs.appendFileSync("./test.txt", `hey there\n`);