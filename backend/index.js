require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const twilio = require('twilio');

const app = express();
app.use(bodyParser.json());
    const accountSid = 'AC8e60151a55d9f6a00b052300755b966e';
const authToken = '13f0cd5daf17fe16e64c9213cb81dd9a';
const twilioClient = twilio(accountSid, authToken);
const twilioPhoneNumber = '+12029026527';

const authenticateToken = require("./middleware/auth.js");


const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());

app.use(bodyParser.json());

// MySQL connection using environment variables
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sona#1000",
  database: "taxitop8",
});

const db1 = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "sona#1000",
  database: "taxitop8",
  waitForConnections: true,
  connectionLimit: 10, // Maximum number of connections in pool
  queueLimit: 0,
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed: " + err.stack);
    return;
  }
  console.log("Connected to database..");
});

// OTP storage
const otpStore = {};

// Create a transport for sending emails
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "khushisingh0598@gmail.com",
    pass: "feyx zrve ewvb gcap",
  },
});

// Endpoint to send OTP
app.post("/api/send-otp", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: " Your OTP code",
    text: `Your OTP code is: ${otp}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    otpStore[email] = otp;
    console.log(`OTP sent to ${email}: ${otp}`);
    res.status(200).json({ message: "OTP sent successfully!" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ message: "Failed to send OTP. Please try again." });
  }
});

// Endpoint to verify OTP
app.post("/api/verify-otp", (req, res) => {
  const { email, otp } = req.body;

  if (!otpStore[email]) {
    console.log("No OTP found for this email.");
    return res.status(400).json({ message: "Invalid OTP" });
  }

  if (String(otpStore[email]) !== String(otp)) {
    console.log("OTP does not match.");
    return res.status(400).json({ message: "Invalid OTP" });
  }

  delete otpStore[email];
  console.log("OTP verified successfully for email:", email);
  res.status(200).json({ message: "OTP verified successfully!" });
});

// Advertiser registration endpoint
app.post("/api/advertiser", (req, res) => {
  const {
    email,
    advertiser_name,
    advertiser_contact_info,
    advertiser_company,
    advertiser_password,
  } = req.body;

  if (
    !email ||
    !advertiser_name ||
    !advertiser_contact_info ||
    !advertiser_company ||
    !advertiser_password
  ) {
    return res.status(400).json({ error: "All fields are required" });
  }

  bcrypt.hash(advertiser_password, 10, (err, hash) => {
    if (err) {
      console.error("Error hashing password:", err);
      return res.status(500).json({ error: "Internal server error" });
    }

    const query =
      "INSERT INTO Advertiser (email, advertiser_name, advertiser_contact_info, advertiser_company, password) VALUES (?, ?, ?, ?, ?)";

    db.query(
      query,
      [
        email,
        advertiser_name,
        advertiser_contact_info,
        advertiser_company,
        hash,
      ],
      (err, result) => {
        if (err) {
          console.error("Error inserting advertiser:", err);
          return res.status(500).json({ error: err.message });
        }
        console.log(`Advertiser created with ID: ${result.insertId}`);
        res
          .status(201)
          .json({
            message: "Advertiser created successfully",
            advertiserId: result.insertId,
          });
      }
    );
  });
});

// Advertiser Login
app.post("/api/login", (req, res) => {
  const { email, advertiser_password } = req.body;
  if (!email || !advertiser_password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query = "SELECT * FROM Advertiser WHERE email = ?";

  db.query(query, [email], (err, results) => {
    if (err) {
      console.error("Error fetching advertiser:", err);
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const advertiser = results[0];

    bcrypt.compare(advertiser_password, advertiser.password, (err, isMatch) => {
      if (err) {
        console.error("Error comparing passwords:", err);
        return res.status(500).json({ error: "Internal server error" });
      }
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      res.status(200).json({ message: "Login successful", advertiser });
    });
  });
});




app.post("/api/advertisement", async (req, res) => {
  const {
    advertiser_id,
    No_of_car,
    advertisement_text,
    advertisement_start_date,
    advertisement_end_date,
    selected_slots,
  } = req.body;

  
  if (!Array.isArray(selected_slots) || selected_slots.length === 0) {
    return res
      .status(400)
      .json({ error: "selected_slots must be a non-empty array" });
  }

  // Using the pool to get a connection
  const connection = await db1.promise().getConnection();

  try {
    await connection.beginTransaction();

    //  Insert the advertisement into the Advertisement table
    const [result] = await connection.query(
      `INSERT INTO Advertisement (No_of_car, advertiser_id, advertisement_text, advertisement_start_date, advertisement_end_date) 
             VALUES (?, ?, ?, ?, ?)`,
      [
        No_of_car,
        advertiser_id,
        advertisement_text,
        advertisement_start_date,
        advertisement_end_date,
      ]
    );

    const advertisement_id = result.insertId;

    //  Allocate taxis and slots based on the number of cars and selected slots
    const [availableTaxis] = await connection.query(
      `
    SELECT t.taxi_no, COUNT(ts.slot_no) AS open_slots
    FROM Taxi t
    LEFT JOIN Taxi_Slot ts ON t.taxi_no = ts.taxi_no AND ts.slot_status = FALSE
    WHERE t.taxi_status = 'active'
    GROUP BY t.taxi_no
    HAVING open_slots >= ?
    LIMIT ?`,
      [selected_slots.length, No_of_car]
    );

    if (availableTaxis.length < No_of_car) {
      throw new Error(
        "Not enough available taxis to fulfill this advertisement"
      );
    }

    // Update `ad_taxi` and `Taxi_Slot` tables for each selected taxi
    for (const taxi of availableTaxis) {
      await connection.query(
        `INSERT INTO Ad_taxi (taxi_no, advertisement_id) VALUES (?, ?)`,
        [taxi.taxi_no, advertisement_id]
      );

      for (const slot_no of selected_slots) {
        await connection.query(
          `UPDATE Taxi_Slot 
                     SET slot_status = TRUE, advertiser_id = ? 
                     WHERE taxi_no = ? AND slot_no = ?`,
          [advertiser_id, taxi.taxi_no, slot_no]
        );
      }
    }

    await connection.commit();
    res
      .status(200)
      .json({
        message: "Advertisement created and taxis allocated successfully",
      });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    connection.release(); // Release the connection back to the pool
  }
});


app.post("/api/login1", (req, res) => {
  const { email, password, role } = req.body;

  // Determine table based on role
  let table;
  switch (role) {
    case "advertiser":
      table = "Advertiser";
      break;
    case "driver":
      table = "TaxiDrivers";
      break;
    case "admin":
      table = "Admin";
      break;
    default:
      return res.status(400).json({ message: "Invalid role specified" });
  }

  // Query to fetch user by email from the respective table
  const query = `SELECT * FROM ${table} WHERE email = ?`;

  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = results[0];
    console.log(user);

    // Check  password is valid
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.status(401).json({ message: "Incorrect password" });

    // Generate JWT token with role
    const token = jwt.sign(
      { email: user.email, role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({ token, role });
  });
});
app.post("/register-driver", (req, res) => {
  let {
    driver_emailid,
    driver_name,
    driver_contact_info,
    driver_license_number,
    taxi_no='0',
    driver_password,
    
    driver_status = "active",
  } = req.body;
  console.log("h1");
  console.log(driver_emailid);
  // First, hash the password before saving
  bcrypt.hash(driver_password, 10, (err, hash) => {
    if (err)
      return res.status(500).json({ message: "Error processing password." });
     
    
    db.beginTransaction((err) => {
      if (err) {
        return res.status(500).json({ message: "Error starting transaction." });
      }

      // Query to insert driver into TaxiDrivers table
      const driverSql =
  "INSERT INTO TaxiDrivers (driver_emailid, driver_name, driver_contact_info, driver_license_number, taxi_number, driver_password, driver_status)VALUES (?, ?, ?, ?, ?, ?, ?);";

      let driverValues = [
        driver_emailid,
        driver_name,
        driver_contact_info,
        driver_license_number,
        taxi_no='0',
        hash,
        driver_status,
      ];
      console.log(driverValues);
      db.query(driverSql, driverValues, (error, results) => {
        if (error) {
          return db.rollback(() => {
            res.status(500).json({ message: "Error registering driver." });
            console.log(error);
          });
        }

        const taxiSql =
          "SELECT taxi_no FROM Taxi WHERE taxi_status = 'inactive' LIMIT 1";

        db.query(taxiSql, (err, taxiResults) => {
          if (err) {
            return db.rollback(() => {
              res
                .status(500)
                .json({ message: "Error fetching inactive taxi." });
            });
          }

          if (taxiResults.length === 0) {
            return db.rollback(() => {
              res.status(400).json({ message: "No inactive taxis available." });
            });
          }

          // Assign the taxi to the driver
          const taxiNo = taxiResults[0].taxi_no;

          // Update the taxi's status to 'active' and assign the driver's license number
          const updateTaxiSql =
            "UPDATE Taxi SET taxi_status = 'active', driver_license_number = ? WHERE taxi_no = ?";

          db.query(
            updateTaxiSql,
            [driver_license_number, taxiNo],
            (updateErr, updateResults) => {
              if (updateErr) {
                return db.rollback(() => {
                  res
                    .status(500)
                    .json({ message: "Error updating taxi status." });
                });
              }

              // Commit transaction if everything is successful
              db.commit((commitErr) => {
                if (commitErr) {
                  return db.rollback(() => {
                    res
                      .status(500)
                      .json({ message: "Error committing transaction." });
                  });
                }

                // Respond with success message
                twilioClient.messages.create({
                  body: `Hello ${driver_name}, your registration was successful! Welcome to our service.`,
                  from: twilioPhoneNumber,
                  to: '+91' + driver_contact_info
              })
                  .then(message => {
                      console.log('SMS sent:', message.sid);
              
                      res.status(200).json({ message: 'Driver registered successfully!', driverId: results.insertId });
                  })
                  .catch(smsError => {
                      console.error('Error sending SMS:', smsError);
                      return res.status(500).json({ message: 'Driver registered, but SMS sending failed.' });
                  });
                res
                  .status(201)
                  .json({
                    message:
                      "Driver registered and taxi assigned successfully!",
                  });
              });
            }
          );
          console.log("shanu");
          const query =' UPDATE TaxiDrivers SET taxi_number = ? WHERE driver_license_number = ?';
          db.query(query, [taxiNo, driver_license_number], (err, result) => {
            if (err) {
              console.error("Error updating taxi for driver:", err);
              return;
            }
            console.log(
              `Driver with ID ${driverId} has been assigned to Taxi ${taxiNumber}` );
          });
        });
      });
    });
  });
});

app.get("/api/advertisers/profile", authenticateToken, (req, res) => {
  console.log("hello");
  const email = req.user.email;
  console.log(req.user);
  console.log(email);
  console.log(authenticateToken);
  const query = `
    SELECT 
        a.advertiser_id, 
        a.advertiser_name, 
        a.email, 
        a.advertiser_contact_info, 
        a.advertiser_company, 
        ad.advertisement_id, 
        ad.no_of_car, 
        ad.advertisement_text, 
        ad.advertisement_start_date, 
        ad.advertisement_end_date
    FROM 
        Advertiser AS a
    INNER JOIN 
        Advertisement AS ad ON a.advertiser_id = ad.advertiser_id
    WHERE 
        a.email = ?
`;
  db.query(query, [email], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0)
      return res.status(404).json({ message: "Advertiser not found" });

    const profileData = results[0];
    res.status(200).json({ profileData });
  });
});

//shanu ka code
app.post("/register-driver", (req, res) => {
  let {
    driver_emailid,
    driver_name,
    driver_contact_info,
    driver_license_number,
    driver_password,
    driver_status = "active",
  } = req.body;

  // First, hash the password before saving
  bcrypt.hash(driver_password, 10, (err, hash) => {
    if (err) return res.status(500).json({ message: "Error processing password." });

    // Start a MySQL transaction to ensure atomicity of operations
    db.beginTransaction((err) => {
      if (err) {
        return res.status(500).json({ message: "Error starting transaction." });
      }

      // Insert driver into TaxiDrivers table
      const driverSql =
        "INSERT INTO TaxiDrivers (driver_emailid, driver_name, driver_contact_info, driver_license_number, taxi_number, driver_password, driver_status) VALUES (?, ?, ?, ?, ?, ?, ?);";
      let driverValues = [
        driver_emailid,
        driver_name,
        driver_contact_info,
        driver_license_number,
        null, 
        hash,
        driver_status,
      ];

      db.query(driverSql, driverValues, (error, results) => {
        if (error) {
          return db.rollback(() => {
            res.status(500).json({ message: "Error registering driver." });
            console.log(error);
          });
        }

        
        const taxiSql = "SELECT taxi_no FROM Taxi WHERE taxi_status = 'inactive' LIMIT 1";

        db.query(taxiSql, (err, taxiResults) => {
          if (err) {
            return db.rollback(() => {
              res.status(500).json({ message: "Error fetching inactive taxi." });
            });
          }

          if (taxiResults.length === 0) {
            return db.rollback(() => {
              res.status(400).json({ message: "No inactive taxis available." });
            });
          }

          
          const taxiNo = taxiResults[0].taxi_no;

          
          const updateTaxiSql =
            "UPDATE Taxi SET taxi_status = 'active', driver_license_number = ? WHERE taxi_no = ?";

          db.query(updateTaxiSql, [driver_license_number, taxiNo], (updateErr, updateResults) => {
            if (updateErr) {
              return db.rollback(() => {
                res.status(500).json({ message: "Error updating taxi status." });
              });
            }
 
            db.query(updateDriverTaxiSql, [taxiNo, driver_license_number], (err) => {
              if (err) {
                return db.rollback(() => {
                  res.status(500).json({ message: "Error updating taxi number in driver record." });
                });
              }

              db.commit((commitErr) => {
                if (commitErr) {
                  return db.rollback(() => {
                    res.status(500).json({ message: "Error committing transaction." });
                  });
                }

                
                twilioClient.messages
                  .create({
                    body: `Hello ${driver_name}, your registration was successful! Welcome to our service.`,
                    from: twilioPhoneNumber,
                    to: "+91" + driver_contact_info, 
                  })
                  .then((message) => {
                    console.log("SMS sent:", message.sid);
                    res.status(200).json({
                      message: "Driver registered and taxi assigned successfully!",
                      driverId: results.insertId,
                    });
                  })
                  .catch((smsError) => {
                    console.error("Error sending SMS:", smsError);
                    res.status(500).json({
                      message: "Driver registered, but SMS sending failed.",
                    });
                  });
              });
            });
          });
        });
      });
    });
  });
});



// Driver login endpoint with hashed password verification
app.post("/driver-login", (req, res) => {
  const { driver_license_number, driver_password } = req.body;

  const sql = "SELECT * FROM TaxiDrivers WHERE driver_license_number = ?";
  db.query(sql, [driver_license_number], (err, results) => {
    if (err) return res.status(500).json({ message: "Error logging in." });

    if (results.length === 0)
      return res.status(400).json({ message: "Driver not found." });

    const driver = results[0];

    bcrypt.compare(driver_password, driver.driver_password, (error, match) => {
      if (error)
        return res.status(500).json({ message: "Error comparing passwords." });

      if (!match) return res.status(400).json({ message: "Invalid password." });
      
        

      res.status(200).json({ message: "Login successful!" });
    });
  });
});
app.get("/driver/profile", (req, res) => {
  const { driver_license_number } = req.query;

  const sql = "SELECT * FROM TaxiDrivers WHERE driver_license_number = ?";
  db.query(sql, [driver_license_number], (err, results) => {
    if (err){
      console.log(err)
      return res
        .status(500)
        .json({ message: "Error fetching driver profile." });
        
    }
    if (results.length === 0)
      return res.status(400).json({ message: "Driver not found." });

    res.status(200).json({ profile: results[0] });
  });
});

//sonali ka code

app.post('/api/admin-login', (req, res) => {
  console.log("hello");
  const { email, password } = req.body;
  console.log(email);
  console.log(password);
  const query = 'SELECT admin_password FROM AdminInfo WHERE admin_email = ?';
  
  db.query(query, [email], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    
    if (results.length > 0) {
      const storedPassword = results[0].admin_password;
      
      // Compare entered password with stored password
      if (password === storedPassword) {
        res.status(200).json({ message: 'Login successful', role: 'admin' });
      } else {
        res.status(401).json({ message: 'Incorrect password' });
      }
    } else {
      res.status(404).json({ message: 'Admin not found' });
    }
  });
});


// app.get('/api/cars', (req, res) => {
  
//   const query = `
//       SELECT 
//           Taxi.taxi_no, 
//           Taxi.taxi_status, 
//           Taxi_Slot.slot_no, 
//           Advertiser.advertiser_name
//       FROM 
//           Taxi_Slot
//       LEFT JOIN 
//           Advertiser ON Taxi_Slot.advertiser_id = Advertiser.advertiser_id
//       LEFT JOIN 
//           Taxi ON Taxi_Slot.taxi_no = Taxi.taxi_no;
//   `;
//   db.query(query, (err, results) => {
//       if (err) {
//           console.error('Error fetching car data:', err);
//           return res.status(500).json({ message: 'Error fetching car data from the database' });
//       }

//       console.log('Fetched car data:', results);
//       res.status(200).json(results);
//   });
// });


// Improved GET endpoint for cars 
app.get('/api/cars', (req, res) => {
  // Use better JOIN structure to ensure we get the proper data
  const query = `
    SELECT 
      t.taxi_no, 
      t.taxi_status,
      ts.slot_no, 
      a.advertiser_name
    FROM 
      Taxi t
    LEFT JOIN 
      Taxi_Slot ts ON t.taxi_no = ts.taxi_no
    LEFT JOIN 
      Advertiser a ON ts.advertiser_id = a.advertiser_id
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching car data:', err);
      return res.status(500).json({ message: 'Error fetching car data from the database' });
    }

    try {
      // Process results to ensure consistent format
      const processedResults = [];
      const seenTaxis = new Set();
      
      // Loop through all results
      for (const row of results) {
        if (!row.taxi_no) continue; // Skip if no taxi number
        
        // Only process each taxi once (we'll take the first slot we find)
        if (!seenTaxis.has(row.taxi_no)) {
          seenTaxis.add(row.taxi_no);
          
          processedResults.push({
            taxi_no: row.taxi_no,
            taxi_status: row.taxi_status || 'inactive', // Default to inactive
            slot_no: row.slot_no ? row.slot_no.toString() : null,
            advertiser_name: row.advertiser_name || null
          });
        }
      }

      console.log(`Fetched ${processedResults.length} taxis`);
      res.status(200).json(processedResults);
    } catch (processError) {
      console.error('Error processing results:', processError);
      res.status(500).json({ message: 'Error processing data' });
    }
  });
});

// Delete car endpoint
app.delete('/api/cars/:taxi_no', (req, res) => {
  const { taxi_no } = req.params;
  
  console.log(`Deleting taxi: ${taxi_no}`);
  
  // Start a transaction to ensure all deletions happen or none
  db.beginTransaction(async (err) => {
    if (err) {
      console.error('Error starting transaction:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    try {
      // First delete from Taxi_Slot table
      await new Promise((resolve, reject) => {
        db.query('DELETE FROM Taxi_Slot WHERE taxi_no = ?', [taxi_no], (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
      });
      
      // Then delete from Ad_taxi table if it exists
      await new Promise((resolve, reject) => {
        db.query('DELETE FROM Ad_taxi WHERE taxi_no = ?', [taxi_no], (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
      });
      
      // Finally delete from Taxi table
      await new Promise((resolve, reject) => {
        db.query('DELETE FROM Taxi WHERE taxi_no = ?', [taxi_no], (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
      });
      
      // Commit the transaction
      db.commit((err) => {
        if (err) {
          console.error('Error committing transaction:', err);
          return db.rollback(() => {
            res.status(500).json({ message: 'Failed to delete taxi' });
          });
        }
        
        console.log(`Successfully deleted taxi: ${taxi_no}`);
        res.status(200).json({ message: 'Taxi deleted successfully' });
      });
      
    } catch (error) {
      // Rollback on error
      console.error('Error in delete operation:', error);
      return db.rollback(() => {
        res.status(500).json({ message: 'Failed to delete taxi' });
      });
    }
  });
});

// Fetch all data from the ADVERTISER table
app.get('/api/advertisers', (req, res) => {
  const query = 'SELECT * FROM Advertiser ';


  db.query(query, (err, results) => {
      if (err) {
          console.error('Error fetching Advertiser  data:', err);
          return res.status(500).json({ message: 'Error fetching  data from Advertiser the database' });
      }

      console.log('Fetched Advertiser data:', results);
      res.status(200).json(results);
  });
});
// Fetch all data from the TaxiDrivers table
app.get('/api/drivers', (req, res) => {
  const query = 'SELECT * FROM TaxiDrivers';

  db.query(query, (err, results) => {
      if (err) {
          console.error('Error fetching  TaxiDrivers  data:', err);
          return res.status(500).json({ message: 'Error fetching  data from TaxiDrivers the database' });
      }

      console.log('Fetched TaxiDrivers data:', results);
      res.status(200).json(results);
  });
});

////////////////////////////////////////////////////////
// Add this in your backend file (index.js / app.js):

// app.delete('/api/cars/:taxi_no', (req, res) => {
//     const { taxi_no } = req.params;
//     const query = 'DELETE FROM Taxi WHERE taxi_no = ?';

//     db.query(query, [taxi_no], (err, result) => {
//         if (err) {
//             console.error('Error deleting car:', err);
//             return res.status(500).json({ message: 'Error deleting car' });
//         }

//         res.status(200).json({ message: 'Car deleted successfully' });
//     });
// });

app.delete('/api/cars/:taxi_no', async (req, res) => {
  const taxiNo = req.params.taxi_no;

  try {
    // Delete all taxi_slot rows linked to the taxi
    await db.query('DELETE FROM taxi_slot WHERE taxi_no = ?', [taxiNo]);

    // Now delete the taxi
    await db.query('DELETE FROM taxi WHERE taxi_no = ?', [taxiNo]);

    res.send('Car deleted successfully');
  } catch (error) {
    console.error('Error deleting car:', error);
    res.status(500).send('Internal Server Error');
  }
});



///////////////////////////////////////////////////////






app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
