DROP DATABASE IF EXISTS gymdb;
CREATE DATABASE gymdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gymdb;

-- -------------------------------------------------------------
-- STEP 2: ROLE & LOGIN TABLES
-- -------------------------------------------------------------
CREATE TABLE role (
  role_id INT AUTO_INCREMENT PRIMARY KEY,
  role_name VARCHAR(20) NOT NULL UNIQUE
);

INSERT INTO role(role_name) VALUES ('admin'), ('trainer'), ('member');

CREATE TABLE login (
  login_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  last_login DATETIME NULL,
  FOREIGN KEY (role_id) REFERENCES role(role_id)
);

-- -------------------------------------------------------------
-- STEP 3: TRAINER & CUSTOMER TABLES
-- -------------------------------------------------------------
CREATE TABLE trainer (
  trainer_id INT AUTO_INCREMENT PRIMARY KEY,
  login_id INT UNIQUE,
  name VARCHAR(150) NOT NULL,
  age TINYINT,
  gender ENUM('M','F','O') DEFAULT 'O',
  specialization VARCHAR(100),
  experience_years TINYINT DEFAULT 0,
  phone VARCHAR(20),
  email VARCHAR(150),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (login_id) REFERENCES login(login_id)
);

CREATE TABLE customer (
  customer_id INT AUTO_INCREMENT PRIMARY KEY,
  login_id INT UNIQUE,
  name VARCHAR(150) NOT NULL,
  dob DATE,
  gender ENUM('M','F','O') DEFAULT 'O',
  phone VARCHAR(20),
  email VARCHAR(150) UNIQUE,
  height_cm DECIMAL(5,2),
  weight_kg DECIMAL(6,2),
  goal ENUM('weight_loss','weight_gain','muscle_build','fitness') DEFAULT 'fitness',
  join_date DATE DEFAULT (CURRENT_DATE),
  batch VARCHAR(50),
  active BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (login_id) REFERENCES login(login_id)
);

