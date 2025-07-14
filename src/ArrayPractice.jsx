import { useState } from "react";
import "./Style/navbar.css";

//Task 1
/*
function Displayfruits() {
  const fruits = ["Apple", "Banana", "Mango"];
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

export default Displayfruits;
*/

//Task 2
/*
function MultiplyNumbers() {
  const Number = [1, 2, 3, 4];
  const Doubled = Number.map((num) => num * 2);
  return (
    <ul>
      {Doubled.map((Numbers, index) => (
        <li key={index}>{Numbers}</li>
      ))}
    </ul>
  );
}
export default MultiplyNumbers;
*/

//Task 3
/*
function DisplayNames() {
  const name = ["Mark", "Jane", "Luke"];
  return (
    <ul>
      {name.map((names, index) => (
        <li key={index}>Hello {names}</li>
      ))}
    </ul>
  );
}

export default DisplayNames;
*/

//Task 4
/*
function DisplayAnimal() {
  const animals = [
    { Name: "Dog", Sound: "Woof" },
    { Name: "Cat", Sound: "Meow" },
    { Name: "Cow", Sound: "Moo" },
  ];

  return (
    <ul>
      {animals.map((animal, indexkey) => (
        <li key={indexkey}>
          The {animal.Name} Says {animal.Sound}.
        </li>
      ))}
    </ul>
  );
}

export default DisplayAnimal;
*/

//Task 5
/*
function DisplayWeekDays() {
  const WeekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  return (
    <ul>
      {WeekDays.map((days, index) => (
        <li key={index}>
          {index + 1}.{days}
        </li>
      ))}
    </ul>
  );
}

export default DisplayWeekDays;
*/

//Task 6
/*
function ButtonLabel() {
  const Label = ["Save", "Edit", "Delete"];

  return (
    <div>
      {Label.map((LabelBtn, Index) => (
        <button key={Index}>{LabelBtn}</button>
      ))}
    </div>
  );
}

export default ButtonLabel;
*/

//Task 7
/*
function DisplayBooks() {
  const books = [
    { title: "The Alchemist", author: "Paulo Coelho" },
    { title: "1984", author: "George Orwell" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" },
  ];

  return books.map((books, index) => (
    <p key={index}>
      {books.title} by {books.author}
    </p>
  ));
}

export default DisplayBooks;
*/

//Task 8

/*
function BoxDisplay() {
  const BoxContainer = {
    display: "flex",
    justifyContent: "center",
    alignItems: "Center",
    gap: "1rem",
    height: "80vh",
  };

  const box = [
    {
      name: "Red Box",
      style: {
        backgroundColor: "#FF0000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        width: "10rem",
        height: "10rem",
      },
    },
    {
      name: "Green Box",
      style: {
        backgroundColor: "#008000",
        color: "white",
        width: "10rem",
        height: "10rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      },
    },
    {
      name: "Blue Box",
      style: {
        backgroundColor: "#0000FF",
        color: "white",
        width: "10rem",
        height: "10rem",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
  ];

  return (
    <div style={BoxContainer}>
      {box.map((boxitem, index) => (
        <div key={index} style={boxitem.style}>
          {boxitem.name}
        </div>
      ))}
    </div>
  );
}

export default BoxDisplay;
*/

//Task 9
/*
function Pricetag() {
  const price = [100, 250, 399, 75];

  return (
    <ul>
      {price.map((pricedisplay, index) => (
        <li key={index}>₱{pricedisplay}</li>
      ))}
    </ul>
  );
}

export default Pricetag;
*/

//Task 10
/*
function StudentGrade() {
  const student = [
    { name: "Alice", grade: 90 },
    { name: "Bob", grade: 78 },
    { name: "Charlie", grade: 85 },
  ];

  return (
    <div>
      {student.map((students, index) => (
        <p key={index}>
          {students.name} has a grade of {students.grade}
        </p>
      ))}
    </div>
  );
}

export default StudentGrade;
*/

//Task 11
/*
function Product() {
  const item = [
    { name: "Phone", price: 5000 },
    { name: "Laptop", price: 30000 },
  ];

  return item.map((product, index) => (
    <p key={index}>
      {product.name}: {product.price * 0.8}
    </p>
  ));
}
export default Product;
*/

//Task 12
/*
function NumberChecker() {
  const number = [1, 2, 3, 4, 5, 6];

  return (
    <ul>
      {number.map((numbers, index) => (
        <li key={index}>
          Number {numbers} is {numbers % 2 == 0 ? "Even" : "Odd"}
        </li>
      ))}
    </ul>
  );
}
export default NumberChecker;
*/

