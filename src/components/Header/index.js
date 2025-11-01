import './index.css'

const Header = ({cartCount}) => (
  <header className="header-container">
    <h1 className="restaurant-name">UNI Resto Cafe</h1>
    <p className="my-orders-text">My Orders</p>
    <div className="cart-container">
      <span className="cart-count">{cartCount}</span>
      <img
        src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
        alt="cart"
        className="cart-icon"
      />
    </div>
  </header>
)

export default Header
