
function formatValue (value: string | number | boolean ): string | number | boolean{
    if( typeof value === 'string'){
        return value.toUpperCase();
    }

    if( typeof value === 'number'){
        return value *10;
    }

    return! value
}



function getLength(value: string | any[]): number {
    if (Array.isArray(value)) {
        return value.length; 
    }
    return value.length;
}


class Person {
    name: string;
    age: number;

constructor(name: string, age:number) {
    this.name = name;
    this.age = age;
}

getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`
}

}



interface RatingItem {
    title: string;
    rating: number;  
}

function filterByRating (items: RatingItem[]):RatingItem[]{
    return items.filter((item) => item.rating >=4);
}



interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean
}

 function filterActiveUsers (Users: User[]): User[]{
    return Users.filter((user)=> user.isActive === true)
}


interface Book{
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

function printBookDetails (book: Book): string {
    const availability = book.isAvailable? "Yes": "No";
      return `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`;

}



function getUniqueValues(
  arr1: (string | number)[],
  arr2: (string | number)[]
): (string | number)[] {
  
  const result: (string | number)[] = [];

  for (const value of arr1) {
      let exists = false;
      for (const item of result) {
          if (item === value) exists = true;
      }
      if (!exists) result.push(value);
  }

  for (const value of arr2) {
      let exists = false;
      for (const item of result) {
          if (item === value) exists = true;
      }
      if (!exists) result.push(value);
  }

  return result;
}



interface  Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

function calculateTotalPrice (products : Product[]): number{
    if(products.length === 0)return 0;

  return products
        .map((product) => {
            const baseTotal = product.price * product.quantity;
            if (product.discount!== undefined ) {
                const discountAmount = (baseTotal * product.discount) / 100;
                return baseTotal - discountAmount;
            }
            return baseTotal;
        })
        .reduce((sum, current) => sum + current, 0);

  }

