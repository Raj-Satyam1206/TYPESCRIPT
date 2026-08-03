interface Printable {
  print(): void;
}

abstract class Document1 {
  constructor(public title: string) {}

  open() {
    console.log(`${this.title} opened`);
  }

  abstract save(): void;
}

class PDFDocument extends Document1 implements Printable {
  save() {
    console.log("PDF Saved");
  }

  print() {
    console.log("Printing PDF");
  }
}

const pdf = new PDFDocument("TypeScript Notes");

pdf.open();
pdf.save();
pdf.print();
