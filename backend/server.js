import express from "express";
import cors from "cors";
import departmentData from "./data.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AMTICS Chatbot Backend is running 🚀");
});

function findAnswer(message) {
  const msg = message.toLowerCase();
  
  // HOD / Head queries
  if (msg.match(/\b(hod|head|director|dean)\b/)) {
    const hod = departmentData.faculty.find(f => f.role.includes("HOD"));
    return `📌 HEAD OF DEPARTMENT\n\n• Name: ${hod.name}\n• Role: ${hod.role}\n• Qualification: ${hod.qualification}\n• Specialization: ${hod.specialization}\n• Experience: ${hod.experience}\n• Email: ${hod.email}\n• Publications: ${hod.publications}`;
  }

  // Specific faculty member
  const facultyNames = departmentData.faculty.map(f => f.name.toLowerCase());
  const mentionedFaculty = facultyNames.find(name => msg.includes(name.split(' ')[1]?.toLowerCase()));
  if (mentionedFaculty) {
    const faculty = departmentData.faculty.find(f => f.name.toLowerCase() === mentionedFaculty);
    return `👤 FACULTY DETAILS\n\n• Name: ${faculty.name}\n• Role: ${faculty.role}\n• Qualification: ${faculty.qualification}\n• Specialization: ${faculty.specialization}\n• Experience: ${faculty.experience}\n• Email: ${faculty.email}\n• Publications: ${faculty.publications}`;
  }

  // Faculty list
  if (msg.match(/\b(faculty|professor|teacher|staff|who teaches)\b/)) {
    return `👥 FACULTY MEMBERS (Total: ${departmentData.faculty.length})\n\n${departmentData.faculty.map((f, i) => `${i + 1}. ${f.name}\n   • Role: ${f.role}\n   • Specialization: ${f.specialization}\n   • Email: ${f.email}`).join('\n\n')}`;
  }

  // Specific lab
  const labNames = departmentData.infrastructure.labs.map(l => l.name.toLowerCase());
  const mentionedLab = labNames.find(lab => msg.includes(lab.split(' ')[0].toLowerCase()));
  if (mentionedLab) {
    const lab = departmentData.infrastructure.labs.find(l => l.name.toLowerCase() === mentionedLab);
    return `🔬 ${lab.name.toUpperCase()}\n\n• Capacity: ${lab.capacity} students\n• Systems: ${lab.systems}\n• Tools: ${lab.software?.join(', ') || lab.hardware?.join(', ')}`;
  }

  // Labs & Infrastructure
  if (msg.match(/\b(lab|laboratory|infrastructure|facility|facilities|computer|equipment)\b/)) {
    return `🏢 INFRASTRUCTURE\n\n🔬 LABS:\n${departmentData.infrastructure.labs.map((l, i) => `${i + 1}. ${l.name}\n   • Capacity: ${l.capacity} seats\n   • Systems: ${l.systems}`).join('\n\n')}\n\n📚 LIBRARY:\n• ${departmentData.infrastructure.library}\n\n🎤 SEMINAR HALL:\n• ${departmentData.infrastructure.seminarHall}\n\n✨ OTHER FACILITIES:\n${departmentData.facilities.map(f => `• ${f}`).join('\n')}`;
  }

  // Placements
  if (msg.match(/\b(placement|placed|job|recruit|company|package|salary|highest|average)\b/)) {
    return `💼 PLACEMENT STATISTICS\n\n📊 YEAR 2024:\n• Students Placed: ${departmentData.placements.year2024.placed}/${departmentData.placements.year2024.totalStudents}\n• Success Rate: ${departmentData.placements.year2024.percentage}\n• Highest Package: ${departmentData.placements.year2024.highestPackage}\n• Average Package: ${departmentData.placements.year2024.averagePackage}\n\n🏢 TOP RECRUITERS:\n${departmentData.placements.year2024.topRecruiters.map(r => `• ${r}`).join('\n')}\n\n📊 YEAR 2023:\n• Students Placed: ${departmentData.placements.year2023.placed}/${departmentData.placements.year2023.totalStudents}\n• Success Rate: ${departmentData.placements.year2023.percentage}\n• Highest Package: ${departmentData.placements.year2023.highestPackage}\n• Average Package: ${departmentData.placements.year2023.averagePackage}`;
  }

  // Events
  if (msg.match(/\b(event|fest|festival|workshop|bootcamp|hackathon|seminar|competition)\b/)) {
    return `🎉 UPCOMING EVENTS\n\n${departmentData.events.map((e, i) => `${i + 1}. ${e.name}\n   • Date: ${e.date}\n   • Type: ${e.type}\n   • Description: ${e.description}${e.speaker ? '\n   • Speaker: ' + e.speaker : ''}`).join('\n\n')}`;
  }

  // B.Tech specific
  if (msg.match(/\b(btech|b\.tech|bachelor|undergraduate|ug)\b/)) {
    const ug = departmentData.courses.undergraduate;
    return `🎓 ${ug.name.toUpperCase()}\n\n• Duration: ${ug.duration}\n• Seats Available: ${ug.seats}\n• Eligibility: ${ug.eligibility}\n• Fees: ${departmentData.admissions.fees.btech}\n\n📚 SUBJECTS COVERED:\n${ug.subjects.map(s => `• ${s}`).join('\n')}`;
  }

  // M.Tech specific
  if (msg.match(/\b(mtech|m\.tech|master|postgraduate|pg)\b/)) {
    const pg = departmentData.courses.postgraduate;
    return `🎓 ${pg.name.toUpperCase()}\n\n• Duration: ${pg.duration}\n• Seats Available: ${pg.seats}\n• Eligibility: ${pg.eligibility}\n• Fees: ${departmentData.admissions.fees.mtech}\n\n🔬 SPECIALIZATIONS:\n${pg.specializations.map(s => `• ${s}`).join('\n')}`;
  }

  // Ph.D specific
  if (msg.match(/\b(phd|ph\.d|doctorate|doctoral)\b/)) {
    const phd = departmentData.courses.doctoral;
    return `🎓 ${phd.name.toUpperCase()}\n\n• Duration: ${phd.duration}\n• Seats Available: ${phd.seats}\n• Fees: ${departmentData.admissions.fees.phd}\n\n🔬 RESEARCH AREAS:\n${phd.researchAreas.map(r => `• ${r}`).join('\n')}`;
  }

  // All courses
if (msg.match(/\b(course|courses|program|programs|degree|degrees|offer|offered|available)\b/)) {
  return `📚 COURSES OFFERED

1️⃣ ${departmentData.courses.undergraduate.name}
   • Duration: ${departmentData.courses.undergraduate.duration}
   • Seats: ${departmentData.courses.undergraduate.seats}
   • Fees: ${departmentData.admissions.fees.btech}

2️⃣ ${departmentData.courses.postgraduate.name}
   • Duration: ${departmentData.courses.postgraduate.duration}
   • Seats: ${departmentData.courses.postgraduate.seats}
   • Fees: ${departmentData.admissions.fees.mtech}

3️⃣ ${departmentData.courses.doctoral.name}
   • Duration: ${departmentData.courses.doctoral.duration}
   • Seats: ${departmentData.courses.doctoral.seats}
   • Fees: ${departmentData.admissions.fees.phd}`;
}


  // Admissions & Fees
  if (msg.match(/\b(admission|apply|application|fee|fees|cost|eligibility|entrance|exam)\b/)) {
    return `📝 ADMISSIONS INFORMATION\n\n🎯 PROCESS:\n• ${departmentData.admissions.process}\n\n📅 IMPORTANT DATES:\n• Application Start: ${departmentData.admissions.importantDates.applicationStart}\n• Application End: ${departmentData.admissions.importantDates.applicationEnd}\n• Entrance Exam: ${departmentData.admissions.importantDates.entranceExam}\n• Counseling: ${departmentData.admissions.importantDates.counseling}\n\n💰 FEE STRUCTURE:\n• B.Tech: ${departmentData.admissions.fees.btech}\n• M.Tech: ${departmentData.admissions.fees.mtech}\n• Ph.D: ${departmentData.admissions.fees.phd}`;
  }

  // Research
  if (msg.match(/\b(research|project|funding|patent)\b/)) {
    return `🔬 RESEARCH PROJECTS\n\n${departmentData.researchProjects.map((p, i) => `${i + 1}. ${p.title}\n   • Funding: ${p.funding}\n   • Agency: ${p.agency}\n   • Duration: ${p.duration}`).join('\n\n')}\n\n🏆 RECENT ACHIEVEMENTS:\n• ${departmentData.achievements[1]}\n• ${departmentData.achievements[2]}`;
  }

  // Clubs
  if (msg.match(/\b(club|society|student activity|extracurricular)\b/)) {
    return `🎯 STUDENT CLUBS\n\n${departmentData.studentClubs.map((c, i) => `${i + 1}. ${c.name}\n   • Activity: ${c.activity}`).join('\n\n')}`;
  }

  // Contact
  if (msg.match(/\b(contact|email|phone|address|location|reach|call)\b/)) {
    return `📞 CONTACT INFORMATION\n\n• Email: ${departmentData.contact.email}\n• Phone: ${departmentData.contact.phone}\n• Address: ${departmentData.contact.address}\n• Website: ${departmentData.contact.website}`;
  }

  // Achievements
  if (msg.match(/\b(achievement|award|rank|recognition|winner)\b/)) {
    return `🏆 ACHIEVEMENTS\n\n${departmentData.achievements.map((a, i) => `${i + 1}. ${a}`).join('\n')}`;
  }

  // Vision/Mission
  if (msg.match(/\b(vision|mission|goal|objective)\b/)) {
    return `🎯 VISION:\n• ${departmentData.about.vision}\n\n🎯 MISSION:\n• ${departmentData.about.mission}`;
  }

  // Established/History
  if (msg.match(/\b(establish|founded|when|history|old|year)\b/)) {
    return `📅 ESTABLISHMENT\n\n• ${departmentData.name} was established in ${departmentData.established}\n• Accreditation: ${departmentData.accreditation}\n\n📝 OVERVIEW:\n• ${departmentData.about.overview}`;
  }

  // About/General
  if (msg.match(/\b(about|what is|tell me|information|amtics|department)\b/)) {
    return `ℹ️ ABOUT AMTICS\n\n• Name: ${departmentData.name}\n• Full Name: ${departmentData.fullName}\n• Established: ${departmentData.established}\n• Accreditation: ${departmentData.accreditation}\n\n📝 OVERVIEW:\n• ${departmentData.about.overview}\n\n🎯 VISION:\n• ${departmentData.about.vision}\n\n📞 CONTACT:\n• Email: ${departmentData.contact.email}\n• Phone: ${departmentData.contact.phone}\n• Website: ${departmentData.contact.website}`;
  }

  // Greetings
  if (msg.match(/\b(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/)) {
    return `👋 Hello! Welcome to AMTICS Assistant!\n\nI can help you with:\n\n• Faculty & Staff\n• Placements & Recruiters\n• Events & Workshops\n• Labs & Infrastructure\n• Courses (B.Tech, M.Tech, Ph.D)\n• Admissions & Fees\n• Research Projects\n• Student Clubs\n• Achievements\n• Contact Information\n\nWhat would you like to know?`;
  }

  // Default
  return `🤖 AMTICS ASSISTANT\n\nI can help you with:\n\n• Faculty & Staff\n• Placements\n• Events & Workshops\n• Labs & Infrastructure\n• Courses & Programs\n• Admissions & Fees\n• Research Projects\n• Student Clubs\n• Achievements\n• Contact Information\n\nPlease ask me anything about AMTICS!`;
}

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;
  const reply = findAnswer(userMessage);
  res.json({ reply });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
