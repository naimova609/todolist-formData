import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const api = "https://to-dos-api.softclub.tj/api/to-dos";
  const urlImage = "https://to-dos-api.softclub.tj/images";
  const [users, setUsers] = useState([]);
  const [dialog, setDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    description: "",
    id: "",
    isCompleted: false,
  });
  async function get() {
    try {
      let { data } = await axios.get(api);
      setUsers(data.data);
    } catch (error) {
      console.error(error);
    }
  }
  let addPro = async (e) => {
    e.preventDefault();
    let formData = new FormData();
    formData.append("Name", e.target["names"].value);
    formData.append("Description", e.target["descs"].value);
    formData.append("IsCompleted", false);
    let imageFiles = e.target["imgs"].files;
    for (let i = 0; i < imageFiles.length; i++) {
      formData.append("Images", imageFiles[i]);
    }
    try {
      await axios.post(api, formData);
      get();
      setDialog(false);
      e.target.reset();
    } catch (error) {
      console.error(error);
    }
  };
  async function editPro(e) {
    e.preventDefault();
    try {
      await axios.put(`${api}`, {
        Name: e.target["names"].value,
        Description: e.target["descs"].value,
        id: editData.id,
      });
      get();
      setEditDialog(false); 
    } catch (error) {
      console.log(error);
    }
  }
  async function del(id) {
    try {
      await axios.delete(`${api}?id=${id}`);
      get();
    } catch (error) {
      console.log(error);
    }
  }
  async function delImg(id) {
    try {
      await axios.delete(`${api}/images/${id}`);
      get();
    } catch (error) {
      console.log(error);
    }
  }
  async function addimg(e, id) {
    let formData = new FormData();
    let files = e.target["imgs"].files;
    for (let i = 0; i < files.length; i++) {
      formData.append("Images", files[i]);
    }
    try {
      await axios.post(`${api}/${id}/images`, formData);
      get();
      e.target.reset();
    } catch (error) {
      console.error(error);
    }
  }
  async function toggleStatus(id) {
    try {
      await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`);
      get();
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    get();
  }, []);
  return (
    <div>
      <br />
      <button
        className="bg-black text-white rounded px-5 py-1 m-auto block"
        onClick={() => setDialog(!dialog)}
      >{" "}Add To-Do</button>
      <br />
      {dialog && (
        <>
          <form onSubmit={(e) => addPro(e)}>
            <input name="names" type="text" placeholder="Name.." />
            <input name="descs" type="text" placeholder="Description..." />
            <input name="imgs" type="file" multiple />
            <button type="submit">Add</button>
          </form>
        </>
      )}
      {editDialog && (
        <form onSubmit={editPro}>
          <input
            name="names"
            type="text"
            defaultValue={editData.name}
            placeholder="Name.."
          />
          <input
            name="descs"
            type="text"
            defaultValue={editData.description}
            placeholder="Description..."
          />
          <button type="submit">Edit</button>
        </form>
      )}
      <div className="flex justify-center items-center gap-20 flex-wrap mt-5 mx-30">
        {users.map((e) => {
          return (
            <div className="text-center" key={e.id}>
              <div>
                {e.images.map((img) => (
                  <>
                    <img
                      key={img.id}
                      className="object-cover m-auto"
                      src={`${urlImage}/${img.imageName}`}
                      alt=""
                    />
                    <button onClick={() => delImg(img.id)}>Delete Image</button>
                  </>
                ))}
              </div>
              <br />
              <h1>{e.name}</h1>
              <h1>{e.description}</h1>
              <p>{e.isCompleted ? "Completed" : "Not Completed"}</p>
              <form
                onSubmit={(ev) => {
                  ev.preventDefault();
                  addimg(ev, e.id);
                }}
              >
                <input name="imgs" type="file" multiple />
                <button type="submit">Add Image</button>
              </form>
              <button onClick={() => del(e.id)}>Delete</button>
              <br />
              <button
                onClick={() => {
                  setEditData({
                    name: e.name,
                    description: e.description,
                    id: e.id,
                  });
                  setEditDialog(true);
                }}>
                Edit
              </button>
              <input
                type="checkbox"
                checked={e.isCompleted}
                onChange={() => toggleStatus(e.id)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;