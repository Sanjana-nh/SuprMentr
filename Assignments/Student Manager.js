/* Student Manager Solution
   Demonstrating Arrays & Objects in Javascript
*/

// 1. DATA STORAGE: An Array containing Objects (Classroom)
const classroom = [
    {
        name: "Rinith R",
        id: "A101",
        marks: [85, 92, 78, 88, 95] // Nested Array for marks (Java, C, Py, AI, ML)
    },
    {
        name: "Arun Kumar",
        id: "A102",
        marks: [70, 75, 82, 68, 77]
    },
    {
        name: "Priya Singh",
        id: "A103",
        marks: [98, 95, 100, 97, 99]
    },
    {
        name: "Sneha Patil",
        id: "A104",
        marks: [60, 62, 58, 70, 65]
    }
];

// 2. LOGIC: Function to calculate average of a marks array
function getAverage(marksArray) {
    if (marksArray.length === 0) return 0; // Guard against division by zero
    
    let sum = 0;
    // Iterate through the array to sum the marks
    for (let mark of marksArray) {
        sum += mark;
    }
    
    // Calculate and return average, rounded to 2 decimal places
    let avg = sum / marksArray.length;
    return avg.toFixed(2); 
}

// 3. LOGIC: Function to determine grade based on average
function getGrade(avg) {
    if (avg >= 90) return "A+";
    if (avg >= 80) return "A";
    if (avg >= 70) return "B";
    if (avg >= 60) return "C";
    if (avg >= 50) return "D";
    return "F";
}

// 4. OUTPUT: Function to process students and print report
function printClassReport() {
    console.clear();
    console.log("%c--- BIET CLASS REPORT CARD ---", "color: #1a73e8; font-weight: bold; font-size: 1.2rem;");
    console.log(`Processing ${classroom.length} student records...\n`);

    // Loop through the main classroom array (Array of Objects)
    for (let student of classroom) {
        // Access object properties using dot notation
        let studentName = student.name;
        let studentId = student.id;
        let studentMarks = student.marks;

        // Calculate average for current student
        let studentAvg = getAverage(studentMarks);
        let studentGrade = getGrade(studentAvg);

        // Format and print individual report
        console.log(`Student: %c${studentName} (%c${studentId}%c)`, "font-weight:bold", "color:gray", "color:black");
        console.log(`Marks: [${studentMarks.join(', ')}]`);
        console.log(`Average: %c${studentAvg}%c | Grade: %c${studentGrade}`, "font-weight:bold; color: blue", "color:black", "font-weight:bold; color: green");
        console.log("-".repeat(30)); // Separator line
    }
}

// 5. RUN THE REPORT
printClassReport();