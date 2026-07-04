
import { menu_list } from '../../assets/assets';
import './ExploreMenu.css';

function ExploreMenu({category,setCategory}) {
    return (
        <div className='explore-menu' id='explore-menu'>
            <h1>Explore our menu</h1>
            <p className='explore-menu-text'>Discover our signature flavors and mouthwatering daily specials. Browse our curated selection of fresh, locally sourced dishes and handcrafted beverages made to satisfy every craving.</p>
            <div className="explore-menu-list">
                {menu_list.map((item,index) =>{
                    return (
                        <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="explore-menu-list-item">
                            <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                            <p>{item.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
        </div>
    )
}

export default ExploreMenu
