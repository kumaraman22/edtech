import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { Pool } from "pg";

export type TrialBookingInput = {
  parentName: string;
  email: string;
  phone: string;
  childGrade: string;
  subject: string;
};

export type BookingConfirmationInput = {
  bookingId?: string;
  studentName: string;
  studentGrade: string;
  course: string;
  email?: string;
};

export type TrialBooking = TrialBookingInput & {
  id: string;
  studentName?: string;
  studentGrade?: string;
  course?: string;
  status: "requested" | "confirmed";
  createdAt: string;
  updatedAt: string;
};

let pool: Pool | undefined;

function getPool() {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  pool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
  });

  return pool;
}

async function ensureTable(db: Pool) {
  await db.query(`
    CREATE TABLE IF NOT EXISTS trial_bookings (
      id TEXT PRIMARY KEY,
      parent_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      child_grade TEXT NOT NULL,
      subject TEXT NOT NULL,
      student_name TEXT,
      student_grade TEXT,
      course TEXT,
      status TEXT NOT NULL DEFAULT 'requested',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

const localDbPath = process.env.VERCEL
  ? join(tmpdir(), "udaan-trial-bookings.json")
  : join(process.cwd(), "data", "trial-bookings.json");

async function readLocalBookings(): Promise<TrialBooking[]> {
  try {
    const raw = await readFile(localDbPath, "utf8");
    return JSON.parse(raw) as TrialBooking[];
  } catch {
    return [];
  }
}

async function writeLocalBookings(bookings: TrialBooking[]) {
  await mkdir(dirname(localDbPath), { recursive: true });
  await writeFile(localDbPath, JSON.stringify(bookings, null, 2));
}

export async function createTrialBooking(input: TrialBookingInput) {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const db = getPool();

  if (db) {
    await ensureTable(db);
    await db.query(
      `
        INSERT INTO trial_bookings
          (id, parent_name, email, phone, child_grade, subject, status, created_at, updated_at)
        VALUES
          ($1, $2, $3, $4, $5, $6, 'requested', NOW(), NOW())
      `,
      [id, input.parentName, input.email, input.phone, input.childGrade, input.subject],
    );
  } else {
    const bookings = await readLocalBookings();
    bookings.push({
      id,
      ...input,
      status: "requested",
      createdAt: now,
      updatedAt: now,
    });
    await writeLocalBookings(bookings);
  }

  return { id };
}

export async function confirmTrialBooking(input: BookingConfirmationInput) {
  const id = input.bookingId || crypto.randomUUID();
  const now = new Date().toISOString();
  const db = getPool();

  if (db) {
    await ensureTable(db);

    if (input.bookingId) {
      const result = await db.query(
        `
          UPDATE trial_bookings
          SET student_name = $2,
              student_grade = $3,
              course = $4,
              status = 'confirmed',
              updated_at = NOW()
          WHERE id = $1
        `,
        [id, input.studentName, input.studentGrade, input.course],
      );

      if (result.rowCount && result.rowCount > 0) {
        return { id };
      }
    }

    await db.query(
      `
        INSERT INTO trial_bookings
          (id, parent_name, email, phone, child_grade, subject, student_name, student_grade, course, status, created_at, updated_at)
        VALUES
          ($1, 'Unknown', $2, 'Unknown', $3, $4, $5, $3, $4, 'confirmed', NOW(), NOW())
        ON CONFLICT (id) DO UPDATE
        SET student_name = EXCLUDED.student_name,
            student_grade = EXCLUDED.student_grade,
            course = EXCLUDED.course,
            status = 'confirmed',
            updated_at = NOW()
      `,
      [id, input.email || "unknown@example.com", input.studentGrade, input.course, input.studentName],
    );
  } else {
    const bookings = await readLocalBookings();
    const index = bookings.findIndex((booking) => booking.id === input.bookingId);

    if (index >= 0) {
      bookings[index] = {
        ...bookings[index],
        studentName: input.studentName,
        studentGrade: input.studentGrade,
        course: input.course,
        status: "confirmed",
        updatedAt: now,
      };
    } else {
      bookings.push({
        id,
        parentName: "Unknown",
        email: input.email || "unknown@example.com",
        phone: "Unknown",
        childGrade: input.studentGrade,
        subject: input.course,
        studentName: input.studentName,
        studentGrade: input.studentGrade,
        course: input.course,
        status: "confirmed",
        createdAt: now,
        updatedAt: now,
      });
    }

    await writeLocalBookings(bookings);
  }

  return { id };
}
