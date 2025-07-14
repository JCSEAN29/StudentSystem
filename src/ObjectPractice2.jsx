import React from "react";

//Task 1
/*
function Practice1() {
  const fruits = {
    Apple: 5,
    Banana: 4,
    Orange: 4,
  };
  return (
    <ul>
      <li>
        {Object.entries(fruits).map(([fruit, quantity], index) => (
          <li key={index}>
            {fruit} - {quantity}
          </li>
        ))}
      </li>
    </ul>
  );
}

export default Practice1;
*/

//Task 2
/*
function Practice2() {
  const capital = {
    Philippines: "Manila",
    Japan: "Tokyo",
    Canada: "Ottawa",
  };

  return (
    <p>
      {Object.entries(capital).map(([country, capital]) => (
        <p key={country}>
          {country} - {capital}
          
        </p>
      ))}
    </p>
  );
}

export default Practice2;
*/

//Task 3
/*
function Practice3() {
  const student = {
    Anna: 95,
    Ben: 88,
    Charlie: 90,
  };

  return (
    <div>
      {Object.entries(student).map(([student, grade]) => (
        <p>
          {student} - {grade}
          
        </p>
      ))}
    </div>
  );
}

export default Practice3;
*/

//Practice 4
/*
const Practice4 = () => {
  const food = {
    Milk: 50,
    Bread: 30,
    Cheese: 120,
  };

  return (
    <div>
      {Object.entries(food).map(([food, price]) => (
        <p key={food}>
          {food} - ₱{price}
        </p>
      ))}
    </div>
  );
};

export default Practice4;
*/

//Practice5
/*
const Practice5 = () => {
  const book = {
    "Harry Potter": "J.K. Rowling",
    1984: "George Orwell",
    "The Hobbit": "J.R.R. Tolkien",
  };

  return (
    <div>
      {Object.entries(book).map(([title, author]) => (
        <p key={title}>
          {title} -{author}
        </p>
      ))}
    </div>
  );
};

export default Practice5;
*/

//Practice6
/*
const Practice6 = () => {
  const animal = {
    Dog: "Woof",
    Cat: "Meow",
    Cow: "Moo",
  };

  return (
    <div>
      {Object.entries(animal).map(([animal, sound]) => (
        <p key={animal}>
          The {animal} Says {sound}
        </p>
      ))}
    </div>
  );
};

export default Practice6;
*/

//Practice7
/*
const Practice7 = () => {
  const teacher = {
    Math: "Mr. Cruz",
    Science: "Ms. Santos",
    English: "Mrs. Reyes",
  };

  return (
    <div>
      {Object.entries(teacher).map(([subject, teacher]) => (
        <p key={subject}>
          {subject} - {teacher}
        </p>
      ))}
    </div>
  );
};

export default Practice7;
*/

//Practice8
/*
const Practice8 = () => {
  const student = {
    Anna: 95,
    Ben: 88,
    Claire: 91,
    David: 79,
  };

  const highGradeStudent = Object.entries(student).filter(
    ([student, grade]) => grade > 90
  );

  return (
    <div>
      {highGradeStudent.map(([student, grade], index) => (
        <p key={index}>
          {student} - {grade}
        </p>
      ))}
    </div>
  );
};

export default Practice8;
*/

//Practice9
/*
const Practice9 = () => {
  const product = {
    Milk: 50,
    Bread: 30,
    Cheese: 120,
    Butter: 150,
  };

  const highPriceProduct = Object.entries(product).filter(
    ([item, price]) => price > 100
  );

  return (
    <div>
      {highPriceProduct.map(([item, price], index) => (
        <p key={index}>
          {item} - ₱{price}
        </p>
      ))}
    </div>
  );
};

export default Practice9;
*/

//Practice10
/*
const Practice10 = () => {
  const country = {
    Japan: "Tokyo",
    Australia: "Canberra",
    Philippines: "Manila",
    Egypt: "Cairo",
  };

  const longnameCountry = Object.entries(country).filter(
    ([countryname, capital]) => countryname.length > 6
  );

  return (
    <div>
      {longnameCountry.map(([countryname, capital]) => (
        <p key={countryname}>
          {countryname} - {capital}
        </p>
      ))}
    </div>
  );
};

export default Practice10;
*/

//Practice11
/*
const Practice11 = () => {
  const student = {
    Anna: 95,
    Ben: 88,
    Claire: 91,
    David: 79,
  };

  const StudentGrades = Object.entries(student).reduce(
    (acc, [student, grade]) => acc + grade,
    0
  );

  return (
    <div>
      <p>Total Score: {StudentGrades}</p>
    </div>
  );
};

export default Practice11;
*/

