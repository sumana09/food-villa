const Body = () => {
    return(
        <div className="main-container">
            <div className="search-container">Search</div>
            <div className="restaurant-container">
                {
                    restList.map((restaurant) => <RestaurantCard restData={restaurant} key={restaurant.info.id}/>)
                }
            </div>
        </div>
    )
}

export default Body