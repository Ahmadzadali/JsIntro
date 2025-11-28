const persons=[
    {
        id:1,
        firstname:"Dan",
        lastname:"Tiger",
        image:"url",
        birthday:"03.18.1990",
        gender:"male",
        hobbie:["Football","Reading"],
        nationality:"Switzerland",
        friends:[325330,325334],
        residence:100441
    },
    {
    id: 2,
    firstname: "Fan",
    lastname: "Tiger",
    image: "url",
    birthday: "03.18.2005",
    gender: "male",
    hobbie: ["Football", "Reading"],
    nationality: "switzerland",
    friends: [325330, 325334],
    residence: 10041
    },
    {
    id: 3,
    firstname: "Frank",
    lastname: "Lion",
    image: "url",
    birthday: "10.05.1991",
    gender: "male",
    hobbie: ["walking", "basketball"],
    nationality: "syria",
    friends: ["", "", ""],
    residence: 10041
  },
  {
    id: 4,
    firstname: "Bilal",
    lastname: "Zakki",
    image: "url",
    birthday: "08.19.1999",
    gender: "female",
    hobbie: ["swimming", "walking"],
    nationality: "canda",
    friends: [325330, 325326],
    residence: 10012
  },
  {
    id: 10,
    firstname: "Omar",
    lastname: "Khaled",
    image: "url",
    birthday: "01.11.2001",
    gender: "male",
    hobbie: ["basketball", "swimming"],
    nationality: "jordan",
    friends: [],
    residence: 10041
  },
  {
    id: 11,
    firstname: "Maria",
    lastname: "Costa",
    image: "url",
    birthday: "02.24.1992",
    gender: "female",
    hobbie: ["traveling", "reading"],
    nationality: "portugal",
    friends: [325333],
    residence: 10025
  },
  {
    id: 12,
    firstname: "Eren",
    lastname: "Demir",
    image: "url",
    birthday: "05.10.1997",
    gender: "male",
    hobbie: ["gym", "movies"],
    nationality: "turkey",
    friends: [],
    residence: 10041
  },
  {
    id: 13,
    firstname: "Nora",
    lastname: "Schmidt",
    image: "url",
    birthday: "11.03.1989",
    gender: "female",
    hobbie: ["painting", "hiking"],
    nationality: "austria",
    friends: [325326, 325334],
    residence: 10010
  },
  {
    id: 14,
    firstname: "Hakim",
    lastname: "Rahman",
    image: "url",
    birthday: "03.03.1994",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10014
  }
]

let result = persons.find(ps=>ps.id==10)
console.log(result)
let filter = persons.filter(ps=>ps.gender=="male")
console.log(filter)

persons.unshift({
    id: 27,
    firstname: "Murad",
    lastname: "Babayev",
    image: "url",
    birthday: "03.03.1994",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10014
})

persons.push({
    id: 16,
    firstname: "Gulnaz",
    lastname: "Safarli",
    image: "url",
    birthday: "03.03.1994",
    gender: "female",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10014
})

console.log(persons)

persons.splice(5,3,{id:17,firstname:"Ali",lastname:"Ahmadzada"},{id:18,firstname:"Sevinc",lastname:"Ahmadzada"},{id:19,firstname:"Sahil",lastname:"Nasirli"})




const ededler=[
    1,2,3,4,55,43,-3,21,67,-7,23
]
function enboyuk(eded){
    let max=eded[0];
    for(let i=0;i<ededler.length;i++){
         if(eded[i]>max){
            max = eded[i]
        }
    }
    return max
}
console.log(enboyuk(ededler))


function target(ededler,target){
    for(let i=0;i<ededler.length;i++){
        if(ededler[i]==target){
            return i
        }
    }
}

console.log(target(ededler,43))

function minelement(eded){
    let min=eded[0]
    for(let i=0;i<ededler.length;i++){
        if(eded[i]<min){
            min=eded[i]
        }
    }
    return min
}


console.log(minelement(ededler))

function sum(){
    let sum=0
    for(let i=0;i<ededler.length;i++){
        sum+=ededler[i]
    }
    return sum
}

console.log(sum(ededler))


function fibonacci(n) {
    if (n <= 0) {
        return ["0-dan böyük olmalıdır"];
    }
    if (n == 1) {
        return [0,1];
    }

    let fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }

    return fib;
}

console.log(fibonacci(1))
console.log(fibonacci(6))
console.log(fibonacci(0))






