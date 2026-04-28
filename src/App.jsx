import { useState, useRef, useEffect, useMemo } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useDebounce } from "./hooks/useDebounce.js";
import CourseForm from "./components/CourseForm.jsx";
import CourseList from "./components/CourseList.jsx";
import "./App.css";

export default function App() {
  const [courses, setCourses] = useLocalStorage("courses", []);
  const [courseName, setCourseName] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const inputRef = useRef(null);

  const debouncedSearch = useDebounce(searchKey);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  function handleAdd() {
    if (!courseName.trim()) {
      alert("请输入课程名称！");
      return;
    }

    const newCourse = {
      id: Date.now(),
      name: courseName.trim(),
      desc: `《${courseName.trim()}》课程`,
    };

    setCourses([...courses, newCourse]);
    setCourseName("");
    inputRef.current?.focus();
  }

  function handleDelete(id) {
    setCourses(courses.filter((c) => c.id !== id));
  }

  function handleLearn(name) {
    alert("正在学习：" + name);
  }

  const filteredList = useMemo(() => {
    if (!debouncedSearch) return courses;
    return courses.filter((c) =>
      c.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [courses, debouncedSearch]);

  return (
    <div className="app">
      <h1>React Hooks 课程管理</h1>
      <CourseForm
        courseName={courseName}
        setCourseName={setCourseName}
        onAdd={handleAdd}
        searchKey={searchKey}
        setSearchKey={setSearchKey}
        inputRef={inputRef}
      />

      <p>总课程：{courses.length} | 筛选：{filteredList.length}</p>
      <CourseList
        courses={filteredList}
        onLearn={handleLearn}
        onDelete={handleDelete}
      />
    </div>
  );
}