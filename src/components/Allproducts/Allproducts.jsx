import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgAll from '../../assets/all-banner.jpg'

const Allproducts = () => {
  return (
    <div>
        <CategoryPage title="All Products" bgImage={BgAll} categories={['All']}/>
    </div>
  )
}

export default Allproducts