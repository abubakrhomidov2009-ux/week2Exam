import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Cards from './Cards'
import { Button } from '@mui/material'
import DialogAdd from './DialogAdd'
import DialogEdit from './DialogEdit' 

export const url = "https://to-dos-api.softclub.tj/api/to-dos"

export const Section10 = () => {
    const [user, setUser] = useState([])
    const [open, setOpen] = useState(false)       
    const [openEdit, setOpenEdit] = useState(false) 
    const [editItem, setEditItem] = useState(null) 

    async function getUser() {
        try {
            let { data } = await axios.get(url)
            setUser(data.data)
        } catch (error) {
            console.error(error)
        }
    }

    async function deletUser(id) {
        try {
            await axios.delete(`${url}?id=${id}`)
            getUser()
        } catch (error) {
            console.error(error)
        }
    }

    async function addUser(nameValue, descValue, fileValue) {
        const formdata = new FormData()
        formdata.append("name", nameValue)
        formdata.append("description", descValue)
        if (fileValue) formdata.append("images", fileValue)

        try {
            await axios.post(url, formdata)
            getUser()
            setOpen(false)
        } catch (error) {
            console.error(error)
        }
    }

    const handleOpenEdit = (item) => {
        setEditItem(item)
        setOpenEdit(true)
    }

    const handleCloseEdit = () => {
        setOpenEdit(false)
        setEditItem(null)
    }

    async function editUser(nameValue, descValue) {
        const formdata = new FormData()
        formdata.append("name", nameValue)
        formdata.append("description", descValue)

        try {
            await axios.put(`${url}?id=${editItem.id}`, formdata)
            getUser()
            handleCloseEdit()
        } catch (error) {
            console.error("Error updating:", error?.response?.data || error)
        }
    }

    useEffect(() => { getUser() }, [])

    return (
        <>
            <section className='max-w-350 mx-auto mt-20 px-4'>
                <Button variant='contained' onClick={() => setOpen(true)}>Add +</Button>

                <DialogAdd 
                    open={open} 
                    handleClose={() => setOpen(false)} 
                    addUser={addUser}
                />

                <DialogEdit 
                    open={openEdit} 
                    handleClose={handleCloseEdit} 
                    editUser={editUser}
                    editItem={editItem}
                />

                <div className='flex gap-10 mt-6 flex-wrap'>
                    {user.length > 0 ? user.map((el) => (
                        <Cards 
                            key={el.id} 
                            el={el} 
                            deletUser={deletUser} 
                            handleOpenEdit={handleOpenEdit} 
                        />
                    )) : <h1>NOT FOUND</h1>}
                </div>
            </section>
        </>
    )
}