//Task 13
/*
function StudentGrades() {
  const student = [
    { name: "Alice", grade: 90 },
    { name: "Bob", grade: 80 },
    { name: "Charlie", grade: 60 },
  ];

  const passed = student.filter((studentgrade) => studentgrade.grade >= 75);
  return (
    <ul>
      <p>Passing Students</p>
      {passed.map((students, index) => (
        <li key={index} style={{ listStyleType: "none" }}>
          {index + 1}. {students.name} has a passing grade of {students.grade}
        </li>
      ))}
    </ul>
  );
}

export default StudentGrades;
*/

//Task 14
/*
function Greater5Checker() {
  const number = [1, 3, 5, 7, 9];
  const filterednum = number.filter((numbers) => numbers > 5);

  return (
    <ul>
      {filterednum.map((numbers, index) => (
        <li key={index}>{numbers} is greater than 5</li>
      ))}
    </ul>
  );
}

export default Greater5Checker;
*/

//Task 15
/*
function LetterFinder() {
  const fruits = ["Apple", "Banana", "Avocado", "Mango"];
  const filterefruits = fruits.filter((fruit) =>
    fruit.toLowerCase().startsWith("a")
  );

  return (
    <ul>
      {filterefruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

export default LetterFinder;
*/

//Task 16
/*
function ExpensiveProducts() {
  const product = [
    { name: "Laptop", price: 1500 },
    { name: "Monitor", price: 2000 },
    { name: "Mouse", price: 500 },
  ];

  const expensiveitem = product.filter((product) => product.price > 1000);

  return (
    <ul>
      {expensiveitem.map((item, index) => (
        <li key={index}>
          Item: {item.name}-{item.price}
        </li>
      ))}
    </ul>
  );
}

export default ExpensiveProducts;
*/

//Task 17
/*
function EvenNumbers() {
  const number = [10, 15, 20, 25, 30];
  const evennumbers = number.filter((number) => number % 2 === 0);

  return (
    <ul>
      {evennumbers.map((number, index) => (
        <li key={index}>{number} is even</li>
      ))}
    </ul>
  );
}
export default EvenNumbers;
*/

//Task 18
/*
function FilteringStudents() {
  const students = [
    { name: "kenneth", grade: 75 },
    { name: "Jane", grade: 90 },
    { name: "John", grade: 85 },
    { name: "Albert", grade: 75 },
    { name: "Mika", grade: 75 },
  ];

  const filterestudents = students.filter(
    (student) =>
      student.name.toLowerCase().startsWith("j") && student.grade >= 80
  );

  return (
    <ul>
      {filterestudents.map((student, index) => (
        <li key={index}>
          Name: {student.name} / Grade:
          {student.grade}
        </li>
      ))}
    </ul>
  );
}

export default FilteringStudents;
*/

//Task 19
/*
function FirstExpensiveItem() {
  const product = [
    { name: "Laptop", price: 1500 },
    { name: "Keyboard", price: 980 },
    { name: "Mouse", price: 850 },
    { name: "Headphone", price: 750 },
    { name: "Charger", price: 400 },
  ];

  const expensiveproduct = product.find((item) => item.price >= 1000);

  return (
    <ul>
      {expensiveproduct ? (
        <li>
          {expensiveproduct.name}- ₱{expensiveproduct.price}
        </li>
      ) : (
        <li>There is no expensive products</li>
      )}
    </ul>
  );
}

export default FirstExpensiveItem;
*/

//Task 20
/*
function PassingGrade() {
  const student = [
    { name: "Anna", grade: 88 },
    { name: "kenneth", grade: 73 },
    { name: "Alfred", grade: 76 },
    { name: "Joe", grade: 77 },
    { name: "Jane", grade: 95 },
    { name: "Christine", grade: 80 },
    { name: "Lovely", grade: 91 },
    { name: "Rose Ann", grade: 74 },
  ];

  const passingStudent = student.filter((student) => student.grade >= 75);
  const highestStudent = passingStudent.find((student) => student.grade > 90);
  return (
    <ul>
      {highestStudent ? (
        <li>
          {highestStudent.name} with a grade of {highestStudent.grade}
        </li>
      ) : (
        <li>There is no student with 90 above grades</li>
      )}
    </ul>
  );
}

export default PassingGrade;
*/

