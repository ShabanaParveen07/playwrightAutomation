class Car {
   private company: string;
   private model: string;
    private color: string;
    private price:number;
    private mileage: number;
    private wheels: number;

    constructor(company:string,model:string,color:string,price:number,mileage:number,wheels:number,){
    this.company=company;
    this.model=model;
    this.color=color;
    this.price=price;
    this.mileage=mileage;
    this.wheels=wheels;
    

}
private startCar():void{
    console.log(this.company + "car has started")
}
private stopCar():void{
    console.log(this.model + "car has stopped")
    
}
private carDetails():void{
    console.log('company of the car is' + this.company)
    console.log('Model of the car is' + this.model)
    console.log('Color of the car is'+ this.color)
    console.log('cost of the car is' + this.price)
    console.log('mileage of the car is' + this.mileage)
    console.log('Wheels of the car is'+ this.wheels)
}
}
const kc=new Car('Kia','Carren','black',2500000,25,4)
kc.startCar()
kc.stopCar()
kc.carDetails()