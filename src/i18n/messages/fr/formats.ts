import type { Messages } from "..";
import type { Translation } from "../../types";

// The resume formats, in French.
export default {
  gallery: {
    download: "Télécharger",
    use: "Utiliser ce format",
    preview: "Aperçu",
    close: "Fermer",
    alt: "Page 1 d'un CV d'exemple au format {name}",
    previous: "Format précédent",
    next: "Format suivant",
    position: "{at} sur {count}",
    show: "Afficher",
    sample: "Exemple",
    yours: "Ton CV",
    yoursAlt: "Page 1 de ton CV au format {name}",
    failed: "L'aperçu ne s'est pas chargé.",
    softOnly: "L'aperçu en taille réelle ne s'est pas chargé.",
    tryAgain: "Réessayer",
  },
  chosen: {
    comesOut: "Ton CV sortira au format {name}.",
    setTo: "Ton CV passera au format {name}.",
    change: "Tu peux le changer à l'étape de téléchargement.",
    proOnly:
      "{name} est un format {pro}, donc avec {free} ton téléchargement sort au format {fallback}.",
    sample: "Essayer avec un exemple",
  },
  templates: {
    classic: {
      description:
        "La mise en page que recommandent les services carrière des universités : police simple, titres centrés sans lignes, et l'employeur au-dessus de ton poste pour chaque emploi.",
      bestFor: "Tout emploi, partout. Le choix sûr quand tu hésites.",
    },
    modern: {
      description:
        "Un grand nom en deux tons, des titres qui commencent en couleur avec une ligne jusqu'au bord, et les postes en petites capitales.",
      bestFor: "Tech, startups et équipes sensibles au design.",
    },
    compact: {
      description:
        "Le format d'une page que les écoles de commerce envoient aux banques : police façon Times, titres en capitales sous des lignes fines, puces carrées et années seulement.",
      bestFor: "Finance, conseil et longues carrières qui doivent tenir sur une page.",
    },
    executive: {
      description:
        "Un serif façon Palatino, ton nom en couleur à côté de ton titre, des titres en couleur sur des lignes légères et un espacement généreux.",
      bestFor: "Postes seniors, finance, droit et conseil.",
    },
    developer: {
      description:
        "Le modèle que partagent les ingénieurs : serif de livre, titres en petites capitales sur des lignes pleines, postes en gras au-dessus de l'entreprise en italique. Compétences et projets d'abord.",
      bestFor: "Ingénieurs logiciel et autres profils techniques.",
    },
    minimal: {
      description:
        "Noir uniquement : serif façon Charter, un grand nom sobre, titres en gras sur des lignes fines, et chaque emploi sur une seule ligne.",
      bestFor: "Ingénieurs et toute personne qui veut une page calme et simple.",
    },
  },
} satisfies Translation<Messages["formats"]>;
