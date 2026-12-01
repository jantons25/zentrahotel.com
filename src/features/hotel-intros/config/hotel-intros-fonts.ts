// Fuente serif variable Fraunces, limitada a las secciones de presentación de cada hotel.
import { Fraunces } from "next/font/google";

export const fontHotelIntrosDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-hotel-intros-display",
  display: "swap",
  axes: ["SOFT", "opsz"],
});
