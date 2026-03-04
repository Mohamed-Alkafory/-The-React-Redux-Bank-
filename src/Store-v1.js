import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import accountsReducer from "./features/accounts/accountSlice";
import customersReducer from "./features/customers/customerSlice";
import { composeWithDevTools } from "@redux-devtools/extension";

const rootReducer = combineReducers({
  accounts: accountsReducer,
  customers: customersReducer,
});
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk)),
);
export default store;
