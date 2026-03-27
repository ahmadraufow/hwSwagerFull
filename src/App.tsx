import { useDispatch, useSelector } from 'react-redux';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import type { IData } from './reducers/todo';
import { useEffect, useState } from 'react';
import { addData, addImage, apiImg,  checkData,  deleteData,  delImg, editData, getData } from '../api/todo.api';
import { Box, Button, Modal, Switch, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';





const App = () => {
  let [idx,setIdx]= useState(null)
  let [idxInfo,setIdxInfo]= useState(null)
  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

 const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  const [openInfo, setOpenInfo] = useState(false);
  const handleOpenInfo = () => setOpenInfo(true);
  const handleCloseInfo = () => setOpenInfo(false);
    
  const handUpload =(event,id)=>{
    const file = event.target.files[0]
    const formData = new FormData()
    formData.append("Images",file)
    dispatch(addImage({id,image:formData}))
  }


  const {data} = useSelector((satate)=>satate.counter)
  const dispatch = useDispatch()
useEffect(() => {
  dispatch(getData())
  handleClose()
}, [dispatch])







 const {
  reset,
  setValue,
    register,
    handleSubmit,
    watch,
  } = useForm()
  const onSubmit=(data)=>{
        let form = new FormData();
    form.append("Name", data.name);
    form.append("Description", data.description);

    for (let i = 0; i < data.file.length; i++) {
      form.append("Images", data.file[i]);
    }
 if(idx){
dispatch(editData({id:idx,...data}))
 }
 else{
   
            dispatch(addData(form))
          }
          handleClose()
          reset()

  }
  const handleEdit=(user:IData)=>{
   setIdx(user.id)
   setValue("name",user.name)
   setValue("description",user.description)
  handleOpen()
  }
  return (
  <div className="max-w-5xl mx-auto p-5">
  <div className="w-full h-[300px] bg-white rounded-2xl shadow p-3">
    <ResponsiveContainer>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="id" stroke="#6366f1" fill="#c7d2fe" />
      </AreaChart>
    </ResponsiveContainer>
  </div><br /><br />
  <div className='flex gap-3.5'>
 <Button onClick={handleOpen} variant='contained'>Add User</Button>
  </div>
  <br /><br />

  <div className="flex justify-around gap-3.5 flex-wrap">
    {data.map((el: IData) => (
      <div
        key={el.id}
        className="bg-white rounded-2xl shadow-2xl hover:shadow-lg transition p-4 w-[400px]"
      >
        {el.images?.map((img) => {
          return <div>
          <img
            key={img.id}
            src={`${apiImg}/${img.imageName}`}
            className="w-full h-32 object-cover rounded-xl mb-2"
          />
          
          <Button onClick={()=>dispatch(delImg(img  .id))} variant='outlined' color='error'>
            Delete
          </Button>
          </div>
})}
<br />

        <h3 className="text-[20px] font-semibold">{el.name}</h3> 
        <p className="text-sm text-gray-500 mb-3">{el.description}</p> <br />
        <span className={`${el.isCompleted?"text-green-700 bg-lime-200 p-2 rounded-2xl":"text-red-700 bg-red-200 p-3 rounded-2xl"}`}>{el.isCompleted?"Active":"InActive"}</span><br />
<br />
        <div className="flex gap-2 flex-wrap">
          <label className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm cursor-pointer hover:bg-indigo-600 transition">
            Upload
            <input
              type="file"
              className="hidden"
              onChange={(e) => handUpload(e, el.id)}
            />
          </label>

          <Button onClick={()=>dispatch(deleteData(el.id))} variant='outlined' color='error'>
            Delete
          </Button>
          <Button onClick={()=>handleEdit(el)} variant='outlined'>Edit</Button>
          <Button onClick={()=>{handleOpenInfo(true); setIdxInfo(el) }} variant='outlined' color='inherit'>Info</Button>
          <Switch  checked={el.isCompleted} onChange={()=>dispatch(checkData(el.id))}/>
        </div>
      </div>
    ))}
  </div>

  <Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <h1 className='text-2xl'><b>Add User </b></h1> <br />
    <form onSubmit={handleSubmit(onSubmit)}>

            <input className='border rounded-2xl p-5' type="file" {...register("file")} /> <br /><br />

    <TextField fullWidth  label="Name" {...register("name")}/><br/><br />
    <TextField  fullWidth  label="Description" {...register("description")}/><br/><br /><br />
    <Button type='submit'   fullWidth color='success' variant='outlined'>Save</Button>

    </form>
  </Box>
</Modal>

  <Modal
  open={openInfo}
  onClose={handleCloseInfo}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <h1 className='text-2xl'><b>Info User </b></h1> <br />
    <h1 className='text-2xl'><b>Name :</b> {idxInfo?.name}</h1> <br />
    <h1 className='text-2xl'><b>Description : </b>{idxInfo?.description}</h1> <br />

    <Button onClick={handleCloseInfo} variant='contained' color='error'>Close</Button>
   
  </Box>
</Modal>
</div>
  );
};

export default App;
