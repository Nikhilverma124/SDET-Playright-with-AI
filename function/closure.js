function callCounter() {
    let count = 0;   // private variable

    return function () {
        count++;     // increase every call
        console.log("Function called:", count, "times");
    };
}
const counter = callCounter();

counter(); // 1
counter(); // 2
counter(); // 3

