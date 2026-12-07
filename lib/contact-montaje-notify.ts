/** Back-compat re-exports — prefer `@/lib/contact-services`. */
export {
  buildAlcanceContactEmailBlock as buildMontajeContactEmailBlock,
  buildAlcanceContactTelegramHtml as buildMontajeContactTelegramHtml,
  hasLiveAlcanceQuestionnaire as shouldAttachMontajeNotify,
} from './contact-services';
