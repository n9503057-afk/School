import express from "express";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || "https://vobhqypzpsvxhuequaig.supabase.co";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "sb_publishable_LPoIpTndAtA9mooc9poVKw_u_PjkilR";

const supabase = createClient(supabaseUrl, supabaseKey);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // API Routes
  app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .eq("password", password)
      .single();

    if (user) {
      res.json({ success: true, user: { id: user.id, email: user.email, role: user.role } });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  // Emergency Reset Admin (for development/setup)
  app.get("/api/reset-admin", async (req, res) => {
    const { data: existingUser } = await supabase
      .from("users")
      .select("*")
      .eq("email", "admin@school.com")
      .single();

    if (existingUser) {
      await supabase
        .from("users")
        .update({ password: "admin123" })
        .eq("email", "admin@school.com");
      res.send("Admin password reset to 'admin123'");
    } else {
      await supabase
        .from("users")
        .insert([{ email: "admin@school.com", password: "admin123", role: "admin" }]);
      res.send("Admin user created with 'admin123'");
    }
  });

  // Stats for Dashboard
  app.get("/api/stats", async (req, res) => {
    try {
      const { count: studentCount, error: sErr } = await supabase.from("students").select("*", { count: 'exact', head: true });
      const { data: pendingFees, error: fErr } = await supabase.from("fees").select("amount").eq("status", "Pending");
      const { count: resultCount, error: rErr } = await supabase.from("results").select("*", { count: 'exact', head: true });
      const { count: postCount, error: pErr } = await supabase.from("posts").select("*", { count: 'exact', head: true });

      if (sErr || fErr || rErr || pErr) {
        console.error("Stats Fetch Error:", { sErr, fErr, rErr, pErr });
      }

      const totalPending = pendingFees?.reduce((acc, curr) => acc + curr.amount, 0) || 0;

      res.json({
        students: studentCount || 0,
        pendingFees: totalPending,
        results: resultCount || 0,
        posts: postCount || 0
      });
    } catch (err) {
      console.error("Stats Crash:", err);
      res.status(500).json({ students: 0, pendingFees: 0, results: 0, posts: 0 });
    }
  });

  // User Management
  app.get("/api/users", async (req, res) => {
    const { data: users, error } = await supabase
      .from("users")
      .select("id, email, role");
    res.json(users || []);
  });

  app.post("/api/users", async (req, res) => {
    const { email, password, role } = req.body;
    const { data, error } = await supabase
      .from("users")
      .insert([{ email, password, role: role || 'admin' }]);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    const { email, password, role } = req.body;
    const updateData: any = { email, role };
    if (password) updateData.password = password;

    const { data, error } = await supabase
      .from("users")
      .update(updateData)
      .eq("id", req.params.id);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.delete("/api/users/:id", async (req, res) => {
    const id = req.params.id;
    console.log(`[DELETE] User ID: ${id}`);
    try {
      const { data, error, count } = await supabase
        .from("users")
        .delete({ count: 'exact' })
        .eq("id", id);
      
      if (error) {
        console.error(`[DELETE ERROR] User:`, error);
        return res.status(400).json({ success: false, message: error.message });
      }
      
      console.log(`[DELETE SUCCESS] User ID: ${id}, Rows affected: ${count}`);
      res.json({ success: true, count });
    } catch (err) {
      console.error(`[DELETE CRASH] User:`, err);
      res.status(500).json({ success: false, message: err.message });
    }
  });

  // Student Management
  app.get("/api/students", async (req, res) => {
    const { data: students, error } = await supabase
      .from("students")
      .select("*");
    res.json(students || []);
  });

  app.post("/api/students", async (req, res) => {
    const { name, roll_no, class: className, section, age, father_name, mother_name, guardian_name, address, contact } = req.body;
    const { data, error } = await supabase
      .from("students")
      .insert([{ name, roll_no, class: className, section, age: parseInt(age), father_name, mother_name, guardian_name, address, contact }]);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.put("/api/students/:id", async (req, res) => {
    const { name, roll_no, class: className, section, age, father_name, mother_name, guardian_name, address, contact } = req.body;
    const { data, error } = await supabase
      .from("students")
      .update({ name, roll_no, class: className, section, age: parseInt(age), father_name, mother_name, guardian_name, address, contact })
      .eq("id", parseInt(req.params.id));
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.delete("/api/students/:id", async (req, res) => {
    const id = req.params.id;
    console.log(`[DELETE] Student ID: ${id}`);
    try {
      const { data, error, count } = await supabase
        .from("students")
        .delete({ count: 'exact' })
        .eq("id", id);
      
      if (error) {
        console.error(`[DELETE ERROR] Student:`, error);
        return res.status(400).json({ success: false, message: error.message });
      }
      
      console.log(`[DELETE SUCCESS] Student ID: ${id}, Rows affected: ${count}`);
      res.json({ success: true, count });
    } catch (err) {
      console.error(`[DELETE CRASH] Student:`, err);
      res.status(500).json({ success: false, message: err.message });
    }
  });

  // Results
  app.get("/api/results", async (req, res) => {
    const { data: results, error } = await supabase
      .from("results")
      .select("*");
    res.json(results || []);
  });

  app.get("/api/results/:studentId", async (req, res) => {
    const { data: results, error } = await supabase
      .from("results")
      .select("*")
      .eq("student_id", req.params.studentId);
    res.json(results || []);
  });

  app.post("/api/results", async (req, res) => {
    const { student_id, subject, marks, grade } = req.body;
    const { data, error } = await supabase
      .from("results")
      .insert([{ student_id, subject, marks: parseInt(marks), grade }]);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.put("/api/results/:id", async (req, res) => {
    const { subject, marks, grade } = req.body;
    const { data, error } = await supabase
      .from("results")
      .update({ subject, marks: parseInt(marks), grade })
      .eq("id", req.params.id);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.delete("/api/results/:id", async (req, res) => {
    const id = req.params.id;
    console.log(`[DELETE] Result ID: ${id}`);
    try {
      const { data, error, count } = await supabase
        .from("results")
        .delete({ count: 'exact' })
        .eq("id", id);
      
      if (error) {
        console.error(`[DELETE ERROR] Result:`, error);
        return res.status(400).json({ success: false, message: error.message });
      }
      
      console.log(`[DELETE SUCCESS] Result ID: ${id}, Rows affected: ${count}`);
      res.json({ success: true, count });
    } catch (err) {
      console.error(`[DELETE CRASH] Result:`, err);
      res.status(500).json({ success: false, message: err.message });
    }
  });

  // Fees
  app.get("/api/fees/:studentId", async (req, res) => {
    const { data: fees, error } = await supabase
      .from("fees")
      .select("*")
      .eq("student_id", req.params.studentId);
    res.json(fees || []);
  });

  app.post("/api/fees", async (req, res) => {
    const { student_id, amount, status, date } = req.body;
    const { data, error } = await supabase
      .from("fees")
      .insert([{ student_id, amount: parseFloat(amount), status, date }]);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.put("/api/fees/:id", async (req, res) => {
    const { amount, status, date } = req.body;
    const { data, error } = await supabase
      .from("fees")
      .update({ amount: parseFloat(amount), status, date })
      .eq("id", req.params.id);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.delete("/api/fees/:id", async (req, res) => {
    const id = req.params.id;
    console.log(`[DELETE] Fee ID: ${id}`);
    try {
      const { data, error, count } = await supabase
        .from("fees")
        .delete({ count: 'exact' })
        .eq("id", id);
      
      if (error) {
        console.error(`[DELETE ERROR] Fee:`, error);
        return res.status(400).json({ success: false, message: error.message });
      }
      
      console.log(`[DELETE SUCCESS] Fee ID: ${id}, Rows affected: ${count}`);
      res.json({ success: true, count });
    } catch (err) {
      console.error(`[DELETE CRASH] Fee:`, err);
      res.status(500).json({ success: false, message: err.message });
    }
  });

  // Posts (Blogs, Photos, Videos)
  app.get("/api/posts", async (req, res) => {
    const { data: posts, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });
    res.json(posts || []);
  });

  app.post("/api/posts", async (req, res) => {
    const { title, content, type, media_url } = req.body;
    const { data, error } = await supabase
      .from("posts")
      .insert([{ title, content, type, media_url }]);
    
    if (error) {
      res.status(400).json({ success: false, message: error.message });
    } else {
      res.json({ success: true });
    }
  });

  app.delete("/api/posts/:id", async (req, res) => {
    const id = req.params.id;
    console.log(`[DELETE] Post ID: ${id}`);
    try {
      const { data, error, count } = await supabase
        .from("posts")
        .delete({ count: 'exact' })
        .eq("id", id);
      
      if (error) {
        console.error(`[DELETE ERROR] Post:`, error);
        return res.status(400).json({ success: false, message: error.message });
      }
      
      console.log(`[DELETE SUCCESS] Post ID: ${id}, Rows affected: ${count}`);
      res.json({ success: true, count });
    } catch (err) {
      console.error(`[DELETE CRASH] Post:`, err);
      res.status(500).json({ success: false, message: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => res.sendFile(path.resolve("dist/index.html")));
  }

  // Seed default admin if it doesn't exist
  const { data: existingAdmin, error: checkError } = await supabase
    .from("users")
    .select("id")
    .eq("email", "admin@school.com")
    .single();

  if (!existingAdmin && !checkError) {
    console.log("Default admin not found. Seeding...");
    const { error: seedError } = await supabase
      .from("users")
      .insert([{ email: "admin@school.com", password: "admin123", role: "admin" }]);
    
    if (seedError) {
      console.error("Error seeding default admin:", seedError.message);
    } else {
      console.log("Default admin seeded successfully: admin@school.com / admin123");
    }
  } else if (checkError && checkError.code !== 'PGRST116') { // PGRST116 is "no rows returned" for single()
    console.error("Error checking for existing admin:", checkError.message);
  } else if (existingAdmin) {
    console.log("Default admin already exists: admin@school.com");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
