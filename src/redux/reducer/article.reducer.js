import { createSlice } from "@reduxjs/toolkit";

export const articleReducer = createSlice({
    initialState: {
        list: [],
        params: {
            RowsOfPage:"5",
            PageNumber: "1"
        },
        totalCount: 0,
        newId: null
    },

    name: "articleReducer",

  reducers: {
    setPageNumber: (state, action) => {
      state.params.PageNumber = String(action.payload);
    },
    setRowsOfPage: (state, action) => {
      state.params.RowsOfPage = String(action.payload);
      state.params.PageNumber = "1";
    },
    setTotalCount: (state, action) => {
      state.totalCount = action.payload;
    },
    updateNewId: (state, action) => {
      state.newId = action.payload;
    },
  },
});

export const { setPageNumber, setRowsOfPage, setTotalCount, updateNewId } =
  articleReducer.actions;

// reducers: {

//         addLimit: (state, action) => {
//             state.params.RowsOfPage = action.payload
//             state.params.PageNumber = action.payload; 
//         },
//         updateNewId: (state, action) => {
//             state.newId = action.payload

//         },

//     }
// })

// export const { addLimit, updateNewId } = articleReducer.actions;
