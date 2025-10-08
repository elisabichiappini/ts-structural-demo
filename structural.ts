interface Person {
    name: string,
    age?: number,
}

function greet(p: Person){
    console.log(`Ciao ${p.name}${p.age? ',' + p.age : ""}`);
}

const apiUser = {name: 'Alice', age: 30, city: 'NY'};
console.log(greet(apiUser));

class PersonClass{
    constructor(public name: string, public age: number) {}
}

const pc = new PersonClass('marco', 44);

greet(pc);

// per avviare il node npx ts-node structural.ts