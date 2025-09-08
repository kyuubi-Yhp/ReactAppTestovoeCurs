import './GallaryTur.css'


function GalleryTur(props) {
  return (
    <div className='container'>
      <div className='transport'><p className='transport__text'>{props.transport}</p></div>
      {(props.status) && (<div className='status'><p className='status__text'>{props.statusText}</p></div>)}
      <img className='image' src={props.image} alt={props.image} />
      <p className='sity__m-p'>{props.sity}, {props.monse} {props.prise}</p>
    </div>
  )
}

export default GalleryTur