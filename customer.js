const  readlineSync = require('readline-sync') ;


const validStr =(mess)=>{
    let user_input 
    while (! user_input){
        user_input = readlineSync.question(mess).trim()
    }
    return user_input 
}


const validNum =(mess)=>{
    let user_input =0
    while(true){
        user_input = +readlineSync.question(mess)
        if (user_input >= 0) return user_input
    }
}

const validAcc = ()=>{
    let user_input 
    let isValid = false
    while(!isValid ){
        user_input = readlineSync.question("enter a valid category  Regular or Student or Premium")
        if (user_input.toLowerCase()  ===  "regular" || user_input.toLowerCase()  ===  "student" || user_input.toLowerCase()  ===  "premium" ) {
            isValid = true
        }
    }
    return user_input 
}



const createId= ()=>{
    let id = 0
    return ()=>{
        id ++
        return id
    }
}
const id1 = createId()


function createCustomer(){

    const fullName = validStr("enter a valid name")
    const balance  = validNum("enter a balance")
    const typeAccount = validAcc()
    const isActive = true
    const id = id1()
    console.log("has been created")

    return {fullName,balance , typeAccount, isActive, id}

}

module.exports =  {createCustomer ,  validNum }

