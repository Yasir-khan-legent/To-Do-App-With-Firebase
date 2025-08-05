import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyBDgYjWmeSib3CX0e8FekTs21jn12wczTs",
  authDomain: "fir-project-b593c.firebaseapp.com",
  projectId: "fir-project-b593c",
  storageBucket: "fir-project-b593c.firebasestorage.app",
  messagingSenderId: "592071835870",
  appId: "1:592071835870:web:28397b433cb5023cfc024f"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


window.addTask = async function () {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Task cannot be empty");
    return;
  }

  try {
    await addDoc(collection(db, "tasks"), {
      task: taskText,
      createdAt: new Date()
    });
    input.value = "";
    getTasks();
  } catch (error) {
    console.error("Error adding task:", error);
  }
};

async function getTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  try {
    const querySnapshot = await getDocs(collection(db, "tasks"));
    querySnapshot.forEach((docSnap) => {
      const taskData = docSnap.data();
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = taskData.task;

      const btnBox = document.createElement("div");
      btnBox.className = "btn-box";

      const editBtn = document.createElement("button");
      editBtn.textContent = "✏️";
      editBtn.className = "edit-btn";
      editBtn.onclick = () => editTask(docSnap.id, taskData.task);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑️";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => deleteTask(docSnap.id);

      btnBox.appendChild(editBtn);
      btnBox.appendChild(deleteBtn);

      li.appendChild(span);
      li.appendChild(btnBox);
      taskList.appendChild(li);
    });
  } catch (error) {
    console.error("Error getting tasks:", error);
  }
}

getTasks();

async function deleteTask(taskId) {
  try {
    await deleteDoc(doc(db, "tasks", taskId));
    getTasks();
  } catch (error) {
    console.error("Error deleting task:", error);
  }
}


async function editTask(taskId, oldTaskText) {
  const newTaskText = prompt("Edit task:", oldTaskText);
  if (newTaskText === null || newTaskText.trim() === "") return;

  try {
    await updateDoc(doc(db, "tasks", taskId), {
      task: newTaskText,
      updatedAt: new Date()
    });
    getTasks();
  } catch (error) {
    console.error("Error updating task:", error);
  }
}