//Practice12
/*
const Practice12 = () => {
  const product = {
    Milk: 50,
    Bread: 30,
    Cheese: 120,
    Butter: 150,
  };

  const expensiveProdcuct = Object.entries(product).reduce(
    (acc, [item, price]) => {
      if (price > 100) {
        acc++;
      }
      return acc;
    },
    0
  );

  return (
    <div>
      <p>Expensive Items: {expensiveProdcuct}</p>
    </div>
  );
};

export default Practice12;
*/

//Practice 13
/*
const Practice13 = () => {
  const contries = {
    Japan: "Tokyo",
    Australia: "Canberra",
    Philippines: "Manila",
    Egypt: "Cairo",
  };

  const longcountryNames = Object.entries(contries).reduce(
    (acc, [country, capital]) => {
      if (country.length > 6) {
        acc++;
      }

      return acc;
    },
    0
  );

  return (
    <div>
      <p>Long-named countries: {longcountryNames}</p>
    </div>
  );
};

export default Practice13;
*/

/*
const Array = () => {
  let loggined = 0;
  let logout = 0;
  const users = [
    { name: "Anna", active: true },
    { name: "Ben", active: false },
    { name: "Cathy", active: true },
  ];

  users.forEach((user) => {
    user.active
      ? (loggined = loggined + 1)
      : (loggined = loggined + 0) && (logout = logout + 1);
  });

  return (
    <div>
      <p>The number of user currently loggined is {loggined}</p>
      <p>The number of user currently logout is {logout}</p>
    </div>
  );
};

export default Array;
*/

//Task1
/*
const Task1 = () => {
  const color = ["Red", "Blue", "Green"];
  const formatColor = [];

  color.forEach((color) => {
    formatColor.push(color);
  });

  return formatColor.map((color) => <p>Color - {color}</p>);
};

export default Task1;
*/

//Task2
/*
const Task2 = () => {
  const fruit = ["Apple", "Banana", "Orange"];
  const fruitEmoji = [];

  fruit.forEach((fruits) => fruitEmoji.push(`🍎 ${fruits}`));
  return <p>{fruitEmoji}</p>;
};

export default Task2;
*/

//Task3
/*
const Task3 = () => {
  const user = ["Anna", "Ben", "Claire"];
  const usergreet = [];

  user.forEach((user) => usergreet.push(`Hello ${user}`));

  return (
    <u>
      {usergreet.map((user) => (
        <li>{user}</li>
      ))}
    </u>
  );
};
export default Task3;
*/

//Task4
/*
const Task4 = () => {
  const names = ["Anna", "Ben", "Claire", "David", "Jo"];
  let longName = 0;

  names.forEach((names) => {
    names.length > 4 ? (longName = longName + 1) : longName + 0;
  });

  return <p>Long names: {longName}</p>;
};

export default Task4;
*/

//Task5
/*
const Task5 = () => {
  const student = [
    { name: "Anna", score: 80 },
    { name: "Ben", score: 70 },
    { name: "Claire", score: 90 },
  ];
  const passedStudent = [];

  student.forEach((student) => {
    student.score > 75 ? passedStudent.push(`${student.name} - Passed`) : ``;
  });

  return (
    <div>
      {passedStudent.map((student, index) => (
        <p key={index}>{student}</p>
      ))}
    </div>
  );
};
export default Task5;
*/

/*
const Task6 = () => {
  const product = [
    { name: "Milk", price: 50 },
    { name: "Cheese", price: 120 },
    { name: "Butter", price: 150 },
  ];

  const expensiveItem = [];

  product.forEach((item) => {
    item.price > 100 ? expensiveItem.push(`Expensive: ${item.name}`) : ``;
  });

  return (
    <div>
      {expensiveItem.map((item, index) => (
        <p key={index}>{expensiveItem}</p>
      ))}
    </div>
  );
};
export default Task6;
*/

/*
const Task7 = () => {
  const shoppingList = [];

  shoppingList.push("bread");
  shoppingList.push("Eggs");
  shoppingList.push("Milk");

  return (
    <p>
      shopping list: <br />
      {shoppingList}
    </p>
  );
};
export default Task7;
*/

//Task8
/*
const Task8 = () => {
  const message = [];

  message.push("Anna Cruz");
  message.push("Ben Dela Cruz");
  message.push("Claire Santos");

  return (
    <div>
      {message.map((message, index) => (
        <p key={index}>Hello, {message}</p>
      ))}
    </div>
  );
};
export default Task8;
*/

