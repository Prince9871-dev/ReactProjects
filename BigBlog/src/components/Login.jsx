import React, {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { login as authLogin } from '../store/authSlice'
import Button from './button'
import Logo from './logo'
import Input from './Input'
import {useDispatch} from "react-redux"
import authService from '../appwrite/auth'
import { useForm } from 'react-hook-form'   // ✅ fixed import: useForm is needed

function Login(){
    const navigate = useNavigate()          // used to redirect user after login
    const dispatch = useDispatch()          // used to update Redux store with user data
    const {register, handleSubmit} = useForm()  // form handler (react-hook-form)
    const [error, setError] = useState("")  // state for storing error messages

    // login handler (called on form submit)
    const login = async(data) =>{
        setError("") // reset error message before attempting login
        try{
            // try to log in using authService (Appwrite)
            const session = await authService.login(data)
            
            if (session) {
                // if login is successful, get current user info
                const userData = await authService.getCurrentUser()
                
                if(userData) dispatch(authLogin(userData)) // save user in Redux store
                navigate("/") // redirect to home page
            }
        } catch (error) {
            // if login fails, show error message
            setError(error.message)
        }
    }

    return (
    <div
      className='flex items-center justify-center w-full'
    >
        <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
            
            {/* Logo */}
            <div className="mb-2 flex justify-center">
                <span className="inline-block w-full max-w-[100px]">
                    <Logo width="100%" />
                </span>
            </div>

            {/* Title */}
            <h2 className="text-center text-2xl font-bold leading-tight">
                Sign in to your account
            </h2>

            {/* Link to Signup page */}
            <p className="mt-2 text-center text-base text-black/60">
                Don&apos;t have any account?&nbsp;
                <Link
                    to="/signup"
                    className="font-medium text-primary transition-all duration-200 hover:underline"
                >
                    Sign Up
                </Link>
            </p>

            {/* Show error message if login fails */}
            {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

            {/* Form starts */}
            <form onSubmit={handleSubmit(login)} className='mt-8'>
                <div className='space-y-5'>
                    
                    {/* Email input */}
                    <Input
                      label="Email: "
                      placeholder="Enter your email"
                      type="email"
                      {...register("email", {
                          required: true,
                          validate: {
                              matchPatern: (value) => 
                                  /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                  "Email address must be a valid address",
                          }
                      })}
                    />

                    {/* Password input */}
                    <Input
                      label="Password: "
                      type="password"
                      placeholder="Enter your password"
                      {...register("password", {
                          required: true,
                      })}
                    />

                    {/* Submit button */}
                    <Button
                      type="submit"
                      className="w-full"
                    >
                      Sign in
                    </Button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login
