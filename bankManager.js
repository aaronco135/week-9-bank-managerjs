const {  validNum  } = require('./customer')
const  readlineSync = require('readline-sync') ;


const customers = []



const isIdExist = (id,users ) =>{
    // for (const user of users){
    //     if (user.id=== id) return true
    // }
    // return false
    const user = users.filter((user)=> user.id === id)
    if( user.length === 1) return true 
    else return false


}


const showCustomers = ()=>{
    if (customers.length === 0) throw new Error("there is not any customers");
    for (let index = 0; index < customers.length; index++) {
       console.log(customers[index]);
        
    }
    return customers
}

const  Deposit = ()=>{
     const id = +readlineSync.question("enter id to deposit")
     if (!isIdExist(id ,  customers)) throw new Error("id not exist");
     
    const amount = validNum("enter a positive balance")

    for (let i=0; i<customers.length ; i++){
        if (customers[i].id ===  id){
            if (! customers[i].isActive) throw new Error("account not active");
            customers[i].balance +=  amount
        }
    }
    console.log("balance has been succefully deposit")
}

const  Withdraw = ()=>{
     const id = +readlineSync.question("enter id to withdraw")
     if (!isIdExist(id , customers)) throw new Error("id not exist");
     
    const amount = validNum("enter a positive balance")

    for (let i=0; i<customers.length ; i++){
        if (customers[i].id ===  id){
            if (! customers[i].isActive) throw new Error("account not active");
            if ( customers[i].balance < amount) throw new Error("withdraw failed");
            customers[i].balance -=  amount
        }
    }
    console.log("balance has been succefully withdraw")
}

const searchbyId = (id , customers)=>{
   return customers.find((cus )=> cus.id === id)
}

const searchbyName = (name , customers)=>{
   return customers.find((cus )=> cus.fullName.toLowerCase()  === name.toLowerCase() )
}

const searchCustomer = ()=>{
    let user 
    const userInput = readlineSync.question("enter a name or a id")
    if (+userInput){
        user = searchbyId(+userInput , customers);
    } else {
         user = searchbyName(userInput , customers);
    }
    if (! user ) throw new Error("user not found");

    console.log(user)
    
}

const closeAccount = ()=>{
    const id = validNum("enter a valid id to close")
    if (! isIdExist(id , customers)) throw Error("user not found")
    
    for (user of customers){
        if (user.id === id && user.isActive){
            user.isActive = !user.isActive 
        }
    }
    console.log("user has been closed succefuly")
}


const showStatistic = ()=>{

    if (customers.length === 0) throw Error("there is not any users")

    const totalCus = customers.length
    const totalActive = customers.filter((cus)=> cus.isActive === true).length
    const totalMoney =  customers.reduce((a,b)=> a.balance + b.balance) 
    const avgPerUser = totalMoney / totalCus
    const sortedArr = customers.toSorted((a,b)=> a.balance-b.balance)
    // const l  = customers.map((user)=>user.balance)
    // const richest = Math.max(...l)
    const richest = customers.length > 1 ?  sortedArr[customers.length-1] : customers[0]

    console.log(`
        ===statistic===
        total cus : ${totalCus}
        Active acc : ${totalActive}
        Total Money : ${totalMoney}
        Average Balance : ${avgPerUser}
        Higthest Balance : ${richest.balance}
        `)
}

module.exports =  {customers, showStatistic, closeAccount,searchCustomer,showCustomers, Withdraw ,Deposit }