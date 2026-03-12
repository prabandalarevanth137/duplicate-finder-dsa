
// 1. Array / List
let list = ["A", "B", "C", "A", "D", "C", "E"];
console.log("Original List:", list);
// 2. Stack Example (Undo Feature)
let stack = [];
function pushStack(v){
    stack.push(v);
}
function popStack(){
    return stack.pop();
}
pushStack("X");
pushStack("Y");
console.log("Stack After Push:", stack);
console.log("Undo Operation (Pop):", popStack());
// 3. Queue Example
let queue = [];
function enqueue(v){
    queue.push(v);
}
function dequeue(){
    return queue.shift();
}
list.forEach(item => enqueue(item));
console.log("Queue After Enqueue:", queue);
console.log("Dequeued Item:", dequeue());
// 4. Linear Search
function linearSearch(arr, target){
    for(let i=0; i<arr.length; i++){
        if(arr[i] === target) return i;
    }
    return -1;
}
console.log("Searching for 'C':", linearSearch(list, "C"));
// 5. Sorting (Bubble Sort)
function bubbleSort(arr){
    let a = [...arr];
    for(let i=0; i<a.length; i++){
        for(let j=0; j<a.length-i-1; j++){
            if(a[j] > a[j+1]){
                [a[j], a[j+1]] = [a[j+1], a[j]];
            }
        }
    }
    return a;
}
console.log("Sorted List:", bubbleSort(list));
// 6. Duplicate Detection
let seen = new Set();
let duplicates = new Set();
for(let item of list){
    if(seen.has(item)) duplicates.add(item);
    else seen.add(item);
}
console.log("Duplicates Found:", [...duplicates]);