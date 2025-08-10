"use strict";
class vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getInfo() {
        return `Ten xe:${this.name} (${this.year}) by ${this.company}`;
    }
}
