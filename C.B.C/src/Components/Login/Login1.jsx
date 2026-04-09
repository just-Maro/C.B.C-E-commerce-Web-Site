import { useContext, useState } from 'react';
import bgImg from './../../assets/WhatsApp Image 2026-01-03 at 9.08.09 PM.jpeg'
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { AuthContext } from '@/Context/AuthContext';
import { CartContext } from '@/Context/CartContext';


const Page = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    const leftSection = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - leftSection.left,
      y: e.clientY - leftSection.top
    });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  // social icons
  // const socialIcons = [
  //   {
  //     icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3" /></svg>,
  //     href: '#',
  //     gradient: 'bg-[#EC4899]',
  //   },
  //   {
  //     icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6.94 5a2 2 0 1 1-4-.002a2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z" /></svg>,
  //     href: '#',
  //     bg: 'bg-[#EC4899]',
  //   },
  //   {
  //     icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396z" /></svg>,
  //     href: '#',
  //     bg: 'bg-[#EC4899]',
  //   }
  // ];

  // js logic

  // js logic

  const navigate = useNavigate();
  const [isLoding, setisLoding] = useState(false)
  const { setToken } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const { mergeCart, getCart } = useContext(CartContext);


  const user = {
    email: '',
    password: ''
  }

  const handleLogin = async (values) => {
    setisLoding(true);
    try {
      const { data } = await axios.post('http://localhost:8000/api/login', values);

      toast.success(data.message, { duration: 3600 });

      // 🔥 merge FIRST
      console.log("Starting guest cart merge after login...");
      try {
        await mergeCart(data.token);
        console.log("Guest cart merge completed successfully.");
      } catch (mergeError) {
        console.error("Guest cart merge failed, but continuing login:", mergeError.response?.data || mergeError.message);
        toast.error("Cart merge failed, but logged in. Check cart manually.", { duration: 5000 });
      }
      await getCart();
      // then set token
      localStorage.setItem('tkn', data.token);
      setToken(data.token);

      navigate("/home");
      setisLoding(false);

    } catch (e) {
      toast.error(e.response.data.message, { duration: 3600 });
      setisLoding(false);
    }
  };

  const validation = yup.object().shape({
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')/*.matches(/^[A-Za-z][a-z0-9]{3,}$/, 'Password must start with a letter and contain only letters and numbers')*/,
  })

  let formik = useFormik({
    initialValues: user,
    onSubmit: handleLogin,
    validationSchema: validation
  });

  return (
    <div className="h-[91vh] mt-15 w-full flex items-center justify-center py-8 bg-cover" style={{ backgroundImage: `url(${bgImg})` }}>
      <div className='card w-[80%] lg:w-[60%] md:w-[50%] flex justify-center rounded-2xl'>
        <div
          className='w-full lg:w-2/3 left relative overflow-hidden rounded-2xl'
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}>
          {/* hover on the form */}
          <div
            className={`absolute pointer-events-none h-100 w-100 bg-[#EC4899] bg-linear-to-r blur-3xl transition-opacity duration-200  ${isHovering ? 'opacity-100' : 'opacity-0'}
              }`}
            style={{
              transform: `translate(${mousePosition.x - 200}px, ${mousePosition.y - 200}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          />
          <div className="form-container text-white bg-pink-400 z-10">
            <form className='text-center py-10 grid gap-2' onSubmit={formik.handleSubmit}>
              <div className='grid gap-4 md:gap-6'>
                <h1 className='text-6xl font-extrabold z-10' onClick={(e) => { e.preventDefault() }}>Sign in</h1>

                {/* social icons */}
                {/* <div className="social-container">
                  <div className="flex items-center justify-center">
                    <ul className="flex gap-3 md:gap-4">
                      {socialIcons.map((social, index) => {
                        return (
                          <li key={index} className="list-none">
                            <a
                              href={social.href}
                              className={`w-10 md:w-12 h-10 md:h-12 bg-white rounded-full flex justify-center items-center relative z-1 border-3 border-(--color-text-primary) overflow-hidden group`}
                            >
                              <div
                                className={`absolute inset-0 w-full h-full ${social.gradient || social.bg
                                  } scale-y-0 origin-bottom transition-transform duration-500 ease-in-out group-hover:scale-y-100`}
                              />
                              <span className="text-[1.5rem] text-[#EC4899] group-hover:text-white transition-all duration-500 ease-in-out z-2 group-hover:rotate-y-360">
                                {social.icon}
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div> */}
                {/* <span className='text-sm z-10'>or use your account</span> */}
                {/* ------------------------------------------------------------------------------------------------- */}
              </div>

              {/* inputs */}
              <div className='w-[90%] m-auto z-10'>
                {/* email input */}
                <div className="mb-5">
                  <label htmlFor="email" className="block text-start mb-2.5 text-md font-medium text-white">email :</label>
                  <input type="email" id="email" name='email' value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} className="bg-neutral-secondary-medium focus:outline-none focus:outline-[#EC4899] text-black text-md rounded-base focus:ring-4 focus:ring-[#EC4899] focus:border-[#EC4899] block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Email@gmail.com" />
                </div>

                {formik.errors.email && formik.touched.email ? <div class="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
                  <span class="font-medium"></span> {formik.errors.email}
                </div>
                  : ""}

                {/* pass inoput */}
                <div className="mb-5">
                  <div className="mb-5 relative">
                    <label htmlFor="password" className="block text-start mb-2.5 text-md font-medium text-white">
                      password :
                    </label>

                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="bg-neutral-secondary-medium focus:outline-none focus:outline-[#EC4899] text-black text-md rounded-base focus:ring-4 focus:ring-[#EC4899] focus:border-[#EC4899] block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                      placeholder="Password"
                    />

                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-11 cursor-pointer text-sm text-gray-600"
                    >
                      {showPassword ? "hide" : "show"}
                    </span>
                  </div>



                  {formik.errors.password && formik.touched.password ? <div class="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
                    <span class="font-medium"></span> {formik.errors.password}
                  </div>
                    : ""}
                </div>

                {/* login button */}
                <button type="submit" className="text-white bg-[#EC4899] box-border border border-transparent focus:ring-4 focus:ring-[#EC4899]-medium shadow-xs md:text-2xl leading-5 rounded-base text-sm my-4 px-6 py-4 focus:outline-none">{isLoding ? <i className='fa-solid fa-spinner fa-spin text-white'></i> : "Login"}</button>
                <p className='text-sm md:text-xl z-10'>Don't have an account? <Link to='/register' className='font-bold'>SignUp</Link></p>
              </div>

            </form>
          </div>
        </div>
      </div >
    </div >
  )
}

export default Page