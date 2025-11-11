import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@yololand/db";
import EmailProvider from "next-auth/providers/email";
import GoogleProvider from "next-auth/providers/google";
import type { NextAuthOptions } from "next-auth";
import { createTransport } from "nodemailer";

const transporter = process.env.EMAIL_SERVER ? createTransport(process.env.EMAIL_SERVER) : null;

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    EmailProvider({
      sendVerificationRequest: async ({ identifier, url }) => {
        if (transporter) {
          await transporter.sendMail({
            to: identifier,
            from: process.env.EMAIL_FROM ?? "login@yololand.ai",
            subject: "Tu enlace mágico a YOLOland",
            text: `Tu enlace de acceso: ${url}`,
            html: `<p>Tu enlace de acceso:</p><p><a href="${url}">${url}</a></p>`
          });
        } else {
          console.info(`Magic link for ${identifier}: ${url}`);
        }
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? ""
    })
  ],
  callbacks: {
    session: async ({ session, user }) => {
      if (session.user) {
        session.user.id = user.id;
        session.user.targetLang = (user as any).targetLang ?? "es";
        session.user.settings = (user as any).settings ?? {};
      }
      return session;
    }
  },
  session: { strategy: "database" },
  pages: {
    signIn: "/auth/signin"
  }
};
