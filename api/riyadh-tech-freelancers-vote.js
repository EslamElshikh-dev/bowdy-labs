import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import feature from "../src/data/riyadh-tech-freelancers.json" with { type: "json" };

const candidates = new Set(feature.pollCandidates);
const cookieName = "__Host-rt-freelancers-ballot";
const encodedKey = /^[\w-]{43}$/;

function sign(id, secret) {
  return createHmac("sha256", secret).update(id).digest("base64url");
}

function ballotId(cookieHeader, secret) {
  const session = cookieHeader?.split(";").map(part => part.trim()).find(part => part.startsWith(`${cookieName}=`));
  if (!session) return null;
  const [id, signature, extra] = session.slice(cookieName.length + 1).split(".");
  if (extra !== undefined || !encodedKey.test(id) || !encodedKey.test(signature)) return null;
  return timingSafeEqual(Buffer.from(signature), Buffer.from(sign(id, secret))) ? id : null;
}

function requestOrigin(req) {
  const host = req.headers.host;
  const local = process.env.VERCEL !== "1" && /^(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(host);
  return `${local ? "http" : "https"}://${host}`;
}

function candidateFrom(req) {
  if (req.headers["content-type"]?.split(";")[0].trim().toLowerCase() !== "application/json") return null;
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    return candidates.has(body?.candidateId) ? body.candidateId : null;
  } catch {
    return null;
  }
}

async function ballotStatus(sql, voterHash) {
  const [ballot] = await sql`SELECT candidate_id FROM public.riyadh_tech_freelancers_votes WHERE voter_hash = ${voterHash}`;
  if (!ballot) return { selected: null, results: null };

  const counts = await sql`SELECT candidate_id, count(*)::int AS votes FROM public.riyadh_tech_freelancers_votes GROUP BY candidate_id`;
  const results = Object.fromEntries(feature.pollCandidates.map(id => [id, 0]));
  for (const row of counts) {
    if (candidates.has(row.candidate_id)) results[row.candidate_id] = row.votes;
  }
  return { selected: ballot.candidate_id, results };
}

export function createVoteHandler({ sql, secret }) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("Vary", "Cookie");
    res.setHeader("X-Robots-Tag", "noindex");

    if (req.method !== "GET" && req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).json({ code: "method_not_allowed" });
    }

    const origin = req.headers.origin;
    const fetchSite = req.headers["sec-fetch-site"];
    if (fetchSite === "cross-site" || (origin && origin !== requestOrigin(req)) ||
        (req.method === "POST" && !origin && fetchSite !== "same-origin")) {
      return res.status(403).json({ code: "origin_not_allowed" });
    }
    if (!sql || !secret) return res.status(503).json({ code: "poll_unavailable" });

    const newVote = req.method === "POST";
    const candidateId = newVote ? candidateFrom(req) : null;
    if (newVote && !candidateId) return res.status(400).json({ code: "invalid_candidate" });

    const currentId = ballotId(req.headers.cookie, secret);
    if (newVote && !currentId) return res.status(409).json({ code: "cookie_required" });
    const id = currentId ?? randomBytes(32).toString("base64url");
    const voterHash = createHash("sha256").update(id).digest("hex");

    try {
      if (newVote) {
        await sql`INSERT INTO public.riyadh_tech_freelancers_votes (voter_hash, candidate_id)
          VALUES (${voterHash}, ${candidateId}) ON CONFLICT (voter_hash) DO NOTHING`;
      }
      const status = await ballotStatus(sql, voterHash);
      if (!currentId) {
        res.setHeader("Set-Cookie", `${cookieName}=${id}.${sign(id, secret)}; Max-Age=31536000; Path=/; Secure; HttpOnly; SameSite=Strict`);
      }
      return res.status(200).json(status);
    } catch {
      console.error("Riyadh Tech reader vote database request failed");
      return res.status(503).json({ code: "poll_unavailable" });
    }
  };
}

let handler;
export default function vote(req, res) {
  if (!handler) {
    const databaseUrl = process.env.RIYADH_TECH_VOTE_DATABASE_URL;
    handler = createVoteHandler({
      sql: databaseUrl ? neon(databaseUrl) : null,
      secret: process.env.RIYADH_TECH_VOTE_SECRET,
    });
  }
  return handler(req, res);
}
