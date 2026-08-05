/**
 * Generic Classes
 */

class Storage1<T> {
  private data: T[] = [];

  add(item: T) {
    this.data.push(item);
  }

  getAll() {
    return this.data;
  }
}

const numberStorage = new Storage1<number>();

numberStorage.add(10);
numberStorage.add(20);

console.log(numberStorage.getAll());

const stringStorage = new Storage1<string>();

stringStorage.add("Apple");
stringStorage.add("Banana");

console.log(stringStorage.getAll());
