const employees = [
    { name: "Akhila", salary : 50000},
    { name: "Dhrithi", salary : 50000},
    { name: "Greeshma", salary : 50000},
];
const names = employees.map((emp) => emp.name);
console.log("Names:", names);

const highsalary = employees.filter((emp) => emp.salary >= 50000);
console.log("High salary employees:", highsalary);

const totalsalary = employees.reduce((total,emp) => total +emp.salary, 0);
console.log("Total Salary:", totalsalary);