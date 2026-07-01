"use client";
import Todo from "@/Components/Todo";
import axios from "axios";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });


  const [todoData, setTodoData] = useState([])

  const fetchTodos = async () =>{
    const response =  await axios.get('/api')
    setTodoData(response.data.todos)
  }

  const deleteTodo = async(id) => {
    const response = await axios.delete('/api', {
      params: {
        mongoId : id
      }
    })
    toast.success(response.data.msg)
    fetchTodos()
  }

  const completeTodo = async (id) =>{
    const response = await axios.put('/api',{},{
      params: {
        mongoId : id
      }
    })
    toast.success(response.data.msg)
    fetchTodos()
  } 


  useEffect(()=>{
    fetchTodos()
  },[])
  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData((form) => ({ ...form, [name]: value }));
    console.log(formData);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api", formData);
      toast.success(response.data.msg);
      setFormData({
        title: "",
        description: "",
      });
      fetchTodos()
      // console.log(formData)
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <>
      <Toaster />
      <form
        onSubmit={onSubmitHandler}
        className="flex items-start flex-col gap-2 w-[80%] max-w-[600px] mt-24 px-2 mx-auto"
      >
        <input
          type="text"
          name="title"
          placeholder="Enter Title"
          className="px-3 py-2 border-2 w-full"
          value={formData.title}
          onChange={onChangeHandler}
        />
        <textarea
          name="description"
          className="px-3 py-2 border-2 w-full"
          placeholder="Enter Description"
          value={formData.description}
          onChange={onChangeHandler}
        ></textarea>
        <button
          type="submit"
          className="bg-orange-600 py-3 px-11 text-white rounded-3xl"
        >
          Add Todo
        </button>
      </form>

  <div className="relative overflow-x-auto mt-24 w-[60%] mx-auto">
  <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    <thead className="text-sm text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-white">
      <tr>
        <th scope="col" className="px-6 py-3">
          ID
        </th>
        <th scope="col" className="px-6 py-3">
          Title
        </th>
        <th scope="col" className="px-6 py-3">
          Description
        </th>
        <th scope="col" className="px-6 py-3">
          Status
        </th>
        <th scope="col" className="px-6 py-3">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
      {todoData.map((item, index)=>{
        return <Todo key={index} id={index+1} title={item.title} description={item.description} complete={item.isCompleted} mongoId = {item._id} deleteTodo = {deleteTodo} completeTodo = {completeTodo}/>
      })}
     
    </tbody>
  </table>
</div>

    </>
  );
}
