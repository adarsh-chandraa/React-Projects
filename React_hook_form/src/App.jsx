import { useState } from 'react'
import './App.css'
import { useForm } from 'react-hook-form';
function App() {
  const [count, setCount] = useState(0)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors ,isSubmitting },
  } = useForm();
  async function onSubmit(data){
    await new Promise((resolve) => setTimeout(resolve,5000));
   console.log("submitted data:", data);
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label >First Name:</label>
          <input className={errors.firstName ? 'input-error' : ""}
          {...register('firstName' ,
                {required:true ,
                minLength:{value:3,message:'Min length should be 3'},
                maxLength:{value:8 ,message:"max length atmost 8"}})}/>
                {errors.firstName && <p className='error-msg'>{errors.firstName.message}</p>}
        </div>
        <br />
        <div>
          <label >Middle Name:</label>
          <input className={errors.middleName ? 'input-error' : ""}
          {...register('middelName')}/>
         </div>
        <br />
        <div>
          <label >Last Name:</label>
          <input className={errors.lastName ? 'input-error' : ""}
          {...register('lastName',
             {pattern:{
              value:/^[A-Za-z]+$/i,
              message:"last name is not per the rules"
            }}
          )}/>
          {errors.lastName && <p className='error-msg'>{errors.lastName.message}</p>}
 
        </div>
        <br />
         <input type="submit" disabled={isSubmitting} value={isSubmitting ? "submitting" : "submit"}/>
    </form>
    
  )
}

export default App
