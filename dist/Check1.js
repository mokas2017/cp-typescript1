/**
 * Implémente un véhicule concret et fournit une méthode type-safe pour démarrer.
 */
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log(`The ${this.year} ${this.make} ${this.model} is starting.`);
    }
}
/**
 * Création d’une flotte de véhicules et démarrage séquentiel.
 */
const fleet = [
    new Car("BMW", "Z8", 2025),
    new Car("Volkswagen", "Golf", 2025),
    new Car("Audi", "A3", 2025),
    new Car("Peugeot", "508", 2025)
];
for (const car of fleet) {
    car.start();
}
export {};
//# sourceMappingURL=Check1.js.map