/**
 * ! Abstract Factory:
 * Es un patrón de diseño que permite crear familias de objetos relacionados
 * sin especificar sus clases concretas.
 *
 * En lugar de crear objetos individuales directamente,
 * creamos fábricas que producen un conjunto de objetos relacionados.
 *
 * * Es útil cuando necesitas crear objetos que son parte de una familia
 * * y quieres asegurarte de que estos objetos se complementen entre sí.
 *
 * https://refactoring.guru/es/design-patterns/abstract-factory
 */

import { watch } from "node:fs";
import { COLORS } from "../helpers/colors.ts";

/**
 *  El propósito del Abstract Factory es crear familias de objetos relacionados
 *  (en este caso, hamburguesas y bebidas) sin especificar las clases concretas
 *  de cada uno de esos objetos en el código principal.
 */

interface Hamburger {
    prepare():void
}

interface Drink {
    pour():void
}

class ChickenHamburger implements Hamburger {
  prepare(): void {
    console.log('Preparando hamburguesa de %cpoio', COLORS.violet)
  }
}

class BeefHamburger implements Hamburger {
  prepare(): void {
    console.log('Preparando hamburguesa de %ccarne', COLORS.brown)
  }
}

class Water implements Drink {
  pour(): void {
    console.log('Sirviendo %cagua...', COLORS.cyan)
  }
}

class Soda implements Drink {
  pour(): void {
    console.log('Sirviendo %cgaseosa...', COLORS.red)
  }
}

interface Restaurant {
    createHamburger(): Hamburger
    createDrink(): Drink
}

class FastFoodFactory implements Restaurant {
  createHamburger(): Hamburger {
    return new BeefHamburger()
  }
  createDrink(): Drink {
    return new Soda()
  }
}

class HealthyFoodFactory implements Restaurant {
  createHamburger(): Hamburger {
    return new ChickenHamburger()
  }
  createDrink(): Drink {
    return new Water()
  }
}

function main (factory: Restaurant) {
    const drink = factory.createDrink()
    const hamburger = factory.createHamburger()
    hamburger.prepare()
    drink.pour()
}

console.log('%cMenú chatarra elegido: ', COLORS.white)
main(new FastFoodFactory())
console.log('%cMenú saludable elegido: ', COLORS.white)
main(new HealthyFoodFactory())