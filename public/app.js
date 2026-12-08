const API = "/api/tasks";
const $ = (id) => document.getElementById(id);
let editingId = null;
let searchTimer;

function showMessage(text = "") { $("message").textContent = text; }
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
async function request(url, options = {}) {
  const response = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "Something went wrong");
  return result;
}
async function loadStats() {
  try {
    const result = await request(`${API}/stats`);
    $("totalCount").textContent = result.data.total;
    $("pendingCount").textContent = result.data.pending;
    $("progressCount").textContent = result.data.inProgress;
    $("completedCount").textContent = result.data.completed;
  } catch (error) { showMessage(error.message); }
}
async function loadTasks() {
  showMessage("");
  const params = new URLSearchParams();
  if ($("statusFilter").value) params.set("status", $("statusFilter").value);
  if ($("priorityFilter").value) params.set("priority", $("priorityFilter").value);
  if ($("searchInput").value.trim()) params.set("search", $("searchInput").value.trim());
  params.set("sort", $("sortFilter").value);
  try {
    const result = await request(`${API}?${params.toString()}`);
    renderTasks(result.data);
  } catch (error) {
    $("taskList").innerHTML = `<div class="empty">${escapeHTML(error.message)}</div>`;
    showMessage("Could not load tasks. Check that the server and MongoDB are running.");
  }
}
function renderTasks(tasks) {
  if (!tasks.length) {
    $("taskList").innerHTML = '<div class="empty">No tasks found. Add your first task to get started.</div>';
    return;
  }
  $("taskList").innerHTML = tasks.map(task => {
    const statusClass = task.status === "Completed" ? "done" : task.status === "In Progress" ? "progress" : "";
    const priorityClass = task.priority.toLowerCase();
    const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No deadline";
    return `<article class="task-item">
      <div class="task-main"><h3>${escapeHTML(task.title)}</h3>
      ${task.description ? `<p>${escapeHTML(task.description)}</p>` : ""}
      <div class="meta"><span class="pill ${statusClass}">${escapeHTML(task.status)}</span><span class="pill ${priorityClass}">${escapeHTML(task.priority)} priority</span><span class="due">Due: ${escapeHTML(due)}</span></div></div>
      <div class="task-actions"><button data-action="edit" data-id="${task._id}">Edit</button><button data-action="delete" data-id="${task._id}" class="delete">Delete</button></div>
    </article>`;
  }).join("");
}
function openModal(task = null) {
  editingId = task ? task._id : null;
  $("formTitle").textContent = task ? "Update task" : "Create a task";
  $("saveBtn").textContent = task ? "Update task" : "Save task";
  $("title").value = task?.title || "";
  $("description").value = task?.description || "";
  $("status").value = task?.status || "Pending";
  $("priority").value = task?.priority || "Medium";
  $("dueDate").value = task?.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : "";
  $("taskModal").classList.remove("hidden");
  $("title").focus();
}
function closeModal() { $("taskModal").classList.add("hidden"); $("taskForm").reset(); editingId = null; }

$("addTaskBtn").addEventListener("click", () => openModal());
$("closeModal").addEventListener("click", closeModal);
$("cancelBtn").addEventListener("click", closeModal);
$("taskModal").addEventListener("click", event => { if (event.target === $("taskModal")) closeModal(); });

$("taskForm").addEventListener("submit", async event => {
  event.preventDefault();
  const body = {
    title: $("title").value.trim(),
    description: $("description").value.trim(),
    status: $("status").value,
    priority: $("priority").value,
    dueDate: $("dueDate").value || null
  };
  try {
    await request(editingId ? `${API}/${editingId}` : API, {
      method: editingId ? "PATCH" : "POST", body: JSON.stringify(body)
    });
    closeModal(); await Promise.all([loadTasks(), loadStats()]);
  } catch (error) { showMessage(error.message); }
});
$("taskList").addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  try {
    if (action === "edit") {
      const result = await request(`${API}/${id}`);
      openModal(result.data);
    } else if (action === "delete" && confirm("Delete this task?")) {
      await request(`${API}/${id}`, { method: "DELETE" });
      await Promise.all([loadTasks(), loadStats()]);
    }
  } catch (error) { showMessage(error.message); }
});
["statusFilter", "priorityFilter", "sortFilter"].forEach(id => $(id).addEventListener("change", loadTasks));
$("searchInput").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadTasks, 300);
});

(async function init() {
  try {
    await request("/api");
    $("apiStatus").textContent = "● API connected";
    $("apiStatus").style.color = "#36865a";
  } catch {
    $("apiStatus").textContent = "● API unavailable";
    $("apiStatus").style.color = "#d35b4e";
  }
  await Promise.all([loadTasks(), loadStats()]);
})();
