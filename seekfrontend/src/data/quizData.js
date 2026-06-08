export const spUnit1MiniQuiz1 = [
  { q: "Which of the following is NOT a core step in scientific programming?", options: ["Mathematical Modeling", "Hardware Assembly", "Numerical Methods", "Data Visualization"], answer: 1 },
  { q: "What is the primary reason Python is widely used in scientific computing over C++?", options: ["It executes faster than C++", "It has vast third-party libraries for numeric programming", "It runs directly on hardware without an OS", "It requires explicit memory management"], answer: 1 },
  { q: "Which programming paradigm is characterized by everything being bound in a pure mathematical style?", options: ["Object-Oriented", "Procedural", "Functional", "Event-driven"], answer: 2 },
  { q: "If Python is 'platform independent', it means:", options: ["It only runs on Windows", "The same code can run on multiple operating systems", "It requires a different compiler for each platform", "It cannot interact with the OS"], answer: 1 },
  { q: "How is Python's execution model best described?", options: ["Strictly compiled to machine code", "Strictly interpreted without intermediate steps", "Hybrid model involving bytecode and a virtual machine", "Compiled to C++ first"], answer: 2 },
  { q: "Which of these is considered a 'container type' in Python?", options: ["complex", "float", "list", "int"], answer: 2 },
  { q: "What does 'dynamic typing' mean in Python?", options: ["Variables must be declared with a type", "Variable type is automatically determined upon assignment", "You cannot change a variable's type", "Variables can only hold strings"], answer: 1 },
  { q: "Which of the following languages is NOT typically used for super fast calculations in scientific computing?", options: ["C", "C++", "Fortran", "HTML"], answer: 3 },
  { q: "Which statement about Python identifiers is FALSE?", options: ["They can start with an underscore", "They are case sensitive", "They can contain the $ symbol", "Keywords cannot be used as identifiers"], answer: 2 },
  { q: "What does the IDLE acronym stand for?", options: ["Integrated Development and Learning Environment", "Internet Data and Local Engine", "Internal Debugging and Logic Evaluator", "Integrated Design and Listing Environment"], answer: 0 }
];

export const spUnit1MiniQuiz2 = [
  { q: "What is the result of the expression 11.0 // 3 in Python?", options: ["3.66", "3.0", "3", "4.0"], answer: 1 },
  { q: "Which data type is returned by the input() function by default?", options: ["int", "float", "string", "bool"], answer: 2 },
  { q: "If a = 0b10111, what is the base of this number?", options: ["Octal", "Hexadecimal", "Decimal", "Binary"], answer: 3 },
  { q: "Which operator is used to calculate the remainder of a division?", options: ["/", "//", "%", "**"], answer: 2 },
  { q: "What will be the output of: print('It is' + 2*'very ' + 'hot.')?", options: ["It is2very hot.", "It isvery very hot.", "It is very very hot.", "Error"], answer: 2 },
  { q: "What is the result of 2 < 3 and 'ABC' < 'abc'?", options: ["True", "False", "Error", "None"], answer: 0 },
  { q: "Which bitwise operator copies a bit if it exists in either operand but not both?", options: ["&", "|", "^", "~"], answer: 2 },
  { q: "What does the 'is' operator check in Python?", options: ["If two variables have the same value", "If two variables reference the same object memory location", "If a value exists in a sequence", "If a variable is defined"], answer: 1 },
  { q: "In Python, which of the following is evaluated first according to operator precedence?", options: ["Addition", "Logical AND", "Exponentiation (**)", "Parentheses ()"], answer: 3 },
  { q: "Which formatting method uses curly braces {} as replacement fields prefixed with an 'f'?", options: ["f-string literals", "format() method", "modulo formatting", "concatenation"], answer: 0 }
];