//Task 9
/*
const Task9 = () => {
  const product = [];

  product.push(
    { name: "Monitor", price: 4500 },
    { name: "Mouse", price: 780 },
    { name: "Keyboard", price: 4500 }
  );

  return (
    <div>
      {product.map((item, index) => (
        <p key={index}>
          {item.name} - ₱{item.price}
        </p>
      ))}
    </div>
  );
};
export default Task9;
*/

//Task 10
/*
const Task10 = () => {
  const student = [];

  student.push(
    { name: "Anna", grade: 88 },
    { name: "kenneth", grade: 84 },
    { name: "Jane", grade: 90 },
    { name: "Alice", grade: 73 }
  );

  return (
    <div>
      {student.map((student, index) => (
        <p key={index}>
          {student.name} - {student.grade > 75 ? "Passed" : "Failed"}
        </p>
      ))}
    </div>
  );
};
export default Task10;
*/
/*
const Task11 = () => {
  const student = [];
  const passedStudents = [];
  student.push(
    { name: "Anna", grade: 88 },
    { name: "kenneth", grade: 84 },
    { name: "Jane", grade: 90 },
    { name: "Alice", grade: 73 }
  );

  student.map((student) =>
    student.grade > 75 ? passedStudents.push(student.name) : ""
  );

  return (
    <div>
      <p>Total Passed: {passedStudents.length}</p>
      {passedStudents.map((student, index) => (
        <p>{student}</p>
      ))}
    </div>
  );
};
export default Task11;
*/

//Task12
/*
const StudentStatus = () => {
  const student = [
    { name: "Anna", grade: 90, passed: true },
    { name: "Ben", grade: 74, passed: false },
    { name: "Claire", grade: 88, passed: true },
    { name: "David", grade: 65, passed: false },
  ];
  const passedStudent = [];

  student.map((student) => {
    if (student.passed) {
      passedStudent.push(student);
    }
  });

  const highesStudent = passedStudent.reduce((acc, student) =>
    acc.grade > student.grade ? acc : student
  );

  const TotalScore = student.reduce((acc, student) => acc + student.grade, 0);

  return (
    <div>
      <p>
        Passed Student
        <br />
        {passedStudent.map((student, index) => (
          <b key={index}>
            - {student.name}
            <br />
          </b>
        ))}
      </p>
      <p>
        Student Status:
        <br />
        {student.map((student, index) => (
          <p key={index}>
            {student.name} - Status {student.passed ? "Passed" : "Failed"}
          </p>
        ))}
      </p>
      <p>
        Top Student:
        <br />- {highesStudent.name}
      </p>

      <p>
        Total Score:
        <br />
        {TotalScore}
      </p>
    </div>
  );
};
export default StudentStatus;
*/
/*
const BorrowedBooks = () => {
  const books = [
    { title: "Harry Potter", pages: 320, borrowed: true },
    { title: "The Hobbit", pages: 280, borrowed: false },
    { title: "1984", pages: 350, borrowed: true },
    { title: "To Kill a Mockingbird", pages: 310, borrowed: false },
  ];

  const borrowedBooks = books.filter((books) => books.borrowed);
  const thickestBook = books.reduce((acc, book) =>
    acc > book ? acc.name : book.name
  );

  return (
    <div>
      1. Borrowed Books:
      <br />-
      {borrowedBooks.map((book, index) => (
        <p key={index}> {book.title}</p>
      ))}
    </div>
  );
};
export default BorrowedBooks;
*/
/*
const BorrowedBooks = () => {
  const books = [
    { title: "Harry Potter", pages: 320, borrowed: true },
    { title: "The Hobbit", pages: 280, borrowed: false },
    { title: "1984", pages: 350, borrowed: true },
    { title: "To Kill a Mockingbird", pages: 310, borrowed: false },
  ];

  const borrowedBooks = books.filter((books) => books.borrowed);
  const thickestBook = books.reduce(
    (acc, book) => (acc.pages > book.pages ? acc : book),
    books[0]
  );
  const totalPages = books.reduce((acc, book) => acc + book.pages, 0);

  return (
    <ol>
      <li>
        Borrowed Books:
        {borrowedBooks.map((book, index) => (
          <ul key={index}>- {book.title}</ul>
        ))}
      </li>
      <li>
        Book Info:
        {books.map((books, index) => (
          <ul>
            - Title: {books.title} - Pages: {books.pages}
          </ul>
        ))}
      </li>
      <li>
        Thickest Book:
        <ul>- {thickestBook.title}</ul>
      </li>
      <li>
        Total Pages:
        <ul>- {totalPages}</ul>
      </li>
    </ol>
  );
};
export default BorrowedBooks;
*/
