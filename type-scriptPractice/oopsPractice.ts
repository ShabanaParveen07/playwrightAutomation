// class object constructor
class Employee {
    name:string
    age: number
    salary: number
    constructor(name:string, age:number, salary:number){
        this.name=name
        this.age=age
        this.salary=salary
    }
    displayDetails(){
        console.log(this.name)
        console.log(this.age)
        console.log(this.salary)
    }
}
const emp1 = new Employee('shabana',39,500000)
emp1.displayDetails()