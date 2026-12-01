// Declaración de los web components del Booking Engine de Cloudbeds
// (Immersive Experience 2.0) para que TypeScript los acepte en JSX.
// Atributos según las guías de Cloudbeds (date pickers e Immersive Experience 2.0).
import "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "cb-multi-property-date-picker": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        /** Subdominio de la Organización de Cloudbeds. Obligatorio. */
        "sub-domain": string;
        /** Texto del botón de búsqueda. Por defecto "Search". */
        "button-label"?: string;
        /** "horizontal" (por defecto) o "vertical". */
        layout?: "horizontal" | "vertical";
        /** "true" | "false" como cadena. */
        "open-in-new-tab"?: string;
        lang?: string;
        currency?: string;
        "class-name"?: string;
        /** Orden de las propiedades, separadas por punto y coma. */
        "property-order"?: string;
      };
      "cb-property-date-picker": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        "property-code": string;
        "button-label"?: string;
        layout?: "horizontal" | "vertical";
        "open-in-new-tab"?: string;
        lang?: string;
        currency?: string;
        "class-name"?: string;
        "custom-url"?: string;
      };
      // Motor completo en ventana emergente, abierto desde un botón propio de Cloudbeds.
      "cb-book-now-button": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        /** Código de propiedad de 6 caracteres. Obligatorio. */
        "property-code": string;
        label?: string;
        "close-label"?: string;
        /** Alto y ancho de la ventana emergente (p. ej. "90vh", "90vw"). */
        height?: string;
        width?: string;
        "class-name"?: string;
        lang?: string;
        currency?: string;
        "hide-property-info"?: "yes" | "no";
        "hide-custom-header"?: "yes" | "no";
        "hide-custom-footer"?: "yes" | "no";
        "ignore-search-params"?: "yes" | "no";
        "disable-css-title-reset"?: "yes" | "no";
      };
    }
  }
}
