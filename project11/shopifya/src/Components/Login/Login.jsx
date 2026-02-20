import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import * as YUP from "yup"
import axios from 'axios';
import { useFormik } from 'formik';
import { TokenContext } from '../../Context/UserTokenContext/UserTokenContext';


export default function Login() {

  const navigate=useNavigate();
  const [isLoading,setIsLoading]=useState(false);
  const {userToken,setUserToken}=useContext(TokenContext);

    let validation =YUP.object().shape({
      email:YUP.string().required("Email is Required").email("Invalid email"),
      password:YUP.string().required("Password is Required").matches(/^[A-Z][a-zA-Z0-9]{7,}$/,
      "Password must be start with capital letter"),
    })
      function handleLogin (values){
        console.log(values);
        setIsLoading(true);
        
  
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin",values)
    .then(({data}) =>{
      console.log(data);
      if (data.message=="success") {
        localStorage.setItem("userToken,data.token");
        setUserToken(data.token);
        navigate("/")
      }



    }).catch((err)=>{
      console.log(err.response.data.message);
      alert(err.response.data.message)
    }).finally(()=>{
      setIsLoading(false);
    })

    }

      useFormik ({
        initialValues:{
          name:"",
          email:"",
          password:"",
          rePassword:"",
          phone:""
        },
        validationSchema:validation,
        onSubmit:handleLogin
      })
    
  
  return (
        <section className="bg-[#F9FAFB] min-h-screen overflow-hidden py-6">
      <div className="max-w-xl mx-auto mt-6">
        <div className="text-center mb-4">
          <h1 className="text-main text-2xl font-bold mb-4">Shopifya</h1>
          <h2 className="text-4xl mb-3 font-bold">Sing in to your account </h2>
          <p>
            Or{" "}
            <Link to={"/register"} className="text-main">Create a new account</Link>
          </p>
        </div>

        <form onSubmit={Formik.handelSibmit} className="max-w-sm mx-auto bg-white p-5 rounded shadow">
          {/* Email */}
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
               focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="name@example.com"
              required
              name='email'
               onChange={formik.handleChange}
              onBlur={formik.handleBlur}

            />
             {formik.errors.email &&formik.touched.email?
            <div className="p-4 mt-2 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
              {formik.errors.email}
  
            </div>:null}

          </div>

          {/* Password */}
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
               focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="Enter a password"
              required
              name='password'
               onChange={formik.handleChange}
              onBlur={formik.handleBlur}

            />
             {formik.errors.password &&formik.touched.password?
            <div className="p-4 mt-2 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
              {formik.errors.password}
  
            </div>:null}

          </div>



          {/* Terms */}

          <div className='flex justify-between '>
           <div className="flex items-center ">
              <input
                id="terms"
                type="checkbox"
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-main"
                required
              />
            
              <label
              htmlFor="terms"
              className="ms-2 text-sm font-medium text-gray-900 cursor-pointer"
            >
             Remember me
            </label>
            </div>
            <div>
             <Link className='text-main text-sm font-bold' to={"/forgot-password"}>Forgot Password </Link>
            </div>
      
    
          </div>


             <button
            type="submit"
            className="text-white w-full bg-main hover:bg-main focus:ring-4 focus:outline-none
             focus:ring-main font-medium rounded-lg text-sm px-5 h-8 flex items-center justify-center text-center"
          > {isLoading ?<span class="loader"></span>
           : "sign in" }
          </button>


        
        </form>
      </div>
    </section>
  );
}