-- -------------------------------------------------------------
-- STEP 4: WORKOUT, DIET, ASSIGNMENT TABLES
-- -------------------------------------------------------------
CREATE TABLE workout_plan (
  workout_id INT AUTO_INCREMENT PRIMARY KEY,
  plan_name VARCHAR(150) NOT NULL UNIQUE,
  duration_weeks TINYINT NOT NULL DEFAULT 4,
  difficulty ENUM('beginner','intermediate','advanced') DEFAULT 'beginner',
  goal ENUM('weight_loss','weight_gain','muscle_build','fitness') DEFAULT 'fitness',
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE diet_plan (
  diet_id INT AUTO_INCREMENT PRIMARY KEY,
  plan_name VARCHAR(150) NOT NULL UNIQUE,
  calories INT NOT NULL,
  goal ENUM('weight_loss','weight_gain','muscle_build','fitness') DEFAULT 'fitness',
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE assignments (
  assign_id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  trainer_id INT NOT NULL,
  workout_id INT,
  diet_id INT,
  start_date DATE NOT NULL,
  end_date DATE,
  active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
  FOREIGN KEY (trainer_id) REFERENCES trainer(trainer_id) ON DELETE SET NULL,
  FOREIGN KEY (workout_id) REFERENCES workout_plan(workout_id),
  FOREIGN KEY (diet_id) REFERENCES diet_plan(diet_id),
  UNIQUE KEY uq_customer_active_assign (customer_id, workout_id, diet_id, start_date)
);

-- -------------------------------------------------------------
-- STEP 5: ATTENDANCE, PROGRESS, FEEDBACK TABLES
-- -------------------------------------------------------------
CREATE TABLE attendance (
  attendance_id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  trainer_id INT,
  attendance_date DATE NOT NULL,
  session ENUM('morning','afternoon','evening','night') DEFAULT 'morning',
  status ENUM('present','absent','late') DEFAULT 'present',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
  FOREIGN KEY (trainer_id) REFERENCES trainer(trainer_id) ON DELETE SET NULL,
  UNIQUE KEY uq_attendance_customer_date (customer_id, attendance_date, session)
);

CREATE TABLE progress (
  progress_id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  record_date DATE NOT NULL,
  week_no INT,
  weight_kg DECIMAL(6,2),
  bmi DECIMAL(5,2),
  chest_cm DECIMAL(6,2),
  waist_cm DECIMAL(6,2),
  hips_cm DECIMAL(6,2),
  remarks VARCHAR(255),
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
  UNIQUE KEY uq_progress_customer_date (customer_id, record_date)
);

CREATE TABLE feedback (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  trainer_id INT,
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comments TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
  FOREIGN KEY (trainer_id) REFERENCES trainer(trainer_id) ON DELETE SET NULL
);

-- -------------------------------------------------------------
-- STEP 6: SUPPORTING TABLES
-- -------------------------------------------------------------
CREATE TABLE reward_points (
  rp_id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL UNIQUE,
  points INT DEFAULT 0,
  last_updated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE
);

CREATE TABLE audit_log (
  audit_id INT AUTO_INCREMENT PRIMARY KEY,
  event_type VARCHAR(50),
  description TEXT,
  event_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  user_id INT NULL
);

CREATE TABLE notifications (
  notif_id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT,
  trainer_id INT,
  message VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------------
-- STEP 7: INDEXES
-- -------------------------------------------------------------
CREATE INDEX idx_customer_name ON customer(name);
CREATE INDEX idx_att_date ON attendance(attendance_date);
CREATE INDEX idx_progress_date ON progress(record_date);

-- -------------------------------------------------------------
-- STEP 8: SAMPLE DATA
-- -------------------------------------------------------------
INSERT INTO login(username, password, role_id) VALUES
('admin1', 'admin@123', 1),
('trainer_aj', 'trainer@123', 2),
('member_rahul', 'rahul@123', 3);

INSERT INTO trainer(login_id, name, age, gender, specialization, experience_years, phone, email)
VALUES ((SELECT login_id FROM login WHERE username='trainer_aj'), 'Ajeet Kumar', 30, 'M', 'Strength', 6, '+91-9876543210', 'ajeet@gym.com');

INSERT INTO customer(login_id, name, dob, gender, phone, email, height_cm, weight_kg, goal, batch)
VALUES ((SELECT login_id FROM login WHERE username='member_rahul'), 'Rahul Sharma', '1999-02-15', 'M', '+91-9123456780', 'rahul@mail.com', 175, 82.5, 'weight_loss', 'Batch-A');

INSERT INTO workout_plan(plan_name, duration_weeks, difficulty, goal, description)
VALUES ('Fat Blaster 8wk', 8, 'intermediate', 'weight_loss', 'Cardio + Strength mix');

INSERT INTO diet_plan(plan_name, calories, goal, description)
VALUES ('LowCal 1800', 1800, 'weight_loss', 'Protein rich, low carbs');

INSERT INTO assignments(customer_id, trainer_id, workout_id, diet_id, start_date, end_date, notes)
VALUES (
 (SELECT customer_id FROM customer WHERE name='Rahul Sharma'),
 (SELECT trainer_id FROM trainer WHERE name='Ajeet Kumar'),
 (SELECT workout_id FROM workout_plan WHERE plan_name='Fat Blaster 8wk'),
 (SELECT diet_id FROM diet_plan WHERE plan_name='LowCal 1800'),
 CURDATE(), DATE_ADD(CURDATE(), INTERVAL 8 WEEK), 'Initial assignment'
);

INSERT INTO attendance(customer_id, trainer_id, attendance_date, session, status)
VALUES ((SELECT customer_id FROM customer WHERE name='Rahul Sharma'),
 (SELECT trainer_id FROM trainer WHERE name='Ajeet Kumar'), CURDATE(), 'morning', 'present');

INSERT INTO progress(customer_id, record_date, week_no, weight_kg, bmi, chest_cm, waist_cm, hips_cm, remarks)
VALUES ((SELECT customer_id FROM customer WHERE name='Rahul Sharma'), CURDATE(), 1, 82.5, NULL, 98, 92, 100, 'Week 1 baseline');

-- -------------------------------------------------------------
-- STEP 9: VIEWS
-- -------------------------------------------------------------
CREATE OR REPLACE VIEW MemberInfo AS
SELECT c.customer_id, c.name AS member_name, c.email, c.phone, c.goal, c.join_date, t.name AS trainer_name
FROM customer c
LEFT JOIN assignments a ON c.customer_id = a.customer_id AND a.active = TRUE
LEFT JOIN trainer t ON a.trainer_id = t.trainer_id;

CREATE OR REPLACE VIEW TopPerformers AS
SELECT p.customer_id, c.name, MIN(p.weight_kg) AS min_weight, MAX(p.weight_kg) AS start_weight,
       (MAX(p.weight_kg) - MIN(p.weight_kg)) AS weight_loss
FROM progress p
JOIN customer c ON p.customer_id = c.customer_id
GROUP BY p.customer_id
HAVING weight_loss > 2;

-- -------------------------------------------------------------
-- STEP 10: STORED PROCEDURES
-- -------------------------------------------------------------
DELIMITER //
CREATE PROCEDURE AssignPlan(
  IN p_customer_id INT,
  IN p_trainer_id INT,
  IN p_workout_id INT,
  IN p_diet_id INT,
  IN p_start DATE,
  IN p_end DATE
)
BEGIN
  INSERT INTO assignments(customer_id, trainer_id, workout_id, diet_id, start_date, end_date, notes)
  VALUES (p_customer_id, p_trainer_id, p_workout_id, p_diet_id, p_start, p_end, CONCAT('Assigned via proc on ', CURDATE()));
END //
DELIMITER ;

DELIMITER //
CREATE PROCEDURE GetMemberSummary(IN p_customer_id INT)
BEGIN
  SELECT 
    c.name,
    COUNT(a.attendance_id) AS total_sessions,
    ROUND(AVG(p.bmi),2) AS avg_bmi,
    (SELECT points FROM reward_points WHERE customer_id=p_customer_id) AS reward_points,
    MAX(p.record_date) AS last_progress
  FROM customer c
  LEFT JOIN attendance a ON a.customer_id=c.customer_id
  LEFT JOIN progress p ON p.customer_id=c.customer_id
  WHERE c.customer_id=p_customer_id
  GROUP BY c.customer_id;
END //
DELIMITER ;

-- -------------------------------------------------------------
-- STEP 11: TRIGGERS
-- -------------------------------------------------------------
DELIMITER //
CREATE TRIGGER trg_progress_bmi_calc
BEFORE INSERT ON progress
FOR EACH ROW
BEGIN
  DECLARE h DECIMAL(5,2);
  SELECT height_cm INTO h FROM customer WHERE customer_id = NEW.customer_id;
  IF h IS NOT NULL AND NEW.weight_kg IS NOT NULL THEN
    SET NEW.bmi = ROUND(NEW.weight_kg / ((h/100)*(h/100)), 2);
  END IF;
END;
//
DELIMITER ;

DELIMITER //
CREATE TRIGGER trg_customer_weight_update
AFTER UPDATE ON customer
FOR EACH ROW
BEGIN
  IF OLD.weight_kg IS DISTINCT FROM NEW.weight_kg THEN
    INSERT INTO audit_log(event_type, description, user_id)
    VALUES ('weight_update', CONCAT('Customer ', NEW.customer_id, ' weight changed from ', IFNULL(OLD.weight_kg,'NULL'), ' to ', IFNULL(NEW.weight_kg,'NULL')), NEW.login_id);
  END IF;
END;
//
DELIMITER ;

DELIMITER //
CREATE TRIGGER trg_attendance_rewards
AFTER INSERT ON attendance
FOR EACH ROW
BEGIN
  IF NEW.status = 'present' THEN
    INSERT INTO reward_points (customer_id, points)
    VALUES (NEW.customer_id, 10)
    ON DUPLICATE KEY UPDATE points = points + 10;
    INSERT INTO audit_log(event_type, description, user_id) VALUES ('reward','+10 points for attendance', NEW.customer_id);
  END IF;
END;
//
DELIMITER ;

DELIMITER //
CREATE TRIGGER trg_bmi_improvement
AFTER INSERT ON progress
FOR EACH ROW
BEGIN
  DECLARE prev_bmi DECIMAL(5,2);
  SELECT bmi INTO prev_bmi FROM progress WHERE customer_id = NEW.customer_id AND record_date < NEW.record_date ORDER BY record_date DESC LIMIT 1;
  IF prev_bmi IS NOT NULL AND NEW.bmi < prev_bmi THEN
    INSERT INTO audit_log(event_type, description, user_id)
    VALUES ('bmi_improvement', CONCAT('Customer ', NEW.customer_id, ' BMI improved from ', prev_bmi, ' to ', NEW.bmi), NEW.customer_id);
  END IF;
END;
//
DELIMITER ;

DELIMITER //
CREATE TRIGGER trg_feedback_notify
AFTER INSERT ON feedback
FOR EACH ROW
BEGIN
  INSERT INTO notifications(customer_id, trainer_id, message)
  VALUES (NEW.customer_id, NEW.trainer_id, CONCAT('New feedback: Rating ', NEW.rating));
END;
//
DELIMITER ;

-- -------------------------------------------------------------
-- STEP 12: DCL - USERS AND PRIVILEGES
-- -------------------------------------------------------------
CREATE USER IF NOT EXISTS 'gym_admin'@'localhost' IDENTIFIED BY 'StrongAdminPw';
CREATE USER IF NOT EXISTS 'gym_trainer'@'localhost' IDENTIFIED BY 'TrainerPw';
CREATE USER IF NOT EXISTS 'gym_reporter'@'localhost' IDENTIFIED BY 'ReporterPw';

GRANT ALL PRIVILEGES ON gymdb.* TO 'gym_admin'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE ON gymdb.* TO 'gym_trainer'@'localhost';
GRANT SELECT ON gymdb.* TO 'gym_reporter'@'localhost';

FLUSH PRIVILEGES;
