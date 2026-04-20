/**
 * ! Inmutabilidad con copia
 * Aunque la inmutabilidad es una buena práctica, no siempre es posible.
 * En estos casos, se puede hacer una copia del objeto y modificar la copia.
 *
 *  * Es útil para mantener un historial de estados en aplicaciones interactivas.
 *
 */

import { COLORS } from "../helpers/colors.ts";

class CodeEditorState {
    readonly content: string
    readonly cursorPointer: number
    readonly unsavedChanges: boolean

    constructor(content: string, cursorPointer: number, unsavedChanges: boolean){
        this.content = content
        this.cursorPointer = cursorPointer
        this.unsavedChanges = unsavedChanges
    }

    copyWith({ content, cursorPointer, unsavedChanges }: Partial<CodeEditorState>): CodeEditorState {
        return new CodeEditorState(
            content ?? this.content,
            cursorPointer ?? this.cursorPointer,
            unsavedChanges ?? this.unsavedChanges
        )
    }

    displayState() {
        console.log('\n%cEstado del editor: ', COLORS.green)
        console.log(`
            Contenido: ${ this.content }
            Cursor position: ${ this.cursorPointer }    
            Unsaved changes: ${ this.unsavedChanges }
        `)
    }
}
class CodeEditorHistory {

    private history: CodeEditorState[] = []
    private currentIndex: number = -1
    
    save( state: CodeEditorState): void {
        if (this.currentIndex < this.history.length -1 ) {
            this.history = this.history.splice(0, this.currentIndex + 1)
        }

        this.history.push(state)
        this.currentIndex++
    }

    undo(): CodeEditorState | undefined | null {
        if (this.currentIndex > 0) {
            this.currentIndex --
            return this.history[this.currentIndex]
        }

        return null
    }

    redo(): CodeEditorState | undefined | null {
        if (this.currentIndex < this.history.length) {
            this.currentIndex++
            return this.history[this.currentIndex]
        }

        return null
    }
}

function main() {
    const history = new CodeEditorHistory()
    let editorState = new CodeEditorState("console.log('Hola mundo')", 2, false)

    history.save(editorState)

    console.log('%cEstado actual: ', COLORS.cyan)
    editorState.displayState()

    console.log('%cNuevo estado: ', COLORS.red)
    editorState = editorState.copyWith({
        content: "console.log('Hola 2') \n console.log('Una nueva línea')",
        cursorPointer: 3
    })
    history.save(editorState)
    editorState.displayState()

    console.log('%cNuevo estado: ', COLORS.orange)
    history.undo()
    editorState.displayState()
}

main()