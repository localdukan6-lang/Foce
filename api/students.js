import { neon } from "@neondatabase/serverless";
import { isAdmin } from "./_auth.js";

function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured.");
  return neon(process.env.DATABASE_URL);
}
function clean(v, max = 180) {
  return String(v ?? "").trim().slice(0, max);
}
function validStudent(body) {
  const student = {
    roll_number: clean(body.roll_number, 40),
    student_name: clean(body.student_name, 120),
    father_name: clean(body.father_name, 120),
    mother_name: clean(body.mother_name, 120),
    mobile: clean(body.mobile, 25),
    course: clean(body.course, 160),
    session: clean(body.session, 40),
    percentage: Number(body.percentage),
    grade: clean(body.grade, 20),
    certificate_no: clean(body.certificate_no, 60)
  };
  if (!student.roll_number || !student.student_name || !student.course || !student.session) {
    throw new Error("Roll Number, Student Name, Course aur Academic Session zaroori hain.");
  }
  if (!Number.isFinite(student.percentage) || student.percentage < 0 || student.percentage > 100) {
    throw new Error("Percentage 0 se 100 ke beech hona chahiye.");
  }
  return student;
}
export default async function handler(req, res) {
  try {
    const sql = db();
    if (req.method === "GET") {
      const roll = clean(req.query?.roll, 40);
      if (roll) {
        const rows = await sql`
          SELECT roll_number, student_name, father_name, mother_name, mobile,
                 course, session, percentage, grade, certificate_no
          FROM students WHERE lower(roll_number) = lower(${roll}) LIMIT 1`;
        return res.status(200).json({ student: rows[0] || null });
      }
      if (!isAdmin(req)) return res.status(401).json({ error: "Admin login required." });
      const rows = await sql`
        SELECT roll_number, student_name, father_name, mother_name, mobile,
               course, session, percentage, grade, certificate_no, created_at
        FROM students ORDER BY created_at DESC`;
      return res.status(200).json({ students: rows });
    }
    if (!isAdmin(req)) return res.status(401).json({ error: "Admin login required." });

    if (req.method === "POST") {
      const s = validStudent(req.body || {});
      const rows = await sql`
        INSERT INTO students
          (roll_number, student_name, father_name, mother_name, mobile, course, session, percentage, grade, certificate_no)
        VALUES
          (${s.roll_number}, ${s.student_name}, ${s.father_name}, ${s.mother_name}, ${s.mobile},
           ${s.course}, ${s.session}, ${s.percentage}, ${s.grade}, ${s.certificate_no})
        RETURNING roll_number`;
      return res.status(201).json({ ok: true, roll_number: rows[0].roll_number });
    }
    if (req.method === "PUT") {
      const s = validStudent(req.body || {});
      const rows = await sql`
        UPDATE students SET student_name=${s.student_name}, father_name=${s.father_name},
          mother_name=${s.mother_name}, mobile=${s.mobile}, course=${s.course}, session=${s.session},
          percentage=${s.percentage}, grade=${s.grade}, certificate_no=${s.certificate_no}
        WHERE lower(roll_number)=lower(${s.roll_number}) RETURNING roll_number`;
      if (!rows.length) return res.status(404).json({ error: "Record not found." });
      return res.status(200).json({ ok: true });
    }
    if (req.method === "DELETE") {
      const roll = clean(req.query?.roll, 40);
      if (!roll) return res.status(400).json({ error: "Roll number required." });
      await sql`DELETE FROM students WHERE lower(roll_number)=lower(${roll})`;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    const msg = String(err?.message || "Server error");
    const status = msg.includes("duplicate key") ? 409 : 400;
    return res.status(status).json({ error: msg.includes("duplicate key") ? "Ye Roll Number pehle se maujood hai." : msg });
  }
}