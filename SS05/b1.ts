class vehicle {
    public name: string;
    public year: number;
    public company: string;
    constructor(name: string, year: number, company: string){
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getInfo(): string {
        return `Ten xe:${this.name} (${this.year}) by ${this.company}`;
    }
}