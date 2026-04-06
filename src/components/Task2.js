import { Link, Outlet  } from 'react-router-dom';

export const MainPage = () => (
    <>
  <nav>
    <ul>
      <li>
        <Link to="/home">Home</Link>
      </li>
      <li>
        <Link to="/about">About</Link>
      </li>
      <li>
        <Link to="/products">Products</Link>
      </li>
      <li>
        <Link to="/contacts">Contacts</Link>
      </li>
      <li>
        <Link to="/info">Info</Link>
      </li>
    </ul>  
  </nav>
   <hr/> 
{/* !!!!!!!!!!!!!!!!!!!!!! */}
<div id="main">
  
  <Outlet/> 

</div>
{/* !!!!!!!!!!!!!!!!!!!!!! */}
 <footer className="footer">
      <div className="content">
        
        <div className="image-block">
          Фото
        </div>

        <div className="text-block">
          <p>Текст о магазине</p>
          <p>Текст о магазине</p>
          <p>Текст о магазине</p>
        </div>

      </div>
    </footer>

  </>
);
  


