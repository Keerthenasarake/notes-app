import api from "./api";

export const getNotes = () => {
  return api.get("/notes");
};

export const createNote = (noteData) => {
  return api.post("/notes", noteData);
};

export const updateNote = (id, noteData) => {
  return api.put(`/notes/${id}`, noteData);
};

export const deleteNote = (id) => {
  return api.delete(`/notes/${id}`);
};
