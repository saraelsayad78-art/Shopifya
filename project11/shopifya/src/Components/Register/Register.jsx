import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as YUP from "yup";
import axios from "axios";
import Spinner from "../Spinner/Spinner";
import { TokenContext } from "../../context/UserTokenContext";

export default function Register() {

  const navigate=useNavigate();
   const [isLoading,setIsLoading]=useState(false);
   const {userToken,setUserToken}=useContext(TokenContext)
  

  let validation =YUP.object().shape({
    name:YUP.string().required("Name is Required").min(3,"Name must be at least 3 characters")
    .max(20,"Name must be less than 20 characters"),
    email:YUP.string().required("Email is Required").email("Invalid email"),
    password:YUP.string().required("Password is Required").matches(/^[A-Z][a-zA-Z0-9]{7,}$/,
    "Password must be start with capital letter"),
    rePassword:YUP.string().required("rePassword is Required")
    .oneOf([YUP.ref("password")],"rePassword does not matches"),
    phone:YUP.string().required("Phone is Required").matches(/^01[0125][0-9]{8}$/,"Phone is invalid")
  })
  function handleRegister (values){
    console.log(values);
    setIsLoading(true);
    
  
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values)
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
    onSubmit:handleRegister
  })
  return (
    <section className="bg-[#F9FAFB] min-h-screen overflow-hidden py-6">
      <div className="max-w-xl mx-auto mt-6">
        <div className="text-center mb-4">
          <h1 className="text-main text-2xl font-bold mb-4">Shopifya</h1>
          <h2 className="text-4xl mb-3 font-bold">Create Your Account</h2>
          <p>
            Or{" "}
            <Link to={"/login"} className="text-main">sign in to your existing account</Link>
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="max-w-sm mx-auto bg-white p-5 rounded shadow">
          {/* Name */}
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
               focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="Enter your name"
              required
              name='name'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.errors.name &&formik.touched.name?
            <div className="p-4 mt-2 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
              {formik.errors.name}
  
            </div>:null}

          </div>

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

          <div className="mb-5">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              rePassword
            </label>
            <input
              type="rePassword"
              id="rePassword"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
               focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="Enter a password"
              required
              name='rePassword'
               onChange={formik.handleChange}
              onBlur={formik.handleBlur}

            />
            {formik.errors.rePassword &&formik.touched.rePassword?
            <div className="p-4 mt-2 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
              {formik.errors.rePassword}
  
            </div>:null}

          </div>



          <div className="mb-5">
            <label
              htmlFor="age"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
             Phone Number
            </label>
            <input
              type="text"
              id="phoneNumber"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
               focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="Enter your Phone number"
              required
              name='phone'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}

            />
             {formik.errors.phone &&formik.touched.phone?
            <div className="p-4 mt-2 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
              {formik.errors.phone}
  
            </div>:null}

          </div>




          {/* Terms */}
          <div className="flex items-start mb-5">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-main"
                required
              />
            </div>
            <label
              htmlFor="terms"
              className="ms-2 text-sm font-medium text-gray-900"
            >
              I agree with the{" "}
              <a href="#" className="text-blue-600 hover:underline">
                terms and conditions
              </a>
            </label>
          </div>

          {/* Submit */}
            <button
            type="submit"
            className="text-white w-full bg-main hover:bg-main focus:ring-4 focus:outline-none
             focus:ring-main font-medium rounded-lg text-sm px-5 h-8 flex items-center justify-center text-center"
          > {isLoading ?<Spinner></Spinner>
           : "Create Account" }
          </button>

        </form>
      </div>
    </section>
  )
}
