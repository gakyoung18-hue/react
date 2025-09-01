import React from 'react'

const HeaderNav=[
  {
    title:"intro",
    url:"#intro"
  },
   {
    title:"skill",
    url:"#skill"
  },
  {
    title:"site",
    url:"#site"
  },
  {
    title:"portfolio",
    url:"#port"
  },
  {
    title:"contact",
    url:"#contact"
  },
  
]

const Header = () => {
  return (
   <header id='header' role='banenr'>
    <div className="header_inner">
      <div className='header_logo'>
          <a href="/">
            portfolio
          </a>
      </div>
      <nav className='header_nav' role='navigation' aria-label='메인메뉴'>
        <ul>
          {HeaderNav.map((nav,key)=>( <li key={key}><a href={nav.url}>{nav.title}</a></li>))}

         
        </ul>
      </nav>
      <div 
        className='header_nav_mobile'
        id='headerToggle' 
        aria-expanded='false'
        aria-controls='primary-main'
        role='button'
        tabIndex="0"
      >
        <span></span>
      </div>      
    </div>
   </header>
  )
}

export default Header
