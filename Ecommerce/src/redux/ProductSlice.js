import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const loadCart =() =>{
    const   savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart):[]
}

const initialState = {
  product: [],
  allproduct: [],
  cart: loadCart(),
};

export const fetchProducts = createAsyncThunk("product", async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    let data = await response.json();
    data = data.map((value) => {
        return {
...value,
        quantity: 0,
        }  
    })
    console.log(data);

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
});

const ProductSlice = createSlice({
  name: "Product",
  initialState,
  reducers: {
    filterCategory: (state, action) => {
      const category = action.payload;
      if (category === "all") {
        state.allproduct = state.product;
      } else {
        state.allproduct = state.product.filter(
          (item) => item.category === action.payload
        );
      }
    },
    Addcart: (state, action) => {
        const id = action.payload;
        const cartitem = state.product.find((item) => item.id === id)
        const existingitem = state.cart.find((item) => item.id === id)
        if(existingitem){
            existingitem.quantity += 1;
        }else {
state.cart.push({...cartitem, quantity: 1})
        }
       localStorage.setItem("cart", JSON.stringify([...state.cart]));
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.product = action.payload;
      state.allproduct = action.payload
    });
  },
});

export default ProductSlice.reducer;
export const { filterCategory, Addcart } = ProductSlice.actions;
