export class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  /**
   * ()
   */
  addFirst(value) {
    let current = this.head;
    if (!current) {
      this.head = new Node(value);
    } else {
      this.head = new Node(value, current);
    }
    this.size++;
  }

  addLast(value) {
    let current = this.head;
    if (!current) {
      this.head = new Node(value);
    } else {
      while (current.next) {
        current = current.next;
      }
      current.next = new Node(value);
    }
    this.size++;
  }
  add(value, position) {
    if (position < 0 || position > this.size) {
      throw new Error("Mauvaise position");
    } else if (position === 0) {
      this.head = new Node(value, this.head);
    } else {
      let current = this.head;
      while (position - 1) {
        current = current.next;
        position--;
      }
      current.next = new Node(value, current.next);
    }
    this.size++;
  }

  removeFirst() {
    let current = this.head;
    if (!current) {
      return null;
    } else {
      this.head = current.next;
      this.size--;
      return current.value;
    }
  }
  removeLast() {
    let current = this.head;
    if (!current) {
      return null;
    } else if (!current.next) {
      this.head = null;
      this.size--;
      return current.value;
    } else {
      // a, b, c, null
      while (current.next.next) {
        current = current.next;
      }
      const nodeValue = current.next.value;
      current.next = null;
      this.size--;
      return nodeValue;
    }
  }

  remove(position) {
    if (position < 0 || position > this.size - 1) {
      throw new Error("Mauvaise position");
    } else if (position == 0) {
      // a, b, c, null
      const valueNode = this.head.value;
      this.head = this.head.next;
      this.size--;
      return valueNode;
    } else {
      // a, b, c, d, e, null | position 4
      let current = this.head;
      while (position - 1) {
        current = current.next;
        position--;
      }
      const nodeValue = current.next.value;
      current.next = current.next.next;
      this.size--;
      return nodeValue;
    }
  }

  get(position) {
    // a, b, c, d, e, null
    if (position < 0 || position > this.size - 1) {
      return null;
    } else {
      let current = this.head;
      while (position) {
        current = current.next;
        position--;
      }
      return current.value;
    }
  }
  contains(value, strict = false) {
    let current = this.head;
    if (!current) {
      return false;
    } else {
      while (current) {
        let condition = strict
          ? current.value === value
          : current.value == value;
        if (condition) {
          return true;
        } else {
          current = current.next;
        }
      }
      return false;
    }
  }

  print() {
    let current = this.head;
    while (current) {
      process.stdout.write(`${current.value} -> `);
      current = current.next;
    }
    console.log("null");
  }

  clear() {
    this.head = null;
    this.size = 0;
  }
}

// const linkedList = new LinkedList();
// linkedList.addFirst("a");
// linkedList.print();
// linkedList.addFirst("b");
// linkedList.print();
// linkedList.addLast("c");
// linkedList.print();
// linkedList.add("e", 0);
// linkedList.print();
// linkedList.add("z", 4);
// linkedList.print();
// linkedList.add("l", 7);
// linkedList.print();
// linkedList.add("k", -2);
// linkedList.print();
// console.log(linkedList.removeFirst());
// linkedList.print();
// console.log(linkedList.removeLast());
// linkedList.print();
// console.log(linkedList.remove(0));
// linkedList.print();
// console.log(linkedList.remove(3));
// linkedList.print();
// console.log(linkedList.remove(3));
// linkedList.print();