export const spUnit1MiniQuiz3 = [
  { q: "What is the primary difference between a while loop and a for loop in Python?", options: ["while iterates over a sequence; for executes based on a condition", "for iterates over a sequence; while executes as long as a condition is true", "There is no difference", "for loops can only run infinitely"], answer: 1 },
  { q: "What will range(10, 20, -3) generate?", options: ["10, 7, 4, 1", "An empty sequence", "20, 17, 14, 11", "Error"], answer: 1 },
  { q: "Which statement skips the rest of the current loop iteration and moves to the next?", options: ["break", "pass", "continue", "stop"], answer: 2 },
  { q: "What happens if a loop contains a 'pass' statement?", options: ["The loop terminates", "The current iteration is skipped", "An error is thrown", "It does nothing and moves to the next line"], answer: 3 },
  { q: "In an if-elif-else structure, when does the else block execute?", options: ["Always", "If the first condition is True", "If all preceding conditions fail", "Only when explicitly called"], answer: 2 },
  { q: "What does the 'break' statement do when executed inside a loop?", options: ["Pauses the program", "Exits the entire loop prematurely", "Skips to the next iteration", "Throws an exception"], answer: 1 },
  { q: "Which of the following is considered a 'Truthy' value in Python?", options: ["0", "An empty string", "-5", "False"], answer: 2 },
  { q: "How does Python define a block of code?", options: ["Using curly braces {}", "Using square brackets []", "Using indentation (whitespace)", "Using parentheses ()"], answer: 2 },
  { q: "What will 'print(list[-1])' do?", options: ["Print the first element", "Print the last element", "Throw an error", "Remove the last element"], answer: 1 },
  { q: "Which list method adds elements from another list to the end of the current list?", options: ["append()", "insert()", "extend()", "copy()"], answer: 2 }
];

export const spUnit1GrandQuiz = [
  { q: "What does 'dynamic typing' mean in Python?", options: ["Variables must be declared with a type", "Variable type is automatically determined upon assignment", "You cannot change a variable's type", "Variables can only hold strings"], answer: 1 },
  { q: "Which of the following is NOT a core step in scientific programming?", options: ["Mathematical Modeling", "Hardware Assembly", "Numerical Methods", "Data Visualization"], answer: 1 },
  { q: "What will be the output of: print('It is' + 2*'very ' + 'hot.')?", options: ["It is2very hot.", "It isvery very hot.", "It is very very hot.", "Error"], answer: 2 },
  { q: "Which bitwise operator copies a bit if it exists in either operand but not both?", options: ["&", "|", "^", "~"], answer: 2 },
  { q: "What does the 'pass' statement do in Python?", options: ["Terminates the loop", "Does nothing, acts as a placeholder", "Skips to the next iteration", "Raises an error"], answer: 1 },
  { q: "What is the result of 11.0 // 3 in Python?", options: ["3.66", "3.0", "3", "4.0"], answer: 1 },
  { q: "Which list method reverses the order of elements in place?", options: ["reverse()", "sort(reverse=True)", "invert()", "flip()"], answer: 0 },
  { q: "Which programming paradigm decomposes a problem into a set of mathematical functions?", options: ["Object-Oriented", "Procedural", "Event-driven", "Functional"], answer: 3 },
  { q: "What is the primary difference between a while loop and a for loop in Python?", options: ["while iterates over a sequence; for executes based on a condition", "for iterates over a sequence; while executes as long as a condition is true", "There is no difference", "for loops can only run infinitely"], answer: 1 },
  { q: "What will range(20, 10, -3) generate?", options: ["20, 17, 14, 11", "An empty sequence", "10, 13, 16, 19", "Error"], answer: 0 },
  { q: "Which statement skips the rest of the current loop iteration and moves to the next?", options: ["break", "pass", "continue", "stop"], answer: 2 },
  { q: "If Python is 'platform independent', it means:", options: ["It only runs on Windows", "The same code can run on multiple operating systems", "It requires a different compiler for each platform", "It cannot interact with the OS"], answer: 1 },
  { q: "Which operator is used to test for membership in a sequence?", options: ["==", "is", "in", "and"], answer: 2 },
  { q: "If a = 0b10111, what is the base of this number?", options: ["Octal", "Hexadecimal", "Decimal", "Binary"], answer: 3 },
  { q: "What does the IDLE acronym stand for?", options: ["Integrated Development and Learning Environment", "Internet Data and Local Engine", "Internal Debugging and Logic Evaluator", "Integrated Design and Listing Environment"], answer: 0 },
  { q: "How does Python define a block of code?", options: ["Using curly braces {}", "Using square brackets []", "Using indentation (whitespace)", "Using parentheses ()"], answer: 2 },
  { q: "Which of the following languages is NOT typically used for super fast calculations in scientific computing?", options: ["C", "C++", "Fortran", "HTML"], answer: 3 },
  { q: "What does the 'is' operator check in Python?", options: ["If two variables have the same value", "If two variables reference the same object memory location", "If a value exists in a sequence", "If a variable is defined"], answer: 1 },
  { q: "Which data type is returned by the input() function by default?", options: ["int", "float", "string", "bool"], answer: 2 },
  { q: "What will 'print(list[-1])' do?", options: ["Print the first element", "Print the last element", "Throw an error", "Remove the last element"], answer: 1 }
];
