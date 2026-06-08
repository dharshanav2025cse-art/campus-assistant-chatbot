// ===== ELEMENTS =====
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const chatContainer = document.getElementById("chat-container");

// ===== TOPIC HEADING + EMOJI MAP =====
const topicMeta = {
  classroom: "Classroom",
  lab: "Laboratories",
  library: "Library",
  wifi: "Wi-Fi",
  water: "Drinking Water",
  campus: "Campus Life",
  drone: "Drone Technology",
  course: "Courses Offered",
  syllabus: "Syllabus",
  calendar: "Academic Calendar",
  exam: "Examinations",
  online_class: "Online Classes",
  question_papers: "Question Papers",
  fee: "Fee Structure",
  admission: "Admission Process",
  cutoff: "Cutoff Marks",
  scholarship: "Scholarships",
  lateral: "Lateral Entry",
  hostel: "Hostel",
  room: "Hostel Rooms",
  mess: "Mess & Food",
  canteen: "Canteen & Amenities",
  food: "Food",
  transport: "Transport",
  medical: "Medical Facilities",
  warden: "Hostel Warden",
  placement: "💼 Placements",
  company: "Recruiting Companies",
  internship: "Internships",
  industry: "Industry Interaction",
  Startup: "🚀 Startup & IGNITE",
  alumini: "Alumni",
  foreign_nationals: "Foreign Nationals",
  club: "Student Clubs",
  ncc: "NCC",
  sport: "Sports",
  hackathon: "Hackathons",
  Foreign_language: "🌐 Foreign Languages",
  student_leadership_council: "Student Council",
  event: "Events & Fests",
  rule: "Rules",
  dress: "Dress Code",
  timing: "College Timing",
  grievance: "⚖ Grievance Cell",
  contact: "Contact",
  office: "Office"
};

