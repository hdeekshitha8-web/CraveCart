let studentname = " Dhrithi";
const marks1 = 85;
const marks2 = 40;
const marks3 = 50;

function calculateResult() {
    let total = marks1+ marks2+ marks3;
    let average = total/3;
    
    let grade;
    if(average >= 90) {
        grade = 'A';
    }
    else if(average >= 75 ){
        grade = 'B';
    } else if(average >= 60){
        grade = 'C';

    }else {
        grade = 'D';
    }
    console.log("Student:", studentname);
    console.log("Total Marks", total);
    console.log("Average:", average);
    console.log("Grade", grade);

}
calculateResult();