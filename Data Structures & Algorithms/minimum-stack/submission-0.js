class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(val) {
    this.stack.push(val);

    if (this.minStack.length) {
      let minStackPreviousVal = this.minStack[this.minStack.length - 1];
      this.minStack.push(Math.min(minStackPreviousVal, val));
    } else {
      this.minStack.push(val);
    }
  }

  pop() {
    this.stack.pop();
    this.minStack.pop();
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}