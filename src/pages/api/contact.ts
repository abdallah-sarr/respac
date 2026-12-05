/**
 * Formulaire de contact : seule route exécutée à la demande (Cloudflare Workers).
 * Envoie le message à CONTACT_TO via l'API Resend. Le secret RESEND_API_KEY se définit hors du dépôt :
 *   npx wrangler secret put RESEND_API_KEY
 */
import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { contactSubjects } from "../../data/site";

export const prerender = false;

interface ContactEnv {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function reply(request: Request, ok: boolean, message: string, status = ok ? 200 : 400) {
  const wantsJson = request.headers.get("accept")?.includes("application/json");
  if (wantsJson) {
    return new Response(JSON.stringify({ ok, message }), {
      status,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  }
  return new Response(null, {
    status: 303,
    headers: { location: ok ? "/contact/merci" : "/contact/erreur", "cache-control": "no-store" },
  });
}

export const POST: APIRoute = async ({ request }) => {
  // Refuse les envois venant d'un autre site
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return reply(request, false, "Origine non autorisée.", 403);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, false, "Formulaire illisible.");
  }

  const field = (name: string, max: number) => String(form.get(name) ?? "").trim().slice(0, max);
  const nom = field("nom", 120);
  const email = field("email", 200);
  const societe = field("societe", 160);
  const objetValue = field("objet", 40);
  const message = field("message", 5000);

  // Champ piège rempli : robot. On répond comme si tout allait bien.
  if (field("site_web", 200)) return reply(request, true, "Merci, votre message a bien été envoyé.");

  if (!nom || !EMAIL.test(email) || message.length < 10) {
    return reply(request, false, "Vérifiez votre nom, votre adresse e-mail et votre message (10 caractères minimum).");
  }

  const objet = contactSubjects.find((o) => o.value === objetValue)?.label ?? "Question générale";
  const { RESEND_API_KEY, CONTACT_TO = "respac@respac.sn", CONTACT_FROM = "Site du RESPAC <site@respac.sn>" } =
    env as unknown as ContactEnv;

  if (!RESEND_API_KEY) {
    console.error("contact: RESEND_API_KEY manquant");
    return reply(request, false, "Le formulaire est momentanément indisponible. Écrivez directement à respac@respac.sn.", 503);
  }

  const text = [
    `Objet : ${objet}`,
    `Nom : ${nom}`,
    `E-mail : ${email}`,
    societe ? `Société : ${societe}` : null,
    "",
    message,
    "",
    "—",
    "Message envoyé depuis le formulaire de contact du site du RESPAC.",
  ]
    .filter((l) => l !== null)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: `${nom.replace(/[<>"]/g, "")} <${email}>`,
      subject: `[Site RESPAC] ${objet} — ${nom}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("contact: échec Resend", res.status, await res.text());
    return reply(request, false, "L’envoi a échoué. Réessayez plus tard ou écrivez directement à respac@respac.sn.", 502);
  }
  return reply(request, true, "Merci, votre message a bien été envoyé. Le secrétariat vous répondra rapidement.");
};

export const ALL: APIRoute = () =>
  new Response("Méthode non autorisée", { status: 405, headers: { allow: "POST" } });
