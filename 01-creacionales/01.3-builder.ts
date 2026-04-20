import { networkInterfaces } from "node:os";
import { COLORS } from "../helpers/colors.ts";

class ReportBuilder {
    private title:string 
    private author:string
    private format:string
    private sections: string[] = []
    private tags: string[] = []

    constructor(title: string){
        this.title = title
    }

    setAuthor(author: string): ReportBuilder {
        this.author = author
        return this
    }

    setFormat(format: string): ReportBuilder {
        this.format = format
        return this
    }

    addSection(section: string): ReportBuilder {
        this.sections.push(section)
        return this
    }

    addTag(tag: string): ReportBuilder {
        this.tags.push(tag)
        return this
    }

    build(): string {
        return `
        {
            title: ${this.title}
            author: ${this.author}
            format: ${this.format}
            sections: ${this.sections.join(', ')}
            tags: ${this.tags.join(', ')}
            createdAt: ${new Date().toISOString()}
        }
        `
    }
}

const report = new ReportBuilder("Ventas Q1 2025")
  .addSection("Resumen ejecutivo")
  .addSection("Detalle por región")
  .setAuthor("Leandro")
  .setFormat("PDF")
  .addTag("ventas")
  .addTag("trimestral")
  .addTag("2025")
  .build()

console.log('%cResultado:\n', COLORS.cyan)
console.log(report)

// Resultado esperado:
// {
//   title: "Ventas Q1 2025",
//   author: "Leandro",
//   format: "PDF",
//   sections: ["Resumen ejecutivo", "Detalle por región"],
//   tags: ["ventas", "trimestral", "2025"],
//   createdAt: "2025-..."  <-- fecha actual
// }