let orgObj = {
    name: 'Vikrant',
    address:{city:"Dehuroad"}
}

let shallow = { ...orgObj }
let deep = JSON.parse(JSON.stringify({ ...orgObj }))

orgObj.name = 'Updated'
orgObj.address.city = 'updated'


//shallow copy nested object point to same memory

console.log(shallow,deep);