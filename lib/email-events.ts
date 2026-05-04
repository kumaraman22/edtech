import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { Pool } from "pg";

type Attachment = {
  id: string;
  filename: string | null;
  content_type: string;
  content_disposition: string | null;
  content_id: string | null;
};

export type InboundEmailEventInput = {
  svixId: string;
  type: string;
  emailId: string;
  fromEmail: string;
  toEmails: string[];
  ccEmails: string[];
  bccEmails: string[];
  subject: string;
  messageId: string;
  eventCreatedAt: string;
  emailCreatedAt: string;
  attachments: Attachment[];
  html?: string | null;
  text?: string | null;
  headers?: Record<string, string> | null;
  rawEvent: unknown;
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
    CREATE TABLE IF NOT EXISTS inbound_email_events (
      id BIGSERIAL PRIMARY KEY,
      svix_id TEXT UNIQUE NOT NULL,
      type TEXT NOT NULL,
      email_id TEXT NOT NULL,
      from_email TEXT NOT NULL,
      to_emails JSONB NOT NULL,
      cc_emails JSONB NOT NULL,
      bcc_emails JSONB NOT NULL,
      subject TEXT NOT NULL,
      message_id TEXT NOT NULL,
      event_created_at TIMESTAMPTZ NOT NULL,
      email_created_at TIMESTAMPTZ NOT NULL,
      attachments JSONB NOT NULL,
      html TEXT,
      text TEXT,
      headers JSONB,
      raw_event JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

const localEventsPath = process.env.VERCEL
  ? join(tmpdir(), "udaan-inbound-email-events.json")
  : join(process.cwd(), "data", "inbound-email-events.json");

async function readLocalEvents(): Promise<InboundEmailEventInput[]> {
  try {
    const raw = await readFile(localEventsPath, "utf8");
    return JSON.parse(raw) as InboundEmailEventInput[];
  } catch {
    return [];
  }
}

async function writeLocalEvents(events: InboundEmailEventInput[]) {
  await mkdir(dirname(localEventsPath), { recursive: true });
  await writeFile(localEventsPath, JSON.stringify(events, null, 2));
}

export async function saveInboundEmailEvent(event: InboundEmailEventInput) {
  const db = getPool();

  if (db) {
    await ensureTable(db);
    await db.query(
      `
        INSERT INTO inbound_email_events (
          svix_id,
          type,
          email_id,
          from_email,
          to_emails,
          cc_emails,
          bcc_emails,
          subject,
          message_id,
          event_created_at,
          email_created_at,
          attachments,
          html,
          text,
          headers,
          raw_event
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
        ON CONFLICT (svix_id) DO NOTHING
      `,
      [
        event.svixId,
        event.type,
        event.emailId,
        event.fromEmail,
        JSON.stringify(event.toEmails),
        JSON.stringify(event.ccEmails),
        JSON.stringify(event.bccEmails),
        event.subject,
        event.messageId,
        event.eventCreatedAt,
        event.emailCreatedAt,
        JSON.stringify(event.attachments),
        event.html ?? null,
        event.text ?? null,
        event.headers ? JSON.stringify(event.headers) : null,
        JSON.stringify(event.rawEvent),
      ],
    );

    return;
  }

  const events = await readLocalEvents();
  if (!events.some((item) => item.svixId === event.svixId)) {
    events.push(event);
    await writeLocalEvents(events);
  }
}
