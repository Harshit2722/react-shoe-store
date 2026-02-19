import sneakerNikeImg from './assets/NikeClassicSneaker.jpg'
import runningNikeShoesImg from './assets/NikeRunningShoes.jpg'
import classicSneakerAddidasImg from './assets/AddidasClassicSneaker.jpg'
import sportsAddidasShoesImg from './assets/AddidasSportsShoes.jpg'
import './ShoppingPage.css'
import { useState } from 'react'

function ShoppingPage(){    

    const [cart,setCart] = useState([]);

    const imgstyle = {
        width: "225px",
        height: "225px",
        borderRadius: "4px"
    }

    function AddCart(product){
        const existedItem = cart.find( (item) => item.name===product.name);

        if(existedItem){

            setCart( cart.map( (item => item.name===product.name ? {...item,quantity: item.quantity+1} : item)));
        }
        else{
            setCart([...cart,{...product,quantity:1}])

        }
    }

    function DelFromCart(product){

        const existedItem = cart.find( item => item.name===product.name);

        if(existedItem.quantity===1){
            setCart(cart.filter( item => item.name!==product.name))
        }
        else{
            setCart(cart.map( item => item.name ===product.name ? {...item, quantity: item.quantity -1} : item));
        }
    }

    
    const totalPrice = cart.reduce( (total,item) => total + (item.price * item.quantity) ,0);

    return(
    <div className='Main-Container'>
    
        <div className='Cards-Container'>
            <h2 style={{color: "white", marginLeft: "13px",marginTop: "1px"}}>Available Shoes</h2>
            <div className='MainCards'>
                <div className="cards">
                    <img src={sneakerNikeImg} alt="Nike Classic Sneaker" style={imgstyle}/>
                    <p>Nike Classic Sneaker</p>
                    <p>$75</p>

                    <button onClick={() => AddCart({name:"Nike Classic Sneaker", price: 75,img: sneakerNikeImg})}>Add to Cart</button>
                </div>
                <div className="cards">
                    <img src={runningNikeShoesImg} alt="Nike Running Shoes"  style={imgstyle}/>
                    <p>Nike Running Shoes</p>
                    <p>$80</p>
                    <button onClick={() => AddCart({name:"Nike Running Shoes", price: 80,img: runningNikeShoesImg})}>Add to Cart</button>                   
                </div>
                <div className="cards">
                    <img src={classicSneakerAddidasImg} alt="Addidas Classic Sneaker" style={imgstyle}/>
                    <p>Addidas Classic Sneaker</p>
                    <p>$86</p>
                    <button onClick={() => AddCart({name: "Addidas Classic Sneaker", price: 86, img: classicSneakerAddidasImg})}>Add to Cart</button>
                </div>
                <div className="cards">
                    <img src={sportsAddidasShoesImg} alt="Addidas Sports Shoes" style={imgstyle}/>
                    <p>Addidas Sports Shoes</p>
                    <p>$90</p>
                    <button onClick={() => AddCart({name: "Addidas Sports Shoes", price: 90,img: sportsAddidasShoesImg})}>Add to Cart</button>
                </div>
            </div>
        </div>
        <div className='Cart-Container'>
            <h2 style={{color: "white"}}>CART TOTAL</h2>
            <br />
            <div style={{color: "white", textAlign: "left",paddingTop: "0px",paddingBottom:"3px",paddingLeft:"3px",paddingRight:"3px", border: "2px solid white"}}>
                {cart.length===0 ? <p style={{textAlign: "center"}}>Cart is empty</p> : null}
                {cart.map( (item,index) => 
                    <>
                    <div className='Cart-Item-Row' key={index}>
                        <div className='Image-Box'>
                            <img src={item.img} alt={item.name} />
                        </div>
                        <div className='Cart-Info-Box'>
                            <p className='Cart-Item-Name'>{item.name}</p>
                            <p className='Cart-Item-Price'>Price: {item.price}</p>
                            <button onClick={()=>DelFromCart(item)}>-</button>
                            <p>Quantity: {item.quantity}</p>
                            <button onClick={()=>AddCart(item)}>+</button>
                        </div>

                    </div>
            
                    </>
                  )
                }
                
                {cart.length>0 && (
                    <div style={{margin: "3px"}}>
                        <h3>Total Price: ${totalPrice}</h3>
                    </div>
                )}
            </div>
        </div>
    </div>
    )


}

export default ShoppingPage