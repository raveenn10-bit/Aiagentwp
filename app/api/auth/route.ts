import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
const pin=process.env.APEX_ACCESS_PIN;
const secret=process.env.SESSION_SECRET;
const token=()=>secret?createHmac("sha256",secret).update("apex-ai-authorized").digest("hex"):"";
export async function POST(req:NextRequest){if(!pin||!secret)return NextResponse.json({error:"Private access is not configured"},{status:503});const b=await req.json().catch(()=>({}));const a=Buffer.from(String(b.pin||"")),c=Buffer.from(pin);if(a.length!==c.length||!timingSafeEqual(a,c))return NextResponse.json({error:"Invalid access PIN"},{status:401});const r=NextResponse.json({ok:true});r.cookies.set("apex_session",token(),{httpOnly:true,secure:true,sameSite:"strict",maxAge:60*60*12,path:"/"});return r}
export async function DELETE(){const r=NextResponse.json({ok:true});r.cookies.set("apex_session","",{maxAge:0,path:"/"});return r}
export function isAuthorized(req:NextRequest){const localQa=process.env.NODE_ENV==="development"&&["127.0.0.1","localhost"].includes(req.nextUrl.hostname);return localQa||Boolean(secret&&req.cookies.get("apex_session")?.value===token())}
