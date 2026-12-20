class Bank{
    name: string
    account:number
    balance:number
    constructor(name:string,account:number,balance: number){
        this.name=name
        this.account=account
        this.balance =balance
    }
    deposit(amount:number){
        this.balance=this.balance+amount
    }
    displayDetails(){
        console.log(this.balance)
    }
}
let count = new Bank('shabana',1234,1000)
count.deposit(2500)
count.displayDetails()
