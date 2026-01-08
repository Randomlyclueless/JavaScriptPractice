class ToyotaCar{
    // a constructor is invoked automaticallu when an object is created
    constructor(){
        console.log("Creating new Object");
    }
    start(){
        console.log("Car has started");
    }
    stop(){
        console.log("Car has stopped");
    }
    setBrand(brand){
        this.brand = brand;
    }
}

let mycar = new ToyotaCar();
mycar.setBrand("Toyota");

let car2 = new ToyotaCar();
car2.setBrand("Honda");