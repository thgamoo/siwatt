import { useTranslation } from 'react-i18next'
import cardsKo from '../data/cards.ko.json'
import cardsEn from '../data/cards.en.json'

const cardsMap: Record<string, typeof cardsKo> = {
  ko: cardsKo,
  en: cardsEn,
}

export function useCards() {
  const { i18n } = useTranslation()
  return cardsMap[i18n.language] || cardsKo
}
