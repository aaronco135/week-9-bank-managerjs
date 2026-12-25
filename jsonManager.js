const  fs = require('fs');


const path = './data.json'

const getFromJson = ()=>{
    try {
     const  contents = fs.readFileSync(path);
     const  jsonContent = JSON.parse(contents); 
     console.log(jsonContent)
    } catch (error){
        console.log(error)
    }
}

const writeToJson = (customers) =>{
  try {
     const  data = {data : customers}
     fs.writeFileSync( path, JSON.stringify(data, null , 2), "utf8")
     console.log("has been created")
    } catch (error){
        console.log(error)
    }
}

module.exports = {getFromJson , writeToJson}

