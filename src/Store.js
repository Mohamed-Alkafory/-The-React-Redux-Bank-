import { configureStore } from "@reduxjs/toolkit";
import accountsReducer from "./features/accounts/accountSlice";
import customersReducer from "./features/customers/customerSlice";

const store = configureStore({
  reducer: {
    accounts: accountsReducer,
    customers: customersReducer,
  },
});

export default store;
