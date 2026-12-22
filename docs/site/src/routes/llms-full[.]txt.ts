// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";
import { docsLlms } from "@/lib/source";

export const Route = createFileRoute("/llms-full.txt")({
	server: {
		handlers: {
			GET: async () => new Response(await docsLlms.full()),
		},
	},
});
