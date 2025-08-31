interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

const employees: Employee[] = [
    { id: 1, name: "BBZX", position: "Developer", salary: 43000 },
    { id: 2, name: "POP", position: "Designer", salary: 45000 },
    { id: 3, name: "CHAREE", position: "Manager", salary: 59000 },
    { id: 3, name: "TAN", position: "Manager", salary: 57000 }
];

function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

console.log("All Employees:");
employees.forEach(emp => {
    console.log(`ID ${emp.id} ชื่อ: ${emp.name} |ตำแหน่ง ${emp.position}, เงินเดือน: ${emp.salary} บาท`);
});

const searchName = "POP";
const empFound = findEmployeeByName(searchName);
if (empFound) {
    console.log(`\n พบพนักงาน: ${empFound.name} - ${empFound.position}, Salary: ${empFound.salary}`);
} else {
    console.log(`\n ไม่พบพนักงานชื่อ "${searchName}" not found.`);
}
