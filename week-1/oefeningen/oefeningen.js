// OEF 1
function greetings() {
    return "hallo daar"
}
console.log(greetings());

// OEF 2
function greetings1(name) {
    return "hallo, " + name
} 
console.log(greetings1("Thijs"))

// OEF 3
function greetings2(name) {
    if (!name) {
        return "hallo daar";
    } else {
        return("Hallo, " + name);
    }    
}
console.log(greetings2());

// OEF 4
function controlAge(number) {
    if(number < 18) {
        return "Nog niet volwassen"
    } else if(number >= 18) {
        return "Volwassen"
    }
}

console.log(controlAge(16)); // Nog niet volwassen
console.log(controlAge(21));

// OEF 6
function myCallback() {
    console.log("Dit is de callback functie");
}

function mainLogic(myCallback) {
    myCallback()
}

mainLogic(myCallback)

// OEF 7
let myNumber = 20;

function increaseByTen(myNumber) {
    return myNumber + 10
};

myNumber = increaseByTen(myNumber);

console.log("Number:", myNumber);

// OEF 8
const todoList = [
  {
    task: "Complete Project",
    subtasks: [
      {
        task: "Write Code",
        subtasks: [
          { task: "Implement Feature A" },
          { task: "Test Feature A" },
          { task: "Refactor Code" },
        ],
      },
      {
        task: "Document Project",
        subtasks: [{ task: "Write Readme" }, { task: "Create Documentation" }],
      },
    ],
  },
  {
    task: "Prepare Presentation",
    subtasks: [{ task: "Create Slides" }, { task: "Practice Delivery" }],
  },
];

function showTodoList() {
    for (const subtasks in task) {
        
    }
}