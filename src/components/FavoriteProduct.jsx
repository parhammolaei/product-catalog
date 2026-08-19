import React, { useState, useEffect } from 'react'

export default function StarIcon({ id }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    
    if(JSON.parse(localStorage.getItem("favorites"))?.includes(id)) {
      setIsFavorite(true)
    }
  }, [])

  function handleClick() {
    setIsFavorite(prevFavorite => !prevFavorite)

    let favArray = JSON.parse(localStorage.getItem("favorites")) || [];
    if(!isFavorite) {
      console.log(id)
      favArray.push(id)
      console.log(favArray)
      localStorage.setItem("favorites", JSON.stringify(favArray))
    }
    else {
      favArray.splice(favArray.indexOf(id), 1)
      localStorage.setItem("favorites", JSON.stringify(favArray))
      console.log(favArray)
    }
  }

  return (
    <div onClick={handleClick} className='cursor-pointer'>
        <svg width="40px" height="40px" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="48" height="48" fill="white" fill-opacity="0.01"/>
            <path d="M23.9986 5L17.8856 17.4776L4 19.4911L14.0589 29.3251L11.6544 43L23.9986 36.4192L36.3454 43L33.9586 29.3251L44 19.4911L30.1913 17.4776L23.9986 5Z" fill={isFavorite ? "gold" : "white"} stroke="#000000" stroke-width="4" stroke-linejoin="round"/>
        </svg>
    </div>
  )
}
