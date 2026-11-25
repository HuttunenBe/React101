/*
WHAT IS TYPESCRIPT?

TypeScript is a programming language built on top of JavaScript.
It adds static typing to JavaScript, which helps developers find
errors before running their code.

TypeScript is a superset of JavaScript. This means that valid
JavaScript code is generally also valid TypeScript code.

WHY USE TYPESCRIPT?

1. It helps catch errors during development.
2. It makes code easier to understand.
3. It makes working with larger projects easier.
4. It provides better autocomplete in code editors.
5. It helps developers define what type of data a variable
   or function should receive and return.

HOW DOES TYPESCRIPT WORK?

Browsers do not execute TypeScript directly.

TypeScript code is compiled into JavaScript using the TypeScript
compiler.

For example:

    const age: number = 25;

The browser eventually executes the equivalent JavaScript:

    const age = 25;

HOW TO WRITE TYPESCRIPT:

1. TypeScript files use the .ts extension.
2. React components using TypeScript use the .tsx extension.
3. Use a colon (:) to specify a type.
4. Use type annotations to define what kind of values are allowed.
5. Use interfaces and type aliases to define object structures.

EXAMPLE:

    let name: string = "Anna";
    let age: number = 25;
    let isStudent: boolean = true;

COMPILING TYPESCRIPT:

Install TypeScript:

    npm install -D typescript

Create a TypeScript configuration file:

    npx tsc --init

Compile a TypeScript file:

    npx tsc filename.ts

IMPORTANT:

JavaScript uses dynamic typing.
TypeScript checks types during development and compilation.

TypeScript does not automatically validate data received
from APIs or users at runtime.
*/