// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const app = express();
const jwt = require('jsonwebtoken')
require('dotenv').config();
const bcrypt = require('bcryptjs')
const port = process.env.PORT || 5000

// Database setup
const pool = new Pool({
  user: 'postgres',      // Use your PostgreSQL username
  host: 'localhost',
  database: 'hostelmanagement',    // Use your PostgreSQL database name
  password: 'newpassword',
  port: 5432,
});
const users = []
const secretkey = process.env.JWT_SECRET||'default_secret';

const Uusers = []
//const secretkey = process.env.JWT_SECRET||'default_secret';
app.use(cors());
app.use(bodyParser.json());

// Routes

app.post('/api/rooms', async (req, res) => {
  const { room_number, room_type, available_beds, capacity } = req.body;
  try {
    await pool.query(
      'INSERT INTO rooms (room_number, room_type, available_beds, capacity) VALUES ($1, $2, $3, $4)',
      [room_number, room_type, available_beds, capacity]
    );
    res.status(200).json({ message: 'Room added successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add room' });
  }
});

app.post('/api/students', async (req, res) => {
  const { name, email, phone_number, room_id, checkin_date, checkout_date } = req.body;
  try {
    await pool.query(
      'INSERT INTO students (name, email, phonenumber, room_id, checkin_date, checkout_date) VALUES ($1, $2, $3, $4, $5, $6)',
      [name, email, phone_number, room_id, checkin_date, checkout_date]
    );
    res.status(200).json({ message: 'Student added successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add student' });
  }
});
app.post('/api/staff', async (req, res) => {
    const { name, email, phone_number, role, salary } = req.body;
    try {
      await pool.query(
        'INSERT INTO staff (name, email, phone_number, role, salary) VALUES ($1, $2, $3, $4, $5)',
        [name, email, phone_number, role, salary]
      );
      res.status(200).json({ message: 'Staff added successfully!' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to add staff' });
    }
  });


app.post('/api/room_allocation', async (req, res) => {
    const { student_id, room_id, allocation_date } = req.body;
    try {
      await pool.query(
        'INSERT INTO room_allocation (student_id, room_id, allocation_date) VALUES ($1, $2, $3)',
        [student_id, room_id, allocation_date]
      );
      res.status(200).json({ message: 'room allocated added successfully!' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to add student' });
    }
  });

  app.post('/api/payments', async (req, res) => {
    const { student_id, amount, payment_date, fine_amount, due_date, payment_status } = req.body;
    try {
      await pool.query(
        'INSERT INTO payments (student_id, amount, payment_date, fine_amount, due_date, payment_status) VALUES ($1, $2, $3, $4,$5,$6)',
        [student_id, amount, payment_date, fine_amount,due_date, payment_status]
      );
      res.status(200).json({ message: 'payment added successfully!' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to pay' });
    }
  });

  app.post('/api/leave_requests', async (req, res) => {
    const { student_id, leave_start, leave_end, reason, status } = req.body;
    try {
      await pool.query(
        'INSERT INTO leave_requests (student_id, leave_start, leave_end, reason, status) VALUES ($1, $2, $3, $4, $5)',
        [student_id, leave_start, leave_end, reason, status]
      );
      res.status(200).json({ message: 'leave added successfully!' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to leave' });
    }
  });

  app.post('/api/fines', async (req, res) => {
    const { student_id, payment_id, fine_amount, fine_reason} = req.body;
    try {
      await pool.query(
        'INSERT INTO fines (student_id, payment_id, fine_amount, fine_reason) VALUES ($1, $2, $3, $4)',
        [student_id, payment_id, fine_amount, fine_reason]
      );
      res.status(200).json({ message: 'fines added successfully!' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to fines' });
    }
  });

  app.post('/add/attendance2', async (req, res) => {
    const { student_id, attdate, status, leave_reason, leave_start, leave_end } = req.body;
  
    try {
      await pool.query(
        `
        INSERT INTO attendance (student_id, attdate, status, leave_reason, leave_start, leave_end) 
        VALUES ($1, $2, $3, $4, $5, $6)
        `,
        [
          student_id,
          attdate || null,          // Convert empty string to NULL
          status,
          leave_reason || null,     // Convert empty string to NULL
          leave_start || null,      // Convert empty string to NULL
          leave_end || null         // Convert empty string to NULL
        ]
      );
      res.status(200).json({ message: "Attendance added successfully!" });
    } catch (err) {
      console.error("Error adding attendance:", err.message);
      res.status(500).send("Failed to add attendance record.");
    }
  });
  
  app.post('/api/admin', async (req, res) => {
    const { username, password,email,role } = req.body;
    try {
      await pool.query(
        'INSERT INTO admin (username,password,email,role) VALUES ($1, $2,$3,$4)',
        [username, password,email,role]
      );
      res.status(200).json({ message: 'admin added successfully!' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to admin' });
    }
  });

  app.get('/api/students', async (req, res) => {
    try {
      const result = await pool.query('SELECT * FROM students');
      res.json(result.rows);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  });
  app.put('/api/students/:id', async (req, res) => {
    const { id } = req.params;
    const { name, email, phone_number, room_id, checkin_date, checkout_date } = req.body;
    try {
      const result = await pool.query(
        'UPDATE students SET name = $1, email = $2, phonenumber = $3, room_id = $4, checkin_date = $5, checkout_date = $6 WHERE student_id = $7',
        [name, email, phone_number, room_id, checkin_date, checkout_date, id]
      );
      if (result.rowCount === 0) {
        res.status(404).send('Student not found');
      } else {
        res.send('Student updated successfully');
      }
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  });
  
  // Delete a student
  app.delete('/api/students/:id', async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query('DELETE FROM students WHERE student_id = $1', [id]);
      if (result.rowCount === 0) {
        res.status(404).send('Student not found');
      } else {
        res.send('Student deleted successfully');
      }
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  });
  
  
    app.post('/admin-register', async (req, res) => {
      //console.log("Request Body:", req.body); // Log incoming body
      
      const { userName, passWord } = req.body;
    
      if (!userName || !passWord) {
        return res.status(400).json({ message: 'Username and password are required.' });
      }
    
      try {
        const existingUser = users.find((user) => user.userName === userName);
        if (existingUser) {
          return res.status(400).json({ message: 'User already exists' });
        }
    
        const hashedPassword = await bcrypt.hash(passWord, 10);
        users.push({ userName, passWord: hashedPassword });
        console.log(userName,hashedPassword);
    
        res.status(201).json({ message: 'User Registered Successfully' });
      } catch (err) {
        console.error("Error during admin registration:", err);
        res.status(500).send({ message: 'Internal Server Error', error: err.message });
      }
    });
    
    

  app.post('/admin-login', async (req, res) => {
    try {
      const { userName, passWord } = req.body;
  
      const user = users.find((user) => user.userName === userName);
      if (user) {
        const isPasswordValid = await bcrypt.compare(passWord, user.passWord);
        if (isPasswordValid) {
          const token = jwt.sign({ userName }, secretkey, { expiresIn: '1h' });
          // Send token in the response
          res.json({ token });
          console.log(token);
        } else {
          res.status(400).json({ message: 'Invalid Username or Password' });
        }
      } else {
        res.status(400).json({ message: 'Invalid Username or Password' });
      }
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  app.post('/user-login', async (req, res) => {
    try {
      const { userName, passWord } = req.body;
  
      const user = Uusers.find((user) => user.userName === userName);
      if (user) {
        const isPasswordValid = await bcrypt.compare(passWord, user.passWord);
        if (isPasswordValid) {
          const token = jwt.sign({ userName }, secretkey, { expiresIn: '1h' });
          // Send token in the response
          res.json({ token });
          console.log(token);
        } else {
          res.status(400).json({ message: 'Invalid Username or Password' });
        }
      } else {
        res.status(400).json({ message: 'Invalid Username or Password' });
      }
    } catch (err) {
      res.status(500).send(err.message);
    }
  });
  
  app.post('/user-register', async (req, res) => {
    //console.log("Request Body:", req.body); // Log incoming body
    
    const { userName, passWord } = req.body;
  
    if (!userName || !passWord) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }
  
    try {
      const existingUser = Uusers.find((user) => user.userName === userName);
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }
  
      const hashedPassword = await bcrypt.hash(passWord, 10);
      Uusers.push({ userName, passWord: hashedPassword });
      console.log(userName,hashedPassword);
  
      res.status(201).json({ message: 'User Registered Successfully' });
    } catch (err) {
      console.error("Error during admin registration:", err);
      res.status(500).send({ message: 'Internal Server Error', error: err.message });
    }
  });

  app.get('/api/query-students', async (req, res) => {
    const { roomNumber } = req.query;  // Get the room number from query parameter
  
    try {
      const result = await pool.query(
        `SELECT s.student_id, s.name, s.email 
         FROM students s
         JOIN rooms r ON s.room_id = r.room_id
         WHERE r.room_number = $1`,
        [roomNumber]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: "No students found in this room." });
      }
  
      res.json(result.rows);
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server error");
    }
  });
  
  app.get('/api/query-payments', async (req, res) => {
    const { studentId } = req.query;  // Get the student ID from query parameter
  
    try {
      const result = await pool.query(
        `SELECT * FROM payments WHERE student_id = $1`,
        [studentId]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: "No payments found for this student." });
      }
  
      res.json(result.rows);
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server error");
    }
  });
  
  app.get('/api/query-attendance', async (req, res) => {
    const { studentId } = req.query;  // Get the student ID from query parameter
  
    try {
      const result = await pool.query(
        `SELECT * FROM attendance WHERE student_id = $1`,
        [studentId]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: "No attendance records found for this student." });
      }
  
      res.json(result.rows);
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server error");
    }
  });

  app.get('/api/query-rooms-above-capacity', async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT r.room_number, r.room_type, COUNT(a.student_id) AS current_occupants, r.capacity
         FROM rooms r
         JOIN room_allocations a ON r.room_id = a.room_id
         GROUP BY r.room_number, r.room_type, r.capacity
         HAVING COUNT(a.student_id) > r.capacity`
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching rooms exceeding capacity.');
    }
  });

  app.get('/api/query-leave-requests', async (req, res) => {
    const { status } = req.query;
    try {
      const result = await pool.query(
        `SELECT l.leave_id, s.name AS student_name, l.leave_start, l.leave_end, l.reason, l.status
         FROM leave_requests l
         JOIN students s ON l.student_id = s.student_id
         WHERE l.status = $1`,
        [status]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching leave requests by status.');
    }
  });

  app.get('/api/query-fines', async (req, res) => {
    const { studentId } = req.query;
    try {
      const result = await pool.query(
        `SELECT f.fine_id, f.fine_amount, f.fine_reason, s.name AS student_name
         FROM fines f
         JOIN students s ON f.student_id = s.student_id
         WHERE f.student_id = $1`,
        [studentId]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching fines for student.');
    }
  });

  app.get('/api/query-high-salary', async (req, res) => {
    const { minSalary } = req.query;
    try {
      const result = await pool.query(
        `SELECT staff_id, name, email, role, salary
         FROM staff
         WHERE salary >= $1`,
        [minSalary]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching staff with high salary.');
    }
  });

  app.get('/api/query-pending-payments', async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT p.payment_id, s.name AS student_name, p.amount, p.payment_status
         FROM payments p
         JOIN students s ON p.student_id = s.student_id
         WHERE p.payment_status = 'Pending'`
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching students with pending payments.');
    }
  });

  app.get('/api/query-students-by-room-type', async (req, res) => {
    const { roomType } = req.query;
    try {
      const result = await pool.query(
        `SELECT s.student_id, s.name, s.email, r.room_number, r.room_type
         FROM students s
         JOIN rooms r ON s.room_id = r.room_id
         WHERE r.room_type = $1`,
        [roomType]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching students by room type.');
    }
  });
  
  app.get('/api/query-student-leave-requests', async (req, res) => {
    const { studentId } = req.query;
    try {
      const result = await pool.query(
        `SELECT l.leave_id, l.leave_start, l.leave_end, l.reason, l.status
         FROM leave_requests l
         WHERE l.student_id = $1`,
        [studentId]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching leave requests for the student.');
    }
  });

  app.get('/api/query-total-fines', async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT s.student_id, s.name, SUM(f.fine_amount) AS total_fines
         FROM fines f
         JOIN students s ON f.student_id = s.student_id
         GROUP BY s.student_id, s.name`
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching total fines for students.');
    }
  });

  app.get('/api/query-checkin-date-range', async (req, res) => {
    const { startDate, endDate } = req.query;
    try {
      const result = await pool.query(
        `SELECT student_id, name, check_in_date, check_out_date
         FROM students
         WHERE check_in_date BETWEEN $1 AND $2`,
        [startDate, endDate]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching students checked in by date range.');
    }
  });

  app.get('/api/query-payments-after-due', async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT p.payment_id, p.student_id, p.amount, p.payment_date, p.due_date, p.fine_amount
         FROM payments p
         WHERE p.payment_date > p.due_date`
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching payments made after due date.');
    }
  });

  app.get('/api/query-room-allocation', async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT r.room_type, COUNT(a.student_id) AS allocated_students
         FROM rooms r
         JOIN room_allocation a ON r.room_id = a.room_id
         GROUP BY r.room_type`
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching room allocation by room type.');
    }
  });

  app.get('/api/query-staff-by-role', async (req, res) => {
    const { role } = req.query;
    try {
      const result = await pool.query(
        `SELECT staff_id, name, email, phone_number, role, salary
         FROM staff
         WHERE role = $1`,
        [role]
      );
      res.json(result.rows);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching staff by role.');
    }
  });
  
  
  app.get('/api/views/student-room', async (req, res) => {
    try {
      const result = await pool.query(`SELECT * FROM student_room_view`);
      res.json(result.rows);
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server error");
    }
  });

 // Attendance-related endpoints

// GET: Fetch all attendance records
app.get('/api/attendance', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * 
      FROM attendance
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching attendance records:", err.message);
    res.status(500).send("Server error while fetching attendance records.");
  }
});


// DELETE: Delete an attendance record by ID
app.delete('/api/attendance/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`DELETE FROM attendance WHERE attendance_id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Attendance record not found." });
    }
    res.status(200).json({ message: "Attendance record deleted successfully!" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error while deleting attendance record.");
  }
});

// PUT: Update an attendance record by ID
app.put('/api/attendance/:id', async (req, res) => {
  const { id } = req.params;
  const { student_id, attdate, status, leave_reason, leave_start, leave_end } = req.body;

  try {
    const result = await pool.query(
      `UPDATE attendance 
       SET student_id = $1, attdate = $2, status = $3, 
           leave_reason = $4, leave_start = $5, leave_end = $6 
       WHERE attendance_id = $7`,
      [student_id, attdate, status, leave_reason, leave_start, leave_end, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Attendance record not found." });
    }
    res.status(200).json({ message: "Attendance record updated successfully!" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error while updating attendance record.");
  }
});

//rooms
// GET: Fetch all rooms
app.get('/api/rooms', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM rooms');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error while fetching room records.');
  }
});

// PUT: Update a room by ID
app.put('/api/rooms/:id', async (req, res) => {
  const { id } = req.params;
  const { room_number, room_type, capacity, available_beds } = req.body;

  try {
    const result = await pool.query(
      `UPDATE rooms 
       SET room_number = $1, room_type = $2, capacity = $3, available_beds = $4
       WHERE room_id = $5`,
      [room_number, room_type, capacity, available_beds, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Room not found.' });
    }

    res.status(200).json({ message: 'Room updated successfully!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error while updating room.');
  }
});

// DELETE: Delete a room by ID
app.delete('/api/rooms/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(`DELETE FROM rooms WHERE room_id = $1`, [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Room not found.' });
    }

    res.status(200).json({ message: 'Room deleted successfully!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error while deleting room.');
  }
});

// GET: Fetch all rooms
app.get('/api/rooms', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM rooms');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error while fetching room records.');
  }
});

