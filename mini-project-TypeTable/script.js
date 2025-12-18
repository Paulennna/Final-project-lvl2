const textValue = "hello";
const numberValue = 42;
const boolValue = true;
const nullValue = null;
let undefValue; 
const objValue = {label: "sample"};
const arrValue = [1,2,3];
const fnValue = function () { return "yo; "};

const values = [
    textValue,
    numberValue,
    boolValue,
    nullValue,
    undefValue,
    objValue,
    arrValue,
    fnValue,
];

function describeType(value) {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";
    if (typeof value === "function") return "function";
    return typeof   value;
}

function toDisplay(value) {
    const t = describeType(value);
    if (t === "function") {

    }
    if (t === "object" || t ==="array") {
     try {
         return safeStringify(value);
        } catch { 
        return String(value);
    }
}
   return String(value);
}


function safeStringify(obj) {
     const seen = new WeakSet();
     return JSON.stringify(obj,(key, val)  => { 
        if (typeof val=== "object" && val != null) {
         if (seen.has(val)) return "[Circular]";
         seen.add(val);
        }
        if (typeof val === "function") return "[Function]";
        return val;
    });
}

function buildList() {
    const list = document.getElementById("outputList");
    list.innerHTML = "";

    for (const value of values) {
        const li = document.createElement("li");
        const display = toDisplay(value);
        const type = describeType(value);
        li.textContent = `${display} - ${type}`;
        list.appendChild(li);
    }
}

document.getElementById("buildBtn").addEventListener("click", buildList);
  


