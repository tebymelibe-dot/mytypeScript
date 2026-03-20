import { data } from "react-router-dom";

let salutation: string = "Bonjour, le monde "

console.log(salutation);

let age: number = 25;

console.log(age.toFixed(2));

let isStudent: boolean = true;

console.log(isStudent);

// any type
let randomValue: any = "Hello";

console.log(randomValue);

function addTwo(num : number): number {
    return num + 2;
}

function logUser(name: string, email: string, numero: number) {
    console.log(name, email, numero);
}

function createPassword(length: number): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let password = "";

    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return password;
}

function* createUser(name: string, email: string) {
    const password = createPassword(8);
    yield { name, email, password };
}

const userGenerator = createUser("Bob", "bob@example.com");
const user = userGenerator.next().value;
console.log(user);

function createAccount(username: string, password: string, email: string): { username: string; password: string; email: string } {
    password = createPassword(8);
    
    return { username, password, email };
}

const password = createPassword(10);
console.log(password);

const account = createAccount("Alice", password, "alice@example.com");
console.log(account);

logUser("Alice", "alice@example.com", 1234567890);  

addTwo(3);


// Protocole iterable
function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const numbers = numberGenerator();

for (const num of numbers) {
    console.log(num);
}

// Protocole itereur 

const monObjetIterable = {
    data: [1, 2, 3],
    [Symbol.iterator]() {
        let index = 0;
        const data = this.data;
        return {
            next() {
                if (index < data.length) {
                    return { value: data[index++], done: false };
                } else {
                    return { done: true };
                }
            }
        };
    }
};


export {};