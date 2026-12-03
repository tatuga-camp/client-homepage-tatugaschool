import { Language } from "./subscription";

/** Copy for the how-to topics on the home page and on /how-to. */
export const HowToDataLanguage = {
  section_heading: (language: Language) => {
    switch (language) {
      case "th":
        return "ลองใช้งานด้วยตัวเอง";
      case "en":
      default:
        return "Try it yourself";
    }
  },
  section_line: (language: Language) => {
    switch (language) {
      case "th":
        return "ไม่ต้องสมัครสมาชิก ลองใช้หน้าจอจริงกับข้อมูลตัวอย่างได้เลย";
      case "en":
      default:
        return "No sign-up needed. You use the real screens with sample data.";
    }
  },
  minutes: (language: Language, minutes: number) => {
    switch (language) {
      case "th":
        return `ประมาณ ${minutes} นาที`;
      case "en":
      default:
        return minutes === 1 ? "About 1 minute" : `About ${minutes} minutes`;
    }
  },
  try_it: (language: Language) => {
    switch (language) {
      case "th":
        return "ลองเลย";
      case "en":
      default:
        return "Try it";
    }
  },
  first_subject_title: (language: Language) => {
    switch (language) {
      case "th":
        return "สร้างวิชาแรกของคุณ";
      case "en":
      default:
        return "Your first subject";
    }
  },
  first_subject_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "สร้างห้องเรียน เพิ่มนักเรียน แล้วสร้างรายวิชาแรกในโรงเรียนตัวอย่าง";
      case "en":
      default:
        return "Create a classroom, add students, then create your first subject in a sample school.";
    }
  },
  take_attendance_title: (language: Language) => {
    switch (language) {
      case "th":
        return "เช็กชื่อนักเรียน";
      case "en":
      default:
        return "Take attendance";
    }
  },
  take_attendance_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "เช็กชื่อนักเรียนวันนี้ บันทึกคนที่มาสายหรือขาดเรียน แล้วแก้สถานะในตารางเช็กชื่อ";
      case "en":
      default:
        return "Take today's attendance, mark who is late or absent, then change a status in the attendance table.";
    }
  },
  assign_and_grade_title: (language: Language) => {
    switch (language) {
      case "th":
        return "สั่งงานและตรวจงาน";
      case "en":
      default:
        return "Assign and grade work";
    }
  },
  assign_and_grade_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "สั่งงานใหม่ เปิดงานที่นักเรียนส่งมา แล้วให้คะแนน";
      case "en":
      default:
        return "Post a new assignment, open a student's handed-in work and give it a score.";
    }
  },
  give_points_title: (language: Language) => {
    switch (language) {
      case "th":
        return "ให้คะแนนในห้องเรียน";
      case "en":
      default:
        return "Give points in class";
    }
  },
  give_points_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "ให้คะแนนนักเรียนทีละคน แล้วให้หลายคนพร้อมกัน และดูคะแนนรวมเปลี่ยนทันที";
      case "en":
      default:
        return "Give a point to one student, then to several students at once, and watch the totals change.";
    }
  },
  subject_tools_title: (language: Language) => {
    switch (language) {
      case "th":
        return "เครื่องมือในรายวิชา";
      case "en":
      default:
        return "Subject tools";
    }
  },
  subject_tools_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "สุ่มเลือกนักเรียนด้วยวงล้อ สร้างการ์ดบิงโก และจับเวลาในห้องเรียน";
      case "en":
      default:
        return "Pick a student with the wheel, make Bingo cards and run the class timer.";
    }
  },
  grades_and_reports_title: (language: Language) => {
    switch (language) {
      case "th":
        return "เกรดและรายงานผล";
      case "en":
      default:
        return "Grades and reports";
    }
  },
  grades_and_reports_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "ดูตารางเกรด ปรับเกณฑ์การตัดเกรด แล้วเปิดรายงานผลของนักเรียน";
      case "en":
      default:
        return "Read the grade table, change the grade ranges and open a student's report.";
    }
  },
  make_a_quiz_title: (language: Language) => {
    switch (language) {
      case "th":
        return "สร้างแบบทดสอบ";
      case "en":
      default:
        return "Make a quiz";
    }
  },
  make_a_quiz_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "สร้างแบบทดสอบ เพิ่มคำถาม กำหนดเวลา แล้วเผยแพร่ จากนั้นติดตามการสอบขณะที่นักเรียนตัวอย่างทำแบบทดสอบ";
      case "en":
      default:
        return "Create a quiz, add questions, set a time limit and publish it, then watch the monitor as sample students take it.";
    }
  },
  student_view: (language: Language) => {
    switch (language) {
      case "th":
        return "มุมมองนักเรียน";
      case "en":
      default:
        return "Student view";
    }
  },
  what_students_see_title: (language: Language) => {
    switch (language) {
      case "th":
        return "สิ่งที่นักเรียนเห็น";
      case "en":
      default:
        return "What students see";
    }
  },
  what_students_see_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "เข้าห้องเรียนด้วยรหัสวิชา ดูงานที่ได้รับมอบหมาย ประกาศ การเช็กชื่อ และคะแนนของนักเรียน";
      case "en":
      default:
        return "Join a subject with its code, then look through assignments, announcements, attendance and a student's scores.";
    }
  },
  hand_in_work_title: (language: Language) => {
    switch (language) {
      case "th":
        return "ส่งงาน";
      case "en":
      default:
        return "Hand in work";
    }
  },
  hand_in_work_summary: (language: Language) => {
    switch (language) {
      case "th":
        return "เปิดการบ้าน ทำงานให้เสร็จ แล้วกดส่งงานในมุมมองของนักเรียน";
      case "en":
      default:
        return "Open a homework, finish it and hand it in, as a student would.";
    }
  },
  page_heading: (language: Language) => {
    switch (language) {
      case "th":
        return "วิธีใช้งาน Tatuga School";
      case "en":
      default:
        return "How to use Tatuga School";
    }
  },
  page_intro: (language: Language) => {
    switch (language) {
      case "th":
        return "เลือกหัวข้อแล้วลงมือทำตามทีละขั้นบนหน้าจอจริงของ Tatuga School ข้อมูลที่คุณกรอกเป็นข้อมูลตัวอย่าง เก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น";
      case "en":
      default:
        return "Pick a topic and follow the steps on the real Tatuga School screens. What you type is sample data, kept in your browser only.";
    }
  },
  page_topics_heading: (language: Language) => {
    switch (language) {
      case "th":
        return "เลือกหัวข้อ";
      case "en":
      default:
        return "Pick a topic";
    }
  },
  seo_title: (language: Language) => {
    switch (language) {
      case "th":
        return "วิธีใช้งาน Tatuga School — ลองใช้งานจริงโดยไม่ต้องสมัคร";
      case "en":
      default:
        return "How to use Tatuga School — try it without signing up";
    }
  },
  seo_description: (language: Language) => {
    switch (language) {
      case "th":
        return "เรียนรู้วิธีใช้งาน Tatuga School ด้วยการลงมือทำบนหน้าจอจริงกับข้อมูลตัวอย่าง ตั้งแต่สร้างรายวิชา เช็กชื่อ สั่งงาน ทำแบบทดสอบ ให้คะแนน ดูเกรด ไปจนถึงมุมมองของนักเรียน โดยไม่ต้องสมัครสมาชิก";
      case "en":
      default:
        return "Learn Tatuga School by doing: follow step-by-step topics on the real screens with sample data, from your first subject to attendance, assignments, quizzes, points and grades, plus what students see, with no sign-up.";
    }
  },
} as const;
