/**
 * Représente les caractéristiques minimales d’un véhicule motorisé.
 */
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

/**
 * Implémente un véhicule concret et fournit une méthode type-safe pour démarrer.
 */
class Car implements Vehicle {
  constructor(
    public readonly make: string,
    public readonly model: string,
    public readonly year: number
  ) {}

  start(): void {
    console.log(`The ${this.year} ${this.make} ${this.model} is starting.`);
  }
}

/**
 * Création d’une flotte de véhicules et démarrage séquentiel.
 */
const fleet: Vehicle[] = [
  new Car("BMW", "Z8", 2025),
  new Car("Volkswagen", "Golf", 2025),
  new Car("Audi", "A3", 2025),
  new Car("Peugeot", "508", 2025)
];

for (const car of fleet) {
  car.start();
}