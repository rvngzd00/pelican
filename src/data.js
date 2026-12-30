export const tel = '+371 20 293 603'
export const dial = 'tel:' + tel.replaceAll(' ', '')
export const address = 'Ģertrūdes iela 9, Rīga'
export const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Pelican Kitchen, ' + address + ', Latvia')
export const dishes = ['eggs','octopus','cakes']
export const hours = ['08:00 – 22:00','09:00 – 22:00','09:00 – 20:00']
const rigaDay = new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Riga',weekday:'short'})
export function hoursIndex(date){
  const day = rigaDay.format(date)
  return day === 'Sun' ? 2 : day === 'Sat' ? 1 : 0
}

export const copy = {
  en:{
    nav:['Home','Menu','About us','Contact'], location:'Rīga, Latvia', book:'Book a table', language:'Language',
    intro:'Seasonal European cuisine in the heart of Riga, from leisurely breakfasts to late dinners.',
    menu:'View menu', today:'Today', prev:'Previous dish', next:'Next dish', show:'Featured dishes',
    names:['Eggs Benedict','Grilled octopus','Syrniki'],
    dishes:[['Eggs Benedict','Syrniki'],['Steak sandwich','Grilled octopus','Welsh lamb loin']],
    categories:['Breakfast','Lunch & dinner'], selection:'From the kitchen', menuTitle:'Menu highlights',
    note:'Our menu changes with the seasons. Please call for today’s selection, prices and allergen information.',
    about:'At Pelican', story:'A table on Ģertrūdes',
    storyText:'Take a seat at the counter to watch the open kitchen, or settle into the dining room under the pelican mural. In warmer months, breakfast spills out onto the terrace.',
    family:'Coming with little ones? There’s a playroom for children, too.',
    visit:'Visit us', hours:'Opening hours', days:['Monday – Friday','Saturday','Sunday'],
    route:'Get directions', close:'Close', call:'Call to book', reserveText:'Call us with your preferred date, time and number of guests. The restaurant will confirm your booking by phone.',
    seasonal:'Holiday hours may vary.', copy:'Copy number', copied:'Copied', skip:'Skip to content',
    alt:'Dining room with a pelican mural',
    rotate:'Turn the plate', reset:'Reset view'
  },
  lv:{
    nav:['Sākums','Ēdienkarte','Par mums','Kontakti'],location:'Rīga, Latvija',book:'Rezervēt galdiņu',language:'Valoda',
    intro:'Sezonāli Eiropas virtuves ēdieni Rīgas sirdī. No nesteidzīgām brokastīm līdz vēlām vakariņām.',
    menu:'Skatīt ēdienkarti',today:'Šodien',prev:'Iepriekšējais ēdiens',next:'Nākamais ēdiens',show:'Ēdienu izlase',
    names:['Benedikta olas','Grilēts astoņkājis','Biezpiena plācenīši'],
    dishes:[['Benedikta olas','Biezpiena plācenīši'],['Steika sviestmaize','Grilēts astoņkājis','Velsas jēra muguras fileja']],
    categories:['Brokastis','Pusdienas un vakariņas'],selection:'No mūsu virtuves',menuTitle:'Ēdienu izlase',
    note:'Ēdienkarte mainās līdz ar gadalaikiem. Lai uzzinātu šodienas piedāvājumu, cenas un informāciju par alergēniem, zvaniet mums.',
    about:'Pie mums',story:'Pie galda Ģertrūdes ielā',
    storyText:'Vērojiet pavāru darbu pie atvērtās virtuves letes vai izvēlieties galdiņu zālē pie lielā pelikāna gleznojuma. Siltajos mēnešos brokastis var baudīt arī uz terases.',
    family:'Mazākajiem viesiem ir arī sava rotaļu istaba.',
    visit:'Gaidām ciemos',hours:'Darba laiks',days:['Pirmdiena – piektdiena','Sestdiena','Svētdiena'],
    route:'Atvērt karti',close:'Aizvērt',call:'Zvanīt un rezervēt',reserveText:'Piezvaniet mums un norādiet vēlamo datumu, laiku un viesu skaitu. Rezervāciju apstiprināsim pa tālruni.',
    seasonal:'Svētku dienās darba laiks var mainīties.',copy:'Kopēt numuru',copied:'Nokopēts',skip:'Uz saturu',
    alt:'Restorāna zāle ar pelikāna gleznojumu',
    rotate:'Pagriezt šķīvi',reset:'Atiestatīt skatu'
  },
  ru:{
    nav:['Главная','Меню','О нас','Контакты'],location:'Рига, Латвия',book:'Забронировать',language:'Язык',
    intro:'Сезонная европейская кухня в самом сердце Риги. От неспешных завтраков до поздних ужинов.',
    menu:'Смотреть меню',today:'Сегодня',prev:'Предыдущее блюдо',next:'Следующее блюдо',show:'Избранные блюда',
    names:['Яйца Бенедикт','Осьминог на гриле','Сырники'],
    dishes:[['Яйца Бенедикт','Сырники'],['Сэндвич со стейком','Осьминог на гриле','Филе ягнёнка из Уэльса']],
    categories:['Завтрак','Обед и ужин'],selection:'Из нашей кухни',menuTitle:'Блюда из меню',
    note:'Меню меняется в зависимости от сезона. Узнать о сегодняшних блюдах, ценах и аллергенах можно по телефону.',
    about:'О нас',story:'За столом на Гертрудес',
    storyText:'За стойкой можно наблюдать за работой поваров на открытой кухне, а в зале устроиться у стены с пеликаном. В тёплое время года мы подаём завтраки и на террасе.',
    family:'Для маленьких гостей есть детская игровая комната.',
    visit:'Ждём вас',hours:'Часы работы',days:['Понедельник – пятница','Суббота','Воскресенье'],
    route:'Открыть карту',close:'Закрыть',call:'Позвонить',reserveText:'Позвоните нам и сообщите дату, время и количество гостей. Мы подтвердим бронирование по телефону.',
    seasonal:'В праздники часы работы могут меняться.',copy:'Копировать номер',copied:'Скопировано',skip:'К содержанию',
    alt:'Зал ресторана с изображением пеликана',
    rotate:'Повернуть тарелку',reset:'Сбросить вид'
  }
}
