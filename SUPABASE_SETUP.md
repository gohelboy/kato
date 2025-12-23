# Supabase + Drizzle ORM Setup Guide

## Step 1: Create Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign up or log in
3. Create a new project
4. Wait for the project to be set up

## Step 2: Get API Credentials

1. Go to your project dashboard
2. Navigate to **Settings** → **API**
3. Copy the following values:
   - **Project URL** (this is your `NEXT_PUBLIC_SUPABASE_URL`)
   - **anon/public key** (this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - **service_role key** (this is your `SUPABASE_SERVICE_ROLE_KEY`)

## Step 3: Get Database Connection String

⚠️ **IMPORTANT: IPv4 Compatibility**

If you see a **"Not IPv4 compatible"** warning in Supabase Dashboard when selecting Direct Connection, you **MUST** use **Session Pooler** instead.

### Option A: Session Pooler (Port 6543) - **RECOMMENDED & IPv4 Compatible**

1. Go to **Settings** → **Database**
2. Under **Connection string**, select **"Connection pooling"**
3. Select **"Session"** mode (IPv4 compatible)
4. Copy the **URI** connection string
5. It should look like: `postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres`
6. This is your `DATABASE_URL`

**Why Session Pooler is Recommended?**

- ✅ IPv4 compatible (works on all networks)
- ✅ More reliable for server-side operations
- ✅ Better performance
- ✅ Works better with Drizzle ORM
- ✅ No IP restrictions needed
- ✅ No additional cost

### Option B: Direct Connection (Port 5432) - IPv6 Only

⚠️ **WARNING: Not IPv4 Compatible!**

1. Go to **Settings** → **Database**
2. Under **Connection string**, select **"Direct connection"**
3. **Check for warning:** If you see "Not IPv4 compatible", use Session Pooler instead
4. Copy the **URI** connection string
5. It should look like: `postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres`
6. **Important:** Make sure your IP is allowed:
   - Go to **Settings** → **Database** → **Network Restrictions**
   - Add your IP address or disable restrictions for development

**When to Use Direct Connection?**

- Only if you have IPv6 network support
- Or if you purchase the IPv4 add-on from Supabase
- Otherwise, use Session Pooler (Option A)

## Step 4: Create Environment Variables

Create a `.env.local` file in the root of your project with the following:

```env
# Supabase API
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Database Connection (choose one method)
# Method 1: Direct connection string (recommended)
DATABASE_URL=postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres

# Method 2: Auto-construct from Supabase URL (alternative)
# SUPABASE_DB_PASSWORD=your_database_password
```

Replace the placeholder values with your actual Supabase credentials.

## Step 5: Set Up Database Schema with Drizzle

We're using **Drizzle ORM** for type-safe database access. The schema is defined in `src/db/schema.js`.

### Option A: Push Schema Directly (Quick Start)

```bash
bun run db:push
```

This will create/update the database tables based on your schema.

### Option B: Generate Migrations (Recommended for Production)

```bash
# Generate migration files
bun run db:generate

# Apply migrations
bun run db:migrate
```

### Option C: Manual SQL (Fallback)

If you prefer to run SQL manually:

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Run the SQL script from `supabase/schema.sql`

## Step 6: Verify Setup

After completing the above steps, restart your development server:

```bash
bun dev
```

## Useful Drizzle Commands

- `bun run db:generate` - Generate migration files from schema changes
- `bun run db:migrate` - Apply migrations to database
- `bun run db:push` - Push schema changes directly (dev only)
- `bun run db:studio` - Open Drizzle Studio (database GUI)

## Using Drizzle ORM

Import the database client in your API routes:

```javascript
import { db } from "@/lib/db";
import { katos } from "@/db/schema";
import { eq } from "drizzle-orm";

// Example: Insert
const newKato = await db
  .insert(katos)
  .values({
    katoName: "My Kato",
    ownerName: "John Doe",
    contactNumber: "1234567890",
    latitude: 20.907235,
    longitude: 70.383044,
  })
  .returning();

// Example: Query
const allKatos = await db.select().from(katos);

// Example: Update
await db
  .update(katos)
  .set({ katoName: "Updated Name" })
  .where(eq(katos.id, katoId));

// Example: Delete
await db.delete(katos).where(eq(katos.id, katoId));
```

The Supabase client and Drizzle ORM are now configured and ready to use!
