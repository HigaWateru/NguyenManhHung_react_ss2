const student = {
    name: "Dev",
    age: 20,
    listSubject: [
        {subject: "Math", score: 9},
        {subject: "English", score: 7.5},
        {subject: "Physics", score: 6},
        {subject: "Literature", score: 8.5}
    ],
}
const letStudentSumary = student => {
    const {name, age} = student
    const getAvg = subjects => {
        const total = subjects.reduce((sum, subject) => sum + subject.score, 0)
        return total / subjects.length
    }
    const getVerified = avg => {
        if(avg >= 8.5) return "Học sinh giỏi"
        else if(avg >= 7)return "Học sinh khá"
        else if(avg >= 5)return "Học sinh trung bình"
        else return "Học sinh yếu"
    }
    const bestSubject = subjects => subjects.reduce((max, subject) => subject.score > max.score ? subject : max)
    const weakestSubject = subjects => subjects.reduce((min, subject) => subject.score < min.score ? subject : min)
    const avg = getAvg(student.listSubject)
    return console.log(`${name} is ${age} years old.\n
Average score: ${avg.toFixed(2)} → ${getVerified(avg)}\n
Best subject: ${bestSubject(student.listSubject).subject} (${bestSubject(student.listSubject).score})\n
Weakest subject: ${weakestSubject(student.listSubject).subject} (${weakestSubject(student.listSubject).score})`)
}
letStudentSumary(student)