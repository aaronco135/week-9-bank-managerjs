const {customers, showStatistic, closeAccount,searchCustomer,showCustomers, Withdraw ,Deposit }  = require('./bankManager')
const { createCustomer } = require('./customer')
const {getFromJson , writeToJson} = require('./jsonManager')

const c1 = createCustomer()
const c2 = createCustomer()

customers.push(c1, c2)


// Deposit()
// Withdraw()
showStatistic()
// closeAccount()
// searchCustomer()
data = showCustomers()

writeToJson(customers)

getFromJson()