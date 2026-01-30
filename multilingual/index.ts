import { createI18n } from 'vue-i18n'
import { getLanguage } from "@/utils"

import en from './en'
import de from './de'
import fr from './fr'
import it from './it'
import nl from './nl'
import fi from './fi'
import sv from './sv'
import da from './da'
import pl from './pl'
import cs from './cs'
import hu from './hu'
import ro from './ro'
import bg from './bg'
import el from './el'
import sk from './sk'
import sl from './sl'
import hr from './hr'
import lt from './lt'
import lv from './lv'
import et from './et'
import ar from './ar'
import fa from './fa'
import tr from './tr'
import pt from './pt'
import es from './es'
import ru from './ru'
import uk from './uk'
import vi from './vi'
import th from './th'
import ja from './ja'
import ko from './ko'

const vueI18n = createI18n({
  locale: getLanguage(),
  messages: {
    en,
    de,
    fr,
    it,
    nl,
    fi,
    sv,
    da,
    pl,
    cs,
    hu,
    ro,
    bg,
    el,
    sk,
    sl,
    hr,
    lt,
    lv,
    et,
    ar,
    fa,
    tr,
    pt,
    es,
    ru,
    uk,
    vi,
    th,
    ja,
    ko
  }
})

export default vueI18n
