//1
type Admin = {
  name: string;
  permissions: string[];
};

type User = {
  name: string;
  email: string;
};

type AdminUser = Admin & User;

const superUser: AdminUser = {
  name: "Tommy",
  permissions: ["create_post", "delete_user"],
  email: "tomchik@admin.com",
};

//2
type Engine = {
  type: string;
  horsepower: number;
};

type Car = {
  make: string;
  model: string;
  engine: Engine;
  year?: number;
};

function displayCarInfo(car: Car): void {
  console.log(`${car.make} ${car.model} (${car.year ?? "год не указан"})`);
  console.log(
    `Двигатель: ${car.engine.type}, Мощность: ${car.engine.horsepower} л.с.`,
  );
}

const myCar: Car = {
  make: "Tesla",
  model: "Model 3",
  engine: {
    type: "Electric",
    horsepower: 283,
  },
};

displayCarInfo(myCar);

//3
interface Product {
  name: string;
  price: number;
}

interface CalculateDiscountFunc {
  (product: Product, discount: number): number;
}

const calculateDiscount: CalculateDiscountFunc = (product, discount) => {
  return product.price - product.price * (discount / 100);
};

const bread: Product = { name: "Хлеб", price: 100 };
console.log(calculateDiscount(bread, 10));

//4
interface Employee {
  name: string;
  salary: number;
}

const employees: Employee[] = [
  { name: "Klara", salary: 50000 },
  { name: "Ganz", salary: 65000 },
  { name: "Bob", salary: 45000 },
];

function getSalaries(empArray: Employee[]): number[] {
  return empArray.map((emp) => emp.salary);
}

console.log(getSalaries(employees));

//5
interface Person {
  firstName: string;
  lastName: string;
}

interface Student extends Person {
  grade: number;
}

const student: Student = {
  firstName: "Тарас",
  lastName: "Приходько",
  grade: 5,
};

function printStudentInfo(s: Student): void {
  console.log(`Студент: ${s.firstName} ${s.lastName}, Оценка: ${s.grade}`);
}

printStudentInfo(student);
//6
interface ConcatStringsFunc {
  (str1: string, str2: string, str3: string): string;
}

const concatStrings: ConcatStringsFunc = (str1, str2, str3) => {
  return str1 + str2 + str3;
};

const result = concatStrings("cосисочка+ ", "булочка=", "хот-дог");

console.log(result);
