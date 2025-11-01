import {useEffect, useState} from 'react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishCard from './components/DishCard'
import './App.css'

const App = () => {
  const [menuList, setMenuList] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [cartCount, setCartCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const data = await response.json()
      const menu = data[0].table_menu_list
      setMenuList(menu)
      setActiveCategory(menu[0].menu_category)
      setLoading(false)
    }
    getData()
  }, [])

  const updateCart = change => {
    setCartCount(prev => Math.max(0, prev + change))
  }

  if (loading) {
    return <p className="loading-text">Loading...</p>
  }

  const activeMenu = menuList.find(
    each => each.menu_category === activeCategory,
  )

  return (
    <div className="app-container">
      <Header cartCount={cartCount} />
      <CategoryTabs
        menuList={menuList}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <div className="dishes-container">
        {activeMenu.category_dishes.map(each => (
          <DishCard key={each.dish_id} dish={each} updateCart={updateCart} />
        ))}
      </div>
    </div>
  )
}

export default App
