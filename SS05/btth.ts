class Animal {
    private name: string;
    private age: number;
    public species: string;
    constructor(name: string, age: number, species: string) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak(): void {
        console.log(`${this.name} makes a sound.`);
    }
    getName(): string {
        return this.name;
    }
    setName(name: string): void {
        this.name = name;
    }
    setAge(age: number): void {
        this.age = age;
    }
}
class Dog extends Animal {
    public breed: string;
    constructor(name: string, age: number, species: string, breed: string) {
        super(name, age, species);
        this.breed = breed;
    }
    speak(): void {
        console.log(`${this.getName()} the ${this.breed} dog barks!`);
    }
}