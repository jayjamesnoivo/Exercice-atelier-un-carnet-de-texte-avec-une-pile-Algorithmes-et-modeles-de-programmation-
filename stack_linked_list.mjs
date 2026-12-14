import { LinkedList } from "./linked_list.mjs";

export class StackLL {
  constructor() {
    this.list = new LinkedList();
  }
  push(value) {
    this.list.addFirst(value);
  }
  pop() {
    return this.list.removeFirst();
  }
  peek() {
    return this.list.get(0);
  }
  getSize() {
    return this.list.size;
  }
  isEmpty() {
    return this.list.size <= 0;
  }
  clear() {
    return this.list.clear();
  }
  print() {
    this.list.print();
  }
}

const stack = new StackLL();

// stack.print();
// stack.push(1);
// stack.push(22);
// stack.print();

// console.log(stack.peek());
// console.log(stack.pop());
// stack.print();

// console.log(stack.getSize());
// console.log(stack.isEmpty());
// console.log(stack.pop());
// console.log(stack.isEmpty());