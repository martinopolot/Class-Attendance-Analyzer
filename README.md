## JavaScript Functions Assignment: **Class Attendance Analyzer**

**Concepts tested:** one **named function**, one **arrow function**, arrays (lists), ⁨`for`⁩ loops, ⁨`if/else`⁩

### Starter Data (copy/paste exactly)

⁨```js
const attendance = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0];
// 1 = Present, 0 = Absent

````⁩

---

## Your Task (ONLY 2 functions)

### 1) Named Function (required)

Write a **named function** called:

#### ⁨`analyzeAttendance(attendanceList)`⁩

It must:

* Loop through the list using a ⁨`for`⁩ loop
* Count how many ⁨`1`⁩s (present) and how many ⁨`0`⁩s (absent)
* Calculate attendance percentage:

  * ⁨`percentage = (present / totalDays) * 100`⁩
* Decide a status using ⁨`if/else`⁩:

  * ⁨`"EXCELLENT"`⁩ if percentage ⁨`>= 80`⁩
  * ⁨`"OK"`⁩ if percentage ⁨`>= 60`⁩
  * ⁨`"POOR"`⁩ otherwise
* Return an object like this:

⁨```js
{
  totalDays: 10,
  present: 6,
  absent: 4,
  percentage: 60,
  status: "OK"
}
```⁩

**Rules:** use ⁨`for`⁩ loop, ⁨`if/else`⁩, return an object.


### 2) Arrow Function (required)

Write an **arrow function** called:

#### ⁨`printReport`⁩

It must:

* Accept **one parameter** (the object returned by ⁨`analyzeAttendance`⁩)
* Print a clean report like:

⁨```
Attendance Report
Days: 10
Present: 6
Absent: 4
Percentage: 60%
Status: OK
```⁩

**Rules:** must be an **arrow function**.

## Run Your Code (must work)

After writing the two functions, the following code should run:

⁨```js
const result = analyzeAttendance(attendance);
printReport(result);
```⁩
````
