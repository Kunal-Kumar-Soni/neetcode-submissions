class Solution {
  evalRPN(tokens) {
    let stack = [];
    for (const element of tokens) {
      if (isNaN(Number(element))) {
        const lastVal = stack.pop();
        const secondLastVal = stack.pop();

        switch (element) {
          case "+":
            stack.push(secondLastVal + lastVal);
            break;
          case "-":
            stack.push(secondLastVal - lastVal);
            break;
          case "*":
            stack.push(secondLastVal * lastVal);
            break;
          case "/":
            stack.push(Math.trunc(secondLastVal / lastVal));
            break;
        }
      } else {
        stack.push(Number(element));
      }
    }
    return stack[stack.length - 1];
  }
}