// PUT: Update a room by ID
app.put('/api/rooms/:id', async (req, res) => {
  const { id } = req.params;
  const { room_number, room_type, capacity, available_beds } = req.body;

  try {
    const result = await pool.query(
      `UPDATE rooms 
       SET room_number = $1, room_type = $2, capacity = $3, available_beds = $4
       WHERE room_id = $5`,
      [room_number, room_type, capacity, available_beds, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Room not found.' });
    }

    res.status(200).json({ message: 'Room updated successfully!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error while updating room.');
  }
});

// DELETE: Delete a room by ID
app.delete('/api/rooms/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(`DELETE FROM rooms WHERE room_id = $1`, [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Room not found.' });
    }

    res.status(200).json({ message: 'Room deleted successfully!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error while deleting room.');
  }
});

// POST: Add a payment


// GET: Fetch all payments
app.get('/api/payments', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM payments`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching payments:', error.message);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
});

// DELETE: Delete a payment by ID
app.delete('/api/payments/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`DELETE FROM payments WHERE payment_id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    res.json({ message: 'Payment deleted successfully!' });
  } catch (error) {
    console.error('Error deleting payment:', error.message);
    res.status(500).json({ error: 'Failed to delete payment' });
  }
});

// PUT: Update a payment by ID
app.put('/api/payments/:id', async (req, res) => {
  const { id } = req.params;
  const { student_id, amount, payment_date, due_date, fine_amount, payment_status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE payments
       SET student_id = $1, amount = $2, payment_date = $3, due_date = $4, fine_amount = $5, payment_status = $6
       WHERE payment_id = $7`,
      [student_id, amount, payment_date, due_date, fine_amount, payment_status, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    res.json({ message: 'Payment updated successfully!' });
  } catch (error) {
    console.error('Error updating payment:', error.message);
    res.status(500).json({ error: 'Failed to update payment' });
  }
});

// GET: Fetch all room allocations
app.get('/api/room_allocation', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM room_allocation`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching room allocations:', error.message);
    res.status(500).json({ error: 'Failed to fetch room allocations' });
  }
});

