import {useState} from 'react'
import './index.css'

const DishCard = ({dish, updateCart}) => {
  const [quantity, setQuantity] = useState(0)
  const {
    dish_name: dishName,
    dish_image: dishImage,
    dish_description: dishDescription,
    dish_currency: dishCurrency,
    dish_price: dishPrice,
    dish_calories: dishCalories,
    dish_Availability: dishAvailability,
    addonCat,
  } = dish

  const increment = () => {
    setQuantity(prev => prev + 1)
    updateCart(1)
  }

  const decrement = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1)
      updateCart(-1)
    }
  }

  return (
    <div className="dish-card">
      <img src={dishImage} alt={dishName} className="dish-image" />
      <div className="dish-details">
        <h2 className="dish-name">{dishName}</h2>
        <p className="dish-price">
          {dishCurrency} {dishPrice}
        </p>
        <p className="dish-description">{dishDescription}</p>
        <p className="dish-calories">{dishCalories} calories</p>
        {!dishAvailability && <p className="not-available">Not available</p>}
        {addonCat.length > 0 && (
          <p className="customization">Customizations available</p>
        )}
        {dishAvailability && (
          <div className="quantity-container">
            <button type="button" className="qty-btn" onClick={decrement}>
              -
            </button>
            <p className="qty-count">{quantity}</p>
            <button type="button" className="qty-btn" onClick={increment}>
              +
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default DishCard
