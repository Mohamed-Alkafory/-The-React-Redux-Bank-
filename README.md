<div align="center">

# 🏦 The React-Redux Bank ⚛️

![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Redux](https://img.shields.io/badge/Redux-5.0.1-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.11.2-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![React Redux](https://img.shields.io/badge/React_Redux-9.2.0-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Redux Thunk](https://img.shields.io/badge/Redux_Thunk-3.1.0-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Vanilla-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

Welcome to **The React-Redux Bank**! This project serves as a comprehensive, step-by-step guide to learning Redux for React applications, taking you on a journey from "Classic Redux" (the old way) to the modern, industry-standard **Redux Toolkit (RTK)**.

This repository is structured as a fully functional bank application where you can create a customer account, and perform operations like depositing, withdrawing, requesting loans, and paying them back. It even handles asynchronous currency conversion using a public API.

---

## 🎯 Learning Objectives

By exploring this codebase, you will learn:

1. **Classic Redux:** Reducers, action creators, and the `createStore` API.
2. **Asynchronous Operations:** Utilizing `redux-thunk` middleware to fetch data (currency conversion) before dispatching actions.
3. **React-Redux Integration:** Connecting the Redux store to React components using `Provider`, hooks (`useSelector`, `useDispatch`), and the legacy `connect` API (for demonstration).
4. **Modern Redux Toolkit (RTK):** Streamlining Redux code with `configureStore` and `createSlice` to eliminate boilerplate, mutate state safely (via Immer), and manage actions effortlessly.

---

## 🏗️ Project Structure & Flow

The application logic is split into two main **features** (domains):

- **Customers (`src/features/customers/`)**: Handles the current user (Full Name, National ID, Creation Date).
- **Accounts (`src/features/accounts/`)**: Handles the bank operations (Balance, Loans, Currency Conversion).

You will notice two store files in the `src/` directory, representing the evolution of Redux:

- `Store-v1.js` (Classic Redux)
- `Store.js` (Modern Redux Toolkit)

Let's walk through the learning progression!

---

## 📖 Step 1: Classic Redux (The Old Way)

_To see Classic Redux in action, look at `src/Store-v1.js` and the commented-out code at the bottom of `accountSlice.js` and `customerSlice.js`._

### 1. State & Reducers

In classic Redux, you define an `initialState` object and a `reducer` function. The reducer takes the `state` and an `action`, and uses a `switch` block to determine the new state. A key rule is **immutability**: you never change the state directly; instead, you return a brand new state object using the spread operator (`...state`).

Example (from the bottom of `customerSlice.js`):

```javascript
export default function reducerCustomer(state = initialState, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return { ...state, fullName: action.payload.fullName /* ... */ };
    // ...
    default:
      return state;
  }
}
```

### 2. Action Creators

Instead of manually typing out action objects (`{ type: '...', payload: '...' }`) everywhere in your components, you define "Action Creators" — functions that return the action objects.

```javascript
export function createCustomer(fullName, nationalId) {
  return {
    type: "customer/createCustomer",
    payload: { fullName, nationalId, createdAt: new Date().toISOString() },
  };
}
```

### 3. Setting Up the Store (`Store-v1.js`)

To bring it all together, you use `combineReducers` to merge the feature reducers into a `rootReducer`, and `createStore` to instantiate the store.

```javascript
import { createStore, combineReducers } from "redux";
const rootReducer = combineReducers({
  accounts: accountsReducer,
  customers: customersReducer,
});
const store = createStore(rootReducer);
```

---

## ⏳ Step 2: Asynchronous Thunks (`redux-thunk`)

What happens when we want to deposit money in Euros (EUR) and convert it to US Dollars (USD)? We need to make an API call _before_ updating our Redux state.

By default, Redux only accepts plain objects as actions. To dispatch a function (to run async code), we install the `redux-thunk` middleware and apply it using `applyMiddleware(thunk)` in `Store-v1.js`.

In `accountSlice.js`, the `deposit` action creator can now return a function. This function intercepts the action, fetches the exchange rate from an API (`frankfurter.app`), and finally dispatches the actual plain object action with the converted payload:

```javascript
export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };

  // This is the Thunk:
  return async function (dispatch, getState) {
    dispatch({ type: "account/convertingCurrency" });
    const res = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${currency}&to=USD`,
    );
    const data = await res.json();
    dispatch({ type: "account/deposit", payload: data.rates.USD });
  };
}
```

---

## ⚛️ Step 3: Integrating with React (`react-redux`)

To connect our Redux store to our React application, we wrap the root component (`App`) inside a `Provider` from the `react-redux` library (`src/index.js`):

```javascript
import { Provider } from "react-redux";
<Provider store={store}>
  <App />
