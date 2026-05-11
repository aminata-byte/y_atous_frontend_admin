import { formatDistanceToNow, format } from "date-fns";
import { fr } from "date-fns/locale";

export const formatFCFA = (n: number) =>
  new Intl.NumberFormat("fr-SN").format(n) + " FCFA";

export const fromNow = (iso: string) =>
  formatDistanceToNow(new Date(iso), { addSuffix: true, locale: fr });

export const formatDate = (iso: string) =>
  format(new Date(iso), "d MMM yyyy", { locale: fr });

export const initials = (first: string, last: string) =>
  (first[0] ?? "") + (last[0] ?? "");
