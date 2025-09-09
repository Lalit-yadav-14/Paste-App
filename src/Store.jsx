import { configureStore } from '@reduxjs/toolkit'
import pastesReducer from '../src/Redux/Slice'
export const store = configureStore({
  reducer: {
    paste: pastesReducer,
  },
})