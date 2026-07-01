import React from 'react'

const Todo = ({id , title , description , complete, mongoId , deleteTodo, completeTodo}) => {
  return (
    <>
       <tr className="bg-white border-b dark:bg-gray-100 dark:border-gray-700 border-gray-200">
        <th scope="row" className="px-6 py-4 text-heading whitespace-nowrap">
          {id}
        </th>
        <td className="px-6 py-4">{title}</td>
        <td className="px-6 py-4">{description}</td>
        <td className="px-6 py-4">{complete ? "Completed" : "Pending"}</td>
        <td className="px-6 py-4 flex gap-3">
            <button className='px-2 py-3 bg-red-500 text-white cursor-pointer' onClick={()=>deleteTodo(mongoId)}>Delete</button>
            <button className='px-2 py-3 bg-green-500 text-white cursor-pointer' onClick={()=>completeTodo(mongoId)}>Done</button>
        </td>
      </tr>
    </>
  )
}

export default Todo