//Task 21
/*
function FindFruits() {
  const fruits = ["Apple", "Banana", "Grapes", "Mango"];
  const grapeFruit = fruits.find((fruit) => fruit.toLowerCase() === "grapes");

  return (
    <ul>
      {grapeFruit ? (
        <li>Found {grapeFruit}</li>
      ) : (
        <li>There is no fruits found</li>
      )}
    </ul>
  );
}

export default FindFruits;
*/

//Task 22
/*
function CheapProduct() {
  const product = [
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 800 },
    { name: "Monitor", price: 5500 },
    { name: "Power supply", price: 4500 },
    { name: "UPS", price: 7500 },
  ];

  const cheapProduct = product.filter((item) => item.price < 1000);

  return (
    <ul>
      {cheapProduct.map((item, index) => (
        <li key={index}>
          {item.name}-{item.price}
        </li>
      ))}
    </ul>
  );
}

export default CheapProduct;
*/

//Task 23
/*
function FindNumber() {
  const number = [5, 7, 9, 10, 12, 13];

  const filterednum = number.filter((number) => number > 7);
  const firstEvenNum = filterednum.find((number) => number % 2 === 0);

  return (
    <ul>
      {firstEvenNum ? (
        <p>First even number greater than 7 is :{firstEvenNum} </p>
      ) : (
        <p>There is no even number that is greater than 7</p>
      )}
    </ul>
  );
}

export default FindNumber;
*/

//Task 24
/*
function FindStudent() {
  const student = [
    { name: "Anna", grade: 90 },
    { name: "Jane", grade: 95 },
    { name: "Mike", grade: 85 },
    { name: "Kenneth", grade: 75 },
    { name: "Alex", grade: 70 },
    { name: "Smith", grade: 78 },
    { name: "Rose Ann", grade: 74 },
  ];

  const passingStudent = student.filter((student) => student.grade >= 80);
  const studentWith90 = passingStudent.find((student) => student.grade === 90);

  return (
    <div>
      <ul>
        {passingStudent.map((student, index) => (
          <li key={index}>
            ✔️ {student.name}-{student.grade}
          </li>
        ))}
        {studentWith90 ? (
          <p>
            Student with exact grade {studentWith90.grade}: {studentWith90.name}
          </p>
        ) : (
          <p>There is no Passing Student with exact grade of 90</p>
        )}
      </ul>
    </div>
  );
}

export default FindStudent;
*/

/*

  /*const products = [
    { name: "Laptop", price: 1500 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 800 },
    { name: "Monitor", price: 3500 },
    { name: "Speaker", price: 700 },
    { name: "UPS", price: 6700 },
    { name: "Power Supply", price: 3700 },
    { name: "Cable", price: 200 },
    { name: "VGA", price: 100 },
  ];

  return <SearchProduct items={products} />;
  



function SearchProduct({ items }) {
  const [searchValue, SetSearch] = useState("");

  const DisplaySearch = (event) => {
    SetSearch(event.target.value);
  };

  const clearSearch = () => {
    SetSearch("");
  };

  const searchProduct = items.filter((product) =>
    product.name.toLowerCase().includes(searchValue.toLowerCase().trim())
  );

  const exactproduct = searchProduct.find(
    (product) => product.name.toLowerCase() === searchValue.toLowerCase().trim()
  );

  return (
    <div>
      <div className="search-container">
        <i className="fa-solid fa-magnifying-glass search-icons"></i>
        <input
          type="text"
          value={searchValue}
          onChange={DisplaySearch}
          className="search-input"
        ></input>
        <button onClick={clearSearch} className="clear-btn-search">
          Clear
        </button>
      </div>

      <div className="itemContainers">
        {searchValue.length > 0 ? (
          <div>
            <p>
              <i className="fa-solid fa-filter icon-shopping"></i>
              Product Searched - {searchProduct.length}
            </p>

            <div>
              {searchProduct.length > 0 ? (
                searchProduct.map((product, index) => (
                  <ul>
                    <li
                      key={index}
                      style={product === exactproduct ? { color: "green" } : {}}
                    >
                      {product.name}- ₱{product.price}
                    </li>
                  </ul>
                ))
              ) : (
                <p>
                  <i className="fa-solid fa-circle-exclamation "></i>
                  <span> No products found.</span>
                </p>
              )}
            </div>
          </div>
        ) : (
          <div>
            <p>
              <i className="fa-solid fa-bag-shopping  icon-shopping"></i>
              Product List
            </p>
            <ol>
              {items.map((product, index) => (
                <li key={index}>
                  {product.name}- ₱{product.price}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchProduct;
*/

