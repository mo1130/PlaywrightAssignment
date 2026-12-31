class Student{

studentName: string;
course:string;

constructor(studentNameC:string, courseC:string){
    this.studentName = studentNameC;
    this.course = courseC;
}

displayDetails()
{
console.log(`Student Name: ${this.studentName}, Course: ${this.course}`);
}

}

const obj1= new Student("Hari", "PW with TS");
const obj2= new Student("Ram", "Selenium with Java");
obj1.displayDetails();
obj2.displayDetails();