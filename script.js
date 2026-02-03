// number one - create a named function
// starter data
const attendance = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0];
function analyzedAttedance(attendanceList) {
  let thosePresent = 0;
  let thoseAbsent = 0;
  const totalDays = attendanceList.length;

  for (let i = 0; i < totalDays; i++) {
    if (attendanceList[i] === 1) {
      thosePresent++;
    } else {
      thoseAbsent++;
    }
  }

  const percentagePresent = (thosePresent / totalDays) * 100;
  let status;
  if (percentagePresent >= 80) {
    status = "EXCELLENT";
  } else if (percentagePresent >= 60) {
    status = "OK";
  } else {
    status = "POOR";
  }

  return {
    totalDays,
    thosePresent,
    thoseAbsent,
    percentagePresent,
    status,
  };
}

//create arrow function to print report
const printReport = (report) => {
  console.log("Attendance Report:");
  console.log(`Daya: ${report.totalDays}`);
  console.log(`Present: ${report.thosePresent}`);
  console.log(`Absent: ${report.thoseAbsent}`);
  console.log(`Percentage Present: ${report.percentagePresent}%`);
  console.log(`Status: ${report.status}`);
};

// running the code with the starter data
const result = analyzedAttedance(attendance);
printReport(result);
