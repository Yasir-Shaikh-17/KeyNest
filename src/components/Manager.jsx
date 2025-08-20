import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const [showPasswords, setShowPasswords] = useState({});
    const togglePassword = (id) => {
        setShowPasswords(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])


    const ref = useRef()
    const passwordRef = useRef()

    const changeImage = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.endsWith("icons/eye.svg")) {
            ref.current.src = "icons/cross.svg";
            passwordRef.current.type = "text"
        } else {
            ref.current.src = "icons/eye.svg";
            passwordRef.current.type = "password"
        }
    }

    const savePassword = (e) => {
        if (form.site === '') {
            toast.warn("website URL required!", { theme: "dark" })
        } else if (form.username === '') {
            toast.warn("Username required!", { theme: "dark" })
        } else if (form.password === '') {
            toast.warn("Password required!", { theme: "dark" })
        } else {
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            setForm({ site: "", username: "", password: "" })
        }
    }

    const editPassword = (id) => {
        setForm(passwordArray.filter(i => i.id === id)[0])
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const deletePassword = (id) => {
        let c = confirm("Do you really want to delete password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        }
    }

    const deleteAll = () => {
        if (passwordArray.length !== 0) {
            let cd = confirm("Are you sure to delete all passwords?")
            if (cd) {
                setPasswordArray([])
                localStorage.setItem("passwords", JSON.stringify([]))
                toast.success("All passwords deleted", { theme: "dark" })
            }
        } else {
            toast.info("Nothing to delete!", { theme: "dark" })
        }
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        toast.success('Copied to clip board!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        navigator.clipboard.writeText(text)
    }





    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
                toastStyle={{
                    backgroundColor: "#172554", // blue-950
                    color: "#ffffff",
                    borderRadius: "8px",
                    boxShadow: "0 0 25px rgb(23, 37, 84)",
                    border: "1px solid white"
                }}
            />





            <div className='h-[90vh] flex items-center flex-col py-1 gap-3 text-white'>

                <div className="logo text-4xl sm:text-5xl font-bold cursor-default">
                    <span className='text-cyan-400'>&lt;</span>
                    Key
                    <span className='text-cyan-400'>Nest/&gt;</span>
                </div>

                <div className='font-semibold text-sm sm:text-base cursor-default'>Your own password manager</div>

                <div className="inputs w-[100%] px-2 sm:px-5 md:px-15">
                    <input value={form.site} onChange={handleChange} className='bg-blue-400 px-5 w-[100%] md:h-10 sm:h-6 h-4 py-4 rounded-full xl:bg-blue-400 placeholder:text-white focus:outline-none focus:ring-0 sm:text-base text-[12px]' type="text" placeholder='Enter website URL' name='site' />
                    <div className='flex gap-1 my-1 items-center'>
                        <input value={form.username} onChange={handleChange} className='bg-blue-400 px-5 w-[70%] md:h-10 sm:h-6 h-4 py-4 rounded-full xl:bg-blue-400 placeholder:text-white focus:outline-none focus:ring-0 sm:text-base text-[12px]' type="text" placeholder='Enter username' name='username' />

                        <div className="relative w-[30%] flex justify-between items-center bg-blue-400 rounded-full">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} className='px-3 md:px-5 w-[90%] md:h-10 sm:h-6 h-4 py-4 placeholder:text-white focus:outline-none focus:ring-0 sm:text-base text-[10px]' type="password" placeholder='Enter password' name='password' />
                            <img ref={ref} className='absolute h-3 sm:h-4 md:h-6 right-2 invert cursor-pointer' onClick={changeImage} src="icons/eye.svg" alt="" />
                        </div>
                    </div>

                </div>

                <div onClick={savePassword} className="Save bg-blue-400 flex items-center xl:py-3 py-2 px-4 sm:px-6 gap-2 font-bold rounded-full justify-center cursor-pointer transform hover:scale-104 duration-200 hover:shadow-[0_0_10px_rgba(96,165,250,0.8)] text-xs md:text-base">
                    <svg className='h-5' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" color={"#ffffff"} fill={"none"}>
                        <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        <path d="M12 8V16M16 12H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                    Add Password
                </div>

                <div className="show h-[64%] md:h-[50%] w-full rounded-md">

                    <div className='flex items-center justify-between px-7 sm:px-9 md:px-15 py-2'>
                        <div className='w-[90%] font-bold text-xl md:text-2xl text-white cursor-default'>Your Passwords</div>
                        <svg onClick={() => { deleteAll() }} className='cursor-pointer h-6 md:h-10' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentcolor">
                            <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                        </svg>
                    </div>

                    {passwordArray.length === 0 && <div className='text-xl text-white w-[90%] py-2 m-auto'>No passwords to show</div>}
                    {passwordArray.length !== 0 &&

                        <div className=" w-[90%] h-[82%] m-auto">

                            <div className="head h-[15%] w-[100%] bg-blue-400 flex font-bold text-lg rounded-t-lg">
                                <div className="w-[25%] sm:w-[37%] flex justify-center items-center md:text-base sm:text-sm text-xs"><span className='hidden sm:block'>Website</span> URL</div>
                                <div className="w-[25%] sm:w-[21%] flex justify-center items-center md:text-base sm:text-sm text-xs">Username</div>
                                <div className="w-[25%] sm:w-[21%] flex justify-center items-center md:text-base sm:text-sm text-xs">Password</div>
                                <div className="w-[25%] sm:w-[21%] flex justify-center items-center md:text-base sm:text-sm text-xs">Actions</div>
                            </div>

                            <div className="bodyPass h-[85%] w-[100%] overflow-y-auto scrollbar-hide">

                                {passwordArray.map((item, index) => {
                                    return <div key={index} className="h-[26%] lg:h-[28%] w-full bg-blue-200 flex border-b border-b-white text-blue-950 text-center sm:text-base text-xs">

                                        <div className='flex justify-center flex-col lg:flex-row items-center w-[25%] sm:w-[37%] gap-2 text-xs md:text-base'>
                                            <a href={item.site} target='_blank' className="w-[90%] lg:w-[80%] truncate text-center mx-4 lg:px-5 text-[10px] md:text-base">{item.site}</a>
                                            <svg onClick={() => { copyText(item.site) }} fill='#172554' className='h-3.5 sm:h-5 cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M288 64C252.7 64 224 92.7 224 128L224 384C224 419.3 252.7 448 288 448L480 448C515.3 448 544 419.3 544 384L544 183.4C544 166 536.9 149.3 524.3 137.2L466.6 81.8C454.7 70.4 438.8 64 422.3 64L288 64zM160 192C124.7 192 96 220.7 96 256L96 512C96 547.3 124.7 576 160 576L352 576C387.3 576 416 547.3 416 512L416 496L352 496L352 512L160 512L160 256L176 256L176 192L160 192z" /></svg>
                                        </div>


                                        <div className='flex justify-center items-center flex-col lg:flex-row w-[25%] sm:w-[21%] px-2 border-l border-l-white border-r border-r-white gap-2'>
                                            <div className="w-[90%] lg:w-[90%] truncate mx-2 text-[10px] md:text-base">{item.username}</div>
                                            <svg onClick={() => { copyText(item.username) }} fill='#172554' className='h-3.5 sm:h-5 cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M288 64C252.7 64 224 92.7 224 128L224 384C224 419.3 252.7 448 288 448L480 448C515.3 448 544 419.3 544 384L544 183.4C544 166 536.9 149.3 524.3 137.2L466.6 81.8C454.7 70.4 438.8 64 422.3 64L288 64zM160 192C124.7 192 96 220.7 96 256L96 512C96 547.3 124.7 576 160 576L352 576C387.3 576 416 547.3 416 512L416 496L352 496L352 512L160 512L160 256L176 256L176 192L160 192z" /></svg>
                                        </div>

                                        <div className='flex justify-center items-center flex-col lg:flex-row w-[25%] sm:w-[21%] border-r border-r-white gap-2 px-2'>
                                            <div className="w-[90%] lg:w-[70%] truncate text-[10px] md:text-base">
                                                {showPasswords[item.id] ? item.password : btoa(item.password)}
                                            </div>


                                            <div className='flex justify-center gap-2 w-[100%] lg:w-[30%]'>
                                                <img onClick={() => togglePassword(item.id)} className='h-3.5 sm:h-5  cursor-pointer'
                                                src={showPasswords[item.id] ? "icons/unlock-Password.svg" : "icons/lock-Password.svg"} alt="toggle password" />
                                                <svg onClick={() => { copyText(item.password) }} fill='#172554' className='h-3.5 sm:h-5 cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M288 64C252.7 64 224 92.7 224 128L224 384C224 419.3 252.7 448 288 448L480 448C515.3 448 544 419.3 544 384L544 183.4C544 166 536.9 149.3 524.3 137.2L466.6 81.8C454.7 70.4 438.8 64 422.3 64L288 64zM160 192C124.7 192 96 220.7 96 256L96 512C96 547.3 124.7 576 160 576L352 576C387.3 576 416 547.3 416 512L416 496L352 496L352 512L160 512L160 256L176 256L176 192L160 192z" /></svg>
                                            </div>
                                        </div>

                                        <div className='flex justify-center items-center gap-2 w-[25%] sm:w-[21%]'>

                                            <svg onClick={() => { editPassword(item.id) }} className='cursor-pointer h-3.5 sm:h-5' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z" />
                                            </svg>


                                            <svg onClick={() => { deletePassword(item.id) }} className='cursor-pointer h-3.5 sm:h-5' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                                            </svg>

                                        </div>


                                    </div>
                                })}



                            </div>

                        </div>

                    }

                </div>

            </div>

        </>
    )
}

export default Manager
