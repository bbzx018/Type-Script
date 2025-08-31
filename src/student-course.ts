class Course {
    title: string;
    grade: number;

    constructor(title: string, grade: number) {
        this.title = title;
        this.grade = grade;
    }
}

class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[] = []) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    addCourse(course: Course): void {
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        return this.courses.reduce((sum, c) => sum + c.grade, 0) / this.courses.length;
    }

    printInfo(): void {
        console.log(`\n รหัสนักศึกษา: ${this.studentID}, ชื่อ: ${this.name}`);
        this.courses.forEach(c => console.log(`-วิชา ${c.title} :เกรด ${c.grade}`));
        console.log(`เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}`);
    }
}

const student1 = new Student(1, "BBZX", [
    new Course("พื้นฐานคอมพิวเตอร์", 80),
    new Course("สังคม", 85),
    new Course("ภาษาไทย", 90),
    new Course("คณิตศาสตร์", 75),
]);

const student2 = new Student(2, "POP", [
    new Course("พื้นฐานคอมพิวเตอร์", 70),
    new Course("สังคม", 65),
    new Course("ภาษาไทย", 80),
    new Course("คณิตศาสตร์", 60),
]);

const student3 = new Student(3, "CHAREE", [
    new Course("พื้นฐานคอมพิวเตอร์", 95),
    new Course("สังคม", 90),
    new Course("ภาษาไทย", 85),
    new Course("คณิตศาสตร์", 88),
]);

const student4 = new Student(4, "TAN", [
    new Course("พื้นฐานคอมพิวเตอร์", 50),
    new Course("สังคม", 30),
    new Course("ภาษาไทย", 45),
    new Course("คณิตศาสตร์", 28),
]);

const students = [student1, student2, student3, student4];

console.log("=== ข้อมูลนักศึกษาก่อนเพิ่มรายวิชา ===");
students.forEach(s => s.printInfo());

students[0].addCourse(new Course("ภาษาอังกฤษ", 88));
students[1].addCourse(new Course("ภาษาอังกฤษ", 75));
students[2].addCourse(new Course("ภาษาอังกฤษ", 92));
students[3].addCourse(new Course("ภาษาอังกฤษ", 18));

console.log("\n=== ข้อมูลนักศึกษาหลังเพิ่มรายวิชา ===");
students.forEach(s => s.printInfo());
