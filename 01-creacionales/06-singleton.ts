/**
 * ! Singleton:
 * Es un patrón de diseño creacional que garantiza que una clase
 * tenga una única instancia y proporciona un punto de acceso global a ella.
 *
 * * Es útil cuando necesitas controlar el acceso a una única instancia
 * * de una clase, como por ejemplo, en un objeto de base de datos o en un
 * * objeto de configuración.
 *
 * https://refactoring.guru/es/design-patterns/singleton
 */

import { COLORS } from "../helpers/colors.ts";

class DragonBalls {
    private static instance: DragonBalls
    private ballsColected: number

    private constructor() {
        this.ballsColected = 0
    }

    public static getInstance(): DragonBalls {
        if (!DragonBalls.instance) {
            DragonBalls.instance = new DragonBalls()
            console.log('%cLas esferas del dragon fueron creadas', COLORS.green)
        }

        return DragonBalls.instance
    }

    collectBall(): void {
        if (this.ballsColected < 7) {
            this.ballsColected++
            console.log(
                `Esfera recolectada. Total de esferas: ${ this.ballsColected }`
            )
            return
        }

        console.log('Ya se han recolectado todas las esferas, puedes invocar a Shenlong')
    }

    summonShenlong():void {
        if (this.ballsColected === 7) {
            console.log('Puedes pedir 3 deseos')
            this.ballsColected = 0
            return
        }

        console.log(`Esferas insuficientes, aun debes encontrar ${ 7 - this.ballsColected } esferas`)
    }
}

function main() {
    const gokuEsferasDragon = DragonBalls.getInstance()

    gokuEsferasDragon.collectBall()
    gokuEsferasDragon.collectBall()
    gokuEsferasDragon.collectBall()

    gokuEsferasDragon.summonShenlong()

    const vegettaEsferasDragon = DragonBalls.getInstance()

    vegettaEsferasDragon.collectBall()
    vegettaEsferasDragon.collectBall()
    vegettaEsferasDragon.collectBall()
    vegettaEsferasDragon.collectBall()

    gokuEsferasDragon.summonShenlong()
}

main()