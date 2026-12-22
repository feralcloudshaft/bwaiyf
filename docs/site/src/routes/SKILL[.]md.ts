// free signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";
import { SKILL_BYTES } from "@/agents/skill";

export const Route = createFileRoute("/SKILL.md")({
	server: {
		handlers: {
			GET: () =>
				new Response(SKILL_BYTES, {
					headers: { "Content-Type": "text/markdown; charset=utf-8" },
				}),
		},
	},
});
