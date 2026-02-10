const output = document.getElementById("output");

function addResult(title, data) {
  const block = document.createElement("div");

  const heading = document.createElement("h3");
  heading.textContent = title;

  const text = document.createElement("p");
  text.textContent = Array.isArray(data) ? data.join(", ") : data;

  block.appendChild(heading);
  block.appendChild(text);

  output.appendChild(block);
}


// 1️⃣ Dollars → Soms
const dollars = [100, 150, 200, 250, 300, 350];
const soms = dollars.map(d => d * 89);
addResult("Dollars to Soms", soms);


// 2️⃣ Grades
const grades = [5,4,3,4,5,3,4,3,4,5,5];
const euroGrades = grades.map(g => g === 5 ? "A" : g === 4 ? "B" : "C");
addResult("European Grades", euroGrades);


// 3️⃣ Phone codes
const phones = [
  "🇺🇸4155552671",
  "🇩🇪0301234567",
  "🇰🇬312123456",
  "🇷🇺4951234567"
];

const formattedPhones = phones.map(p => {
  if (p.startsWith("🇺🇸")) return p.replace("🇺🇸", "+1");
  if (p.startsWith("🇩🇪")) return p.replace("🇩🇪", "+49");
  if (p.startsWith("🇰🇬")) return p.replace("🇰🇬", "+996");
  if (p.startsWith("🇷🇺")) return p.replace("🇷🇺", "+7");
});

addResult("Phone Codes", formattedPhones);


// 4️⃣ MEGA numbers
const numbers = [
  "0700 123 456",
  "0550 345 678",
  "0555 567 890",
  "0755 890 123"
];

const megaNumbers = numbers.filter(num => num[2] === "5");
addResult("MEGA Numbers", megaNumbers);


// 5️⃣ Bishkek plates
const plates = [
  "01 KG 123 ABC",
  "02 KG 456 DEF",
  "01 KG 321 JKL"
];

const bishkekPlates = plates.filter(p => p.startsWith("01"));
addResult("Bishkek Plates", bishkekPlates);


// 6️⃣ Homework score
const scores = [8,10,7,10,8,9,4,10];
const totalScore = scores.reduce((sum, s) => sum + s, 0);
addResult("Total Score", totalScore);


// 7️⃣ Attendance
const attendance = [1,0,1,"online","online",1,0];

const totalAttendance = attendance.reduce(
  (sum,v) => (v === 1 || v === "online") ? sum + 1 : sum,
  0
);

addResult("Attendance", totalAttendance);
