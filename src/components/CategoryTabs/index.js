import './index.css'

const CategoryTabs = ({menuList, activeCategory, setActiveCategory}) => (
  <div className="tabs-container">
    {menuList.map(each => (
      <button
        type="button"
        key={each.menu_category_id}
        onClick={() => setActiveCategory(each.menu_category)}
        className={`tab-button ${
          activeCategory === each.menu_category ? 'active-tab' : ''
        }`}
      >
        {each.menu_category}
      </button>
    ))}
  </div>
)

export default CategoryTabs
