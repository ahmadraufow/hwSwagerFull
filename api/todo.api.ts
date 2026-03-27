import { createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import type { IData } from "../src/reducers/todo"
let api= "http://37.27.29.18:8001/api/to-dos"
export let apiImg = "http://37.27.29.18:8001/images"

export const getData= createAsyncThunk("getData",async()=>{
    try {
        const {data}=await axios.get(api)
        return data.data
    } catch (error) {
        console.error(error);
        
    }
})



export const addImage= createAsyncThunk("addImage/getData",async({id,image},{dispatch})=>{
    try {
        await axios.post(`${api}/${id}/images`,image)
      dispatch(getData())
    } catch (error) {
        console.error(error);
        
    }
})


export const checkData= createAsyncThunk("checkData/getData",async(id , {dispatch})=>{
    try {
        await axios.put(`http://37.27.29.18:8001/completed?id=${id}`)
       dispatch(getData())
    } catch (error) {
        console.error(error);
        
    }
})




export const delImg= createAsyncThunk("delImg/getData",async(id:number,{dispatch})=>{
    try {
        await axios.delete(`${api}/images/${id}`)
        dispatch(getData())
    } catch (error) {
        console.error(error);
        
    }
})




export const deleteData= createAsyncThunk("deleteData/getData",async(id,{dispatch})=>{
    try {
        await axios.delete(`${api}?id=${id}`)
      dispatch(getData())
    } catch (error) {
        console.error(error);
        
    }
})


export const addData= createAsyncThunk("addData/getData",async(obj:any,{dispatch})=>{
    try {
        await axios.post(api,obj)
      dispatch(getData())
    } catch (error) {
        console.error(error);
        
    }
})

export const editData= createAsyncThunk("editData/getData",async(obj:IData,{dispatch})=>{
    try {
        await axios.put(`${api}?id=${obj.id}`,obj)
      dispatch(getData())
    } catch (error) {
        console.error(error);
        
    }
})