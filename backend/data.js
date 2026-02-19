const departmentData = {
  name: "AMTICS",
  fullName: "Asha M. Tarsadia Institute of Computer Science and Technology",
  established: "2015",
  accreditation: "NAAC A+ Grade",
  
  about: {
    overview: "AMTICS is a constituent institute of Uka Tarsadia University focused on Computer Science and emerging technologies.",
    vision: "To be a center of excellence in computer science education and research.",
    mission: "To provide quality education and foster innovation in technology."
  },

  contact: {
    email: "director.amtics@utu.ac.in",
    phone: "+91 6353033853",
    address: "Maliba Campus, Bardoli-Mahuva Road, Surat, Gujarat",
    website: "https://utu.ac.in"
  },

  faculty: [
    {
      name: "Dr. Vishvajit Bakrola",
      role: "Director & HOD",
      qualification: "Ph.D. in Computer Science",
      specialization: "Computer Science Education and Research",
      experience: "15+ years",
      email: "director.amtics@utu.ac.in",
      publications: "50+ research papers"
    },
    {
      name: "Vishvendra Bhatt",
      role: "Assistant Professor",
      qualification: "M.Tech",
      specialization: "Software Engineering",
      experience: "5+ years",
      email: "vishvendra.bhatt@utu.ac.in",
      publications: "10+ papers"
    }
  ],

  courses: {
    undergraduate: {
      name: "B.Tech Computer Science Engineering",
      duration: "4 years",
      seats: "120",
      eligibility: "10+2 with Physics, Chemistry, Mathematics",
      subjects: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Computer Networks", "AI/ML", "Cyber Security"]
    },
    postgraduate: {
      name: "M.Tech Computer Science Engineering",
      duration: "2 years",
      seats: "30",
      eligibility: "B.Tech/BE in CSE or related field",
      specializations: ["Artificial Intelligence", "Machine Learning", "Cyber Security", "Cloud Computing"]
    },
    doctoral: {
      name: "Ph.D. in Computer Science",
      duration: "3-5 years",
      seats: "10",
      researchAreas: ["AI/ML", "Data Science", "Cyber Security", "IoT", "Cloud Computing"]
    }
  },

  admissions: {
    process: "Online application through university portal",
    fees: {
      btech: "₹80,000 per year",
      mtech: "₹60,000 per year",
      phd: "₹40,000 per year"
    },
    importantDates: {
      applicationStart: "May 1, 2024",
      applicationEnd: "June 30, 2024",
      entranceExam: "July 15, 2024",
      counseling: "August 1-15, 2024"
    }
  },

  infrastructure: {
    labs: [
      {
        name: "Computer Lab 1",
        capacity: "60",
        systems: "60 high-end computers",
        software: ["VS Code", "PyCharm", "Eclipse", "MATLAB"]
      },
      {
        name: "AI/ML Lab",
        capacity: "40",
        systems: "40 GPU-enabled workstations",
        hardware: ["NVIDIA GPUs", "High-performance servers"]
      }
    ],
    library: "Central library with 10,000+ books and e-resources",
    seminarHall: "300-seater air-conditioned seminar hall"
  },

  facilities: ["Wi-Fi Campus", "Sports Complex", "Cafeteria", "Hostel", "Transportation"],

  placements: {
    year2024: {
      totalStudents: 100,
      placed: 85,
      percentage: "85%",
      highestPackage: "₹12 LPA",
      averagePackage: "₹5.5 LPA",
      topRecruiters: ["TCS", "Infosys", "Wipro", "Cialfor Research Labs", "Grow Solutions", "Codesdot Solutions"]
    },
    year2023: {
      totalStudents: 95,
      placed: 78,
      percentage: "82%",
      highestPackage: "₹10 LPA",
      averagePackage: "₹5 LPA"
    }
  },

  events: [
    {
      name: "TecXplore 3.0",
      date: "March 2024",
      type: "Technical Festival",
      description: "Annual tech fest with competitions like Figma Forge, Chatbot, Tech Olympic, CTF, Robotics, E-Sports"
    },
    {
      name: "AI/ML Workshop",
      date: "February 2024",
      type: "Workshop",
      description: "Hands-on workshop on Machine Learning",
      speaker: "Industry Expert"
    }
  ],

  studentClubs: [
    { name: "Coding Club", activity: "Competitive programming and hackathons" },
    { name: "Robotics Club", activity: "Robot building and competitions" },
    { name: "AI/ML Club", activity: "Research and projects in AI" }
  ],

  researchProjects: [
    {
      title: "AI-based Healthcare System",
      funding: "₹5 Lakhs",
      agency: "DST",
      duration: "2 years"
    }
  ],

  achievements: [
    "NAAC A+ accreditation",
    "Best Department Award 2023",
    "Students won National Hackathon 2023"
  ]
};

export default departmentData;
