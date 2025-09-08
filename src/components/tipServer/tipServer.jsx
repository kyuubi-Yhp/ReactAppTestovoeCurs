import tabylicy from '../../assets/gallary/tabilicy.png'
import stambul from '../../assets/gallary/stambul.png'
import dubi from '../../assets/gallary/dubi.png'
import puket from '../../assets/gallary/puket.png'

    const arrayServer = [
  {
    transport: 'на Автобусе',
    status: true,
    statusText: '10',
    image: tabylicy,
    sity: 'Тбилиси',
    monse: 'апрель -',
    prise: '83.000'
  },
  {
    transport: 'на самолете',
    status: false,
    statusText: '-',
    image: stambul,
    sity: 'Стамбул',
    monse: 'март -',
    prise: '110.000'
  },
  {
    transport: 'на самолете',
    status: true,
    statusText: '15',
    image: dubi,
    sity: 'Дубай',
    monse: 'июнь -',
    prise: '220.000'
  },
  {
    transport: 'самолет + паром',
    status: true,
    statusText: '11',
    image: puket,
    sity: 'Пхукет',
    monse: 'сентябрь -',
    prise: '135.000'
  },
] 

export default arrayServer