//Task 24
/*
function ProductTotalPrice() {
  const product = [
    { name: "Monitor", price: 4500 },
    { name: "Mouse", price: 568 },
    { name: "Keyboard", price: 1500 },
    { name: "System Unit", price: 10500 },
  ];

  const totalsum = product.reduce(
    (total, item) => (total = total + item.price),
    0
  );

  return <p>The total is: ₱{totalsum}</p>;
}

export default ProductTotalPrice;
*/

//Task 25
/*
function FindSum() {
  const number = [5, 10, 15, 20];

  const total = number.reduce((total, number) => (total = total + number));

  return <p>Sum of numbers: {total}</p>;
}

export default FindSum;
*/

//task 26
/*
function LongWord() {
  const word = ["cat", "banana", "apple", "hi", "carrot"];

  const countword = word.reduce(
    (acc, wordname) => (wordname.length >= 5 ? acc + 1 : acc),
    0
  );

  return (
    <p>
      Words with {word.length} or more letters:
      {countword}
    </p>
  );
}

export default LongWord;
*/

//task 28
/*
function SelectedTotalPrice() {
  const product = [
    { name: "Laptop", price: 1500, selected: true },
    { name: "Mouse", price: 500, selected: false },
    { name: "Monitor", price: 3500, selected: true },
    { name: "System Unit", price: 13500, selected: false },
    { name: "Speaker", price: 500, selected: false },
    { name: "Keyboard", price: 1500, selected: true },
  ];

  const totalprice = product.reduce(
    (acc, item) => (item.selected ? acc + item.price : acc),
    0
  );

  return <p>Total price of selected items: {totalprice}</p>;
}

export default SelectedTotalPrice;
*/

//Task 29
/*
function ProductCategory() {
  const product = [
    { name: "Laptop", category: "electronics" },
    { name: "Mouse", category: "accessories" },
    { name: "Monitor", category: "electronics" },
    { name: "Keyboard", category: "accessories" },
    { name: "VGA", category: "electronics" },
    { name: "Speaker", category: "electronics" },
    { name: "System Unit", category: "electronics" },
  ];

  const categoryCount = product.reduce((acc, item) => {
    const arrayitem = item.category;
    acc[arrayitem] = (acc[arrayitem] || 0) + 1;
    return acc;
  }, {});

  const categoryList = Object.entries(categoryCount).reduce(
    (acc, [category, counts]) => {
      acc.push(
        <li key={category}>
          {category} : {counts}
        </li>
      );
      return acc;
    },
    []
  );

  return <ul>{categoryList}</ul>;
}

export default ProductCategory;
*/

//Task 30
/*
function TotalGrade() {
  const student = [
    { name: "Kenneth", grade: 89 },
    { name: "Alex", grade: 98 },
    { name: "Anna", grade: 76 },
    { name: "Jane", grade: 85 },
    { name: "Adam", grade: 74 },
  ];

  const Total = student.reduce(
    (acc, students, index, array) => {
      const newsum = acc.sum + students.grade;
      const average = newsum / array.length;

      return {
        sum: newsum,
        totalaverage: average,
      };
    },
    { sum: 0, totalaverage: 0 }
  );

  return (
    <div>
      <p>Total: {Total.sum}</p>
      <p>Average: {Total.totalaverage}</p>
    </div>
  );
}

export default TotalGrade;
*/

//Task 31
/*
function VowelWord() {
  const word = ["apple", "banana", "grape", "mango"];

  const vowelwords = word.reduce((acc, word) => {
    const letters = Array.from(word.toLowerCase());

    const vowelcount = letters.reduce((acc, currwords) => {
      return "aeiou".includes(currwords.toLowerCase()) ? acc + 1 : acc + 0;
    }, 0);

    return acc + vowelcount;
  }, 0);

  return <p>The vowels are: {vowelwords}</p>;
}

export default VowelWord;
*/

//Task 32- Unfinished
/*
function GroupStudent() {
  const student = [
    { name: "Anna", level: "Grade 7" },
    { name: "Bob", level: "Grade 8" },
    { name: "Jane", level: "Grade 7" },
    { name: "Mike", level: "Grade 8" },
    { name: "Ken", level: "Grade 9" },
  ];

  const studentGrouped = student.reduce((acc, currStudent) => {
    const group = currStudent.level;
    acc[group].push(acc[group] || 0) + 1;

    return acc;
  }, []);
}

export default GroupStudent;
*/
