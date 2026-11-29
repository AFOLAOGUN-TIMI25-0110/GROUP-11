1. Decision: we are building a web app, not a mobile app.

Reason:
- Students need to report quickly when something breaks and no one wants to download an app just to report no light.
- Every student already has a browser on their phone, so accessing the web is easier.
- Staff and maintenance team also use laptops in the office, so one web system is easier for everyone
- Web is faster to build and easier to update than building Android or iOS apps.
- If its a mobile app, you'd have to build for different operating systems.

Shape: Client-Server, 3-Tier. Browser  to backend API, backend  to database and file storage. 


2. Database decision: PostgreSQL (relational database)

Why:
- Our data is relational: Student to Ticket to Status History to Technician. 
- We need to track status changes accurately. If a ticket is marked fixed, we must keep the history of when it was seen and in progress.
- We need fast filterings

Main tables:
- Users (matric_number / staff_id, name, hostel, role: student,staff,admin)
- Tickets (ticket_id like BU-MNT-001, user_id, hostel, category, description, picture, status, priority, when it was created)
- Status_History (ticket_id, old_status, new_status, changed by, note, when it was changed)
- Technicians (technician_id, name, specialty: electricity or plumbing)

Hosting plan:
- Database hosted on Supabase or Neon  
- File storage hosted on Supabase Storage or Cloudinary
- Backend hosted on Render(node api)
- Frontend hosted on Vercel


3. What to buy and what to build

Build:
- Ticket creation with category, hostel, description + picture
- Status tracking: Submitted > Seen > In Progress > Fixed
- Admin dashboard to assign, prioritize, and update tickets
- Student my reports page with timeline and updates
- Reopen if not fixed

Buy / use free tools that have already been created:
- Hosting: use Vercel or Supabase
- File Storage: use Cloudinary or Supabase Storage
- Authentication: use matric number/staff ID and password
- Notifications: use free email service for updates
- UI Components: use Tailwind (and build other UI components)