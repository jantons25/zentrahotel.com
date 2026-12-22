"use client";

// Botón que abre el chat de Clara. El estilo lo pone cada sección.
import { openClaraChat, trackResidence } from "@/features/corporate/lib/clara";

export function ClaraButton(props: React.ComponentProps<"button">) {
  return (
    <button
      {...props}
      type="button"
      onClick={() => {
        trackResidence("residence_clara_open");
        openClaraChat();
      }}
    />
  );
}
