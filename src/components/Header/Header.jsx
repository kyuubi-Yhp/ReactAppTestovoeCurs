import './Header.css'

function Header(props) {
  return (
    <h1 className='h1__header'>{props.title}</h1>
  )
}

export default Header