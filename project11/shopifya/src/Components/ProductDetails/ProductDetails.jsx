
import React, { useState, useEffect} from 'react'
import { Link, useParams } from 'react-router-dom'
import Spinner from '../Spinner/Spinner';
import toast from 'react-hot-toast';

export default function ProductDetails() {
    let  {id,categoryID}=useParams();
    console.log(id);
    const[product,setProduct]=useState({});
    const[related,setRelatedProducts]=useState([]);
    const {addUser}=useContext(CartContext);
    const [isLoading,setIsLoading]=useState(false);
    
      function addCartItem(productId)
  {
    setIsLoading(true);
    addUserCart(productId).then(res=>
    {
      console.log(res);
      toast.success(res.data.message)
    }).catch(err=>
    {
      console.log(err);
      toast.error(res.data.message)

    }).finally(()=>
    {
      setIsLoading(false);
    })
    
  }
    

    function getSpeificProduct() 
    {
        axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
        .then((data)=>
        {
            console.log(data.data);
            
        })
        .catch(err=>
        {
            console.log(err);
        })
        
    }
    function getRelatedProducts()
    {
        axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
        .then((data)=>
        {
            console.log(data.data);
            let x=data.data.filter(item=>item.category._id==categoryID)
            setRelatedProducts(x);
        })
        .catch(err=>
        {
            console.log(err);
        })

    }
    useEffect(()=>
    {
        getSpeificProduct();

    },[id])

        useEffect(()=>
    {
        getRelatedProducts();

    },[])


    
  return (
    <>
    <section className='py-10'>
        <div className='myContainer flex items-start gap-10'>
            <div className='w-1/4'>
              <img src={product?.imageCover} alt={product?.title} className='w-full'/>
            </div>
            <div className='flex-1'>
                <span>{product?.category?.name}</span>
                <h1 className='text-4xl font-bold my-5'>{product.title}</h1>
                <div className='flex items-center gap-4 mt-3'>
                      <div className='flex items-center'>
                        <i className="fa-solid fa-star text-sm text-yellow-400"></i>
                        <i className="fa-solid fa-star text-sm text-yellow-400"></i>
                        <i className="fa-solid fa-star text-sm text-yellow-400"></i>
                        <i className="fa-solid fa-star text-sm text-yellow-400"></i>
                        <i className="fa-regular fa-star text-sm"></i>
                      </div>
                    {product?.sold <2000 ?<span className='text-gray-500 text-sm'>{product?.sold}</span>:null}
                    <span className='text-gray-500 text-sm'>{product.sold}</span> 
                  </div>
                  <div className='flex justify-between items-center my-5'>
                    <p className='text-2xl font-bold'>${product?.price}</p>
                    <p className='text-green-600 font-[500]'>In Stock</p>
                  </div>
                  <p className='mb-3'>{product?.description}</p>
                  <button onClick={()=> addCartItem(product._id)} className='myBtn'>{isLoading?<Spinner></Spinner> :<span><i className="fa-solid fa-cart-shopping me-1"></i>Add To Cart</span>}</button>
                  
            </div>

        </div>

    </section>
    <section className='myContainer'>
        <h2 className='text-2xl mb-8 font-bold'>Related Products</h2>
        <div className=' myContainer grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7'>
                      {products.map((product)=>
          <div key={relatedProduct._id} className='border shadow bg-white rounded-lg '>
            <Link to={`/product-details/${product._id}/${product.category._id}`}>
                          <div>
                <img src={product.imageCover} alt={product.title} className='w-full h-[350px] object-contain'/>
                </div>
            </Link>
                <div className='px-5 pb-4'>
                  <h3 className='font-[500]mb-2 text-lg'>{product.title}</h3>
                  <div>
                    <p className='text-2xl font-bold text-main'>${product.price}</p>
                  </div>
              
            
                
                </div>    

        </div>
          )}

        </div>
    </section>
    </>
  )
}
