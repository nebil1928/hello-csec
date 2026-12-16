const students = [
    { name: "Hana", score: 90, track: "Frontend" },
    { name: "Dawit", score: 72, track: "Backend" },
    { name: "Sara", score: 85, track: "Frontend" },
    { name: "Samuel", score: 58, track: "Backend" }
];

const calculateGrade = (score) => {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else {
        return "F";
    }
};

console.log(calculateGrade(85));

const filterStudents = (students, minScore) => {
    return students.filter(student => student.score >= minScore);
};

console.log(filterStudents(students, 80));


const averageScore = (students) => {
    if (students.length === 0) {
        return 0;
    }

    const total = students.reduce((sum, student) => {
        return sum + student.score;
    }, 0);

    return Number((total / students.length).toFixed(2));
};

console.log(averageScore(students));


const searchByName = (students, query) => {
    return students.filter(student =>
        student.name.toLowerCase().includes(query.toLowerCase())
    );
};

console.log(searchByName(students, "sam"));

const getSummary = (students) => {
    if (students.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: null,
            lowest: null
        };
    }

    const scores = students.map(student => student.score);

    return {
        total: students.length,
        average: averageScore(students),
        highest: Math.max(...scores),
        lowest: Math.min(...scores)
    };
};

console.log(getSummary(students));
