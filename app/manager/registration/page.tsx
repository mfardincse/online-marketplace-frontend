'use client'

import { useState ,ChangeEvent, FormEvent } from "react";
import {  z } from "zod"

export const managerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  employeeId: z.string().min(4, "Employee ID must be at least 4 characters"),
  experience: z.number().min(1, { message: "Experience must be at least 1 year" }),
});


type ErrorType = {
  name?: string;
  email?: string;
  password?: string;
  employeeId?: string;
  experience?: string;
};


export default function Registration() {
  const [form, setForm] = useState({        //react hook
    name: "",
    email: "",
    password: "",
    employeeId: "",
    experience: 0,
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {    
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  

      const validation = managerSchema.safeParse({
        ...form,
        experience: Number(form.experience),  // Convert experience to number for validation 
      });
      if (!validation.success) {
        const fieldErrors: ErrorType = {};
        validation.error.issues.forEach((err) => {
          const field = err.path[0] as keyof ErrorType;
          fieldErrors[field] = err.message;
        } );
        setErrors(fieldErrors);
        return;
      }
      setErrors({});
      alert("Registration successful!");
      console.log(validation.data);
  };

  return (
    <div>
       
        <div>
      <h1>Manager Registration</h1>

    <form onSubmit={handleSubmit}>
      <div>
        <input  
        name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange} 
          />
        <p>{errors.name}</p>
      </div>

      <div>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <p>{errors.email}</p>
      </div>

      <div>
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <p>{errors.password}</p>
      </div>

      <div>
        <input
          name="employeeId"
          placeholder="Employee ID"
          value={form.employeeId}
          onChange={handleChange}
        />
        <p>{errors.employeeId}</p>
      </div>

      <div>
        <input
          name="experience"
          type="number"
          placeholder="Years of Experience"
          value={form.experience}
          onChange={handleChange}
        />
        <p>{errors.experience}</p>
      </div>
       <div>
        <button type="submit">Submit</button>
       </div>   
      
    </form>
    </div>
       
    </div>
  );
}