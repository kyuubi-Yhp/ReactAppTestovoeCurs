import Header from './components/Header/Header'
import GalleryTur from './components/GallaryTur/GallaryTur'
import arrayServer from './components/tipServer/tipServer'
import './App.css'

function App() {
  return (
    <div className='app'>
      <Header
        level='h1'
        title='Галерея путешествий' />
      {arrayServer.map(function (item, index) {
        return (
          <GalleryTur
            key={index}
            transport={item.transport}
            status={item.status}
            statusText={item.statusText}
            image={item.image}
            sity={item.sity}
            monse={item.monse}
            prise={item.prise}
          />
        )
      })}
    </div>
  )
}

export default App
