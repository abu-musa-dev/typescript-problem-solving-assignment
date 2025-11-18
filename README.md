🟦 1. Interface vs Type — পার্থক্য কোথায়?

TypeScript-এ interface এবং type alias—দুটোই object এর শেইপ বা structure বর্ণনা করতে ব্যবহৃত হয়। অনেক ক্ষেত্রেই এদের কাজ একই, কিন্তু কিছু গুরুত্বপূর্ণ পার্থক্য আছে।

🔹 Interface — মূলত Object & Class কাঠামোর জন্য

Interface সবচেয়ে বেশি ব্যবহার করা হয় object structure এবং class contract ডিজাইন করার জন্য।

interface User {
  name: string;
  age: number;
}

⭐ Interface এর সুবিধা

Automatically merge হয় (declaration merging)

Class দিয়ে implement করা যায়

Object structure বর্ণনার জন্য বেশি clean ও standard

🔹 Type — আরও flexible & powerful

Type alias দিয়ে শুধু object নয়—
union, intersection, primitive, function— সবকিছুই define করা যায়।

type ID = string | number;
type Point = { x: number; y: number };

⭐ Type এর শক্তি

Union ও intersection type তৈরি করতে পারে

Primitive type এর alias তৈরি করা যায়

Function signature define করা সহজ

🔥 মূল পার্থক্য সংক্ষেপে
Feature	Interface	Type
Declaration Merging	✔️ Supported	❌ Not supported
Union Types	❌ No	✔️ Yes
Extending (Inheritance)	✔️ Very easy	✔️ Possible (with &)
Class Implementation	✔️ Yes	✔️ Yes
Flexibility	Medium	High
🎯 Conclusion

Object ও Class নিয়ে কাজ করলে → interface

Complex type, union, primitives, utility structure → type

🟦 2. any vs unknown vs never — সবচেয়ে ভুল বোঝা ৩টি টাইপ

TypeScript-এ এই তিনটি টাইপের কাজ সম্পূর্ণ আলাদা। Interview-এও প্রায়ই জিজ্ঞেস করে।

🔹 any — TypeScript কে বন্ধ করে দেয়

any ব্যবহার করলে TypeScript আর কোনো type-check করে না।
এটা মূলত “TypeScript off” করার মতো।

let value: any = 10;
value = "hello"; // allowed
value.run(); // allowed (even if error)

❗ সমস্যা

ভুল ধরে না

কোড unsafe হয়ে যায়

TypeScript ব্যবহারের মূল লক্ষ্যই নষ্ট হয়

🔹 unknown — নিরাপদ any

unknown মানে "কিছু হতে পারে", কিন্তু ব্যবহার করার আগে type-check করতে হবে।

let input: unknown = "hello";

if (typeof input === "string") {
  console.log(input.toUpperCase()); // safe
}

⭐ সুবিধা

safer

type checking বাধ্যতামূলক

any-এর চেয়ে বেশি সুরক্ষিত

🔹 never — যেটা কখনোই ঘটে না

never সেই value যার কখনোই কোনও মান থাকে না।

উদাহরণ ১: Error throw করলে
function throwError(message: string): never {
  throw new Error(message);
}

উদাহরণ ২: Infinite loop
function loopForever(): never {
  while (true) {}
}

উদাহরণ ৩: Exhaustiveness checking
function check(value: string | number) {
  if (typeof value === "string") return;
  if (typeof value === "number") return;

  const unexpected: never = value; // ensures all cases handled
}

🔥 তিনটার পার্থক্য এক নজরে
Type	Meaning	Use Case
any	কিছু হতে পারে (unsafe)	Legacy code, quick fixes
unknown	কিছু হতে পারে (safe)	API response, user input
never	কখনোই ঘটবে না	Exhaustiveness checking, error cases
🎉 Final Summary

interface: Object/Class structure define করার জন্য

type: Flexible & powerful types তৈরির জন্য

any: TypeScript বন্ধ করে দেয় — avoid

unknown: Safe alternative to any

never: Impossible states represent করে