// ===== FAQ DATABASE (UNCHANGED CONTENT) =====
const faq = { 
      classroom: "• Smart interactive classrooms\n• Equipped with modern teaching aids\n• Designed to enhance teaching and learning experience", lab: "• Well-equipped modern laboratories across all departments\n• Advanced equipment for practical learning\n• High-speed internet and updated software\n• Proper safety measures followed\n• Supports hands-on learning and research\n• Includes computer labs, core engineering labs, and innovation spaces", library: "• Supports students, faculty, and researchers\n• Wide collection of books and journals\n• National and international resources available\n• Access to digital resources\n• Fully automated with IMPRESS ERP\n• Easy access to e-books, e-journals, and online databases", wifi: "• Campus-wide Wi-Fi facility available\n• Accessible for students and staff\n• Supports academic and online activities", water: "• Safe drinking water available across campus\n• Maintained for hygiene and safety\n• Easily accessible for students and staff", campus: "• Lively and vibrant campus environment\n• Students actively involved in various activities\n• Encourages creativity and personal growth\n• Builds confident personalities\n• Campus filled with positive vibes and experiences", drone: "• Used in surveillance and mapping applications\n• Helpful in delivery and agriculture sectors\n• Provides aerial data collection\n• Improves efficiency and safety\n• Supports innovation across industries", course: "• UG engineering programmes offered\n• Multiple Computer Science and core engineering branches\n• Specialized courses in AI, ML, Cyber Security, and Data Science\n• PG programmes including M.E. specializations\n• Doctorate programmes approved by Anna University\n• Programmes offered across Engineering, Technology, Science, and Humanities", syllabus: "• Follows university norms\n• Updated regularly\n• Aligned with academic standards", calendar: "• Released at the start of each semester\n• Contains academic schedules\n• Helps students plan studies", exam: "• Semester exams conducted as per university regulations\n• Includes internal and end-semester assessments\n• Ensures academic evaluation", online_class: "• Online classes arranged when required\n• Ensures continuity in learning\n• Supports digital education", question_papers: "• Previous year question papers available\n• Helps students prepare for exams\n• Useful for understanding exam patterns", fee: "• Fee structure varies by department\n• Depends on the chosen programme\n• Details shared during admission", admission: "• Admissions based on merit\n• Conducted through government counseling\n• Transparent admission process", cutoff: "• Cutoff marks vary every year\n• Depends on demand and availability\n• Released during counseling", scholarship: "• Merit scholarships available\n• Up to 100% tuition fee waiver for top scorers\n• Sports scholarships for achievers\n• First Graduate scholarships available\n• Special category scholarships for SC/ST and EWS students", lateral: "• Lateral entry available for diploma students\n• Direct admission into second year\n• Supports academic progression", hostel: "• Safe and comfortable hostel facilities\n• 24/7 security provided\n• Wi-Fi enabled hostels\n• Well-planned and clean rooms\n• Nutritious multi-cuisine food\n• Separate hostels for boys and girls\n• Peaceful and student-friendly environment", room: "• 2-sharing room options available\n• 3-sharing and 4-sharing rooms offered\n• Both attached and non-attached bathrooms\n• Clean and comfortable living spaces", mess: "• Spacious food court and cafeteria\n• Separate mess for boys and girls\n• Vegetarian and non-vegetarian options\n• Hygienic food preparation\n• Daily meals and snacks provided", canteen: "• Modern Amenity Centre available\n• Multi-cuisine food court\n• Boys and girls salons\n• Supermarket and gym\n• Indoor sports facilities\n• Music room and café spaces\n• Guest house available", food: "• Vegetarian food options available\n• Non-vegetarian food options available\n• Nutritious and hygienic meals", transport: "• College bus facility for day scholars\n• Covers Coimbatore, Pollachi, Tirupur, and nearby areas\n• Optimized routes for easy travel\n• Public bus connectivity available\n• Bus stop located outside campus", medical: "• Medical Centre available on campus\n• Full-time doctor present\n• Trained nurses available 24/7\n• Emergency healthcare support\n• Accessible for hostellers and day scholars", warden: "• Hostels supervised by wardens\n• Ensures discipline and safety\n• Supports student well-being", placement: "• Dedicated Centre for Training and Placements\n• Focus on technical and soft skills\n• Industry-ready student preparation\n• Preferred campus for recruiters", company: "• Tie-ups with reputed companies\n• Microsoft, Amazon, Accenture, PayPal, Dell, and more\n• Supports internships and placements", internship: "• Internship opportunities from second year\n• Exposure to prestigious institutions\n• Internships at IIT Bombay and CSIR\n• Enhances practical industry experience", industry: "• Dedicated Industry-Institute Interaction cell\n• MoUs with reputed companies\n• Skill development and collaboration\n• Supports research and extended development centers", Startup: "• IGNITE startup accelerator initiative\n• Helps students convert ideas into products\n• Advanced prototyping labs available\n• Mentorship and bootcamps provided\n• Infrastructure and financial support", alumini: "• Strong alumni network\n• Alumni share career experiences\n• Guidance for higher studies and jobs\n• Global career success stories", foreign_nationals: "• Admissions available for Foreign Nationals\n• OCI and CIWGC candidates eligible\n• Separate admission procedure followed", club: "• Wide range of student clubs\n• Music, dance, theatre, media, fashion, and sports\n• Mentoring and leadership clubs\n• Students encouraged to create new clubs\n• Energetic and inclusive campus life", ncc: "• NCC unit under 2 (TN) CTC NCC\n• Promotes discipline and leadership\n• Encourages patriotism\n• Guided by experienced faculty", sport: "• Strong encouragement for sports excellence\n• Trained coaches available\n• Proper sports equipment provided\n• Students win awards and trophies", hackathon: "• Regular hackathons conducted\n• Students solve real-world problems\n• Industry expert mentorship\n• Internship and placement exposure", Foreign_language: "• Coaching for GRE, GATE, CAT, GMAT, and TOEFL\n• Career exam guidance provided\n• Japanese and German language training\n• Supports global education and placements", student_leadership_council: "• Student-led campus governance\n• Organizes campus activities\n• Leadership skill development\n• Guided by senior leadership", event: "• Cultural and technical fests conducted\n• Events like Thiran and Dhrona\n• Festival celebrations\n• Lively campus environment", rule: "• Students must follow college rules\n• Maintains discipline\n• Ensures safe campus atmosphere", dress: "• Formal dress code for boys\n• Salwar or churidar for girls\n• No casual or revealing outfits\n• ID cards mandatory\n• Strict rules during placement drives", timing: "• College timing: 8:40 am to 4:10 pm\n• Saturday working hours applicable", grievance: "• Grievance redressal system available\n• Handles student concerns\n• Ensures fair resolution", contact: "• College office contact available\n• Phone: 073736 17171\n• Available during working hours", office: "• Assists with official and administrative matters\n• Handles records and documentation\n• Available during working hours"
};

// ===== BOT LOGIC =====
function getBotReply(userMessage) {
  const msg = userMessage.toLowerCase();

  if (/\b(hi|hello|hey)\b/.test(msg)) {
    return { title: "👋 Hello", text: "• Ask about courses\n• Hostel\n• Placement\n• Campus facilities\n• Fees & admission" };
  }

  for (let key in faq) {
    if (msg.includes(key)) {
      return { title: topicMeta[key], text: faq[key] };
    }
  }

  return {
    title: "❓ Not Found",
    text: "• Sorry, I don't have information on that\n• Try hostel, placement, courses, or campus"
  };
}

// ===== UI FUNCTIONS =====
function showUserMessage(message) {
  const div = document.createElement("div");
  div.className = "user";
  div.innerHTML = `<div class="text">${message}</div>`;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showBotMessage(response) {
  const div = document.createElement("div");
  div.className = "bot";

  const lines = response.text.split("\n");
  let formatted = `<strong>${response.title}</strong><br><br>`;

  lines.forEach(line => {
    formatted += `${line}<br>`;
  });

  div.innerHTML = `<div class="text">${formatted}</div>`;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// ===== EVENTS =====
sendBtn.onclick = sendMessage;
input.onkeydown = e => { if (e.key === "Enter") sendMessage(); };

function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  showUserMessage(message);
  input.value = "";

  setTimeout(() => {
    showBotMessage(getBotReply(message));
  }, 400);
}