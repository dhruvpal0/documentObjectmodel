alert("Hello this is a external file alert!");

function workers(name,age,rollNo,department){
    this.name = name;
    this.age = age;
    this.rollNo = rollNo; 
    this.department = department;
    this.teaching = function() {
        alert("hello,baccho");
    }
}
var workers2 = new workers("dhruv pal1",20,222220,"agriculture");
