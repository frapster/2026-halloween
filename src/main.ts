import { registerSW } from 'virtual:pwa-register'
import './style.css'
import { route, startRouter } from './router'
import {
  bagPage,
  homePage,
  housePage,
  registerPage,
  trickPage,
} from './pages/guest'
import { adminPage, huntPage, revealPage } from './pages/more'

registerSW({ immediate: true })

route('/', homePage)
route('/register', registerPage)
route('/trick', trickPage)
route('/house/:houseId', housePage)
route('/bag', bagPage)
route('/reveal', revealPage)
route('/hunt', huntPage)
route('/admin', adminPage)

startRouter()
