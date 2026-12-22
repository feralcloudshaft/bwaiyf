// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";
import { ModalEmbed } from "@/landing/embed/modal-embed";

/** The connect modal alone, framed by the landing's interface preview. */
export const Route = createFileRoute("/embed/modal")({
	head: () => ({
		meta: [
			{ title: "Connect modal preview" },
			{ name: "robots", content: "noindex" },
		],
	}),
	component: ModalEmbed,
});
