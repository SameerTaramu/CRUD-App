import { createSlice } from "@reduxjs/toolkit";

const demoRecords = [
    {
        id:1,
        name:'Sameer Mgr',
        email:'sameertt@gmail.com',
        phone:'9809876789',
        position:'Frontend Developer'
    },
    {
        id:2,
        name:'Santosh Paudel',
        email:'santoshpp@gmail.com',
        phone:'9809878789',
        position:'Backend Developer'
    },
    {
        id:3,
        name:'Pratik Raj',
        email:'pratikr@gmail.com',
        phone:'9809875789',
        position:'Manager'
    },
];

// load records from localstorage or use demo data 
const loadRecords = () => {
    try {
        const savedRecords = localStorage.getItem("employeeRecords");
        return savedRecords ? JSON.parse(savedRecords) : demoRecords;
        
    } catch (error) {
        console.error('error occur', error)
    }
}
// calculate next id based existing records 
// this function is used to generate automatically a new record on behalf of this records 
// eg i have three records 4th will be automatically generated 
const calculateNextId = (records) => {
    if(!records || records.length === 0 ) return 1;
    return Math.max(...records.map((r) => r.id)) + 1;
}

const initialState = {
    items: loadRecords(),
    searchTerm:"",
    nextId:calculateNextId(loadRecords()),
}
export const recordsSlice = createSlice({
     name: 'records',
     initialState,
     reducers: {
        addRecord: (state, action) => {
            // destruct the id then make a copy of action.payload
            const newRecord = {id: state.nextId, ...action.payload};
            //then push the new record
            state.items.push(newRecord)
            //store in localstorage
            localStorage.setItem("employeeRecords", JSON.stringify(state.items));
            // update the id
            state.nextId = calculateNextId(state.items)
        },
        updateRecord: (state, action) => {
            const {id, data} = action.payload;
            const index = state.items.findIndex((r) => r.id === id);
            if (index !== -1){
                state.items[index] = {...state.items[index], ...data};
                localStorage.setItem("employeeRecords", JSON.stringify(state.items));
            }
        },
        deleteRecord: (state, action)=> {
            state.items = state.items.filter((r) => r.id !== action.payload);
            localStorage.setItem("employeeRecords", JSON.stringify(state.items));
            state.nextId = calculateNextId(state.items);
        },
        setSearchTerm: (state, action) =>{
            state.searchTerm = action.payload
        },
        resetRecords: (state) => {
           state.items = demoRecords;
           state.nextId = calculateNextId(demoRecords);
           localStorage.setItem("employeeRecords", JSON.stringify(demoRecords))
        }
     }

})

export const { addRecord, updateRecord, deleteRecord, setSearchTerm, resetRecords } = recordsSlice.actions;

export const selectAllRecords = (state) => state.records.items;

export const selectSearchTerm = (state) => state.records.searchTerm;

export const selectFilterRecords = (state) =>{
  const term = state.records.searchTerm.toLowerCase();
  return state.records.items.filter((r) =>
r.name.toLowerCase().includes(term) ||
r.email.toLowerCase().includes(term) ||
r.position.toLowerCase().includes(term));
};
export default recordsSlice.reducer;