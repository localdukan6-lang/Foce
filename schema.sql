CREATE TABLE IF NOT EXISTS students (
  id BIGSERIAL PRIMARY KEY,
  roll_number VARCHAR(40) UNIQUE NOT NULL,
  student_name VARCHAR(120) NOT NULL,
  father_name VARCHAR(120) DEFAULT '',
  mother_name VARCHAR(120) DEFAULT '',
  mobile VARCHAR(25) DEFAULT '',
  course VARCHAR(160) NOT NULL,
  session VARCHAR(40) NOT NULL,
  percentage NUMERIC(5,2) NOT NULL CHECK (percentage >= 0 AND percentage <= 100),
  grade VARCHAR(20) DEFAULT '',
  certificate_no VARCHAR(60) DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS students_roll_number_lower_idx ON students (LOWER(roll_number));