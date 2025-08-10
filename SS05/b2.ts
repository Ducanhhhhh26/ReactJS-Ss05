class student{
    public name: string;
    public age: number;
    public email: string;
    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    getInfo(): string {
        return `Tên: ${this.name}, Tuổi: ${this.age}, Email: ${this.email}`;
    }
}
const students: student[] = [
    new student("Duc Anh", 20, "ducanhcualo2403@gmail.com"),
    new student("Nguyen Van A", 22, "A@gmail.com"),
    new student("Quang Huy Dinh", 21, "huycualo@gmail.com"),
]
    for (const student of students) {
    console.log(student.getInfo());
    }
