/*
מתכנתים: Or Salman & Nadine Jabareen
תפקיד התוכנית: יצירת שרת 
Express המתעד בקשות
ובודק הרשאות גישה לדף הניהול באמצעות 
Middleware.
*/

const express = require("express");
const logger = require("./logger");

const app = express();
const port = 3000;

// הפעלת Middleware
//  לרישום כל הבקשות לשרת.
app.use(logger);

/*
מבצעת: בודקת אם המשתמש מורשה להיכנס לעמוד הניהול.
מקבלת:
 req, res ו-next 
 למעבר למסלול הבא.
מחזירה: ללא ערך מוחזר.
*/
const authMiddleware = (req, res, next) => {
  const { user } = req.query;

  // בדיקה אם המשתמש הוא
  // admin.
  if (user !== "admin") {
    res.status(403).send("Access Denied");
    return;
  }

  // במידה והמשתמש מורשה, ממשיכים למסלול הבא.
  next();
};

/*
מבצעת: מציגה את דף הבית.
מקבלת: req ו-res.
מחזירה: ללא ערך מוחזר.
*/
app.get("/", (req, res) => {
  res.send("ברוכים הבאים לדף הבית!");
});

/*
מבצעת: מציגה את עמוד הניהול למשתמש מורשה בלבד.
מקבלת: req ו-res.
מחזירה: ללא ערך מוחזר.
*/
app.get("/admin", authMiddleware, (req, res) => {
  res.send("ברוכים הבאים לעמוד הניהול!");
});

/*
מבצעת: מציגה את הדף הציבורי לכל המשתמשים.
מקבלת: req ו-res.
מחזירה: ללא ערך מוחזר.
*/
app.get("/public", (req, res) => {
  res.send("זהו דף ציבורי.");
});

/*
מבצעת: מדפיסה הודעה לאחר הפעלת השרת.
מקבלת: ללא פרמטרים.
מחזירה: ללא ערך מוחזר.
*/
app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
