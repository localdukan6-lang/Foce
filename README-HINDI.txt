SUCCESS POINT COMPUTER SCHOOL - NEON STUDENT VERIFICATION PORTAL

PROJECT MEIN:
- index.html, about.html, contact.html: existing website pages
- verify.html: student public certificate verification page
- admin.html: password-protected student record admin panel
- api/: Vercel serverless backend
- schema.sql: Neon database table creation
- assets/: existing photos

SETUP:
1. Neon Console par ek project/database banayein.
2. Neon SQL Editor kholein aur schema.sql ka poora code run karein.
3. Is project folder ko GitHub repository mein upload karein (assets folder samet).
4. Vercel mein project import/deploy karein.
5. Vercel > Project > Settings > Environment Variables mein ye 3 variables add karein:
   DATABASE_URL = Neon ka connection string (poora)
   ADMIN_PASSWORD = apna strong admin password
   AUTH_SECRET = kam se kam 32 characters ka random secret
6. Redeploy karein.
7. Website par /admin.html kholkar ADMIN_PASSWORD se login karein.
8. Student record add karein. Student /verify.html par Roll Number daal kar record dekh sakta hai.

IMPORTANT:
- API endpoints Vercel Functions hain; sirf HTML file ko local open karne se database kaam nahi karega.
- DATABASE_URL ya ADMIN_PASSWORD ko HTML/JavaScript mein kabhi paste na karein.
- Admin password kisi ke saath share na karein.
- Student ke mobile number jaise personal data ko public display karna privacy issue ho sakta hai. Is starter mein screenshot ke mutabik mobile number dikhaya gaya hai; chahein to ise hide kar sakte hain.
- Certificate print button browser print dialog kholta hai. Actual PDF certificate template/QR validation alag se add kiya ja sakta hai.
