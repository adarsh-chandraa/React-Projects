import { configureStore } from '@reduxjs/toolkit'
import myReducer from '../Features/counterSlice'

export const store = configureStore({
  reducer: {
    counter: myReducer,
  },
})