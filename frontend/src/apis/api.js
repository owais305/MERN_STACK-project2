const BASE_URL = import.meta.env.VITE_API_URL;
import Cookies from "js-cookie";

//for signup
export const signupUser = async (userData) => {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  if (data.errors) {
    throw new Error(data.errors[0].msg);
  }
  if (!response.ok) {
    throw new Error(data.message || "Signup Failed");
  }
  Cookies.set("token", data.token, { expires: 28 });

  return data;
};

//for login

export const loginUser = async (userData) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : {};

  if (data.errors) {
    throw new Error(data.errors[0].msg);
  }
  if (!response.ok) {
    throw new Error(data.message || "login Failed");
  }
  Cookies.set("token", data.token, { expires: 28 });

  return data;
};

//for add teachers as a admin
export const addTeacher = async (userData) => {
  const token = Cookies.get("token");
  const response = await fetch(`${BASE_URL}/teachers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  if (data.errors) {
    throw new Error(data.errors[0].msg);
  }
  if (!response.ok) {
    throw new Error(data.message || "teacher add Failed");
  }

  return data;
};

//for get teacher data as a admin
export const getTeacherData = async () => {
  const token = Cookies.get("token");
  const response = await fetch(`${BASE_URL}/teachers`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
};

// for create course as a admin
export const createCourse = async (userData) => {
  const token = Cookies.get("token");
  const response = await fetch(`${BASE_URL}/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      courseName: userData.courseName,
      duration: userData.duration,
      fees: userData.fees,
    }),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Course creation failed");
  }
  return data;
};

// for get course as a admin
export const getCourses = async () => {
  const token = Cookies.get("token");

  const response = await fetch(`${BASE_URL}/allCourses`, {
    method: "GET",
    headers: {
      authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch courses");
  }

  return data;
};

//for create student as a admin
export const createStudent = async (userData) => {
  const token = Cookies.get("token");
  const response = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  if (data.errors) {
    throw new Error(data.errors[0].msg);
  }
  if (!response.ok) {
    throw new Error(data.message);
  }
  return data;
};

//for get student as a admin
export const getStudent = async () => {
  const token = Cookies.get("token");
  const response = await fetch(`${BASE_URL}/students`, {
    method: "GET",
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch courses");
  }
  return data;
};
