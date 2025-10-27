const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

// MongoDB Quiz model
const QuizSchema = new mongoose.Schema({
  domain: String,
  question: String,
  options: [String],
  correctAnswer: String,
});

const Quiz = mongoose.model("Quiz", QuizSchema);

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Quiz questions (5 domains × 10 questions each)
const quizzes = [
  // --- Java Questions ---
  { domain: "Java", question: "Which keyword is used for inheritance in Java?", options: ["extends","implements","super","inherits"], correctAnswer: "extends" },
  { domain: "Java", question: "Which method starts execution in Java?", options: ["main()","start()","run()","init()"], correctAnswer: "main()" },
  { domain: "Java", question: "Which of these is not a Java access modifier?", options: ["public","protected","friendly","private"], correctAnswer: "friendly" },
  { domain: "Java", question: "What is the size of int in Java?", options: ["2 bytes","4 bytes","8 bytes","Depends on OS"], correctAnswer: "4 bytes" },
  { domain: "Java", question: "Which keyword is used to prevent inheritance?", options: ["static","final","const","private"], correctAnswer: "final" },
  { domain: "Java", question: "Which of these is a Java Collection?", options: ["ArrayList","ListView","MapView","QueueView"], correctAnswer: "ArrayList" },
  { domain: "Java", question: "Which package contains Random class?", options: ["java.io","java.util","java.lang","java.net"], correctAnswer: "java.util" },
  { domain: "Java", question: "What does JVM stand for?", options: ["Java Virtual Machine","Java Variable Method","Java Verified Memory","Just Very Much"], correctAnswer: "Java Virtual Machine" },
  { domain: "Java", question: "Which of these is not a Java primitive type?", options: ["int","float","String","char"], correctAnswer: "String" },
  { domain: "Java", question: "Which operator is used for comparison?", options: ["=","==","===","!="], correctAnswer: "==" },

  // --- Python Questions ---
  { domain: "Python", question: "What is the output of print(2**3)?", options: ["6","8","9","23"], correctAnswer: "8" },
  { domain: "Python", question: "Which keyword is used to define a function?", options: ["func","def","function","lambda"], correctAnswer: "def" },
  { domain: "Python", question: "Which of these is a mutable data type?", options: ["tuple","list","string","int"], correctAnswer: "list" },
  { domain: "Python", question: "Which symbol is used for comments?", options: ["//","#","/*","--"], correctAnswer: "#" },
  { domain: "Python", question: "What does len([1,2,3]) return?", options: ["3","2","1","Error"], correctAnswer: "3" },
  { domain: "Python", question: "Which of these is used to handle exceptions?", options: ["try/catch","try/except","handle","catch"], correctAnswer: "try/except" },
  { domain: "Python", question: "Which keyword is used to import modules?", options: ["include","import","require","module"], correctAnswer: "import" },
  { domain: "Python", question: "What is the output of bool(0)?", options: ["True","False","0","Error"], correctAnswer: "False" },
  { domain: "Python", question: "Which of these is a Python immutable type?", options: ["list","dict","tuple","set"], correctAnswer: "tuple" },
  { domain: "Python", question: "How do you start a virtual environment?", options: ["python venv","python -m venv env","py env start","venv python"], correctAnswer: "python -m venv env" },

  // --- C Questions ---
  { domain: "C", question: "Which header file is required for printf?", options: ["stdio.h","stdlib.h","conio.h","math.h"], correctAnswer: "stdio.h" },
  { domain: "C", question: "What is the output of 5/2 in C?", options: ["2","2.5","3","Error"], correctAnswer: "2" },
  { domain: "C", question: "Which of these is not a loop in C?", options: ["for","while","repeat","do-while"], correctAnswer: "repeat" },
  { domain: "C", question: "Which operator is used for AND?", options: ["&","&&","|","||"], correctAnswer: "&&" },
  { domain: "C", question: "What is the default return type of main()?", options: ["int","void","float","char"], correctAnswer: "int" },
  { domain: "C", question: "Which function is used to read a single character?", options: ["scanf","getchar","getch","input"], correctAnswer: "getchar" },
  { domain: "C", question: "Which symbol is used for single line comment?", options: ["//","#","/*","--"], correctAnswer: "//" },
  { domain: "C", question: "What is the size of char in C?", options: ["1 byte","2 bytes","4 bytes","Depends on OS"], correctAnswer: "1 byte" },
  { domain: "C", question: "Which header file is needed for malloc?", options: ["stdlib.h","stdio.h","malloc.h","string.h"], correctAnswer: "stdlib.h" },
  { domain: "C", question: "Which operator is used for modulo?", options: ["%","mod","//","$"], correctAnswer: "%" },

  // --- JavaScript Questions ---
  { domain: "JavaScript", question: "Which of these is a JS framework?", options: ["React","Django","Spring","Flask"], correctAnswer: "React" },
  { domain: "JavaScript", question: "Which keyword is used to declare a constant?", options: ["var","let","const","constant"], correctAnswer: "const" },
  { domain: "JavaScript", question: "Which method converts JSON to object?", options: ["JSON.stringify","JSON.parse","JSON.object","JSON.convert"], correctAnswer: "JSON.parse" },
  { domain: "JavaScript", question: "Which operator checks equality without type coercion?", options: ["==","===","!=","!=="], correctAnswer: "===" },
  { domain: "JavaScript", question: "Which method adds element to the end of array?", options: ["push","pop","shift","unshift"], correctAnswer: "push" },
  { domain: "JavaScript", question: "Which of these is used to handle asynchronous code?", options: ["promise","array","object","function"], correctAnswer: "promise" },
  { domain: "JavaScript", question: "What is the output of typeof []?", options: ["array","object","undefined","null"], correctAnswer: "object" },
  { domain: "JavaScript", question: "Which keyword is used for classes?", options: ["class","struct","object","function"], correctAnswer: "class" },
  { domain: "JavaScript", question: "Which method removes the last element from an array?", options: ["push","pop","shift","unshift"], correctAnswer: "pop" },
  { domain: "JavaScript", question: "Which event occurs when user clicks an element?", options: ["onClick","onHover","onSubmit","onLoad"], correctAnswer: "onClick" },

  // --- Networking Questions ---
  { domain: "Networking", question: "What does IP stand for?", options: ["Internet Protocol","Internal Protocol","Interface Protocol","Internet Provider"], correctAnswer: "Internet Protocol" },
  { domain: "Networking", question: "Which protocol is used to send emails?", options: ["HTTP","SMTP","FTP","POP3"], correctAnswer: "SMTP" },
  { domain: "Networking", question: "Which port is used by HTTP?", options: ["80","443","21","25"], correctAnswer: "80" },
  { domain: "Networking", question: "What does DNS stand for?", options: ["Domain Name System","Domain Network Service","Digital Name Server","Direct Name Service"], correctAnswer: "Domain Name System" },
  { domain: "Networking", question: "Which protocol is used for secure web?", options: ["HTTP","HTTPS","FTP","SMTP"], correctAnswer: "HTTPS" },
  { domain: "Networking", question: "Which layer does IP operate in?", options: ["Application","Transport","Network","Data Link"], correctAnswer: "Network" },
  { domain: "Networking", question: "Which device forwards packets between networks?", options: ["Switch","Router","Hub","Bridge"], correctAnswer: "Router" },
  { domain: "Networking", question: "Which protocol resolves IP addresses to MAC addresses?", options: ["ARP","RARP","DNS","SMTP"], correctAnswer: "ARP" },
  { domain: "Networking", question: "Which port is used by HTTPS?", options: ["80","443","21","25"], correctAnswer: "443" },
  { domain: "Networking", question: "Which protocol is used to transfer files?", options: ["FTP","SMTP","HTTP","DNS"], correctAnswer: "FTP" }
];

// Insert into DB
Quiz.insertMany(quizzes)
  .then(() => {
    console.log("Quizzes inserted successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.error("Error inserting quizzes:", err));
