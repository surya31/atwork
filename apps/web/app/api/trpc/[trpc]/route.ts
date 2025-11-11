import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "@/server/api/trpc/routers/root";
import { createTRPCContext } from "@/server/api/trpc/context";

const handler = (request: Request) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: request,
    router: appRouter,
    createContext: createTRPCContext
  });
};

export { handler as GET, handler as POST };