// DELETE: Delete a room allocation by ID
app.delete('/api/room_allocation/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`DELETE FROM room_allocation WHERE allocation_id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Room allocation not found' });
    }
    res.json({ message: 'Room allocation deleted successfully!' });
  } catch (error) {
    console.error('Error deleting room allocation:', error.message);
    res.status(500).json({ error: 'Failed to delete room allocation' });
  }
});

// PUT: Update a room allocation by ID
app.put('/api/room_allocation/:id', async (req, res) => {
  const { id } = req.params;
  const { student_id, room_id, allocation_date } = req.body;
  try {
    const result = await pool.query(
      `UPDATE room_allocation SET student_id = $1, room_id = $2, allocation_date = $3 WHERE allocation_id = $4`,
      [student_id, room_id, allocation_date, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Room allocation not found' });
    }
    res.json({ message: 'Room allocation updated successfully!' });
  } catch (error) {
    console.error('Error updating room allocation:', error.message);
    res.status(500).json({ error: 'Failed to update room allocation' });
  }
});

// GET: Fetch all leave requests
app.get('/api/leave_requests', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT leave_id, student_id, leave_start, leave_end, reason, status FROM leave_requests`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching leave requests:', error.message);
    res.status(500).json({ error: 'Failed to fetch leave requests' });
  }
});

// DELETE: Delete a leave request by ID
app.delete('/api/leave_requests/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`DELETE FROM leave_requests WHERE leave_id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Leave request not found' });
    }
    res.json({ message: 'Leave request deleted successfully!' });
  } catch (error) {
    console.error('Error deleting leave request:', error.message);
    res.status(500).json({ error: 'Failed to delete leave request' });
  }
});

