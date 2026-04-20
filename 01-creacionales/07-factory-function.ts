/**
 * ! Factory Function
 * Es un patrón de diseño que nos permite crear objetos o funciones de manera dinámica que serán
 * usados posteriormente en el código.
 *
 * * Es útil cuando necesitamos crear objetos o funciones de manera dinámica,
 * * es decir, en tiempo de ejecución y no en tiempo de compilación.
 *
 */

import { create } from "node:domain";
import { COLORS } from "../helpers/colors.ts";

type Language = 'es' | 'en' | 'it'

function createGreeter(lang: Language) {
    return function (name: string) {
        const messages = {
            es: `Hola, %c${ name }`,
            en: `Hi, %c${ name }`,
            it: `Salve, %c${ name }`
        }
        
    return console.log(messages[lang], COLORS.red)
    };

}

function main() {
    const spanishGreeter = createGreeter("es")
    spanishGreeter('Leandro')
    const englishGreeter = createGreeter("en")
    englishGreeter('David')
    const italianGreeter = createGreeter("it")
    italianGreeter('Chiara')
}

main()