const  readlineSync = require('readline-sync') ;


 const getValidStr = ( mess) =>{
    let user_input 
    while (! user_input){
        user_input = readlineSync.question(mess)
    }
    return user_input
 }


 const getValidNum = (mess) =>{
    let validNum = false
    let user_input = 0
    while (! validNum){
        user_input = +readlineSync.question(mess)
        user_input += user_input
        if (user_input> 0)return  user_input
    }
 }

const getUserInput = ()=>{
    const fullName = getValidStr("enter a valid full name")

    let validBank = false
    listOfAccount = ["Regular","Premium", "Student"  ]
    let bankAccount
    while (! validBank){
      bankAccount = getValidStr("enter a valid bank account [Student/Premium/Regular]")
     for (type of listOfAccount){
        if( type===bankAccount ){
            validBank  = true
        }
     }
    }
    const  balance = getValidNum("enter a valid balance")

    return {fullName,bankAccount, balance }
}


const isIdExist = (users)=>{
    const id = getValidNum("enter a valid ID")

    for (const user of users){
        if (user.id === id && user.isActive) return user.id
    }
    return -1

}
console.log( ! -1)
getValidNum("entwr anum")

module.exports = { getUserInput , getValidNum , getValidStr,isIdExist}