// PUT: Update a leave request by ID
app.put('/api/leave_requests/:id', async (req, res) => {
  const { id } = req.params;
  const { student_id, leave_start, leave_end, reason, status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE leave_requests SET student_id = $1, leave_start = $2, leave_end = $3, reason = $4, status = $5 WHERE leave_id = $6`,
      [student_id, leave_start, leave_end, reason, status, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Leave request not found' });
    }
    res.json({ message: 'Leave request updated successfully!' });
  } catch (error) {
    console.error('Error updating leave request:', error.message);
    res.status(500).json({ error: 'Failed to update leave request' });
  }
});

// GET: Fetch all fines
app.get('/api/fines', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM fines`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching fines:', error.message);
    res.status(500).json({ error: 'Failed to fetch fines' });
  }
});

// DELETE: Delete a fine by ID
app.delete('/api/fines/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`DELETE FROM fine WHERE fine_id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Fine not found' });
    }
    res.json({ message: 'Fine deleted successfully!' });
  } catch (error) {
    console.error('Error deleting fine:', error.message);
    res.status(500).json({ error: 'Failed to delete fine' });
  }
});

// PUT: Update a fine by ID
app.put('/api/fines/:id', async (req, res) => {
  const { id } = req.params;
  const { student_id, fine_amount, payment_id, fine_date, status, reason } = req.body;
  try {
    const result = await pool.query(
      `UPDATE fine SET student_id = $1, fine_amount = $2, payment_id = $3, fine_date = $4, status = $5, fine_reason = $6 WHERE fine_id = $7`,
      [student_id, fine_amount, payment_id, fine_date, status, reason, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Fine not found' });
    }
    res.json({ message: 'Fine updated successfully!' });
  } catch (error) {
    console.error('Error updating fine:', error.message);
    res.status(500).json({ error: 'Failed to update fine' });
  }
});

  app.get('/api/views/attendance-summary', async (req, res) => {
    try {
      const result = await pool.query(`SELECT * FROM attendance_summary_view`);
      res.json(result.rows); // Send rows to the frontend
    } catch (err) {
      console.error("Error fetching attendance summary:", err.message);
      res.status(500).send("Server error while fetching attendance summary.");
    }
  });
  
  // GET: Fetch all admins
app.get('/api/admin', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT admin_id, username,password,email,role FROM admin`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching admins:', error.message);
    res.status(500).json({ error: 'Failed to fetch admins' });
  }
});


// DELETE: Delete an admin by ID
app.delete('/api/admin/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`DELETE FROM admin WHERE admin_id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Admin not found' });
    }
    res.json({ message: 'Admin deleted successfully!' });
  } catch (error) {
    console.error('Error deleting admin:', error.message);
    res.status(500).json({ error: 'Failed to delete admin' });
  }
});

