class Student1{

studentName: string="";
course:string="";



displayDetails()
{
console.log(`Student Name: ${this.studentName}, Course: ${this.course}`);
}

}


const obj3 = new Student1();
obj1.studentName = "Hari";
obj1.course = "PW with TS";
obj1.displayDetails();

const obj4 = new Student1();
obj2.studentName = "Ram";
obj2.course = "Selenium with Java";
obj2.displayDetails();


//if i want to add another student name and course we need to create 4 more lines but with construtor only 2lines are enough.
// this(with constructor) will help us to reduce the number of lines code 
//With your current class, it’s possible to forget to set a name or course, and the program will print an empty value. but with contsructor its mandatory to provide a value since construcor is parametrized.
