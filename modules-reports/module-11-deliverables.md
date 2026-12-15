## Live URL of deployed App

Live Frontend Web App URL (Netlify): https://fablewell.netlify.app

Live Backend API (Render): https://fablewell.onrender.com

## Authentication Flow Diagram -->

```
[User Submits Sign-Up Form]
        |
        |
        v
[POST /api/auth/register] --> (Email already exists?) -yes-> [Return 400 Error]
        |
        |
        v
[Hash Password with bcrypt]
        |
        |
        v
[Save User to MongoDB Atlas]
        |
        |
        v
[Generate JWT & Send to React] --> [Store in localstorage] --> [Access editor] --> [Create / edit story] -->[Verify JWT and save to MongoDB Atlas]
```