</Provider>;
```

### Using Modern Hooks

In modern React development, we use hooks to interact with the store:

- `useSelector()`: Reads data from the store. Re-renders the component automatically when the selected data changes.
  _Example (in `Customer.js`):_ `const customer = useSelector((store) => store.customers.fullName);`
- `useDispatch()`: Gives the component access to the `dispatch` function to send actions to the store.
  _Example (in `AccountOperations.js`):_ `dispatch(deposit(depositAmount, currency));`

### Using the Legacy API (The `connect` HOC)

Before hooks existed, React components used the Higher-Order Component (HOC) `connect` to subscribe to the store. For educational purposes, `BalanceDisplay.js` uses this legacy approach: mapping state to props (`mapStateToProps`).

```javascript
import { connect } from "react-redux";
// ... component
const mapStateToProps = (state) => ({ balance: state.accounts.balance });
export default connect(mapStateToProps)(BalanceDisplay);
```

---

## 🚀 Step 4: Redux Toolkit (The Modern Standard)

Writing classic Redux requires a lot of boilerplate code (action creators, string action types, switch statements, spreading objects for immutability). **Redux Toolkit (RTK)** was created to solve these exact problems. It is now the official, recommended approach.

_Look at the active code at the top of `accountSlice.js`, `customerSlice.js`, and `Store.js` to see RTK in action._

### 1. Creating Slices (`createSlice`)

A "slice" automatically generates action creators and action types based on the reducer functions you write. More importantly, RTK uses a library called `Immer` under the hood, allowing you to write "mutating" logic safely. You no longer need to spread the state!

```javascript
import { createSlice } from "@reduxjs/toolkit";

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    // Look at how simple this is! No switch, no spreading state.
    deposit(state, action) {
      state.balance += action.payload;
    },
    // If your action needs multiple arguments, use 'prepare'
    // to format the payload before it hits the reducer.
    requestLoan: {
      prepare(amount, loanPurpose) {
        return { payload: { amount, loanPurpose } };
      },
      reducer(state, action) {
        state.loan = action.payload.amount;
        state.loanPurpose = action.payload.loanPurpose;
        state.balance += action.payload.amount;
      },
    },
  },
});

// RTK automatically exports the action creators for us
export const { withdraw, requestLoan, payLoan } = accountSlice.actions;
// It also exports the combined reducer to hook up to the store
export default accountSlice.reducer;
```

**Note on Thunks in RTK:** RTK accepts regular Thunks out of the box. In `accountSlice.js`, the custom `deposit` function replaces the auto-generated one to handle the async currency conversion logic.

### 2. Configuring the Store (`configureStore`)

Setting up the store is drastically easier. You replace `createStore` and `combineReducers` with `configureStore`. It automatically sets up the DevTools extension and includes the `thunk` middleware without you having to explicitly import them.

```javascript
// Store.js
import { configureStore } from "@reduxjs/toolkit";
const store = configureStore({
  reducer: {
    accounts: accountsReducer,
    customers: customersReducer,
  },
});
export default store;
```

---

## 🛠️ How to View and Run the Project

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

3. Open up your browser's Developer Tools and use the **Redux DevTools Extension** to inspect state changes and "time-travel" through actions!

4. **Experimenting with Classic Redux:** To switch from the modern Redux Toolkit setup back to Classic Redux, go into `src/index.js` and change the import statement from `import store from "./Store";` to `import store from "./Store-v1";`. Run the app and observe that the application works exactly the same way!

Happy learning! ⚛️🚀
