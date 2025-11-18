## 🟦 1. Interface vs Type — পার্থক্য কোথায়?

TypeScript-এ `interface` এবং `type alias`—দুটোই object structure define করতে ব্যবহার হয়।  
কিছু মূল পার্থক্য:

### 🔹 Interface

- মূলত Object & Class structure-এর জন্য
- Declaration merging supported
- Class implement করা যায়

```ts
interface User {
  name: string;
  age: number;
}``
🔹 Type Alias
আরও flexible (union, intersection, primitive, function define করা যায়)

Declaration merging নেই

Class implement করা সম্ভব

type ID = string | number;
type Point = { x: number; y: number };
সারসংক্ষেপ:

Object/Class → interface

Complex type, union/primitives → type

🟦 2. keyof keyword এর ব্যবহার
keyof keyword দিয়ে কোনো object type-এর সকল key কে type হিসেবে পাওয়া যায়।

interface Person {
  name: string;
  age: number;
}

type PersonKeys = keyof Person; // "name" | "age"

✅ Use Case: Generic function বা type-safe code লিখতে খুব উপকারী।


function getValue(obj: Person, key: keyof Person) {
  return obj[key];
}

const p: Person = { name: "Rakib", age: 25 };
console.log(getValue(p, "name")); // Rakib


🟦 3. any vs unknown vs never — মূল পার্থক্য
🔹 any
TypeScript type-check বন্ধ করে দেয়, unsafe।


let value: any = 10;
value = "hello"; // allow
🔹 unknown
কিছু হতে পারে, কিন্তু ব্যবহার আগে type-check করতে হবে।



let input: unknown = "hello";
if (typeof input === "string") console.log(input.toUpperCase());
🔹 never
Value কখনোই ঘটবে না।


function error(): never {
  throw new Error("Error");
}
Type Comparison

Type	Meaning	Use Case
any	Unsafe	Legacy code
unknown	Safe	API response, user input
never	Impossible	Exhaustiveness checking, errors

🟦 4. enums এর ব্যবহার
Enum দিয়ে named constants define করা যায়।

Numeric Enum

enum Direction {
  Up = 1,
  Down,
  Left,
  Right
}
String Enum

enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}
✅ Use Case: Code readability ও maintainability বাড়াতে।

🟦 5. Union & Intersection Types
🔹 Union Type
Variable একাধিক type নিতে পারে।


type ID = string | number;
let userId: ID = 123;
userId = "abc";
🔹 Intersection Type
Multiple types combine করে এক type তৈরি করে।


interface Name { name: string; }
interface Age { age: number; }

type Person = Name & Age;
const p: Person = { name: "Rakib", age: 25 };
✅ Use Case: Flexible type design ও code safety।

###Summary
interface → Object/Class structure

type → Flexible & complex types

keyof → Object keys type-safe access

any → Unsafe, avoid

unknown → Safe alternative to any

never → Impossible states

enum → Named constants

union & intersection → Flexible & reusable types
```