// PUT: Update an admin by ID
app.put('/api/admin/:id', async (req, res) => {
  const { id } = req.params;
  const { username, password, email, role } = req.body;
  try {
    const query =
      password && password.trim()
        ? `UPDATE admin SET username = $1, password = $2, email = $3, role = $4 WHERE admin_id = $5`
        : `UPDATE admin SET username = $1, email = $2, role = $3 WHERE admin_id = $4`;

    const values = password && password.trim()
      ? [username, password, email, role, id]
      : [username, email, role, id];

    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Admin not found' });
    }
    res.json({ message: 'Admin updated successfully!' });
  } catch (error) {
    console.error('Error updating admin:', error.message);
    res.status(500).json({ error: 'Failed to update admin' });
  }
});

  // routes/indexes.js

// API to fetch indexes in the database

app.get('/api/staff', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM staff');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

app.put('/api/staff/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone_number, role, salary } = req.body;
  try {
    const result = await pool.query(
      'UPDATE staff SET name = $1, email = $2, phone_number = $3, role = $4, salary = $5 WHERE staff_id = $6',
      [name, email, phone_number, role, salary, id]
    );
    if (result.rowCount === 0) {
      res.status(404).send('Staff not found');
    } else {
      res.send('Staff updated successfully');
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Delete a staff member
app.delete('/api/staff/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM staff WHERE staff_id = $1', [id]);
    if (result.rowCount === 0) {
      res.status(404).send('Staff not found');
    } else {
      res.send('Staff deleted successfully');
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

//indexig
app.get('/api/studentsbyroom', async (req, res) => { 
  const { roomId } = req.query;
  try {
    const result = await pool.query(
      'SELECT * FROM students WHERE room_id = $1',
      [roomId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error fetching students by room');
  }
});

app.get('/api/payments-by-date-range', async (req, res) => {
  const { studentId, startDate, endDate } = req.query;
  try {
    const result = await pool.query(
      'SELECT * FROM payments WHERE student_id = $1 AND payment_date BETWEEN $2 AND $3',
      [studentId, startDate, endDate]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error fetching payments');
  }
});


app.get('/api/attendance-by-student', async (req, res) => {
  const { studentId } = req.query;
  try {
    const result = await pool.query(
      'SELECT * FROM attendance WHERE student_id = $1',
      [studentId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error fetching attendance');
  }
});

app.get('/api/room-details', async (req, res) => {
  const { roomNumber } = req.query;
  try {
    const result = await pool.query(
      'SELECT * FROM rooms WHERE room_number = $1',
      [roomNumber]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error fetching room details');
  }
});



  app.get('/api/views/leave-requests', async (req, res) => {
    try {
      const result = await pool.query(`SELECT * FROM leave_requests_view`);
      res.json(result.rows); // Send the retrieved rows to the frontend
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server error while fetching leave requests.");
    }
  });

  // Example: Subquery to get students with their payment info and fine amount
app.get('/api/query-student-payment-fines', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.student_id, s.name, p.amount AS payment_amount, 
             (SELECT SUM(f.fine_amount) FROM fines f WHERE f.student_id = s.student_id) AS total_fine
      FROM students s
      LEFT JOIN payments p ON s.student_id = p.student_id
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});


// Example: Outer join to get students and their room allocation details
app.get('/api/query-students-room-allocations', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.student_id, s.name, r.room_number, r.room_type, ra.allocation_date
      FROM students s
      LEFT JOIN room_allocation ra ON s.student_id = ra.student_id
      LEFT JOIN rooms r ON ra.room_id = r.room_id
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});


// Example: Inner join to get students' attendance records and payment status
app.get('/api/query-attendance-payment-status', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.student_id, s.name, a.status AS attendance_status, p.payment_status
      FROM students s
      INNER JOIN attendance a ON s.student_id = a.student_id
      INNER JOIN payments p ON s.student_id = p.student_id
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});


app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
