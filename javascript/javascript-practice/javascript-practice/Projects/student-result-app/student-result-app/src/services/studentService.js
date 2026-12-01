// Uses the same host the page was opened from, so it works on localhost and on a LAN IP.
const API_URL =
  process.env.REACT_APP_API_URL ||
  `${window.location.protocol}//${window.location.hostname}:3001/students`;

async function request(url, options, errorMessage) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (err) {
    throw new Error(
      `Cannot reach the API at ${API_URL}. Start JSON Server with "npm run server".`
    );
  }
  if (!response.ok) throw new Error(`${errorMessage} (HTTP ${response.status})`);
  return response.status === 204 ? true : response.json();
}

const jsonHeaders = { "Content-Type": "application/json" };

export function getStudents() {
  return request(API_URL, undefined, "Unable to load students");
}

export function addStudent(student) {
  return request(API_URL, { method: "POST", headers: jsonHeaders, body: JSON.stringify(student) }, "Unable to add student");
}

export function updateStudent(id, student) {
  return request(`${API_URL}/${id}`, { method: "PUT", headers: jsonHeaders, body: JSON.stringify(student) }, "Unable to update student");
}

export function deleteStudent(id) {
  return request(`${API_URL}/${id}`, { method: "DELETE" }, "Unable to delete student");
}
