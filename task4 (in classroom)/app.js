/*
מתכנתים: Or Salman & Nadine Jabareen

תפקיד הקובץ: מפעיל את השרת ושולח את דפי האתר, העיצוב והתמונה לפי הבקשה.
*/

// טעינת המודולים לעבודה עם שרת, קבצים ונתיבים.
const http = require("http");
const fs = require("fs");
const path = require("path");

/*
מבצעת: מטפלת בבקשה ובוחרת איזה קובץ לשלוח לדפדפן.
מקבלת: req עם פרטי הבקשה, ו-res שדרכו שולחים את התשובה.
מחזירה: אין ערך מוחזר (undefined).
*/
const server = http.createServer((req, res) => {
  // בתרגיל הזה מציגים קבצים בלבד, ולכן מאפשרים בקשות GET.
  if (req.method !== "GET") {
    res.writeHead(405, {
      "Content-Type": "text/plain; charset=utf-8",
      Allow: "GET",
    });
    res.end("Method not allowed");
    return;
  }

  // בודקים שהתקבלה כתובת לא ריקה שמתחילה בקו נטוי.
  if (
    typeof req.url !== "string" ||
    req.url.length === 0 ||
    req.url[0] !== "/"
  ) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Invalid request URL");
    return;
  }

  // משתמשים רק בנתיב, בלי פרמטרים שמופיעים אחרי סימן שאלה.
  const requestPath = req.url.split("?")[0];
  console.log(requestPath);

  // המשתנים ישמרו את מיקום הקובץ ואת סוג התוכן שנשלח.
  let filePath;
  let contentType;

  // בחירת קובץ קבוע לפי הנתיב. לא פותחים קבצים אחרים מהמחשב.
  if (requestPath === "/" || requestPath === "/page.html") {
    // דף הבית עם פרטי הספר.
    filePath = path.join(__dirname, "templates", "page.html");
    contentType = "text/html; charset=utf-8";
  } else if (requestPath === "/about") {
    // דף אודות עם שמות המתכנתים.
    filePath = path.join(__dirname, "templates", "about.html");
    contentType = "text/html; charset=utf-8";
  } else if (requestPath === "/contact") {
    // דף יצירת הקשר.
    filePath = path.join(__dirname, "templates", "contact.html");
    contentType = "text/html; charset=utf-8";
  } else if (requestPath === "/style.css") {
    // קובץ העיצוב נמצא בתוך templates.
    filePath = path.join(__dirname, "templates", "style.css");
    contentType = "text/css; charset=utf-8";
  } else if (requestPath === "/book.jpg") {
    // תמונת הכריכה נמצאת ליד app.js.
    filePath = path.join(__dirname, "book.jpg");
    contentType = "image/jpeg";
  } else {
    // מחזירים הודעה כשהכתובת לא מוגדרת באתר.
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Page not found");
    return;
  }

  /*
  מבצעת: בסיום הקריאה שולחת את הקובץ או הודעת שגיאה.
  מקבלת: err אם הקריאה נכשלה, ו-data עם תוכן הקובץ אם הצליחה.
  מחזירה: אין ערך מוחזר (undefined).
  */
  fs.readFile(filePath, (err, data) => {
    // אם הקובץ חסר או לא ניתן לקריאה, מסיימים את הבקשה עם שגיאה.
    if (err) {
      console.error("Error reading file:", err.message);
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Error reading file");
      return;
    }

    // בקובצי האתר צריך להיות תוכן, ולכן בודקים שהקובץ לא ריק.
    if (data.length === 0) {
      console.error("File is empty:", filePath);
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("File is empty");
      return;
    }

    // הקריאה הצליחה: שולחים את סוג התוכן ואת הקובץ לדפדפן.
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

/*
מבצעת: מדפיסה הודעה כשהשרת מתחיל להאזין בפורט 3000.
מקבלת: אין פרמטרים.
מחזירה: אין ערך מוחזר (undefined).
*/
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
