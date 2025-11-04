import React, { useReducer } from 'react'

const UseState = (initialState) => {
    const [state,dispatch] = useReducer((prev,action)=> typeof action === 'function' ? action(prev) : action, initialState)
  return [state,dispatch]
}

export default UseState