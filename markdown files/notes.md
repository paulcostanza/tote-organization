# How the architecture for this project works

Frontend: Html, Css, Js, Login form, CRUD interface
Connects to supabase Js client
Supabase Auth: Registration, Login, Sessions, Logout
Supabase Database: PostgreSQL, CRUD, Row level security

- Supabase Auth verifies who is logging in
- Row Level Security (RLS) determines what that person can access

| Feature | Implementation |
|-|-|
| Login | Email & password *or* Google signin | 
| Registration | I create family accounts manually | 
| Logout | Do I want this? Sure, for the practice. Supabase signOut |
| Session | Supabase manages it |
| Database access | Authenticated users only |
| Password storage | Supabase handles it |

*No* public registration since this is for specific people in my family. Sorry random people on the internet/creepy bots.

# Understandind Supabase's RLS policies

Essentially a RLS policy is a security rule attached to a database table. It tells PostgreSQL...

- who can read/insert/update/delete records
- which speicific records can they can access

Supabase provides a PostgreSQL role called **authenticated** that allows Supabase to automatically identify authenticated users through their access tokens. So even if someone bypasses the login page and directly queries the database, PostgreSQL checks their authentication and permissions before returning any records.